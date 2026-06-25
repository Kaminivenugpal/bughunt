import { NavLink } from 'react-router-dom';
import { Icon } from '@/components/ui/Icon';
import { NAV_ITEMS } from './navConfig';
import clsx from '@/lib/clsx';

export function MobileNav() {
  return (
    <nav
      className="md:hidden fixed bottom-0 left-0 right-0 h-16 bg-surface-container border-t border-outline-variant flex items-center justify-around z-50"
      aria-label="Primary navigation"
    >
      {NAV_ITEMS.map((item) => (
        <NavLink
          key={item.path}
          to={item.path}
          end={item.path === '/'}
          className={({ isActive }) =>
            clsx('flex flex-col items-center gap-1', isActive ? 'text-primary' : 'text-on-surface-variant')
          }
        >
          <Icon name={item.icon} size={22} />
          <span className="text-[10px] font-label-sm">{item.label}</span>
        </NavLink>
      ))}
    </nav>
  );
}
