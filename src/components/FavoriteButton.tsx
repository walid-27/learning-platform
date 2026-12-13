import { Heart } from 'lucide-react';
import { useStudy } from '../hooks/useStudy';
import { t } from '../i18n';
import { cn } from '../lib/format';

export function FavoriteButton({ fileId, className }: { fileId: string; className?: string }) {
  const { isFavorite, toggleFavorite } = useStudy();
  const fav = isFavorite(fileId);
  const label = fav ? t.file.unfavorite : t.file.favorite;
  return (
    <button
      type="button"
      onClick={() => toggleFavorite(fileId)}
      aria-pressed={fav}
      aria-label={label}
      title={label}
      className={cn('icon-btn', fav && 'text-rose-500 hover:text-rose-600 dark:text-rose-400', className)}
    >
      <Heart className={cn('size-5 transition-transform', fav && 'scale-110 fill-current')} aria-hidden />
    </button>
  );
}
