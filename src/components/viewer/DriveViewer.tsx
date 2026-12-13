import { ExternalLink } from 'lucide-react';
import { useState } from 'react';
import { driveViewUrl, drivePreviewUrl, type CourseFile } from '../../data';
import { t } from '../../i18n';
import { cn } from '../../lib/format';
import { Skeleton } from '../ui/Skeleton';

/** Shows a file from the public Google Drive folder with Google's own viewer. */
export function DriveViewer({ file }: { file: CourseFile }) {
  const [loaded, setLoaded] = useState(false);
  return (
    <figure className="overflow-hidden rounded-card border border-line bg-surface">
      <div className="relative h-[78dvh] min-h-105">
        {!loaded && (
          <div className="absolute inset-0 flex flex-col gap-3 p-6" aria-live="polite">
            <span className="text-sm text-ink-muted">{t.viewer.driveLoading}</span>
            <Skeleton className="flex-1 rounded-lg" />
          </div>
        )}
        <iframe
          src={drivePreviewUrl(file)}
          title={file.title}
          allow="autoplay; fullscreen"
          allowFullScreen
          onLoad={() => setLoaded(true)}
          className={cn('size-full border-0 bg-white transition-opacity', loaded ? 'opacity-100' : 'opacity-0')}
        />
      </div>
      <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-line px-3 py-2 text-xs text-ink-muted">
        <span>{t.viewer.driveFallback}</span>
        <a href={driveViewUrl(file)} target="_blank" rel="noreferrer" className="btn-ghost">
          <ExternalLink className="size-4" aria-hidden />
          {t.viewer.openInDrive}
        </a>
      </figcaption>
    </figure>
  );
}
