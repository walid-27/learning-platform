import { ArrowLeft, ArrowRight, BadgeCheck, BookOpenText, ChevronRight, CircleCheck, Download, ExternalLink } from 'lucide-react';
import { Suspense, lazy, useEffect, type ReactNode } from 'react';
import { Link, useParams } from 'react-router-dom';
import { FavoriteButton } from '../components/FavoriteButton';
import { FileBadges } from '../components/FileBadges';
import { CodeViewer } from '../components/viewer/CodeViewer';
import { DriveViewer } from '../components/viewer/DriveViewer';
import { DownloadCard } from '../components/viewer/DownloadCard';
import { ImageViewer } from '../components/viewer/ImageViewer';
import { Skeleton } from '../components/ui/Skeleton';
import { driveViewUrl, fileUrl, getFile, getModule, type CourseFile } from '../data';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useStudy } from '../hooks/useStudy';
import { t } from '../i18n';
import { cn } from '../lib/format';
import { NotFoundPage } from './NotFoundPage';

const PdfViewer = lazy(() => import('../components/viewer/PdfViewer'));

export default function ViewerPage() {
  const { fileId } = useParams();
  const file = getFile(fileId);
  const module = file ? getModule(file.moduleId) : undefined;
  const { visit, isDone, toggleDone } = useStudy();
  useDocumentTitle(file?.title);

  useEffect(() => {
    if (file) visit(file.id);
  }, [file, visit]);

  if (!file || !module) return <NotFoundPage message={t.viewer.notFound} />;

  const siblings = module.files;
  const index = siblings.findIndex(f => f.id === file.id);
  const prev = siblings[index - 1];
  const next = siblings[index + 1];
  const done = isDone(file.id);
  const url = fileUrl(file);
  const related = (file.solution === 'only' ? file.exerciseIds : file.solutionIds).map(getFile).filter(f => f !== undefined);
  const backTo = `/modules/${module.id}?cat=${file.category}`;
  const driveUrl = driveViewUrl(file);

  let body: ReactNode;
  // Files that live on Google Drive are shown with Google's own viewer.
  if (!file.hosted) body = <DriveViewer key={file.id} file={file} />;
  else switch (file.type) {
    case 'pdf':
      body = (
        <Suspense fallback={<Skeleton className="h-[75dvh] min-h-105 rounded-card" />}>
          <PdfViewer key={file.id} url={url} />
        </Suspense>
      );
      break;
    case 'image':
      body = <ImageViewer key={file.id} url={url} alt={file.title} />;
      break;
    case 'code':
      body = <CodeViewer url={url} fileName={file.fileName} />;
      break;
    default:
      body = <DownloadCard file={file} />;
  }

  return (
    <article>
      {/* Breadcrumb */}
      <nav aria-label={t.viewer.breadcrumb} className="mb-3 flex items-center gap-1 text-sm text-ink-muted">
        <Link to={`/modules/${module.id}`} dir="auto" className="truncate rtl:text-right rounded hover:text-ink hover:underline">
          {module.name}
        </Link>
        <ChevronRight className="size-4 shrink-0 rtl:-scale-x-100" aria-hidden />
        <Link to={backTo} className="rounded hover:text-ink hover:underline">
          {t.categories[file.category]}
        </Link>
      </nav>

      {/* Title + actions */}
      <header className="mb-5 flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div className="min-w-0">
          <h1 className="text-xl font-bold tracking-tight text-ink sm:text-2xl">{file.heading}</h1>
          {file.subtitle && <p className="mt-0.5 text-ink-muted">{file.subtitle}</p>}
          <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-ink-muted">
            <FileBadges file={file} done={done} />
            <span>{t.viewer.position(index + 1, siblings.length)}</span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => toggleDone(file.id)}
            aria-pressed={done}
            className={cn(
              'btn',
              done
                ? 'bg-accent-100 text-accent-700 ring-1 ring-accent-300 hover:bg-accent-50 dark:bg-accent-500/15 dark:text-accent-300 dark:ring-accent-500/30'
                : 'btn-primary',
            )}
          >
            <CircleCheck className={cn('size-4', done && 'fill-accent-400 text-white dark:text-accent-950')} aria-hidden />
            {done ? t.file.done : t.file.markDone}
          </button>
          <a href={url} download={file.fileName} className="btn-secondary">
            <Download className="size-4" aria-hidden />
            {t.file.download}
          </a>
          {driveUrl && (
            <a href={driveUrl} target="_blank" rel="noreferrer" className="btn-secondary" title={t.viewer.openInDriveHint}>
              <ExternalLink className="size-4" aria-hidden />
              {t.viewer.openInDrive}
            </a>
          )}
          <FavoriteButton fileId={file.id} className="border border-line" />
        </div>
      </header>

      {/* Chapter summary */}
      {file.summaryId && (
        <Link
          to={`/resume/${file.summaryId}`}
          className="mb-5 flex items-center gap-2 rounded-2xl border border-primary-200 bg-primary-50 px-4 py-3 text-sm font-medium text-primary-800 hover:border-primary-400 dark:border-primary-500/20 dark:bg-primary-500/5 dark:text-primary-200"
        >
          <BookOpenText className="size-4" aria-hidden />
          {t.summary.readLong}
          <ArrowRight className="ms-auto size-4 rtl:-scale-x-100" aria-hidden />
        </Link>
      )}

      {/* Linked solutions / subject */}
      {related.length > 0 && (
        <div className="mb-5 flex flex-wrap items-center gap-2 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm dark:border-emerald-500/20 dark:bg-emerald-500/5">
          <BadgeCheck className="size-4 text-emerald-600 dark:text-emerald-400" aria-hidden />
          <span className="font-medium text-emerald-800 dark:text-emerald-300">{file.solution === 'only' ? t.file.seeSubject : t.file.seeSolution} :</span>
          {related.map(r => (
            <Link key={r.id} to={`/view/${r.id}`} className="rounded-lg bg-surface px-2.5 py-1 font-medium text-ink ring-1 ring-emerald-200 hover:ring-emerald-400 dark:ring-emerald-500/30">
              {r.title}
            </Link>
          ))}
        </div>
      )}

      {body}

      {file.type === 'pdf' && file.hosted && <p className="mt-2 hidden text-xs text-ink-faint lg:block">{t.viewer.keyboardHint}</p>}

      {/* Previous / next in the module */}
      <nav aria-label={t.viewer.position(index + 1, siblings.length)} className="mt-8 grid gap-3 sm:grid-cols-2">
        {prev ? <SiblingLink file={prev} direction="prev" /> : <span className="hidden sm:block" />}
        {next && <SiblingLink file={next} direction="next" highlight={done} />}
      </nav>
    </article>
  );
}

function SiblingLink({ file, direction, highlight }: { file: CourseFile; direction: 'prev' | 'next'; highlight?: boolean }) {
  const isNext = direction === 'next';
  return (
    <Link
      to={`/view/${file.id}`}
      className={cn(
        'card card-hover flex items-center gap-3 p-4',
        isNext && 'sm:flex-row-reverse sm:text-end',
        highlight && 'border-primary-300 ring-2 ring-primary-500/20 dark:border-primary-700',
      )}
    >
      <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-surface-muted text-ink-muted">
        {isNext ? <ArrowRight className="size-4 rtl:-scale-x-100" aria-hidden /> : <ArrowLeft className="size-4 rtl:-scale-x-100" aria-hidden />}
      </span>
      <span className="min-w-0">
        <span className="block text-xs text-ink-muted">{isNext ? (highlight ? t.viewer.nextUp : t.viewer.next) : t.viewer.previous}</span>
        <span dir="auto" className={cn('block truncate font-medium text-ink rtl:text-right', isNext && 'sm:text-right rtl:sm:text-left')}>{file.title}</span>
      </span>
    </Link>
  );
}

