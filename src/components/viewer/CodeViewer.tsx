import { useEffect, useState } from 'react';
import { t } from '../../i18n';
import { Skeleton } from '../ui/Skeleton';

/** Shows source files (.lex, .java, …) as plain text with line numbers. */
export function CodeViewer({ url, fileName }: { url: string; fileName: string }) {
  const [text, setText] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setText(null);
    setFailed(false);
    fetch(url)
      .then(r => (r.ok ? r.arrayBuffer() : Promise.reject(new Error(String(r.status)))))
      .then(buf => {
        // Old course files are often Windows-1252, not UTF-8.
        let s = new TextDecoder('utf-8').decode(buf);
        if (s.includes('�')) s = new TextDecoder('windows-1252').decode(buf);
        if (!cancelled) setText(s.replace(/\r\n?/g, '\n'));
      })
      .catch(() => !cancelled && setFailed(true));
    return () => {
      cancelled = true;
    };
  }, [url]);

  if (failed) return <p className="rounded-card border border-line p-8 text-center text-ink-muted">{t.viewer.codeError}</p>;

  if (text === null)
    return (
      <div role="status" aria-label={t.common.loading} className="space-y-2 rounded-card border border-line bg-surface p-5">
        {Array.from({ length: 10 }, (_, i) => (
          <Skeleton key={i} className="h-3.5" />
        ))}
      </div>
    );

  const lines = text.split('\n');
  return (
    <figure dir="ltr" className="overflow-hidden rounded-card border border-line bg-surface">
      <figcaption className="border-b border-line bg-surface-muted px-4 py-2 font-mono text-xs text-ink-muted">{fileName}</figcaption>
      <div className="max-h-[75dvh] overflow-auto">
        <pre className="py-3 font-mono text-[13px] leading-6 text-ink">
          <code>
            {lines.map((line, i) => (
              <span key={i} className="flex hover:bg-surface-muted">
                <span aria-hidden className="w-12 shrink-0 pr-4 text-right text-ink-faint select-none">
                  {i + 1}
                </span>
                <span className="pr-4 whitespace-pre">{line || ' '}</span>
              </span>
            ))}
          </code>
        </pre>
      </div>
    </figure>
  );
}
