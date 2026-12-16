import type { ModuleColor } from '../data/types';

/**
 * Soft per-module colors. Class names are written out in full so Tailwind
 * can find them at build time (no string concatenation).
 */
export interface ColorClasses {
  /** soft background for icon tiles */
  soft: string;
  /** text / icon color on the soft background */
  text: string;
  /** solid color for progress bars and dots */
  solid: string;
  /** thin top border accent on cards */
  border: string;
}

export const moduleColors: Record<ModuleColor, ColorClasses> = {
  violet: { soft: 'bg-violet-100 dark:bg-violet-500/15', text: 'text-violet-700 dark:text-violet-300', solid: 'bg-violet-500', border: 'border-t-violet-400' },
  sky: { soft: 'bg-sky-100 dark:bg-sky-500/15', text: 'text-sky-700 dark:text-sky-300', solid: 'bg-sky-500', border: 'border-t-sky-400' },
  emerald: { soft: 'bg-emerald-100 dark:bg-emerald-500/15', text: 'text-emerald-700 dark:text-emerald-300', solid: 'bg-emerald-500', border: 'border-t-emerald-400' },
  rose: { soft: 'bg-rose-100 dark:bg-rose-500/15', text: 'text-rose-700 dark:text-rose-300', solid: 'bg-rose-500', border: 'border-t-rose-400' },
  amber: { soft: 'bg-amber-100 dark:bg-amber-500/15', text: 'text-amber-700 dark:text-amber-300', solid: 'bg-amber-500', border: 'border-t-amber-400' },
  teal: { soft: 'bg-teal-100 dark:bg-teal-500/15', text: 'text-teal-700 dark:text-teal-300', solid: 'bg-teal-500', border: 'border-t-teal-400' },
  orange: { soft: 'bg-orange-100 dark:bg-orange-500/15', text: 'text-orange-700 dark:text-orange-300', solid: 'bg-orange-500', border: 'border-t-orange-400' },
  fuchsia: { soft: 'bg-fuchsia-100 dark:bg-fuchsia-500/15', text: 'text-fuchsia-700 dark:text-fuchsia-300', solid: 'bg-fuchsia-500', border: 'border-t-fuchsia-400' },
  slate: { soft: 'bg-neutral-100 dark:bg-neutral-500/15', text: 'text-neutral-700 dark:text-neutral-300', solid: 'bg-neutral-500', border: 'border-t-neutral-400' },
};

export const colorOf = (c: ModuleColor | undefined) => moduleColors[c ?? 'slate'] ?? moduleColors.slate;
