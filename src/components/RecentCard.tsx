import { Link } from 'react-router-dom';
import { getModule, type CourseFile } from '../data';
import { t } from '../i18n';
import { FileTypeIcon } from './FileTypeIcon';

export function RecentCard({ file }: { file: CourseFile }) {
  const module = getModule(file.moduleId);
  return (
    <Link to={`/view/${file.id}`} className="card card-hover flex items-center gap-3 p-3" title={file.title}>
      <FileTypeIcon file={file} />
      <span className="min-w-0">
        <span dir="auto" className="block truncate rtl:text-right text-sm font-medium text-ink">
          {file.heading}
          {file.subtitle && <span className="font-normal text-ink-muted"> · {file.subtitle}</span>}
        </span>
        <span dir="auto" className="block truncate rtl:text-right text-xs text-ink-muted">
          {module?.name} · {t.categories[file.category]}
        </span>
      </span>
    </Link>
  );
}
