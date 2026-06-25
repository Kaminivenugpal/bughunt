import { Avatar } from '@/components/ui/Avatar';
import type { LeaderboardEntry } from '@/types';

interface LeaderboardTableProps {
  entries: LeaderboardEntry[];
}

export function LeaderboardTable({ entries }: LeaderboardTableProps) {
  return (
    <div className="bg-surface-container border border-outline-variant rounded-lg overflow-hidden glass-panel">
      {/* Desktop table */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-surface-variant/50 text-on-surface-variant border-b border-outline-variant">
              <th className="px-6 py-4 font-label-sm text-label-sm font-bold tracking-widest uppercase">Rank</th>
              <th className="px-6 py-4 font-label-sm text-label-sm font-bold tracking-widest uppercase">Hunter</th>
              <th className="px-6 py-4 font-label-sm text-label-sm font-bold tracking-widest uppercase text-center">
                Accuracy
              </th>
              <th className="px-6 py-4 font-label-sm text-label-sm font-bold tracking-widest uppercase text-center">
                Avg Speed
              </th>
              <th className="px-6 py-4 font-label-sm text-label-sm font-bold tracking-widest uppercase text-center">
                Total Bugs Found
              </th>
              <th className="px-6 py-4 font-label-sm text-label-sm font-bold tracking-widest uppercase text-right">
                Points
              </th>
            </tr>
          </thead>
          <tbody className="font-code-block divide-y divide-outline-variant/30">
            {entries.map((entry) => (
              <tr key={entry.rank} className="hover:bg-primary/5 transition-colors group">
                <td className="px-6 py-4 font-bold text-primary">#{String(entry.rank).padStart(2, '0')}</td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <Avatar seed={entry.avatarSeed} size={32} />
                    <span className="text-on-surface group-hover:text-primary transition-colors">
                      {entry.username}
                    </span>
                  </div>
                </td>
                <td className="px-6 py-4 text-center text-primary">{entry.accuracy.toFixed(1)}%</td>
                <td className="px-6 py-4 text-center text-on-surface">{entry.avgSpeedSeconds.toFixed(1)}s</td>
                <td className="px-6 py-4 text-center text-on-surface">{entry.totalBugsFound.toLocaleString()}</td>
                <td className="px-6 py-4 text-right font-bold text-on-surface">{entry.points.toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile cards */}
      <div className="md:hidden divide-y divide-outline-variant/30">
        {entries.map((entry) => (
          <div key={entry.rank} className="p-4 flex items-center gap-3">
            <span className="font-bold text-primary font-code-block w-8 shrink-0">
              #{String(entry.rank).padStart(2, '0')}
            </span>
            <Avatar seed={entry.avatarSeed} size={36} />
            <div className="flex-1 min-w-0">
              <p className="text-on-surface font-medium truncate">{entry.username}</p>
              <p className="text-[11px] text-on-surface-variant font-code-block">
                {entry.accuracy.toFixed(1)}% acc &middot; {entry.avgSpeedSeconds.toFixed(1)}s avg
              </p>
            </div>
            <span className="font-bold text-on-surface font-code-block text-sm shrink-0">
              {entry.points.toLocaleString()}
            </span>
          </div>
        ))}
      </div>

      <div className="p-4 border-t border-outline-variant flex justify-center">
        <button className="text-label-sm font-label-sm text-primary hover:bg-primary/10 px-4 py-2 transition-all rounded">
          Load previous deployments (1,402)
        </button>
      </div>
    </div>
  );
}
