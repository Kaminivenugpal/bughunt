import { Badge } from '@/components/ui/Badge';

export function EngineHealthPanel() {
  return (
    <div className="bg-surface-container-high border border-outline-variant p-stack-comfortable rounded-lg flex flex-col justify-between">
      <div>
        <h3 className="font-label-sm text-label-sm text-primary uppercase mb-4">Engine Health</h3>
        <div className="space-y-4">
          <HealthBar label="Worker Threads" value="12 / 16" percent={75} color="bg-primary" glow="#4cd7f6" />
          <HealthBar label="Memory Usage" value="2.4 GB" percent={40} color="bg-tertiary" glow="#ffb95f" />
        </div>
      </div>
      <div className="pt-4 border-t border-outline-variant flex items-center justify-between mt-4">
        <span className="font-label-sm text-label-sm text-on-surface-variant">Uptime: 142h 12m</span>
        <Badge tone="primary">Stable</Badge>
      </div>
    </div>
  );
}

function HealthBar({
  label,
  value,
  percent,
  color,
  glow,
}: {
  label: string;
  value: string;
  percent: number;
  color: string;
  glow: string;
}) {
  return (
    <div>
      <div className="flex justify-between items-end mb-1">
        <span className="font-label-sm text-label-sm text-on-surface-variant">{label}</span>
        <span className="font-code-block text-code-block text-on-surface">{value}</span>
      </div>
      <div className="w-full bg-surface-container-lowest h-1 rounded-full overflow-hidden">
        <div className={`h-full ${color} rounded-full`} style={{ width: `${percent}%`, boxShadow: `0 0 8px ${glow}` }} />
      </div>
    </div>
  );
}
