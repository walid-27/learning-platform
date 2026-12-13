import { BadgeCheck, CircleCheck, Sparkles } from 'lucide-react';
import type { CourseFile } from '../data';
import { t } from '../i18n';
import { Badge } from './ui/Badge';

export function FileBadges({ file, done }: { file: CourseFile; done?: boolean }) {
  return (
    <>
      {done && (
        <Badge tone="accent" icon={<CircleCheck className="size-3" aria-hidden />}>
          {t.file.done}
        </Badge>
      )}
      {file.solution === 'only' && (
        <Badge tone="success" icon={<BadgeCheck className="size-3" aria-hidden />}>
          {t.file.solution}
        </Badge>
      )}
      {file.solution === 'included' && (
        <Badge tone="success" icon={<BadgeCheck className="size-3" aria-hidden />}>
          {t.file.solutionIncluded}
        </Badge>
      )}
      {file.year &&
        (file.current ? (
          <Badge tone="primary" icon={<Sparkles className="size-3" aria-hidden />}>
            <span className="sr-only">{t.file.newThisYear} : </span>
            {file.year}
          </Badge>
        ) : (
          <Badge>{file.year}</Badge>
        ))}
      {file.groups && <Badge>{file.groups}</Badge>}
    </>
  );
}
