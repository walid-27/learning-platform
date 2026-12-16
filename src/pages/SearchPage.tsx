import Fuse from 'fuse.js';
import { Search, SearchX } from 'lucide-react';
import { useDeferredValue, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { useSearchParams } from 'react-router-dom';
import { FileList } from '../components/FileList';
import { EmptyState } from '../components/ui/EmptyState';
import { SearchBar } from '../components/ui/SearchBar';
import { CATEGORIES, allFiles, getModule, modules, type CourseFile } from '../data';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { t } from '../i18n';

interface Doc {
  file: CourseFile;
  title: string;
  subtitle: string;
  module: string;
  category: string;
  folder: string;
}

const docs: Doc[] = allFiles.map(f => ({
  file: f,
  title: f.title,
  subtitle: f.subtitle ?? '',
  module: getModule(f.moduleId)?.name ?? '',
  category: t.categories[f.category],
  folder: f.folder,
}));

const fuse = new Fuse(docs, {
  keys: [
    { name: 'title', weight: 3 },
    { name: 'subtitle', weight: 2 },
    { name: 'module', weight: 1.5 },
    { name: 'category', weight: 1 },
    { name: 'folder', weight: 0.5 },
  ],
  threshold: 0.3,
  ignoreLocation: true,
  ignoreDiacritics: true,
  includeScore: true,
});

/**
 * Every word of the query must match (in any field), so "compilation td" gives
 * the TD of Compilation. Numbers must match a whole number in the title, so
 * "série 3" doesn't also return everything from 2023.
 */
type Hits = Map<string, { file: CourseFile; score: number }>;

function matchToken(token: string): Hits {
  const hits: Hits = new Map();
  if (/^\d+$/.test(token)) {
    const re = new RegExp(`(^|\\D)${token}(\\D|$)`);
    for (const d of docs) if (re.test(d.title)) hits.set(d.file.id, { file: d.file, score: 0 });
  } else {
    for (const r of fuse.search(token)) hits.set(r.item.file.id, { file: r.item.file, score: r.score ?? 0 });
  }
  return hits;
}

function searchFiles(query: string): CourseFile[] {
  const tokens = query.trim().split(/\s+/).filter(Boolean);
  if (!tokens.length) return [];
  let acc: Hits = matchToken(tokens[0]);
  for (const token of tokens.slice(1)) {
    const hits = matchToken(token);
    const next: Hits = new Map();
    acc.forEach((v, id) => {
      const h = hits.get(id);
      if (h) next.set(id, { file: v.file, score: v.score + h.score });
    });
    acc = next;
  }
  return [...acc.values()].sort((x, y) => x.score - y.score).map(v => v.file);
}

const SUGGESTIONS = ['Examen 2024/2025', 'Série 3', 'Sémaphores', 'Diagramme', 'Analyse Syntaxique', 'Rattrapage'];

export default function SearchPage() {
  const [params, setParams] = useSearchParams();
  const urlQ = params.get('q') ?? '';
  // The box keeps its own text: the URL is updated after it, so fast typing or a paste never loses characters.
  const [q, setQ] = useState(urlQ);
  const lastWritten = useRef(urlQ);
  useEffect(() => {
    // The URL changed from outside (link, back button): show that query.
    if (urlQ !== lastWritten.current) {
      lastWritten.current = urlQ;
      setQ(urlQ);
    }
  }, [urlQ]);
  const deferredQ = useDeferredValue(q);
  const moduleFilter = params.get('module') ?? '';
  const catFilter = params.get('cat') ?? '';
  useDocumentTitle(q ? `${t.search.title} : ${q}` : t.search.title);

  const update = (key: string, value: string) => {
    if (key === 'q') {
      setQ(value);
      lastWritten.current = value;
    }
    setParams(
      prev => {
        const next = new URLSearchParams(prev);
        if (value) next.set(key, value);
        else next.delete(key);
        return next;
      },
      { replace: true },
    );
  };

  const results = useMemo(() => {
    const base = deferredQ.trim() ? searchFiles(deferredQ) : moduleFilter || catFilter ? allFiles : [];
    return base.filter(f => (!moduleFilter || f.moduleId === moduleFilter) && (!catFilter || f.category === catFilter));
  }, [deferredQ, moduleFilter, catFilter]);

  const searching = Boolean(q.trim() || moduleFilter || catFilter);

  return (
    <div>
      <h1 className="mb-5 text-2xl font-bold tracking-tight text-ink sm:text-3xl">{t.search.title}</h1>

      <SearchBar size="lg" value={q} onChange={v => update('q', v)} autoFocus={!q} />

      <fieldset className="mt-4 flex flex-col gap-3 sm:flex-row">
        <legend className="sr-only">{t.search.filters}</legend>
        <Select label={t.search.module} value={moduleFilter} onChange={v => update('module', v)}>
          <option value="">{t.search.allModules}</option>
          {modules.map(m => (
            <option key={m.id} value={m.id}>
              {m.name}
            </option>
          ))}
        </Select>
        <Select label={t.search.category} value={catFilter} onChange={v => update('cat', v)}>
          <option value="">{t.search.allCategories}</option>
          {CATEGORIES.map(c => (
            <option key={c} value={c}>
              {t.categories[c]}
            </option>
          ))}
        </Select>
      </fieldset>

      <section aria-live="polite" className="mt-8">
        {!searching ? (
          <EmptyState
            icon={Search}
            title={t.search.startTitle}
            text={t.search.startHint}
            action={
              <div>
                <p className="mb-2 text-xs font-medium tracking-wide text-ink-faint uppercase">{t.search.suggestions}</p>
                <div className="flex flex-wrap justify-center gap-2">
                  {SUGGESTIONS.map(s => (
                    <button key={s} type="button" onClick={() => update('q', s)} className="btn-secondary px-3 py-1.5">
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            }
          />
        ) : results.length === 0 ? (
          <EmptyState icon={SearchX} title={t.search.noResults} text={t.search.noResultsHint} />
        ) : (
          <>
            <p className="mb-3 text-sm font-medium text-ink-muted">{t.search.results(results.length)}</p>
            <FileList files={results} showModule label={t.search.results(results.length)} />
          </>
        )}
      </section>
    </div>
  );
}

function Select({ label, value, onChange, children }: { label: string; value: string; onChange: (v: string) => void; children: ReactNode }) {
  return (
    <label className="flex flex-1 flex-col gap-1 text-xs font-medium text-ink-muted sm:max-w-xs">
      {label}
      <select
        value={value}
        onChange={e => onChange(e.target.value)}
        className="h-11 rounded-xl border border-line bg-surface px-3 text-sm text-ink shadow-soft focus:border-primary-400 focus:ring-4 focus:ring-primary-500/15 focus:outline-none"
      >
        {children}
      </select>
    </label>
  );
}
