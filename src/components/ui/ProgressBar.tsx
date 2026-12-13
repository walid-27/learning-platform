import { cn, percent } from '../../lib/format';

interface ProgressBarProps {
  value: number;
  max: number;
  /** Tailwind bg-* class for the filled part */
  color?: string;
  label: string;
  size?: 'sm' | 'md';
  className?: string;
}

export function ProgressBar({ value, max, color = 'bg-primary-500', label, size = 'sm', className }: ProgressBarProps) {
  const pct = percent(value, max);
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={pct}
      aria-valuetext={`${pct} %`}
      className={cn('w-full overflow-hidden rounded-full bg-surface-muted', size === 'sm' ? 'h-1.5' : 'h-2.5', className)}
    >
      <div className={cn('h-full rounded-full transition-[width] duration-500 ease-out', color)} style={{ width: `${pct}%` }} />
    </div>
  );
}
