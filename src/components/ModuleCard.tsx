import { Link } from 'react-router-dom';
import { Sparkles } from 'lucide-react';
import { CATEGORIES, currentFiles, filesByCategory, type Module } from '../data';
import { useStudy } from '../hooks/useStudy';
import { t } from '../i18n';
import { colorOf } from '../lib/colors';
import { ModuleIcon } from './ModuleIcon';
import { Card } from './ui/Card';
import { ProgressBar } from './ui/ProgressBar';

export function ModuleCard({ module }: { module: Module }) {
  const { progress } = useStudy();
  const { done, total } = progress(module);
  const c = colorOf(module.color);
  const byCat = filesByCategory(module);
  const counts = CATEGORIES.filter(cat => byCat[cat].length > 0);
  const fresh = currentFiles(module).length;

  return (
    <Card as="article" interactive className="group relative flex flex-col overflow-hidden p-5">
      <div className={`absolute inset-x-0 top-0 h-1 ${c.solid} opacity-70`} aria-hidden />
      <div className="flex items-start gap-3">
        <ModuleIcon module={module} />
        <div className="min-w-0">
          <h3 className="font-semibold leading-snug text-ink">
            <Link
              to={`/modules/${module.id}`}
              className="after:absolute after:inset-0 after:rounded-card focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-primary-500"
            >
              {module.name}
            </Link>
          </h3>
          {module.teacher && <p className="text-sm text-ink-muted">{module.teacher}</p>}
        </div>
      </div>

      <p className="mt-3 line-clamp-2 text-sm text-ink-muted">{module.description}</p>

      <ul className="mt-4 flex flex-wrap gap-1.5" aria-label={t.module.categories}>
        {fresh > 0 && (
          <li className="inline-flex items-center gap-1 rounded-md bg-primary-50 px-2 py-0.5 text-xs font-medium text-primary-700 ring-1 ring-primary-200 ring-inset dark:bg-primary-500/10 dark:text-primary-300 dark:ring-primary-500/30">
            <Sparkles className="size-3" aria-hidden />
            {t.home.newCount(fresh)}
          </li>
        )}
        {counts.map(cat => (
          <li key={cat} className="rounded-md bg-surface-muted px-2 py-0.5 text-xs text-ink-muted">
            {t.categories[cat]} <span className="font-semibold text-ink">{byCat[cat].length}</span>
          </li>
        ))}
      </ul>

      <div className="mt-auto pt-5">
        <div className="mb-1.5 flex justify-between text-xs text-ink-muted">
          <span>{t.module.files(total)}</span>
          <span className="tabular-nums">{t.module.progress(done, total)}</span>
        </div>
        <ProgressBar value={done} max={total} color={c.solid} label={`${module.name} : ${t.module.progress(done, total)}`} />
      </div>
    </Card>
  );
}
