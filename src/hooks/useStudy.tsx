import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { getFile, type Module } from '../data';
import { readJSON, storageKey, writeJSON } from '../lib/storage';

/** Everything the student does is kept in localStorage, on their own device. */
interface StudyState {
  favorites: string[];
  done: string[];
  /** File ids, most recent first */
  recent: string[];
}

interface StudyContextValue extends StudyState {
  isFavorite: (id: string) => boolean;
  isDone: (id: string) => boolean;
  toggleFavorite: (id: string) => void;
  toggleDone: (id: string) => void;
  visit: (id: string) => void;
  reset: () => void;
  progress: (m: Module) => { done: number; total: number };
}

const KEY = 'study';
const MAX_RECENT = 20;
const EMPTY: StudyState = { favorites: [], done: [], recent: [] };

/** Drop ids of files that no longer exist (e.g. removed from drive/). */
const clean = (s: Partial<StudyState>): StudyState => ({
  favorites: (s.favorites ?? []).filter(id => getFile(id)),
  done: (s.done ?? []).filter(id => getFile(id)),
  recent: (s.recent ?? []).filter(id => getFile(id)),
});

const StudyContext = createContext<StudyContextValue | null>(null);

export function StudyProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<StudyState>(() => clean(readJSON(KEY, EMPTY)));

  useEffect(() => writeJSON(KEY, state), [state]);

  // Keep several open tabs in sync.
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === storageKey(KEY)) setState(clean(readJSON(KEY, EMPTY)));
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const toggleIn = (list: string[], id: string) => (list.includes(id) ? list.filter(x => x !== id) : [...list, id]);

  const toggleFavorite = useCallback((id: string) => setState(s => ({ ...s, favorites: toggleIn(s.favorites, id) })), []);
  const toggleDone = useCallback((id: string) => setState(s => ({ ...s, done: toggleIn(s.done, id) })), []);
  const visit = useCallback(
    (id: string) =>
      setState(s => (s.recent[0] === id ? s : { ...s, recent: [id, ...s.recent.filter(x => x !== id)].slice(0, MAX_RECENT) })),
    [],
  );
  const reset = useCallback(() => setState(EMPTY), []);

  const value = useMemo<StudyContextValue>(() => {
    const fav = new Set(state.favorites);
    const done = new Set(state.done);
    return {
      ...state,
      isFavorite: id => fav.has(id),
      isDone: id => done.has(id),
      toggleFavorite,
      toggleDone,
      visit,
      reset,
      progress: m => ({ done: m.files.filter(f => done.has(f.id)).length, total: m.files.length }),
    };
  }, [state, toggleFavorite, toggleDone, visit, reset]);

  return <StudyContext.Provider value={value}>{children}</StudyContext.Provider>;
}

export function useStudy() {
  const ctx = useContext(StudyContext);
  if (!ctx) throw new Error('useStudy must be used inside <StudyProvider>');
  return ctx;
}
