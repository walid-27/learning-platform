import { otherLocale, setLocale, t } from '../../i18n';
import { cn } from '../../lib/format';

/** Switches between French and Arabic. Shows the other language (FR or ع). */
export function LanguageToggle({ className }: { className?: string }) {
  return (
    <button
      type="button"
      onClick={() => setLocale(otherLocale)}
      aria-label={t.language.switchLabel}
      title={t.language.switchLabel}
      lang={otherLocale}
      className={cn('icon-btn text-sm font-semibold', className)}
    >
      {t.language.switchShort}
    </button>
  );
}
