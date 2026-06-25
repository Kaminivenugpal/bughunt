import type { Challenge } from '@/types';
import { CodeLineRow } from './CodeLineRow';

interface CodeEditorProps {
  challenge: Challenge;
  selectedLine: number | null;
  onSelectLine: (lineNumber: number) => void;
}

export function CodeEditor({ challenge, selectedLine, onSelectLine }: CodeEditorProps) {
  return (
    <div className="flex w-full">
      <div
        className="w-12 bg-surface-container-lowest border-r border-outline-variant text-outline/40 text-right pr-3 select-none py-4 leading-[1.6] shrink-0"
        aria-hidden="true"
      >
        {challenge.lines.map((line) => (
          <div key={line.number}>{line.number}</div>
        ))}
      </div>
      <div className="flex-1 py-4 space-y-0 leading-[1.6] text-[#94a3b8] overflow-x-auto">
        {challenge.lines.map((line) => (
          <CodeLineRow
            key={line.number}
            line={line}
            isSelected={selectedLine === line.number}
            onSelect={onSelectLine}
          />
        ))}
      </div>
    </div>
  );
}
