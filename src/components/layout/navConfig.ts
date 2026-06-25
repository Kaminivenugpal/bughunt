export interface NavItem {
  label: string;
  path: string;
  icon: string;
}

/**
 * Information architecture, mapped from the four source screens:
 *  - Training    -> the Bug Hunt IDE itself (home)
 *  - Leaderboard  -> global rankings
 *  - Stats        -> the "welcome back" overview with streak/points/repos
 *  - Settings     -> the mutation-engine admin lab (Engineering Core)
 */
export const NAV_ITEMS: NavItem[] = [
  { label: 'Training', path: '/', icon: 'terminal' },
  { label: 'Leaderboard', path: '/leaderboard', icon: 'emoji_events' },
  { label: 'Stats', path: '/stats', icon: 'monitoring' },
  { label: 'Settings', path: '/engineering', icon: 'settings_applications' },
];
