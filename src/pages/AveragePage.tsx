import { Calculator, CircleCheck, CircleX, RotateCcw, TriangleAlert } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ModuleIcon } from '../components/ModuleIcon';
import { getModule } from '../data';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { usePersistentState } from '../hooks/usePersistentState';
import { t } from '../i18n';
import { computeSemester, DEFAULT_EXAM_WEIGHT, PASS_MARK, type GradedModule, type Mark, type Marks } from '../lib/average';
import { cn } from '../lib/format';

const fmt = (n: number) => (Math.round(n * 100) / 100).toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const tone = (avg: number) => (avg >= PASS_MARK ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-600 dark:text-red-400');

/** Accepts "12", "12.5", "12,5". Returns undefined for an empty box or an invalid mark (not a number, < 0 or > 20). */
function parseMark(raw: string): number | undefined {
  const v = Number(raw.replace(',', '.'));
  if (raw.trim() === '' || Number.isNaN(v) || v < 0 || v > 20) return undefined;
  return v;
}

const isInvalid = (raw: string) => raw.trim() !== '' && parseMark(raw) === undefined;

export default function AveragePage() {
  useDocumentTitle(t.average.title);
  // Raw text of every box, kept as typed so "12," can be completed into "12,5".
  const [raw, setRaw] = usePersistentState<Record<string, string>>('average-s5', {});
  const [examPct, setExamPct] = usePersistentState<number>('average-s5-exam-weight', DEFAULT_EXAM_WEIGHT * 100);

  const marks: Marks = Object.fromEntries(Object.entries(raw).map(([k, v]) => [k, parseMark(v)]));
  const result = computeSemester(marks, examPct / 100);
  const filled = Object.values(marks).filter(v => v !== undefined).length;
  // Invalid marks are left out of the calculation (counted like an empty box) and flagged.
  const invalidCount = Object.values(raw).filter(isInvalid).length;

  const setMark = (key: string, value: string) => setRaw(prev => ({ ...prev, [key]: value }));

  return (
    <div className="space-y-6">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="flex items-center gap-2 text-sm font-semibold text-primary-600 dark:text-primary-300">
            <Calculator className="size-4" aria-hidden />
            {t.average.kicker}
          </div>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-ink sm:text-3xl">{t.average.title}</h1>
          <p className="mt-2 max-w-2xl text-ink-muted">{t.average.subtitle}</p>
        </div>
        <button type="button" className="btn-secondary self-start sm:self-auto" onClick={() => setRaw({})} disabled={!filled}>
          <RotateCcw className="size-4" aria-hidden />
          {t.average.reset}
        </button>
      </header>

      {/* Result */}
      <section
        aria-live="polite"
        className={cn(
          'flex flex-col gap-4 rounded-card border p-5 sm:flex-row sm:items-center sm:justify-between',
          result.validated
            ? 'border-emerald-200 bg-emerald-50 dark:border-emerald-500/20 dark:bg-emerald-500/5'
            : 'border-line bg-surface',
        )}
      >
        <div className="flex items-center gap-4">
          {result.validated ? (
            <CircleCheck className="size-10 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden />
          ) : (
            <CircleX className={cn('size-10 shrink-0', filled ? 'text-red-500' : 'text-ink-faint')} aria-hidden />
          )}
          <div>
            <p className="text-sm text-ink-muted">{t.average.semesterAverage}</p>
            <p className={cn('text-3xl font-bold tabular-nums', filled ? tone(result.average) : 'text-ink')}>
              {fmt(result.average)} <span className="text-base font-medium text-ink-muted">/ 20</span>
            </p>
          </div>
        </div>
        <div className="sm:text-end">
          <p className="font-semibold text-ink">{filled ? (result.validated ? t.average.validated : t.average.notValidated) : t.average.empty}</p>
          <p className="text-sm text-ink-muted">{t.average.credits(result.earned, result.credits)}</p>
        </div>
      </section>

      {invalidCount > 0 && (
        <p role="alert" className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-300">
          <TriangleAlert className="mt-0.5 size-4 shrink-0" aria-hidden />
          {t.average.invalidWarning(invalidCount)}
        </p>
      )}

      {/* Table: same layout as the official sheet */}
      <section aria-label={t.average.title} className="overflow-hidden rounded-card border border-line bg-surface">
        <div className="hidden grid-cols-[minmax(0,2.2fr)_4rem_4rem_minmax(0,3fr)_6rem_5rem] items-center gap-3 border-b border-line bg-surface-muted px-4 py-3 text-xs font-semibold text-ink-muted lg:grid">
          <span>{t.average.colModule}</span>
          <span className="text-center">{t.average.colCoef}</span>
          <span className="text-center">{t.average.colCredits}</span>
          <span className="text-center">{t.average.colMarks}</span>
          <span className="text-center">{t.average.colAverage}</span>
          <span className="text-center">{t.average.colEarned}</span>
        </div>

        {result.units.map(u => (
          <div key={u.unit.key}>
            {u.modules.map(({ module, average, earned }) => (
              <ModuleRow key={module.key} module={module} average={average} earned={earned} raw={raw} onChange={setMark} />
            ))}
            <SummaryRow label={u.unit.name} coef={u.coef} credits={u.credits} average={u.average} earned={u.earned} />
          </div>
        ))}
        <SummaryRow label={t.average.semester} coef={result.coef} credits={result.credits} average={result.average} earned={result.earned} strong />
      </section>

      {/* Rules */}
      <section className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-card border border-line bg-surface p-5">
          <h2 className="font-semibold text-ink">{t.average.howTitle}</h2>
          <ul className="mt-3 space-y-1.5 text-sm text-ink-muted">
            <li>• {t.average.ruleModule3(examPct)}</li>
            <li>• {t.average.ruleModule2(examPct)}</li>
            <li>• {t.average.ruleExamOnly}</li>
            <li>• {t.average.ruleUnit}</li>
            <li>• {t.average.ruleCredits}</li>
          </ul>
        </div>
        <div className="rounded-card border border-line bg-surface p-5">
          <label htmlFor="exam-weight" className="font-semibold text-ink">
            {t.average.weightTitle}
          </label>
          <p className="mt-1 text-sm text-ink-muted">{t.average.weightHint}</p>
          <div className="mt-4 flex items-center gap-3">
            <input
              id="exam-weight"
              type="range"
              min={50}
              max={70}
              step={5}
              value={examPct}
              onChange={e => setExamPct(Number(e.target.value))}
              className="w-full accent-primary-600"
            />
            <span className="shrink-0 text-end text-sm font-semibold whitespace-nowrap text-ink tabular-nums">
              {examPct}% / {100 - examPct}%
            </span>
          </div>
          <p className="mt-3 text-xs text-ink-faint">{t.average.localNote}</p>
        </div>
      </section>
    </div>
  );
}

function ModuleRow({
  module,
  average,
  earned,
  raw,
  onChange,
}: {
  module: GradedModule;
  average: number;
  earned: number;
  raw: Record<string, string>;
  onChange: (key: string, value: string) => void;
}) {
  const site = getModule(module.moduleId);
  const hasAny = module.marks.some(k => (raw[`${module.key}.${k}`] ?? '').trim() !== '');
  return (
    <div className="grid grid-cols-2 items-center gap-3 border-b border-line px-4 py-3 lg:grid-cols-[minmax(0,2.2fr)_4rem_4rem_minmax(0,3fr)_6rem_5rem]">
      <div className="col-span-2 flex min-w-0 items-center gap-3 lg:col-span-1">
        {site && <ModuleIcon module={site} size="sm" />}
        <div className="min-w-0">
          {site ? (
            <Link to={`/modules/${site.id}`} className="block leading-snug font-medium text-ink hover:underline">
              {module.name}
            </Link>
          ) : (
            <span className="block leading-snug font-medium text-ink">{module.name}</span>
          )}
          <span className="text-xs text-ink-muted lg:hidden">
            {t.average.colCoef} {module.coef} · {t.average.colCredits} {module.credits}
          </span>
        </div>
      </div>
      <span className="hidden text-center text-ink tabular-nums lg:block">{module.coef}</span>
      <span className="hidden text-center text-ink tabular-nums lg:block">{module.credits}</span>

      <div className="col-span-2 flex gap-2 lg:col-span-1">
        {module.marks.map(k => (
          <MarkInput key={k} id={`${module.key}.${k}`} kind={k} moduleName={module.name} value={raw[`${module.key}.${k}`] ?? ''} onChange={onChange} />
        ))}
      </div>

      <div className="text-sm lg:text-center">
        <span className="text-xs text-ink-muted lg:hidden">{t.average.colAverage} : </span>
        <span className={cn('font-semibold tabular-nums', hasAny ? tone(average) : 'text-ink-muted')}>{fmt(average)}</span>
      </div>
      <div className="text-end text-sm lg:text-center">
        <span className="text-xs text-ink-muted lg:hidden">{t.average.colEarned} : </span>
        <span className="font-semibold text-ink tabular-nums">{earned}</span>
      </div>
    </div>
  );
}

function MarkInput({ id, kind, moduleName, value, onChange }: { id: string; kind: Mark; moduleName: string; value: string; onChange: (key: string, value: string) => void }) {
  const invalid = isInvalid(value);
  const errorId = `${id}-error`;
  return (
    <label className="flex min-w-0 flex-1 flex-col gap-1">
      <span className="text-center text-[11px] font-medium tracking-wide text-ink-muted uppercase">{t.average.marks[kind]}</span>
      <input
        type="text"
        inputMode="decimal"
        autoComplete="off"
        placeholder="—"
        value={value}
        // Keep "-" so a negative mark is shown as invalid instead of silently turning "-3" into "3".
        onChange={e => onChange(id, e.target.value.replace(/[^\d.,-]/g, '').slice(0, 6))}
        aria-label={t.average.markLabel(t.average.marks[kind], moduleName)}
        aria-invalid={invalid || undefined}
        aria-describedby={invalid ? errorId : undefined}
        className={cn(
          'h-10 w-full min-w-0 rounded-xl border bg-surface-muted px-2 text-center font-semibold text-ink tabular-nums outline-none transition focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20',
          invalid ? 'border-red-400 text-red-600 dark:text-red-400' : 'border-line',
        )}
      />
      {invalid && (
        <span id={errorId} className="text-center text-[11px] leading-tight font-medium text-red-600 dark:text-red-400">
          {t.average.invalidMark}
        </span>
      )}
    </label>
  );
}

function SummaryRow({ label, coef, credits, average, earned, strong }: { label: string; coef: number; credits: number; average: number; earned: number; strong?: boolean }) {
  return (
    <div
      className={cn(
        'grid grid-cols-[minmax(0,1fr)_auto_auto] items-center gap-3 px-4 py-2.5 text-sm lg:grid-cols-[minmax(0,2.2fr)_4rem_4rem_minmax(0,3fr)_6rem_5rem]',
        strong ? 'bg-primary-600 font-semibold text-white' : 'border-b border-line bg-primary-50 font-medium text-primary-800 dark:bg-primary-500/10 dark:text-primary-200',
      )}
    >
      <span dir="auto" className="truncate rtl:text-right">{label}</span>
      <span className="hidden text-center tabular-nums lg:block">{coef}</span>
      <span className="hidden text-center tabular-nums lg:block">{credits}</span>
      <span className="hidden lg:block" />
      <span className="text-center font-semibold tabular-nums">{fmt(average)}</span>
      <span className="text-center tabular-nums">
        {earned}
        <span className="opacity-70 lg:hidden"> / {credits} cr.</span>
      </span>
    </div>
  );
}
