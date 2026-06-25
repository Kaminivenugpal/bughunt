import { Icon } from '@/components/ui/Icon';

interface AiHintPopoverProps {
  hint: string;
  onDismiss: () => void;
}

export function AiHintPopover({ hint, onDismiss }: AiHintPopoverProps) {
  return (
    <div
      role="dialog"
      aria-label="Neural insight hint"
      className="absolute bottom-20 left-4 right-4 md:left-6 md:right-auto md:w-80 bg-surface-container-high border-l-4 border-secondary rounded-lg shadow-2xl shadow-ai-border-glow p-4 z-50 animate-slide-up-fade"
    >
      <div className="flex items-center gap-2 mb-3">
        <Icon name="psychology" filled className="text-secondary" />
        <h4 className="font-label-sm text-label-sm text-on-surface uppercase font-bold">Neural Insight</h4>
      </div>
      <p className="text-on-surface-variant text-sm leading-relaxed mb-4">“{hint}”</p>
      <button
        onClick={onDismiss}
        className="text-secondary font-label-sm text-[10px] uppercase font-bold hover:underline"
      >
        Dismiss
      </button>
    </div>
  );
}
