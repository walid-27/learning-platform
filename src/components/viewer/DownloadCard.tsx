import { Download } from 'lucide-react';
import { fileUrl, type CourseFile } from '../../data';
import { t } from '../../i18n';
import { formatSize } from '../../lib/format';
import { FileTypeIcon } from '../FileTypeIcon';

export function DownloadCard({ file, message = t.viewer.noPreview }: { file: CourseFile; message?: string }) {
  return (
    <div className="flex flex-col items-center rounded-card border border-dashed border-line bg-surface px-6 py-14 text-center">
      <FileTypeIcon file={file} className="size-14 rounded-2xl [&>svg]:size-7" />
      <p className="mt-4 font-semibold text-ink">{message}</p>
      <p className="mt-1 text-sm text-ink-muted">{t.viewer.noPreviewHint}</p>
      <a href={fileUrl(file)} download={file.fileName} className="btn-primary mt-6">
        <Download className="size-4" aria-hidden />
        {t.file.download} · {file.ext.toUpperCase()} · {formatSize(file.size)}
      </a>
    </div>
  );
}
