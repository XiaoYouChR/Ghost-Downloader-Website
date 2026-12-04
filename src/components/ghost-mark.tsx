import type { ComponentPropsWithoutRef } from 'react';
import { cn } from '@/lib/cn';

/**
 * The mark's geometry, in a 24×24 box. Exported because the hero draws the same
 * outline at display scale, and `public/brand/ghost-mask.svg` carries a copy for
 * use as a CSS mask — all three must stay identical.
 *
 * Symmetrical around x=12, spanning x 2→22 and y 2→22 (centred in the box).
 * Eyes sit at y 10.74 (r 1.49, bottom edge 12.23) above the smiling mouth
 * (y 13.18→16.35).
 */
export const GHOST_PATH =
  'M12 2C15.94 2 19.11 4.79 19.83 8.38 20.14 9.92 19.89 11.93 20.3 13.51 22.01 14.26 22.78 15.76 21 16.95 21.14 18.42 20.52 19.96 19.32 20.85 17.81 21.97 17.53 21.08 17.01 21.08 16.36 21.08 15.99 21.99 14.58 21.99 12.99 21.99 12.79 21.18 12 21.18S11.01 21.99 9.42 21.99C8.01 21.99 7.64 21.08 6.99 21.08 6.47 21.08 6.19 21.97 4.68 20.85 3.48 19.96 2.86 18.42 3 16.95 1.22 15.76 1.99 14.26 3.7 13.51 4.11 11.93 3.86 9.92 4.17 8.38 4.89 4.79 8.06 2 12 2ZM7.02 10.74a1.49 1.49 0 1 0 2.98 0a1.49 1.49 0 1 0-2.98 0ZM14 10.74a1.49 1.49 0 1 0 2.98 0a1.49 1.49 0 1 0-2.98 0ZM9.96 13.18Q12 13.51 14.04 13.18C15.9 12.88 15.55 16.35 12 16.35S8.1 12.88 9.96 13.18Z';

/**
 * The Ghost Downloader brand mark used across the site.
 *
 * One path with cutout eyes and mouth, so it needs a single colour and reads on
 * any background. Shares the same smiling ghost as the application icon, which
 * keeps its dimensional look in docks and app stores.
 */
export function GhostMark({
  className,
  ...props
}: ComponentPropsWithoutRef<'svg'>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={cn('shrink-0', className)}
      {...props}
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        fill="currentColor"
        d={GHOST_PATH}
      />
    </svg>
  );
}
