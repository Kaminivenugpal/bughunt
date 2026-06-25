import type { HTMLAttributes, ReactNode } from 'react';
import clsx from '@/lib/clsx';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  glow?: boolean;
}

export function Card({ children, glow, className, ...rest }: CardProps) {
  return (
    <div
      className={clsx(
        'rounded-lg border border-outline-variant bg-surface-container',
        glow && 'shadow-ai-glow',
        className
      )}
      {...rest}
    >
      {children}
    </div>
  );
}
