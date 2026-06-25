import type { Challenge } from '@/types';

interface DiffViewProps {
  challenge: Challenge;
}

export function DiffView({ challenge }: DiffViewProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 border-t border-outline-variant">
      <div className="border-b md:border-b-0 md:border-r border-outline-variant">
        <div className="bg-surface-container-highest px-3 py-1.5 font-label-sm text-[10px] text-outline uppercase border-b border-outline-variant">
          Original Source
        </div>
        <div className="p-4 leading-relaxed text-outline/60 text-[13px] font-code-block overflow-x-auto">
          <div className="code-diff-removed px-1 opacity-50">...</div>
          <div className="code-diff-removed px-1">{challenge.originalSnippet}</div>
          <div className="code-diff-removed px-1 opacity-50">...</div>
        </div>
      </div>
      <div>
        <div className="bg-surface-container-highest px-3 py-1.5 font-label-sm text-[10px] text-primary uppercase border-b border-outline-variant">
          Mutated (The Bug)
        </div>
        <div className="p-4 leading-relaxed text-on-surface text-[13px] font-code-block overflow-x-auto">
          <div className="code-diff-added px-1 opacity-50">...</div>
          <div className="code-diff-added px-1 border-l-2 border-primary bg-primary/10">
            {challenge.mutatedSnippet}
          </div>
          <div className="code-diff-added px-1 opacity-50">...</div>
        </div>
      </div>
    </div>
  );
}
