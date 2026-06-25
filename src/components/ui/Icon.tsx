import type { HTMLAttributes } from 'react';
import clsx from '@/lib/clsx';

interface IconProps extends HTMLAttributes<HTMLSpanElement> {
  name: string;
  filled?: boolean;
  size?: number;
}

/**
 * Renders a Material Symbols glyph by name. Centralizing this means every
 * icon in the app shares sizing/fill defaults instead of repeating
 * font-variation-settings inline.
 */
export function Icon({ name, filled = false, size, className, style, ...rest }: IconProps) {
  return (
    <span
      className={clsx('material-symbols-outlined', filled && 'filled', className)}
      style={{ fontSize: size, ...style }}
      aria-hidden="true"
      {...rest}
    >
      {name}
    </span>
  );
}
