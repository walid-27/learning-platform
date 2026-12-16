import { ArrowLeft, ArrowRight, BookOpenText, FolderOpen } from 'lucide-react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { FileList } from '../components/FileList';
import { ModuleIcon } from '../components/ModuleIcon';
import { Card } from '../components/ui/Card';
import { EmptyState } from '../components/ui/EmptyState';
import { ProgressBar } from '../components/ui/ProgressBar';
import { Tabs } from '../components/ui/Tabs';
import { CATEGORIES, filesByCategory, getModule, type Category, type Summary } from '../data';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useStudy } from '../hooks/useStudy';
import { t } from '../i18n';
import { colorOf } from '../lib/colors';
import { percent } from '../lib/format';
import { NotFoundPage } from './NotFoundPage';

function SummaryList({ summaries }: { summaries: Summary[] }) {
  return (
    <ul className="grid gap-3 sm:grid-cols-2">
      {summaries.map(s => (
        <li key={s.id}>
          <Link
            to={`/resume/${s.id}`}
            className="group flex h-full items-start gap-3 rounded-2xl border border-line bg-surface p-4 transition hover:border-primary-200 hover:shadow-soft dark:hover:border-primary-800"
          >
            <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary-50 text-primary-600 dark:bg-primary-500/10 dark:text-primary-300">
              <BookOpenText className="size-5" aria-hidden />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block font-medium leading-snug text-ink">{s.title}</span>
              <span className="mt-1 block text-xs text-ink-muted">{t.summary.minutes(s.minutes)}</span>
            </span>
            <ArrowRight className="mt-1 size-4 text-ink-faint transition group-hover:translate-x-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5" aria-hidden />
          </Link>
        </li>
      ))}
    </ul>
  );
}

const isCategory = (v: string | null): v is Category => !!v && (CATEGORIES as readonly string[]).includes(v);

export default function ModulePage() {
  const { moduleId } = useParams();
  const module = getModule(moduleId);
  const [params, setParams] = useSearchParams();
  const { progress } = useStudy();
  useDocumentTitle(module?.name);

  if (!module) return <NotFoundPage message={t.module.notFound} />;

  const { done, total } = progress(module);
  const byCat = filesByCategory(module);
  // "Autres" only appears when something landed there.
  const tabs = CATEGORIES.filter(c => c !== 'autres' || byCat.autres.length > 0);
  const requested = params.get('cat');
  const showSummaries = requested === 'resumes' && module.summaries.length > 0;
  const active: Category | 'resumes' = showSummaries ? 'resumes' : isCategory(requested) ? requested : (tabs.find(c => byCat[c].length > 0) ?? 'cours');
  const files = active === 'resumes' ? [] : byCat[active];
  // The summaries tab sits right after "Cours".
  const tabItems = tabs.flatMap(cat => {
    const item = { key: cat as Category | 'resumes', label: t.categories[cat], count: byCat[cat].length };
    return cat === 'cours' && module.summaries.length ? [item, { key: 'resumes' as const, label: t.summary.tab, count: module.summaries.length }] : [item];
  });
  const c = colorOf(module.color);

  return (
    <div>
      <Link to="/" className="btn-ghost -ms-3 mb-4">
        <ArrowLeft className="size-4 rtl:-scale-x-100" aria-hidden />
        {t.module.backToModules}
      </Link>

      <header className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
        <div className="flex gap-4">
          <ModuleIcon module={module} size="lg" />
          <div className="min-w-0">
            <h1 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">{module.name}</h1>
            {module.teacher && (
              <p className="mt-1 text-sm text-ink-muted">
                <span className="sr-only">{t.module.teacher} : </span>
                {module.teacher}
              </p>
            )}
            <p className="mt-3 max-w-2xl text-ink-muted">{module.description}</p>
          </div>
        </div>

        <Card className="w-full shrink-0 p-4 md:w-64">
          <div className="flex items-baseline justify-between">
            <span className="text-2xl font-bold text-ink tabular-nums">{percent(done, total)}%</span>
            <span className="text-xs text-ink-muted">{t.module.progress(done, total)}</span>
          </div>
          <ProgressBar className="mt-2" size="md" value={done} max={total} color={c.solid} label={t.module.progress(done, total)} />
        </Card>
      </header>

      <div className="mt-8">
        <Tabs
          idPrefix="cat"
          label={t.module.categories}
          value={active}
          onChange={cat => setParams({ cat }, { replace: true })}
          items={tabItems}
        />
        <div role="tabpanel" id="cat-panel" aria-labelledby={`cat-tab-${active}`} className="mt-5">
          <p className="mb-4 text-sm text-ink-muted">{active === 'resumes' ? t.summary.hint : t.categoryHints[active]}</p>
          {active === 'resumes' ? (
            <SummaryList summaries={module.summaries} />
          ) : files.length ? (
            <FileList files={files} label={t.categories[active]} splitByYear />
          ) : (
            <EmptyState icon={FolderOpen} title={t.empty[active]} />
          )}
        </div>
      </div>
    </div>
  );
}
