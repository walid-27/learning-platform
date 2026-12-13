import type { CourseFile } from '../data';
import { cn } from '../lib/format';
import { fileTypeIcons, fileTypeTone } from '../lib/icons';

export function FileTypeIcon({ file, className }: { file: CourseFile; className?: string }) {
  const Icon = fileTypeIcons[file.type];
  return (
    <span className={cn('inline-flex size-10 shrink-0 items-center justify-center rounded-xl', fileTypeTone[file.type], className)}>
      <Icon className="size-5" aria-hidden />
    </span>
  );
}
