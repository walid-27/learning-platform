import { useEffect } from 'react';
import { t } from '../i18n';

const BASE = `${t.appName} · ${t.appTagline}`;

export function useDocumentTitle(title?: string) {
  useEffect(() => {
    document.title = title ? `${title} · ${BASE}` : BASE;
  }, [title]);
}
