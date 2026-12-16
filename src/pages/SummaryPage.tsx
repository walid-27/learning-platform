import { ArrowLeft, ArrowRight, BookOpenText, ChevronRight, Clock, FileText } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Markdown } from '../components/Markdown';
import { ModuleIcon } from '../components/ModuleIcon';
import { Skeleton } from '../components/ui/Skeleton';
import { getFile, getModule, getSummary, loadSummaryText } from '../data';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { t } from '../i18n';
import { NotFoundPage } from './NotFoundPage';

export default function SummaryPage() {
  const { summaryId } = useParams();
  const summary = getSummary(summaryId);
  const module = summary ? getModule(summary.moduleId) : undefined;
  const [text, setText] = useState<string>();
  useDocumentTitle(summary ? `${t.summary.short} · ${summary.title}` : undefined);

  useEffect(() => {
    setText(undefined);
    if (summary) loadSummaryText(summary.id).then(setText);
    window.scrollTo(0, 0);
  }, [summary]);

  if (!summary || !module) return <NotFoundPage message={t.summary.notFound} />;

  const chapter = getFile(summary.chapterId);
  const index = module.summaries.findIndex(s => s.id === summary.id);
  const prev = module.summaries[index - 1];
  const next = module.summaries[index + 1];

  return (
    <article className="mx-auto max-w-3xl">
      <nav aria-label={t.viewer.breadcrumb} className="mb-4 flex items-center gap-1 text-sm text-ink-muted">
        <Link to={`/modules/${module.id}`} dir="auto" className="truncate rtl:text-right rounded hover:text-ink hover:underline">
          {module.name}
        </Link>
        <ChevronRight className="size-4 shrink-0 rtl:-scale-x-100" aria-hidden />
        <Link to={`/modules/${module.id}?cat=resumes`} className="rounded hover:text-ink hover:underline">
          {t.summary.tab}
        </Link>
      </nav>

      <header className="flex gap-4">
        <ModuleIcon module={module} size="lg" />
        <div className="min-w-0">
          <p className="flex items-center gap-1.5 text-sm font-semibold text-primary-600 dark:text-primary-300">
            <BookOpenText className="size-4" aria-hidden />
            {t.summary.kicker}
          </p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-ink sm:text-3xl">{summary.title}</h1>
          <p className="mt-2 flex items-center gap-1.5 text-sm text-ink-muted">
            <Clock className="size-4" aria-hidden />
            {t.summary.minutes(summary.minutes)}
          </p>
        </div>
      </header>

      {chapter && (
        <Link
          to={`/view/${chapter.id}`}
          className="mt-6 flex items-center gap-3 rounded-2xl border border-line bg-surface p-3 text-sm transition hover:border-primary-200 hover:shadow-soft"
        >
          <FileText className="size-5 shrink-0 text-primary-600 dark:text-primary-300" aria-hidden />
          <span className="min-w-0 flex-1">
            <span className="text-ink-muted">{t.summary.fromChapter} </span>
            <span className="font-medium text-ink">{chapter.title}</span>
          </span>
          <ArrowRight className="size-4 text-ink-faint rtl:-scale-x-100" aria-hidden />
        </Link>
      )}

      <div className="mt-8" dir="ltr" lang="fr">
        {text === undefined ? (
          <div className="space-y-3">
            <Skeleton className="h-6 w-1/2" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-11/12" />
            <Skeleton className="h-4 w-4/5" />
          </div>
        ) : (
          <Markdown text={text} />
        )}
      </div>

      <p className="mt-10 rounded-xl bg-surface-muted px-4 py-3 text-xs text-ink-muted">{t.summary.disclaimer}</p>

      <nav aria-label={t.summary.tab} className="mt-6 grid gap-3 sm:grid-cols-2">
        {prev ? (
          <Link to={`/resume/${prev.id}`} className="card card-hover flex items-center gap-3 p-4">
            <ArrowLeft className="size-4 shrink-0 text-ink-muted rtl:-scale-x-100" aria-hidden />
            <span className="min-w-0">
              <span className="block text-xs text-ink-muted">{t.viewer.previous}</span>
              <span dir="auto" className="block truncate rtl:text-right font-medium text-ink">{prev.title}</span>
            </span>
          </Link>
        ) : (
          <span className="hidden sm:block" />
        )}
        {next && (
          <Link to={`/resume/${next.id}`} className="card card-hover flex items-center gap-3 p-4 sm:flex-row-reverse sm:text-end">
            <ArrowRight className="size-4 shrink-0 text-ink-muted rtl:-scale-x-100" aria-hidden />
            <span className="min-w-0">
              <span className="block text-xs text-ink-muted">{t.viewer.next}</span>
              <span dir="auto" className="block truncate font-medium text-ink rtl:text-right sm:text-right rtl:sm:text-left">{next.title}</span>
            </span>
          </Link>
        )}
      </nav>
    </article>
  );
}
