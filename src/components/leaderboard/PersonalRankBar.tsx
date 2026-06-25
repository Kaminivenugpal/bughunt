import { Icon } from '@/components/ui/Icon';
import { Button } from '@/components/ui/Button';
import type { HunterStats } from '@/types';

interface PersonalRankBarProps {
  stats: HunterStats;
}

export function PersonalRankBar({ stats }: PersonalRankBarProps) {
  return (
    <div className="sticky bottom-0 left-0 right-0 bg-surface-container-highest border-t border-primary/50 p-4 shadow-ai-glow rounded-t-lg">
      <div className="max-w-container-max mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="h-10 w-10 bg-primary/20 border border-primary text-primary flex items-center justify-center font-bold font-code-block rounded shrink-0">
            #{stats.rank}
          </div>
          <div>
            <div className="text-[10px] text-primary font-bold uppercase tracking-widest">Your Current Status</div>
            <div className="font-bold text-on-surface flex items-center gap-2">
              {stats.username}
              <Icon name="verified" filled className="text-[14px] text-tertiary" />
            </div>
          </div>
        </div>
        <div className="flex items-center gap-6 md:gap-12 flex-wrap justify-center">
          <Metric label="Accuracy" value={`${stats.accuracy.toFixed(1)}%`} tone="primary" />
          <Metric label="Speed" value={`${stats.avgSpeedSeconds.toFixed(1)}s`} />
          <Metric label="Solves" value={stats.totalSolves.toLocaleString()} />
          <Metric label="Top %" value={`Upper ${stats.topPercentile}%`} tone="tertiary" />
        </div>
        <Button variant="outline" size="sm">
          Share Performance
        </Button>
      </div>
    </div>
  );
}

function Metric({ label, value, tone }: { label: string; value: string; tone?: 'primary' | 'tertiary' }) {
  return (
    <div className="text-center">
      <div className="text-[10px] text-outline uppercase tracking-wider">{label}</div>
      <div
        className={`font-code-block font-bold ${tone === 'primary' ? 'text-primary' : tone === 'tertiary' ? 'text-tertiary' : 'text-on-surface'}`}
      >
        {value}
      </div>
    </div>
  );
}
