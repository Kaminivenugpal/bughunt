import { Icon } from '@/components/ui/Icon';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import type { Challenge } from '@/types';

interface ExplanationCardProps {
  challenge: Challenge;
  pointsAwarded: number;
  onNextChallenge: () => void;
}

const SEVERITY_TONE = {
  'Critical Vulnerability': 'error',
  'High Severity': 'tertiary',
  'Moderate Risk': 'secondary',
  'Low Risk': 'neutral',
} as const;

export function ExplanationCard({ challenge, pointsAwarded, onNextChallenge }: ExplanationCardProps) {
  return (
    <div className="animate-slide-up-fade">
      <div className="bg-surface-container-low border border-outline-variant rounded-xl overflow-hidden shadow-xl flex">
        <div className="w-1 border-r-4 border-secondary shadow-ai-border-glow shrink-0" />
        <div className="p-6 flex-1">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div className="flex items-center gap-3">
              <div className="bg-secondary/10 p-2 rounded-full">
                <Icon name="verified" filled className="text-secondary" />
              </div>
              <h2 className="font-headline-md text-headline-md text-on-surface">Why This Matters</h2>
            </div>
            <Badge tone={SEVERITY_TONE[challenge.severity]}>{challenge.severity}</Badge>
          </div>

          <p className="text-on-surface-variant text-body-md mb-4 leading-relaxed">{challenge.explanation}</p>

          <div className="flex items-center gap-2 mb-6 font-code-block text-sm">
            <Icon name="token" className="text-primary text-base" />
            <span className="text-primary font-bold">+{pointsAwarded.toLocaleString()} BP</span>
            <span className="text-on-surface-variant">awarded for this solve</span>
          </div>

          <div className="flex gap-4">
            <Button variant="secondary" className="flex-1" onClick={onNextChallenge}>
              Next Challenge
            </Button>
            <Button variant="primary" className="flex-1">
              View Detailed Analysis
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
