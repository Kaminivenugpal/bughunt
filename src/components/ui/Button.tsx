import { forwardRef, type ButtonHTMLAttributes } from 'react';
import clsx from '@/lib/clsx';

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'outline';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-primary text-on-primary hover:brightness-110 shadow-ai-glow disabled:bg-outline-variant disabled:text-surface-container disabled:shadow-none disabled:cursor-not-allowed',
  secondary:
    'bg-secondary-container text-on-secondary-container hover:brightness-110 disabled:bg-outline-variant disabled:text-surface-container disabled:cursor-not-allowed',
  outline:
    'border border-primary text-primary hover:bg-primary/10 disabled:border-outline-variant disabled:text-outline disabled:cursor-not-allowed',
  ghost:
    'text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface disabled:opacity-40 disabled:cursor-not-allowed',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'px-3 py-1.5 text-[11px]',
  md: 'px-6 py-2.5 text-label-sm',
  lg: 'px-8 py-3 text-label-sm',
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'primary', size = 'md', className, children, ...rest }, ref) => {
    return (
      <button
        ref={ref}
        className={clsx(
          'inline-flex items-center justify-center gap-2 rounded font-bold uppercase tracking-widest font-label-sm transition-all active:scale-95',
          VARIANT_CLASSES[variant],
          SIZE_CLASSES[size],
          className
        )}
        {...rest}
      >
        {children}
      </button>
    );
  }
);
Button.displayName = 'Button';
