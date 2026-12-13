import { GraduationCap } from 'lucide-react';
import { Link } from 'react-router-dom';
import { t } from '../../i18n';
import { cn } from '../../lib/format';

export function Logo({ compact, className }: { compact?: boolean; className?: string }) {
  return (
    <Link to="/" className={cn('flex items-center gap-2.5 rounded-xl', className)} aria-label={`${t.appName} · ${t.appTagline}, ${t.nav.home}`}>
      <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-primary-600 text-white shadow-soft">
        <GraduationCap className="size-5" aria-hidden />
      </span>
      {!compact && (
        <span className="leading-tight">
          <span className="block font-semibold text-ink">{t.appName}</span>
          <span className="block text-xs text-ink-muted">{t.appTagline}</span>
        </span>
      )}
    </Link>
  );
}
