import type { CodeLine } from '@/types';
import clsx from '@/lib/clsx';

interface CodeLineRowProps {
  line: CodeLine;
  isSelected: boolean;
  onSelect: (lineNumber: number) => void;
}

/**
 * Very small heuristic "syntax highlighter": keywords and string-ish
 * tokens get a color, everything else stays the base foreground. This is
 * intentionally lightweight — the point of the exercise is reading logic,
 * not full-fidelity tokenization.
 */
const KEYWORDS = [
  'public',
  'private',
  'class',
  'package',
  'return',
  'if',
  'else',
  'for',
  'boolean',
  'long',
  'int',
  'void',
  'new',
  'null',
  'static',
  'final',
  'throw',
  'String',
];

function highlight(content: string) {
  if (!content) return <>&nbsp;</>;
  const pattern = new RegExp(`\\b(${KEYWORDS.join('|')})\\b`, 'g');
  const parts = content.split(pattern);
  return parts.map((part, i) =>
    KEYWORDS.includes(part) ? (
      <span key={i} className="text-tertiary">
        {part}
      </span>
    ) : (
      <span key={i}>{part}</span>
    )
  );
}

export function CodeLineRow({ line, isSelected, onSelect }: CodeLineRowProps) {
  const baseIndent = 16 + line.indent * 16;

  if (!line.selectable) {
    return (
      <div
        className={clsx('px-4', line.isComment && 'text-outline-variant')}
        style={{ paddingLeft: baseIndent }}
      >
        {line.isComment ? <span className="text-outline-variant">{line.content || '\u00A0'}</span> : highlight(line.content) || '\u00A0'}
      </div>
    );
  }

  return (
    <button
      type="button"
      id={`line-${line.number}`}
      onClick={() => onSelect(line.number)}
      style={{ paddingLeft: baseIndent }}
      aria-pressed={isSelected}
      aria-label={`Line ${line.number}: ${line.content}. Select as the mutated line.`}
      className={clsx(
        'w-full text-left px-4 cursor-pointer transition-colors group relative rounded-sm',
        'line-highlight focus-visible:outline-2 focus-visible:outline-primary',
        isSelected && 'selected-line'
      )}
    >
      <span className="material-symbols-outlined absolute -left-1 md:left-1 opacity-0 group-hover:opacity-100 text-primary text-sm pointer-events-none">
        {isSelected ? 'radio_button_checked' : 'radio_button_unchecked'}
      </span>
      <span className="ml-4 md:ml-3">{highlight(line.content)}</span>
    </button>
  );
}
