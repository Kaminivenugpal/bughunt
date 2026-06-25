import type { ComplexityMasteryPoint } from '@/types';

interface ComplexityMasteryChartProps {
  data: ComplexityMasteryPoint[];
}

export function ComplexityMasteryChart({ data }: ComplexityMasteryChartProps) {
  return (
    <div className="bg-surface-container border border-outline-variant p-6 rounded-lg h-full flex flex-col">
      <div className="flex justify-between items-center mb-8">
        <h3 className="font-headline-md text-label-sm font-bold uppercase tracking-widest text-on-surface-variant">
          Complexity Mastery
        </h3>
        <div className="flex gap-4">
          <Legend color="bg-primary" label="You" />
          <Legend color="bg-surface-variant border border-outline" label="Avg" />
        </div>
      </div>

      <div className="grid grid-cols-5 items-end gap-2 h-48 mb-4 px-2 sm:px-4 flex-1">
        {data.map((point) => (
          <div key={point.label} className="flex flex-col items-center gap-2 h-full justify-end">
            <div
              className={`w-full border-t-2 rounded-t-sm transition-all ${
                point.label === 'AI-EXT' ? 'bg-tertiary/20 border-tertiary' : 'bg-primary/20 border-primary'
              }`}
              style={{ height: `${point.value}%` }}
              role="img"
              aria-label={`${point.label}: ${point.value}% mastery`}
            />
            <span
              className={`text-[10px] font-code-block ${point.label === 'AI-EXT' ? 'text-tertiary' : 'text-on-surface-variant'}`}
            >
              {point.label}
            </span>
          </div>
        ))}
      </div>

      <div className="pt-4 border-t border-outline-variant flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
        <span className="text-xs text-on-surface-variant">
          Predicted performance improvement: <span className="text-primary font-bold">+12%</span> in high-complexity
          modules.
        </span>
        <button className="text-primary text-[10px] font-bold uppercase tracking-widest hover:underline shrink-0">
          View Analysis
        </button>
      </div>
    </div>
  );
}

function Legend({ color, label }: { color: string; label: string }) {
  return (
    <div className="flex items-center gap-2 text-[10px] font-label-sm">
      <span className={`w-2 h-2 rounded-full ${color}`} />
      <span>{label}</span>
    </div>
  );
}
