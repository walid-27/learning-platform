import { Suspense, useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { usePersistentState } from '../../hooks/usePersistentState';
import { t } from '../../i18n';
import { cn } from '../../lib/format';
import { PageSkeleton } from '../ui/Skeleton';
import { BottomNav, MobileTopBar } from './MobileNav';
import { Sidebar } from './Sidebar';

export function AppLayout() {
  const [collapsed, setCollapsed] = usePersistentState('sidebar-collapsed', false);
  const { pathname } = useLocation();

  // New page: start at the top and move focus to the main content for screen readers.
  useEffect(() => {
    window.scrollTo(0, 0);
    const main = document.getElementById('main');
    // Don't steal focus from an element the page focused itself (e.g. the search input).
    if (main && !main.contains(document.activeElement)) main.focus({ preventScroll: true });
  }, [pathname]);

  return (
    <div className="min-h-dvh">
      <a
        href="#main"
        className="sr-only z-50 rounded-xl bg-primary-600 px-4 py-2 text-white focus:not-sr-only focus:fixed focus:top-3 focus:start-3"
      >
        {t.skipToContent}
      </a>

      <Sidebar collapsed={collapsed} onToggle={() => setCollapsed(c => !c)} />
      <MobileTopBar />

      <div className={cn('transition-[padding] duration-200', collapsed ? 'lg:ps-19' : 'lg:ps-64')}>
        <main id="main" tabIndex={-1} className="mx-auto max-w-6xl px-4 pt-6 pb-28 outline-none sm:px-6 lg:px-10 lg:pt-10 lg:pb-16">
          <Suspense fallback={<PageSkeleton />}>
            <Outlet />
          </Suspense>
        </main>
      </div>

      <BottomNav />
    </div>
  );
}
