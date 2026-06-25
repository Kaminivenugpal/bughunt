import { Icon } from '@/components/ui/Icon';
import { Button } from '@/components/ui/Button';
import type { MutationOperator } from '@/types';
import clsx from '@/lib/clsx';

interface MutationOperatorPanelProps {
  operators: MutationOperator[];
  enabled: Record<string, boolean>;
  onToggle: (id: string) => void;
  onRestoreDefaults: () => void;
}

const CATEGORIES: MutationOperator['category'][] = ['Logic & Comparison', 'Control Flow', 'Object Oriented'];

export function MutationOperatorPanel({
  operators,
  enabled,
  onToggle,
  onRestoreDefaults,
}: MutationOperatorPanelProps) {
  return (
    <div className="lg:col-span-4 bg-surface-container border border-outline-variant rounded-lg flex flex-col overflow-hidden">
      <div className="px-gutter py-4 border-b border-outline-variant flex items-center gap-2">
        <Icon name="vibration" className="text-tertiary" />
        <h3 className="font-label-sm text-label-sm font-bold">Mutation Operators</h3>
      </div>
      <div className="flex-1 p-gutter overflow-y-auto space-y-4 max-h-[420px]">
        {CATEGORIES.map((category) => {
          const ops = operators.filter((op) => op.category === category);
          if (ops.length === 0) return null;
          return (
            <div key={category} className="space-y-3">
              <h4 className="font-label-sm text-[10px] text-on-surface-variant uppercase tracking-widest">
                {category}
              </h4>
              {ops.map((op) => (
                <label
                  key={op.id}
                  className={clsx(
                    'flex items-center justify-between p-3 border rounded cursor-pointer transition-all',
                    enabled[op.id]
                      ? 'border-primary bg-surface-container-low shadow-ai-glow'
                      : 'border-outline-variant bg-surface-container-low hover:border-primary/50'
                  )}
                >
                  <div className="flex flex-col">
                    <span className="font-label-sm text-label-sm text-on-surface">{op.name}</span>
                    <span className="text-[10px] text-on-surface-variant">{op.description}</span>
                  </div>
                  <input
                    type="checkbox"
                    checked={!!enabled[op.id]}
                    onChange={() => onToggle(op.id)}
                    className="w-5 h-5 rounded border-outline-variant bg-surface-container-lowest text-primary focus:ring-primary shrink-0 ml-3"
                  />
                </label>
              ))}
            </div>
          );
        })}
      </div>
      <div className="p-gutter bg-surface-container-high border-t border-outline-variant">
        <Button variant="outline" className="w-full" onClick={onRestoreDefaults}>
          Restore Defaults
        </Button>
      </div>
    </div>
  );
}
