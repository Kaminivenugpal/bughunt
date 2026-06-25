import { Icon } from '@/components/ui/Icon';
import type { ReactNode } from 'react';

interface StatTileProps {
  label: string;
  icon: string;
  iconTone?: 'primary' | 'tertiary';
  value: ReactNode;
  unit?: string;
  footer?: ReactNode;
  progressPercent?: number;
  progressTone?: 'primary' | 'tertiary';
}

export function StatTile({
  label,
  icon,
  iconTone = 'primary',
  value,
  unit,
  footer,
  progressPercent,
  progressTone = 'primary',
}: StatTileProps) {
  return (
    <div className="bg-surface-container p-6 border border-outline-variant rounded-lg flex flex-col justify-between group hover:border-primary transition-colors">
      <div className="flex justify-between items-start mb-4">
        <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-tighter">
          {label}
        </span>
        <Icon name={icon} className={iconTone === 'primary' ? 'text-primary' : 'text-tertiary'} />
      </div>
      <div className="flex items-baseline gap-2">
        <span className="text-4xl font-bold text-on-surface">{value}</span>
        {unit && <span className="text-on-surface-variant font-label-sm text-label-sm">{unit}</span>}
      </div>
      {progressPercent !== undefined && (
        <div className="mt-4 h-1 w-full bg-surface-variant rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full ${progressTone === 'primary' ? 'bg-primary' : 'bg-tertiary'}`}
            style={{ width: `${Math.min(100, Math.max(0, progressPercent))}%` }}
          />
        </div>
      )}
      {footer && <div className="mt-4 text-xs font-code-block">{footer}</div>}
    </div>
  );
}
