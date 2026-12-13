import type { HTMLAttributes } from 'react';
import { cn } from '../../lib/format';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  interactive?: boolean;
  as?: 'div' | 'section' | 'article';
}

export function Card({ interactive, as: Tag = 'div', className, ...rest }: CardProps) {
  return <Tag className={cn('card', interactive && 'card-hover', className)} {...rest} />;
}
