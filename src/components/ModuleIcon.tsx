import type { Module } from '../data';
import { colorOf } from '../lib/colors';
import { cn } from '../lib/format';
import { moduleIcon } from '../lib/icons';

const sizes = {
  sm: 'size-8 rounded-lg [&>svg]:size-4',
  md: 'size-11 rounded-xl [&>svg]:size-5',
  lg: 'size-14 rounded-2xl [&>svg]:size-7',
};

export function ModuleIcon({ module, size = 'md', className }: { module: Module; size?: keyof typeof sizes; className?: string }) {
  const Icon = moduleIcon(module.icon);
  const c = colorOf(module.color);
  return (
    <span className={cn('inline-flex shrink-0 items-center justify-center', sizes[size], c.soft, c.text, className)}>
      <Icon aria-hidden />
    </span>
  );
}
