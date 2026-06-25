import { NavLink } from 'react-router-dom';
import { Icon } from '@/components/ui/Icon';
import { Avatar } from '@/components/ui/Avatar';
import { NAV_ITEMS } from './navConfig';
import { useSession } from '@/context/SessionContext';
import clsx from '@/lib/clsx';

export function TopBar() {
  const { stats } = useSession();

  return (
    <header className="fixed top-0 left-0 md:left-sidebar-width right-0 z-50 flex justify-between items-center px-gutter h-16 bg-surface-container border-b border-outline-variant">
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 md:hidden">
          <Icon name="bug_report" filled className="text-primary" />
          <span className="font-headline-md text-headline-md font-bold text-primary tracking-tighter">BugHunt</span>
        </div>
        <nav className="hidden md:flex gap-6">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                clsx(
                  'font-label-sm text-label-sm pb-1 transition-all',
                  isActive
                    ? 'text-primary font-bold border-b-2 border-primary'
                    : 'text-on-surface-variant font-medium hover:text-primary'
                )
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </div>

      <div className="flex items-center gap-4">
        <div
          className="flex items-center gap-1 px-3 py-1 bg-surface-variant rounded-full border border-outline-variant"
          title={`${stats.streakDays}-day streak`}
        >
          <Icon name="local_fire_department" filled className="text-tertiary text-sm" />
          <span className="font-label-sm text-label-sm text-on-surface">{stats.streakDays} Streak</span>
        </div>
        <div className="hidden sm:flex items-center gap-3">
          <button
            className="material-symbols-outlined text-on-surface-variant hover:text-primary p-2 rounded hover:bg-surface-container-high transition-all"
            aria-label="Open terminal"
          >
            terminal
          </button>
          <NavLink
            to="/engineering"
            className="material-symbols-outlined text-on-surface-variant hover:text-primary p-2 rounded hover:bg-surface-container-high transition-all"
            aria-label="Open settings"
          >
            settings
          </NavLink>
        </div>
        <Avatar seed={stats.username} size={32} className="border border-primary/30" />
      </div>
    </header>
  );
}
