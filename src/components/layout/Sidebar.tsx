import { NavLink } from 'react-router-dom';
import { Icon } from '@/components/ui/Icon';
import { Avatar } from '@/components/ui/Avatar';
import { NAV_ITEMS } from './navConfig';
import { useSession } from '@/context/SessionContext';
import clsx from '@/lib/clsx';

export function Sidebar() {
  const { stats } = useSession();

  return (
    <aside
      className="hidden md:flex flex-col h-screen w-sidebar-width fixed left-0 top-0 bg-surface-container-low border-r border-outline-variant py-4 gap-unit z-40"
      aria-label="Primary navigation"
    >
      <div className="px-gutter mb-6">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 bg-primary-container flex items-center justify-center rounded-lg shadow-ai-glow">
            <Icon name="bug_report" filled className="text-on-primary-container" />
          </div>
          <div>
            <div className="font-headline-md text-label-sm font-bold text-primary leading-tight">BugHunt</div>
            <div className="font-code-block text-[10px] text-outline">AI-Augmented v1.0</div>
          </div>
        </div>
      </div>

      <nav className="flex-1 flex flex-col gap-1 px-2">
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === '/'}
            className={({ isActive }) =>
              clsx(
                'flex items-center gap-3 px-4 py-3 transition-colors duration-150 ease-in-out font-label-sm text-label-sm rounded-r',
                isActive
                  ? 'bg-surface-variant text-primary border-l-4 border-primary'
                  : 'text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface border-l-4 border-transparent'
              )
            }
          >
            <Icon name={item.icon} />
            <span className="uppercase tracking-wider">{item.label}</span>
          </NavLink>
        ))}

        <div className="mt-6 px-2">
          <NavLink to="/" className="block">
            <button className="w-full bg-primary text-on-primary py-2.5 px-4 rounded-lg font-bold shadow-ai-glow transition-transform active:scale-95 font-label-sm text-label-sm uppercase tracking-widest flex items-center justify-center gap-2 hover:brightness-110">
              <Icon name="play_arrow" />
              Start Hunt
            </button>
          </NavLink>
        </div>
      </nav>

      <div className="mt-auto px-2 border-t border-outline-variant pt-4">
        <a
          href="https://github.com/anthropics"
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-3 px-4 py-2 text-on-surface-variant hover:text-on-surface transition-colors font-label-sm text-label-sm"
        >
          <Icon name="description" />
          <span>Docs</span>
        </a>
        <a
          href="mailto:support@bughunt.dev"
          className="flex items-center gap-3 px-4 py-2 text-on-surface-variant hover:text-on-surface transition-colors font-label-sm text-label-sm"
        >
          <Icon name="help_outline" />
          <span>Support</span>
        </a>

        <div className="mt-4 pt-4 border-t border-outline-variant flex items-center gap-3 px-4">
          <Avatar seed={stats.username} size={32} />
          <div className="overflow-hidden">
            <p className="font-label-sm text-label-sm truncate">{stats.username}</p>
            <p className="text-[10px] text-on-surface-variant truncate">Rank #{stats.rank} Global</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
