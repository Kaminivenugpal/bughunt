import clsx from '@/lib/clsx';

interface AvatarProps {
  seed: string;
  size?: number;
  className?: string;
}

// A small, fixed palette of gradient pairs in the app's brand colors.
// Picking deterministically from the seed means the same hunter always
// renders the same avatar, with no network image dependency.
const GRADIENTS: Array<[string, string]> = [
  ['#4cd7f6', '#06b6d4'],
  ['#d0bcff', '#571bc1'],
  ['#ffb95f', '#e79400'],
  ['#4cd7f6', '#571bc1'],
  ['#ffb95f', '#06b6d4'],
];

function hashSeed(seed: string): number {
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    hash = (hash << 5) - hash + seed.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash);
}

export function Avatar({ seed, size = 32, className }: AvatarProps) {
  const hash = hashSeed(seed);
  const [from, to] = GRADIENTS[hash % GRADIENTS.length];
  const initials = seed.slice(0, 2).toUpperCase();

  return (
    <div
      className={clsx('flex items-center justify-center rounded font-bold text-on-primary shrink-0', className)}
      style={{
        width: size,
        height: size,
        fontSize: size * 0.36,
        background: `linear-gradient(135deg, ${from}, ${to})`,
      }}
      aria-hidden="true"
    >
      {initials}
    </div>
  );
}
