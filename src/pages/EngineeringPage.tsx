import { useState } from 'react';
import { ConnectRepoForm } from '@/components/engineering/ConnectRepoForm';
import { EngineHealthPanel } from '@/components/engineering/EngineHealthPanel';
import { IngestedFilesTable } from '@/components/engineering/IngestedFilesTable';
import { MutationOperatorPanel } from '@/components/engineering/MutationOperatorPanel';
import { ingestedFiles, mutationOperators } from '@/data/seed';

function defaultEnabledMap() {
  return Object.fromEntries(mutationOperators.map((op) => [op.id, op.enabledByDefault]));
}

export function EngineeringPage() {
  const [enabled, setEnabled] = useState<Record<string, boolean>>(defaultEnabledMap);
  const [toast, setToast] = useState<string | null>(null);

  function handleToggle(id: string) {
    setEnabled((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  function handleRestoreDefaults() {
    setEnabled(defaultEnabledMap());
  }

  function handleConnect(url: string) {
    setToast(`Ingestion started for ${url.replace('https://github.com/', '')}`);
    setTimeout(() => setToast(null), 3200);
  }

  return (
    <div className="px-4 md:px-gutter py-6 space-y-gutter relative">
      {toast && (
        <div
          role="status"
          className="fixed top-20 right-4 z-50 bg-surface-container-high border border-primary/40 shadow-ai-glow rounded-lg px-4 py-3 text-sm text-on-surface max-w-xs animate-slide-up-fade"
        >
          {toast}
        </div>
      )}

      {/* Header strip */}
      <div className="flex flex-wrap items-center gap-4 bg-surface-container border border-outline-variant rounded-lg px-4 py-3">
        <span className="font-label-sm text-label-sm text-primary uppercase tracking-widest">
          Engineering Cluster
        </span>
        <div className="h-4 w-px bg-outline-variant hidden sm:block" />
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          <span className="font-label-sm text-label-sm text-on-surface">Java Mutation Engine: Active</span>
        </div>
        <div className="ml-auto flex items-center gap-2 px-3 py-1 bg-surface-container-lowest border border-outline-variant rounded">
          <span className="font-label-sm text-label-sm text-on-surface-variant">842ms latency</span>
        </div>
      </div>

      {/* Repository Connection Section */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-gutter">
        <ConnectRepoForm onConnect={handleConnect} />
        <EngineHealthPanel />
      </section>

      {/* File Explorer & Mutation Toggles */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-gutter">
        <IngestedFilesTable files={ingestedFiles} />
        <MutationOperatorPanel
          operators={mutationOperators}
          enabled={enabled}
          onToggle={handleToggle}
          onRestoreDefaults={handleRestoreDefaults}
        />
      </section>

      {/* System activity footer */}
      <footer className="flex flex-wrap items-center gap-6 bg-surface-container-lowest border border-outline-variant rounded-lg px-4 py-3 text-[11px] font-code-block text-on-surface-variant">
        <span>AST-CACHE: 124MB</span>
        <span>LAST_SCAN: {new Date().toISOString().slice(0, 19).replace('T', ' ')}</span>
        <span className="ml-auto text-primary font-bold">UTC</span>
      </footer>
    </div>
  );
}
