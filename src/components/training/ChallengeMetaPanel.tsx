import { Badge } from '@/components/ui/Badge';
import type { Challenge } from '@/types';

interface ChallengeMetaPanelProps {
  challenge: Challenge;
}

export function ChallengeMetaPanel({ challenge }: ChallengeMetaPanelProps) {
  return (
    <div className="px-4 py-4 border border-outline-variant rounded-lg bg-surface-container-lowest/50">
      <h3 className="font-label-sm text-[10px] text-on-surface-variant uppercase tracking-[0.2em] mb-4">
        Metadata
      </h3>
      <div className="space-y-4">
        <div className="flex flex-col gap-1">
          <span className="text-[10px] text-outline uppercase font-bold">Path</span>
          <span className="font-code-block text-code-block text-on-surface truncate" title={challenge.filePath}>
            {challenge.filePath}
          </span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-[10px] text-outline uppercase font-bold">Complexity</span>
          <span className="font-label-sm text-label-sm text-tertiary">{challenge.complexity}</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-[10px] text-outline uppercase font-bold">Category</span>
          <Badge tone="primary">{challenge.category}</Badge>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-[10px] text-outline uppercase font-bold">Difficulty</span>
          <Badge tone="tertiary">{challenge.difficulty}</Badge>
        </div>
      </div>
    </div>
  );
}
