import { Icon } from '@/components/ui/Icon';
import { Badge } from '@/components/ui/Badge';
import { Avatar } from '@/components/ui/Avatar';
import type { LeaderboardEntry } from '@/types';
import clsx from '@/lib/clsx';

interface HallOfFameCardProps {
  entry: LeaderboardEntry;
  icon: string;
  badgeTone: 'primary' | 'tertiary' | 'secondary';
  primaryMetricLabel: string;
  primaryMetricValue: string;
  secondaryMetricLabel: string;
  secondaryMetricValue: string;
}

export function HallOfFameCard({
  entry,
  icon,
  badgeTone,
  primaryMetricLabel,
  primaryMetricValue,
  secondaryMetricLabel,
  secondaryMetricValue,
}: HallOfFameCardProps) {
  return (
    <div
      className={clsx(
        'bg-surface-container border border-outline-variant p-6 rounded-lg relative overflow-hidden group',
        'border-l-4 border-l-secondary-container'
      )}
    >
      <div className="absolute -right-4 -top-4 opacity-10 group-hover:opacity-20 transition-opacity">
        <Icon name={icon} className="text-primary" style={{ fontSize: '6rem' }} />
      </div>
      <div className="flex justify-between items-start mb-4">
        <Avatar seed={entry.avatarSeed} size={64} className="rounded-lg" />
        <Badge tone={badgeTone}>{entry.badge}</Badge>
      </div>
      <h3 className="font-bold text-lg text-on-surface mb-1">{entry.username}</h3>
      <p className="text-sm text-on-surface-variant font-code-block mb-4">
        Rank #{entry.rank} &middot; {entry.totalBugsFound.toLocaleString()} bugs found
      </p>
      <div className="flex items-center justify-between border-t border-outline-variant/30 pt-4">
        <div>
          <div className="text-[10px] uppercase text-outline tracking-wider">{primaryMetricLabel}</div>
          <div className="font-bold text-primary">{primaryMetricValue}</div>
        </div>
        <div className="text-right">
          <div className="text-[10px] uppercase text-outline tracking-wider">{secondaryMetricLabel}</div>
          <div className="font-bold text-on-surface">{secondaryMetricValue}</div>
        </div>
      </div>
    </div>
  );
}
