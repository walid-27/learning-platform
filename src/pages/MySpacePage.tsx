import { CircleCheck, Clock, Heart, RotateCcw } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FileList } from '../components/FileList';
import { ModuleIcon } from '../components/ModuleIcon';
import { SectionHeader } from '../components/SectionHeader';
import { Card } from '../components/ui/Card';
import { EmptyState } from '../components/ui/EmptyState';
import { ProgressBar } from '../components/ui/ProgressBar';
import { Tabs } from '../components/ui/Tabs';
import { getFile, modules, studyFiles, type CourseFile } from '../data';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useStudy } from '../hooks/useStudy';
import { t } from '../i18n';
import { colorOf } from '../lib/colors';
import { percent } from '../lib/format';

type ListKey = 'favorites' | 'done' | 'recent';

export default function MySpacePage() {
  useDocumentTitle(t.mySpace.title);
  const study = useStudy();
  const [tab, setTab] = useState<ListKey>('favorites');

  const toFiles = (ids: string[]) => ids.map(getFile).filter((f): f is CourseFile => f !== undefined);
  const lists: Record<ListKey, { label: string; files: CourseFile[]; empty: string; icon: typeof Heart }> = {
    favorites: { label: t.mySpace.favorites, files: toFiles(study.favorites), empty: t.mySpace.favoritesEmpty, icon: Heart },
    done: { label: t.mySpace.completed, files: toFiles(study.done), empty: t.mySpace.completedEmpty, icon: CircleCheck },
    recent: { label: t.mySpace.recent, files: toFiles(study.recent), empty: t.mySpace.recentEmpty, icon: Clock },
  };
  const current = lists[tab];

  const doneTotal = studyFiles.filter(f => study.isDone(f.id)).length;

  const reset = () => {
    if (window.confirm(t.mySpace.resetConfirm)) study.reset();
  };

  return (
    <div className="space-y-10">
      <header>
        <h1 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">{t.mySpace.title}</h1>
        <p className="mt-1 text-ink-muted">{t.mySpace.subtitle}</p>
      </header>

      {/* Progress */}
      <section aria-labelledby="progress-title" className="grid gap-4 lg:grid-cols-[280px_1fr]">
        <Card className="flex flex-col justify-center p-6">
          <h2 id="progress-title" className="text-sm font-medium text-ink-muted">
            {t.mySpace.overall}
          </h2>
          <p className="mt-1 text-4xl font-bold text-ink tabular-nums">{percent(doneTotal, studyFiles.length)}%</p>
          <ProgressBar className="mt-3" size="md" value={doneTotal} max={studyFiles.length} color="bg-accent-500" label={t.mySpace.overall} />
          <p className="mt-2 text-xs text-ink-muted">{t.module.progress(doneTotal, studyFiles.length)}</p>
        </Card>

        <Card className="p-4 sm:p-6">
          <h2 className="mb-4 text-sm font-medium text-ink-muted">{t.mySpace.progress}</h2>
          <ul className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
            {modules.map(m => {
              const { done, total } = study.progress(m);
              return (
                <li key={m.id} className="flex items-center gap-3">
                  <ModuleIcon module={m} size="sm" />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline justify-between gap-2 text-sm">
                      <Link to={`/modules/${m.id}`} dir="auto" className="truncate rtl:text-right font-medium text-ink hover:underline">
                        {m.name}
                      </Link>
                      <span className="shrink-0 text-xs text-ink-muted tabular-nums">
                        {done}/{total}
                      </span>
                    </div>
                    <ProgressBar className="mt-1.5" value={done} max={total} color={colorOf(m.color).solid} label={`${m.name} : ${t.module.progress(done, total)}`} />
                  </div>
                </li>
              );
            })}
          </ul>
        </Card>
      </section>

      {/* Lists */}
      <section aria-labelledby="lists-title">
        <SectionHeader id="lists-title" title={t.mySpace.files} />
        <Tabs
          idPrefix="me"
          label={t.mySpace.title}
          value={tab}
          onChange={setTab}
          items={(Object.keys(lists) as ListKey[]).map(k => ({ key: k, label: lists[k].label, count: lists[k].files.length }))}
        />
        <div role="tabpanel" id="me-panel" aria-labelledby={`me-tab-${tab}`} className="mt-5">
          {current.files.length ? <FileList files={current.files} showModule label={current.label} /> : <EmptyState icon={current.icon} title={current.empty} />}
        </div>
      </section>

      <footer className="flex flex-col gap-3 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-ink-muted">{t.mySpace.localNote}</p>
        <button type="button" onClick={reset} className="btn-secondary text-red-600 dark:text-red-400">
          <RotateCcw className="size-4" aria-hidden />
          {t.mySpace.reset}
        </button>
      </footer>
    </div>
  );
}
