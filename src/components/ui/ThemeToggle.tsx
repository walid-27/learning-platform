import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../../hooks/useTheme';
import { t } from '../../i18n';
import { cn } from '../../lib/format';

export function ThemeToggle({ className, showLabel }: { className?: string; showLabel?: boolean }) {
  const { theme, toggle } = useTheme();
  const dark = theme === 'dark';
  const label = dark ? t.theme.toLight : t.theme.toDark;
  const Icon = dark ? Sun : Moon;

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      title={label}
      className={cn(showLabel ? 'btn-ghost w-full justify-start' : 'icon-btn', className)}
    >
      <Icon className="size-5" aria-hidden />
      {showLabel && <span>{label}</span>}
    </button>
  );
}
