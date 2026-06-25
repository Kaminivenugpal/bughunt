/**
 * Minimal classnames joiner — avoids pulling in a dependency for
 * something this small. Falsy values (false, undefined, null, '') are
 * dropped, everything else is joined with a single space.
 */
export default function clsx(...values: Array<string | false | null | undefined>): string {
  return values.filter(Boolean).join(' ');
}
