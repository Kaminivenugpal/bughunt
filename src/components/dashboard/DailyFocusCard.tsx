interface DailyFocusCardProps {
  completed: number;
  goal: number;
}

export function DailyFocusCard({ completed, goal }: DailyFocusCardProps) {
  const percent = Math.round((completed / goal) * 100);

  return (
    <div className="bg-surface-container-high p-6 border border-primary/30 shadow-ai-glow rounded-lg h-full">
      <div className="flex justify-between items-center mb-6">
        <h3 className="font-bold font-headline-md text-label-sm text-primary uppercase tracking-widest">
          Daily Focus
        </h3>
        <span className="text-on-surface-variant font-code-block text-xs">{percent}% complete</span>
      </div>
      <div className="space-y-4">
        <div className="flex justify-between items-center text-xs">
          <span className="text-on-surface">Review AI Diff Suggestions</span>
          <span className="text-on-surface-variant">
            {completed}/{goal}
          </span>
        </div>
        <div className="w-full bg-surface-dim h-3 rounded-full overflow-hidden">
          <div className="h-full bg-primary rounded-full transition-all" style={{ width: `${percent}%` }} />
        </div>
        <p className="text-xs text-on-surface-variant italic leading-relaxed">
          {completed < goal
            ? `Finish ${goal - completed} more review${goal - completed === 1 ? '' : 's'} to keep your daily efficiency multiplier (x1.5).`
            : 'Daily efficiency multiplier secured for today. Nice work.'}
        </p>
      </div>
    </div>
  );
}
