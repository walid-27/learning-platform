import { Calculator, House, Search, UserRound, type LucideIcon } from 'lucide-react';
import { t } from '../../i18n';

export interface NavItem {
  to: string;
  label: string;
  icon: LucideIcon;
  end?: boolean;
}

export const navItems: NavItem[] = [
  { to: '/', label: t.nav.home, icon: House, end: true },
  { to: '/search', label: t.nav.search, icon: Search },
  { to: '/me', label: t.nav.mySpace, icon: UserRound },
  { to: '/moyenne', label: t.nav.average, icon: Calculator },
];
