import { Search, X } from 'lucide-react';
import { forwardRef, useId, type FormEvent } from 'react';
import { t } from '../../i18n';
import { cn } from '../../lib/format';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit?: (value: string) => void;
  placeholder?: string;
  size?: 'md' | 'lg';
  autoFocus?: boolean;
  className?: string;
}

export const SearchBar = forwardRef<HTMLInputElement, SearchBarProps>(function SearchBar(
  { value, onChange, onSubmit, placeholder = t.search.placeholder, size = 'md', autoFocus, className },
  ref,
) {
  const id = useId();
  const submit = (e: FormEvent) => {
    e.preventDefault();
    onSubmit?.(value);
  };

  return (
    <form role="search" onSubmit={submit} className={cn('relative', className)}>
      <label htmlFor={id} className="sr-only">
        {t.search.label}
      </label>
      <Search
        aria-hidden
        className={cn('pointer-events-none absolute top-1/2 -translate-y-1/2 text-ink-faint', size === 'lg' ? 'start-4 size-5' : 'start-3.5 size-4')}
      />
      <input
        ref={ref}
        id={id}
        type="search"
        autoComplete="off"
        enterKeyHint="search"
        autoFocus={autoFocus}
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        className={cn(
          'w-full rounded-2xl border border-line bg-surface text-ink shadow-soft transition placeholder:text-ink-faint',
          'focus:border-primary-400 focus:ring-4 focus:ring-primary-500/15 focus:outline-none',
          '[&::-webkit-search-cancel-button]:hidden',
          size === 'lg' ? 'h-14 pe-12 ps-12 text-base' : 'h-11 pe-10 ps-10 text-sm',
        )}
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange('')}
          aria-label={t.search.clear}
          className="absolute top-1/2 end-2 inline-flex size-8 -translate-y-1/2 items-center justify-center rounded-lg text-ink-faint hover:bg-surface-muted hover:text-ink"
        >
          <X className="size-4" aria-hidden />
        </button>
      )}
    </form>
  );
});
