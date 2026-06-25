import type { ReactNode } from 'react';
import clsx from '@/lib/clsx';

type BadgeTone = 'primary' | 'tertiary' | 'secondary' | 'success' | 'error' | 'neutral';

const TONE_CLASSES: Record<BadgeTone, string> = {
  primary: 'bg-primary/10 text-primary border-primary/20',
  tertiary: 'bg-tertiary/10 text-tertiary border-tertiary/20',
  secondary: 'bg-secondary/10 text-secondary border-secondary/20',
  success: 'bg-success/10 text-success border-success/20',
  error: 'bg-error-container/40 text-error border-error/30',
  neutral: 'bg-surface-variant text-on-surface-variant border-outline-variant',
};

interface BadgeProps {
  children: ReactNode;
  tone?: BadgeTone;
  className?: string;
}

export function Badge({ children, tone = 'neutral', className }: BadgeProps) {
  return (
    <span
      className={clsx(
        'inline-flex items-center gap-1 rounded border px-2 py-0.5 font-label-sm text-[10px] uppercase tracking-wider',
        TONE_CLASSES[tone],
        className
      )}
    >
      {children}
    </span>
  );
}
