import { CornerDownRight, Download } from 'lucide-react';
import { Link } from 'react-router-dom';
import { fileUrl, getFile, getModule, type CourseFile } from '../data';
import { useStudy } from '../hooks/useStudy';
import { t } from '../i18n';
import { cn, formatSize } from '../lib/format';
import { FavoriteButton } from './FavoriteButton';
import { FileBadges } from './FileBadges';
import { FileTypeIcon } from './FileTypeIcon';

interface FileRowProps {
  file: CourseFile;
  /** Draw the row indented under the exercise it solves */
  nested?: boolean;
  /** Show the module name (search results, favorites) */
  showModule?: boolean;
  /** The solution is the next row, so no need for a "Voir le corrigé" link */
  solutionBelow?: boolean;
}

export function FileRow({ file, nested, showModule, solutionBelow }: FileRowProps) {
  const { isDone } = useStudy();
  const done = isDone(file.id);
  const module = showModule ? getModule(file.moduleId) : undefined;
  const solution = file.solutionIds.length ? getFile(file.solutionIds[0]) : undefined;

  return (
    <li className={cn('relative', nested && 'ps-6 sm:ps-10')}>
      {nested && <CornerDownRight className="absolute top-1/2 start-1 size-4 -translate-y-1/2 text-ink-faint sm:start-4 rtl:-scale-x-100" aria-hidden />}
      <div
        className={cn(
          'group relative flex items-center gap-3 rounded-2xl border border-line bg-surface p-3 transition hover:border-primary-200 hover:shadow-soft dark:hover:border-primary-800',
          done && 'bg-accent-50/40 dark:bg-accent-500/5',
        )}
      >
        <FileTypeIcon file={file} />

        <div className="min-w-0 flex-1">
          <Link
            to={`/view/${file.id}`}
            dir="auto"
            className="block truncate rtl:text-right font-medium text-ink after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-primary-500"
            title={file.title}
          >
            {file.heading}
            {file.subtitle && <span className="font-normal text-ink-muted"> · {file.subtitle}</span>}
          </Link>
          <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-ink-muted">
            {module && <span className="font-medium text-ink-muted">{module.name}</span>}
            {module && <span aria-hidden>·</span>}
            <span className="uppercase">{file.ext}</span>
            <span aria-hidden>·</span>
            <span>{formatSize(file.size)}</span>
            <FileBadges file={file} done={done} />
            {file.summaryId && (
              <Link to={`/resume/${file.summaryId}`} className="relative z-10 rounded font-medium text-primary-700 hover:underline dark:text-primary-300">
                {t.summary.read} →
              </Link>
            )}
            {solution && file.solution !== 'only' && !solutionBelow && (
              <Link
                to={`/view/${solution.id}`}
                className="relative z-10 rounded font-medium text-emerald-700 hover:underline dark:text-emerald-400"
              >
                {file.solutionIds.length > 1 ? t.file.seeSolutions(file.solutionIds.length) : t.file.seeSolution} →
              </Link>
            )}
          </div>
        </div>

        <div className="relative z-10 flex items-center gap-0.5">
          <FavoriteButton fileId={file.id} className="size-9" />
          <a
            href={fileUrl(file)}
            download={file.fileName}
            aria-label={t.file.downloadTitle(file.title)}
            title={t.file.download}
            className="icon-btn size-9"
          >
            <Download className="size-5" aria-hidden />
          </a>
          <Link to={`/view/${file.id}`} className="btn-secondary ms-1 hidden sm:inline-flex" aria-label={t.file.openTitle(file.title)}>
            {t.file.open}
          </Link>
        </div>
      </div>
    </li>
  );
}
