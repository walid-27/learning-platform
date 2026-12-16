import { PanelLeftClose, PanelLeftOpen } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { modules } from '../../data';
import { useStudy } from '../../hooks/useStudy';
import { t } from '../../i18n';
import { colorOf } from '../../lib/colors';
import { cn, percent } from '../../lib/format';
import { ModuleIcon } from '../ModuleIcon';
import { LanguageToggle } from '../ui/LanguageToggle';
import { ThemeToggle } from '../ui/ThemeToggle';
import { Logo } from './Logo';
import { navItems } from './navItems';

const linkClass = (collapsed: boolean) => ({ isActive }: { isActive: boolean }) =>
  cn(
    'flex items-center gap-3 rounded-xl text-sm font-medium transition-colors',
    collapsed ? 'size-11 justify-center' : 'px-3 py-2',
    isActive
      ? 'bg-primary-50 text-primary-700 dark:bg-primary-500/15 dark:text-primary-200'
      : 'text-ink-muted hover:bg-surface-muted hover:text-ink',
  );

/** Desktop sidebar (lg and up). Can be collapsed to icons only. */
export function Sidebar({ collapsed, onToggle }: { collapsed: boolean; onToggle: () => void }) {
  const { progress } = useStudy();

  return (
    <aside
      className={cn(
        'fixed inset-y-0 start-0 z-30 hidden flex-col border-e border-line bg-surface transition-[width] duration-200 lg:flex',
        collapsed ? 'w-19 items-center' : 'w-64',
      )}
    >
      <div className={cn('flex h-16 shrink-0 items-center', collapsed ? 'justify-center' : 'px-5')}>
        <Logo compact={collapsed} />
      </div>

      <nav aria-label={t.nav.main} className={cn('flex-1 overflow-y-auto pb-4', collapsed ? 'px-2' : 'px-3')}>
        <ul className="space-y-1">
          {navItems.map(item => (
            <li key={item.to}>
              <NavLink to={item.to} end={item.end} className={linkClass(collapsed)} title={collapsed ? item.label : undefined}>
                <item.icon className="size-5 shrink-0" aria-hidden />
                {collapsed ? <span className="sr-only">{item.label}</span> : item.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <p className={cn('mt-6 mb-2 text-xs font-semibold tracking-wide text-ink-faint uppercase', collapsed ? 'sr-only' : 'px-3')}>
          {t.nav.modules}
        </p>
        <ul className={cn('space-y-0.5', collapsed && 'mt-4 border-t border-line pt-4')}>
          {modules.map(m => {
            const { done, total } = progress(m);
            const pct = percent(done, total);
            return (
              <li key={m.id}>
                <NavLink
                  to={`/modules/${m.id}`}
                  title={collapsed ? m.name : undefined}
                  className={({ isActive }) =>
                    cn(
                      'flex items-center gap-2.5 rounded-xl text-sm transition-colors',
                      collapsed ? 'size-11 justify-center' : 'px-2 py-1.5',
                      isActive ? 'bg-surface-muted font-medium text-ink' : 'text-ink-muted hover:bg-surface-muted hover:text-ink',
                    )
                  }
                >
                  <ModuleIcon module={m} size="sm" />
                  {collapsed ? (
                    <span className="sr-only">{m.name}</span>
                  ) : (
                    <>
                      <span dir="auto" className="min-w-0 flex-1 truncate rtl:text-right">{m.name}</span>
                      {pct > 0 && (
                        <span className={cn('rounded-full px-1.5 text-[11px] font-semibold tabular-nums', colorOf(m.color).soft, colorOf(m.color).text)}>
                          {pct}%
                        </span>
                      )}
                    </>
                  )}
                </NavLink>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className={cn('flex shrink-0 gap-1 border-t border-line p-3', collapsed ? 'flex-col items-center' : 'items-center')}>
        <LanguageToggle />
        <ThemeToggle />
        <button
          type="button"
          onClick={onToggle}
          className={cn('icon-btn', !collapsed && 'ms-auto')}
          aria-label={collapsed ? t.nav.expand : t.nav.collapse}
          title={collapsed ? t.nav.expand : t.nav.collapse}
          aria-expanded={!collapsed}
        >
          {collapsed ? <PanelLeftOpen className="size-5 rtl:-scale-x-100" aria-hidden /> : <PanelLeftClose className="size-5 rtl:-scale-x-100" aria-hidden />}
        </button>
      </div>
    </aside>
  );
}
