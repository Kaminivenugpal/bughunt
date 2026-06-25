import { Icon } from '@/components/ui/Icon';
import { Badge } from '@/components/ui/Badge';
import type { Repository } from '@/types';

interface RepositoryCardProps {
  repository: Repository;
}

const STATUS_CONFIG: Record<Repository['status'], { tone: 'success' | 'primary' | 'neutral'; icon: string }> = {
  SYNCED: { tone: 'success', icon: 'terminal' },
  INGESTING: { tone: 'primary', icon: 'bolt' },
  IDLE: { tone: 'neutral', icon: 'code' },
};

export function RepositoryCard({ repository }: RepositoryCardProps) {
  const config = STATUS_CONFIG[repository.status];

  return (
    <div className="bg-surface-container-low border border-outline-variant p-4 hover:border-primary/50 transition-all flex flex-col gap-4 rounded-lg relative">
      {repository.status === 'INGESTING' && <div className="absolute inset-0 bg-primary/5 pointer-events-none rounded-lg" />}
      <div className="flex justify-between items-start">
        <div className="flex items-center gap-3">
          <Icon
            name={config.icon}
            className={repository.status === 'INGESTING' ? 'text-tertiary' : 'text-on-surface'}
          />
          <div>
            <h4 className="font-bold text-sm text-on-surface">{repository.name}</h4>
            <span className="text-[10px] text-on-surface-variant font-code-block">{repository.version}</span>
          </div>
        </div>
        <Badge tone={config.tone} className={repository.status === 'INGESTING' ? 'animate-pulse' : ''}>
          {repository.status}
        </Badge>
      </div>

      <div className="space-y-2">
        <div className="flex justify-between text-[10px] font-label-sm">
          <span className="text-on-surface-variant">AI Ingest Status</span>
          <span className="text-primary">{repository.status === 'IDLE' ? 'READY' : `${repository.ingestPercent}%`}</span>
        </div>
        <div className="w-full bg-surface-dim h-1 rounded-full overflow-hidden">
          <div
            className={`h-full ${repository.status === 'IDLE' ? 'bg-surface-variant' : 'bg-primary'}`}
            style={{ width: `${repository.ingestPercent}%` }}
          />
        </div>
      </div>

      <div className="flex justify-between items-center">
        <span className="text-[10px] text-on-surface-variant">
          {repository.status === 'IDLE' ? (
            'INACTIVE'
          ) : repository.risksDetected > 0 ? (
            <>
              <span className="text-tertiary">{repository.risksDetected}</span> RISKS DETECTED
            </>
          ) : (
            <>
              <span className="text-primary">{repository.bugsFound}</span> BUGS FOUND
            </>
          )}
        </span>
        <Icon name="open_in_new" size={16} className="opacity-40" />
      </div>
    </div>
  );
}
