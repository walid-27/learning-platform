import { ExternalLink } from 'lucide-react';
import { useState } from 'react';
import { t } from '../../i18n';
import { cn } from '../../lib/format';
import { Skeleton } from '../ui/Skeleton';

export function ImageViewer({ url, alt }: { url: string; alt: string }) {
  const [loaded, setLoaded] = useState(false);
  return (
    <figure className="overflow-hidden rounded-card border border-line bg-surface-muted">
      <div className="relative flex min-h-75 justify-center p-3 sm:p-6">
        {!loaded && <Skeleton className="absolute inset-6 rounded-lg bg-surface" />}
        <img
          src={url}
          alt={alt}
          onLoad={() => setLoaded(true)}
          className={cn('max-h-[75dvh] w-auto rounded-lg object-contain shadow-lift transition-opacity', loaded ? 'opacity-100' : 'opacity-0')}
        />
      </div>
      <figcaption className="flex justify-end border-t border-line bg-surface px-3 py-2">
        <a href={url} target="_blank" rel="noreferrer" className="btn-ghost">
          <ExternalLink className="size-4" aria-hidden />
          {t.viewer.openOriginal}
        </a>
      </figcaption>
    </figure>
  );
}
