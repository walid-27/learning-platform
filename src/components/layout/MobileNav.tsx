import { Search } from 'lucide-react';
import { Link, NavLink } from 'react-router-dom';
import { t } from '../../i18n';
import { cn } from '../../lib/format';
import { LanguageToggle } from '../ui/LanguageToggle';
import { ThemeToggle } from '../ui/ThemeToggle';
import { Logo } from './Logo';
import { navItems } from './navItems';

/** Sticky top bar on phones and tablets. */
export function MobileTopBar() {
  return (
    <header className="sticky top-0 z-30 flex h-14 items-center gap-2 border-b border-line bg-surface/85 px-4 backdrop-blur-md lg:hidden">
      <Logo />
      <div className="ms-auto flex items-center">
        <Link to="/search" className="icon-btn" aria-label={t.nav.search}>
          <Search className="size-5" aria-hidden />
        </Link>
        <LanguageToggle />
        <ThemeToggle />
      </div>
    </header>
  );
}

/** Bottom tab bar on phones and tablets. */
export function BottomNav() {
  return (
    <nav
      aria-label={t.nav.main}
      className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-surface/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md lg:hidden"
    >
      <ul className="mx-auto grid max-w-lg grid-cols-4">
        {navItems.map(item => (
          <li key={item.to}>
            <NavLink
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                cn(
                  'flex h-16 flex-col items-center justify-center gap-1 text-[11px] font-medium transition-colors',
                  isActive ? 'text-primary-600 dark:text-primary-300' : 'text-ink-muted hover:text-ink',
                )
              }
            >
              {({ isActive }) => (
                <>
                  <span className={cn('flex h-7 w-12 items-center justify-center rounded-full transition-colors', isActive && 'bg-primary-50 dark:bg-primary-500/15')}>
                    <item.icon className="size-5" aria-hidden />
                  </span>
                  {item.label}
                </>
              )}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
