import { Fragment, type ReactNode } from 'react';
import { cn } from '../lib/format';

/**
 * A small Markdown renderer for the chapter summaries (no dependency, no raw HTML).
 * Supports: ## / ### headings, paragraphs, - and 1. lists (one nested level),
 * **bold**, *italic*, `code`, ``` code blocks, | tables |, and "> " notes
 * (a note starting with "**À retenir**" or "**Attention**" gets its own color).
 */
export function Markdown({ text, className }: { text: string; className?: string }) {
  return <div className={cn('space-y-4 leading-relaxed text-ink', className)}>{blocks(text)}</div>;
}

function inline(s: string): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /(`[^`]+`|\*\*[^*]+\*\*|\*[^*\s][^*]*\*)/g;
  let last = 0;
  let k = 0;
  for (const m of s.matchAll(re)) {
    if (m.index > last) out.push(s.slice(last, m.index));
    const tok = m[0];
    if (tok.startsWith('`')) out.push(<code key={k++} className="rounded bg-surface-muted px-1.5 py-0.5 font-mono text-[0.9em] text-primary-700 dark:text-primary-300">{tok.slice(1, -1)}</code>);
    else if (tok.startsWith('**')) out.push(<strong key={k++} className="font-semibold text-ink">{tok.slice(2, -2)}</strong>);
    else out.push(<em key={k++}>{tok.slice(1, -1)}</em>);
    last = m.index + tok.length;
  }
  if (last < s.length) out.push(s.slice(last));
  return out;
}

type Item = { text: string; children: string[] };

function list(lines: string[], ordered: boolean, key: number) {
  const items: Item[] = [];
  for (const l of lines) {
    if (/^\s{2,}([-*]|\d+\.)\s/.test(l) && items.length) items[items.length - 1].children.push(l.trim().replace(/^([-*]|\d+\.)\s+/, ''));
    else items.push({ text: l.trim().replace(/^([-*]|\d+\.)\s+/, ''), children: [] });
  }
  const Tag = ordered ? 'ol' : 'ul';
  return (
    <Tag key={key} className={cn('space-y-1.5 ps-5', ordered ? 'list-decimal' : 'list-disc', 'marker:text-primary-500')}>
      {items.map((it, i) => (
        <li key={i} className="ps-1">
          {inline(it.text)}
          {it.children.length > 0 && (
            <ul className="mt-1.5 list-[circle] space-y-1 ps-5 text-ink-muted marker:text-ink-faint">
              {it.children.map((c, j) => (
                <li key={j}>{inline(c)}</li>
              ))}
            </ul>
          )}
        </li>
      ))}
    </Tag>
  );
}

function table(lines: string[], key: number) {
  // drop the "|---|---|" separator line
  const rows = lines.filter(l => !/^\|[\s:|-]+\|$/.test(l.trim()));
  // Split on "|", except inside `code` or when escaped as "\|" (e.g. `|r| ≤ 1`, `P(A | B)`).
  const cells = (l: string) => {
    const out: string[] = [];
    let cur = '', code = false;
    const s = l.trim().replace(/^\||\|$/g, '');
    for (let i = 0; i < s.length; i++) {
      const ch = s[i];
      if (ch === '\\' && s[i + 1] === '|') { cur += '|'; i++; continue; }
      if (ch === '`') code = !code;
      if (ch === '|' && !code) { out.push(cur.trim()); cur = ''; continue; }
      cur += ch;
    }
    out.push(cur.trim());
    return out;
  };
  const [head, ...body] = rows.map(cells);
  return (
    <div key={key} className="overflow-x-auto rounded-xl border border-line">
      <table className="w-full text-start text-sm">
        <thead className="bg-surface-muted text-ink">
          <tr>
            {head.map((c, i) => (
              <th key={i} className="px-3 py-2 font-semibold">{inline(c)}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {body.map((r, i) => (
            <tr key={i} className="border-t border-line align-top">
              {r.map((c, j) => (
                <td key={j} className="px-3 py-2 text-ink-muted">{inline(c)}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function blocks(text: string): ReactNode[] {
  const lines = text.replace(/\r\n/g, '\n').split('\n');
  const out: ReactNode[] = [];
  let i = 0;
  let k = 0;
  const take = (test: (l: string) => boolean) => {
    const acc: string[] = [];
    while (i < lines.length && test(lines[i])) acc.push(lines[i++]);
    return acc;
  };
  while (i < lines.length) {
    const l = lines[i];
    if (!l.trim()) { i++; continue; }
    if (l.startsWith('```')) {
      i++;
      const code = take(x => !x.startsWith('```'));
      i++;
      out.push(<pre key={k++} className="overflow-x-auto rounded-xl border border-line bg-surface-muted p-4 font-mono text-sm leading-snug text-ink">{code.join('\n')}</pre>);
    } else if (/^#{2,4}\s/.test(l)) {
      i++;
      const level = l.match(/^#+/)![0].length;
      const content = inline(l.replace(/^#+\s*/, ''));
      out.push(
        level === 2 ? (
          <h2 key={k++} className="border-b border-line pt-4 pb-2 text-xl font-bold tracking-tight text-ink">{content}</h2>
        ) : (
          <h3 key={k++} className="pt-2 text-base font-semibold text-primary-700 dark:text-primary-300">{content}</h3>
        ),
      );
    } else if (/^>\s?/.test(l)) {
      const quote = take(x => /^>\s?/.test(x)).map(x => x.replace(/^>\s?/, ''));
      const warn = /^\*\*attention/i.test(quote[0] ?? '');
      out.push(
        <aside
          key={k++}
          className={cn(
            'space-y-1 rounded-xl border-s-4 px-4 py-3 text-sm',
            warn ? 'border-amber-400 bg-amber-50 dark:bg-amber-500/10' : 'border-primary-500 bg-primary-50 dark:bg-primary-500/10',
          )}
        >
          {quote.map((q, j) => (q.trim() ? <p key={j}>{inline(q)}</p> : <Fragment key={j} />))}
        </aside>,
      );
    } else if (/^\|/.test(l.trim())) {
      out.push(table(take(x => /^\|/.test(x.trim())), k++));
    } else if (/^([-*])\s/.test(l)) {
      out.push(list(take(x => /^(\s{2,})?([-*]|\d+\.)\s/.test(x)), false, k++));
    } else if (/^\d+\.\s/.test(l)) {
      out.push(list(take(x => /^(\s{2,})?([-*]|\d+\.)\s/.test(x)), true, k++));
    } else {
      const para = take(x => !!x.trim() && !/^(#{2,4}\s|>|```|[-*]\s|\d+\.\s|\|)/.test(x));
      out.push(<p key={k++} className="text-ink-muted">{inline(para.join(' '))}</p>);
    }
  }
  return out;
}
