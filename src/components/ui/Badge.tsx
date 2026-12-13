import type { ReactNode } from 'react';
import { cn } from '../../lib/format';

type Tone = 'neutral' | 'primary' | 'success' | 'accent' | 'danger';

const tones: Record<Tone, string> = {
  neutral: 'bg-surface-muted text-ink-muted ring-line',
  primary: 'bg-primary-50 text-primary-700 ring-primary-200 dark:bg-primary-500/10 dark:text-primary-300 dark:ring-primary-500/30',
  success: 'bg-emerald-50 text-emerald-700 ring-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-300 dark:ring-emerald-500/30',
  accent: 'bg-accent-50 text-accent-700 ring-accent-300/60 dark:bg-accent-500/10 dark:text-accent-300 dark:ring-accent-500/30',
  danger: 'bg-red-50 text-red-700 ring-red-200 dark:bg-red-500/10 dark:text-red-300 dark:ring-red-500/30',
};

export function Badge({ tone = 'neutral', icon, children, className }: { tone?: Tone; icon?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <span className={cn('inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-xs font-medium ring-1 ring-inset', tones[tone], className)}>
      {icon}
      {children}
    </span>
  );
}
