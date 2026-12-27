import { ArrowRight, Calculator, Lightbulb, Send, Sparkles, Users } from 'lucide-react';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ModuleCard } from '../components/ModuleCard';
import { RecentCard } from '../components/RecentCard';
import { SectionHeader } from '../components/SectionHeader';
import { SearchBar } from '../components/ui/SearchBar';
import { ModuleIcon } from '../components/ModuleIcon';
import { CATEGORIES, currentFiles, currentYear, getFile, modules, studyFiles } from '../data';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useStudy } from '../hooks/useStudy';
import { TELEGRAM_CHANNEL_URL, TELEGRAM_URL } from '../config';
import { t } from '../i18n';

export function HomePage() {
  useDocumentTitle();
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const { recent, done } = useStudy();
  const recentFiles = recent.slice(0, 4).map(getFile).filter(f => f !== undefined);
  const doneCount = studyFiles.filter(f => done.includes(f.id)).length;

  // Modules that received this year's documents, with the tab to open first.
  const fresh = modules
    .map(m => {
      const files = currentFiles(m);
      return { module: m, count: files.length, cat: CATEGORIES.find(c => files.some(f => f.category === c)) };
    })
    .filter(x => x.count > 0);
  const freshTotal = fresh.reduce((n, x) => n + x.count, 0);

  const stats = [
    { value: modules.length, label: t.home.statModules },
    { value: studyFiles.length, label: t.home.statFiles },
    ...(freshTotal ? [{ value: freshTotal, label: t.home.statNew }] : []),
    { value: doneCount, label: t.home.statDone },
  ];

  return (
    <div className="space-y-12">
      {/* Telegram banner + hero, kept close together */}
      <div className="space-y-4">
        {/* Telegram: the bot and channel links are in src/config.ts */}
        <aside className="flex flex-col gap-3 rounded-2xl border border-sky-200 bg-sky-50 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-5 dark:border-sky-500/30 dark:bg-sky-500/10">
          <p className="text-sm font-medium text-sky-900 dark:text-sky-100">{t.home.shareText}</p>
          <div className="flex shrink-0 flex-wrap gap-2">
            <a href={TELEGRAM_URL} target="_blank" rel="noreferrer" className="btn bg-sky-600 text-white hover:bg-sky-700">
              <Send className="size-4 rtl:-scale-x-100" aria-hidden />
              {t.home.shareButton}
            </a>
            <a
              href={TELEGRAM_CHANNEL_URL}
              target="_blank"
              rel="noreferrer"
              className="btn border border-sky-300 text-sky-800 hover:bg-sky-100 dark:border-sky-500/40 dark:text-sky-100 dark:hover:bg-sky-500/20"
            >
              <Users className="size-4" aria-hidden />
              {t.home.channelButton}
            </a>
          </div>
        </aside>

        {/* Hero */}
        <section
          aria-labelledby="hero-title"
          className="relative overflow-hidden rounded-3xl border border-line bg-surface px-5 py-8 shadow-soft sm:px-10 sm:py-12"
        >
          <div aria-hidden className="pointer-events-none absolute -top-24 -end-20 size-72 rounded-full bg-primary-400/20 blur-3xl dark:bg-primary-500/20" />
          <div aria-hidden className="pointer-events-none absolute -bottom-28 -start-16 size-64 rounded-full bg-accent-300/25 blur-3xl dark:bg-accent-500/10" />

          <div className="relative max-w-2xl">
            <p className="text-sm font-semibold text-primary-600 dark:text-primary-300">{t.home.kicker}</p>
            <h1 id="hero-title" className="mt-2 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              {t.home.title}
            </h1>
            <p className="mt-3 text-base text-ink-muted sm:text-lg">{t.home.subtitle}</p>

            <SearchBar
              className="mt-7"
              size="lg"
              value={query}
              onChange={setQuery}
              placeholder={t.home.searchPlaceholder}
              onSubmit={q => navigate(q.trim() ? `/search?q=${encodeURIComponent(q.trim())}` : '/search')}
            />

            <ul className="mt-7 flex flex-wrap gap-x-8 gap-y-3">
              {stats.map(s => (
                <li key={s.label} className="flex items-baseline gap-1.5">
                  <span className="text-2xl font-bold text-ink tabular-nums">{s.value}</span>
                  <span className="text-sm text-ink-muted">{s.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>

      {/* Recently viewed */}
      {recentFiles.length > 0 && (
        <section aria-labelledby="recent-title">
          <SectionHeader
            id="recent-title"
            title={t.home.continue}
            action={
              <Link to="/me" className="text-sm font-medium text-primary-600 hover:underline dark:text-primary-300">
                {t.common.seeAll}
              </Link>
            }
          />
          <div className="grid gap-3 sm:grid-cols-2">
            {recentFiles.map(f => (
              <RecentCard key={f.id} file={f} />
            ))}
          </div>
        </section>
      )}

      {/* This year's new documents */}
      {currentYear && fresh.length > 0 && (
        <section aria-labelledby="new-title">
          <SectionHeader id="new-title" title={t.home.newTitle(currentYear)} subtitle={t.home.newSubtitle} />
          <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {fresh.map(({ module, count, cat }) => (
              <li key={module.id}>
                <Link
                  to={`/modules/${module.id}?cat=${cat}`}
                  className="group flex items-center gap-3 rounded-2xl border border-line bg-surface p-3 transition hover:border-primary-200 hover:shadow-soft dark:hover:border-primary-800"
                >
                  <ModuleIcon module={module} />
                  <span className="min-w-0 flex-1">
                    <span dir="auto" className="block truncate rtl:text-right font-medium text-ink">{module.name}</span>
                    <span className="mt-0.5 inline-flex items-center gap-1 text-xs font-medium text-primary-700 dark:text-primary-300">
                      <Sparkles className="size-3" aria-hidden />
                      {t.home.newCount(count)}
                    </span>
                  </span>
                  <ArrowRight className="size-4 text-ink-faint transition group-hover:translate-x-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5 group-hover:text-primary-600" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Modules */}
      <section aria-labelledby="modules-title">
        <SectionHeader id="modules-title" title={t.home.modulesTitle} />
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {modules.map(m => (
            <ModuleCard key={m.id} module={m} />
          ))}
        </div>
      </section>

      <div className="grid gap-4 lg:grid-cols-2">
        {/* Semester average */}
        <Link
          to="/moyenne"
          className="group flex items-center gap-4 rounded-card border border-primary-200 bg-primary-50 p-5 transition hover:shadow-soft dark:border-primary-500/20 dark:bg-primary-500/5"
        >
          <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary-600 text-white">
            <Calculator className="size-5" aria-hidden />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block font-semibold text-ink">{t.average.title}</span>
            <span className="mt-0.5 block text-sm text-ink-muted">{t.average.homeHint}</span>
          </span>
          <ArrowRight className="size-4 text-ink-faint transition group-hover:translate-x-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5" aria-hidden />
        </Link>

        {/* Study tip */}
        <aside aria-labelledby="tip-title" className="h-fit rounded-card border border-accent-300/50 bg-accent-50 p-5 dark:border-accent-500/20 dark:bg-accent-500/5">
          <div className="flex items-center gap-2 text-accent-700 dark:text-accent-300">
            <Lightbulb className="size-5" aria-hidden />
            <h2 id="tip-title" className="font-semibold">
              {t.home.tipTitle}
            </h2>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-ink-muted">{t.home.tip}</p>
        </aside>
      </div>
    </div>
  );
}
