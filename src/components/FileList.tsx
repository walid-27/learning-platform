import { currentYear, type CourseFile } from '../data';
import { t } from '../i18n';
import { FileRow } from './FileRow';

interface FileListProps {
  files: CourseFile[];
  showModule?: boolean;
  label?: string;
  /** Show this year's documents and older ones under two headings (when both exist) */
  splitByYear?: boolean;
}

export function FileList({ splitByYear, ...props }: FileListProps) {
  const fresh = props.files.filter(f => f.current);
  if (!splitByYear || !currentYear || !fresh.length || fresh.length === props.files.length) return <Rows {...props} />;
  const older = props.files.filter(f => !f.current);
  return (
    <div className="space-y-8">
      <section aria-labelledby="year-current">
        <h3 id="year-current" className="mb-3 text-sm font-semibold text-primary-700 dark:text-primary-300">
          {t.module.thisYear(currentYear)}
        </h3>
        <Rows {...props} files={fresh} />
      </section>
      <section aria-labelledby="year-previous">
        <h3 id="year-previous" className="text-sm font-semibold text-ink">
          {t.module.previousYears}
        </h3>
        <p className="mb-3 text-xs text-ink-muted">{t.module.previousYearsHint}</p>
        <Rows {...props} files={older} />
      </section>
    </div>
  );
}

/**
 * A list of files. Solutions that directly follow the exercise they solve are
 * drawn indented under it, so "Série 3" and its corrigé read as one unit.
 */
function Rows({ files, showModule, label }: Omit<FileListProps, 'splitByYear'>) {
  return (
    <ul className="space-y-2" aria-label={label}>
      {files.map((f, i) => {
        let nested = false;
        if (f.solution === 'only') {
          // walk back over the previous solutions to find the subject row
          for (let j = i - 1; j >= 0; j--) {
            if (files[j].solution !== 'only') {
              nested = f.exerciseIds.includes(files[j].id);
              break;
            }
          }
        }
        const next = files[i + 1];
        const solutionBelow = !!next && f.solutionIds.includes(next.id);
        return <FileRow key={f.id} file={f} nested={nested} showModule={showModule} solutionBelow={solutionBelow} />;
      })}
    </ul>
  );
}
