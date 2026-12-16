import { ArrowLeft, Compass } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { t } from '../i18n';

export function NotFoundPage({ message }: { message?: string }) {
  useDocumentTitle(t.notFound.title);
  return (
    <div className="flex flex-col items-center py-16 text-center sm:py-24">
      <div className="mb-6 flex size-16 items-center justify-center rounded-3xl bg-primary-50 text-primary-600 dark:bg-primary-500/15 dark:text-primary-300">
        <Compass className="size-8" aria-hidden />
      </div>
      <p className="text-sm font-semibold text-primary-600 dark:text-primary-300">404</p>
      <h1 className="mt-2 text-2xl font-bold tracking-tight text-ink sm:text-3xl">{t.notFound.title}</h1>
      <p className="mt-3 max-w-md text-ink-muted">{message ?? t.notFound.text}</p>
      <Link to="/" className="btn-primary mt-8">
        <ArrowLeft className="size-4 rtl:-scale-x-100" aria-hidden />
        {t.notFound.back}
      </Link>
    </div>
  );
}
