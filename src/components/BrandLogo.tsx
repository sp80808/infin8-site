import { useId } from 'react';

/**
 * Central swap-ready icon paths.
 * To replace inline SVGs with real PNG files later, place the files in
 * `src/assets/` and switch `USE_PNG_ASSETS` to `true`.
 */
export const BRAND_ASSET_PATHS = {
  infin8: '/src/assets/infin8-profile-icon-1024.png',
  graft: '/src/assets/graft-icon-512.png',
} as const;

const USE_PNG_ASSETS = false;

interface Infin8LogoProps {
  className?: string;
  decorative?: boolean;
}

export function Infin8Logo({ className = 'h-7 w-7', decorative = false }: Infin8LogoProps) {
  const gradientId = useId();

  if (USE_PNG_ASSETS) {
    return (
      <img
        src={BRAND_ASSET_PATHS.infin8}
        alt={decorative ? '' : 'infin8 logo'}
        aria-hidden={decorative || undefined}
        className={`${className} shrink-0 object-contain`}
        referrerPolicy="no-referrer"
      />
    );
  }

  return (
    <svg
      viewBox="0 0 64 40"
      className={`${className} shrink-0`}
      role={decorative ? undefined : 'img'}
      aria-label={decorative ? undefined : 'infin8 logo'}
      aria-hidden={decorative || undefined}
    >
      <defs>
        <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#4ade9d" />
          <stop offset="50%" stopColor="#145a46" />
          <stop offset="100%" stopColor="#a78bfa" />
        </linearGradient>
      </defs>
      <path
        d="M21 10c5.5 0 8.5 5 11 10s5.5 10 11 10c5.5 0 10-4.5 10-10s-4.5-10-10-10c-5.5 0-8.5 5-11 10s-5.5 10-11 10c-5.5 0-10-4.5-10-10s4.5-10 10-10Z"
        fill="none"
        stroke={`url(#${gradientId})`}
        strokeWidth="5.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

interface GraftMarkProps {
  className?: string;
  decorative?: boolean;
}

export function GraftMark({ className = 'h-7 w-7', decorative = false }: GraftMarkProps) {
  if (USE_PNG_ASSETS) {
    return (
      <img
        src={BRAND_ASSET_PATHS.graft}
        alt={decorative ? '' : 'GRAFT logo mark'}
        aria-hidden={decorative || undefined}
        className={`${className} shrink-0 rounded-[2px] object-contain`}
        referrerPolicy="no-referrer"
      />
    );
  }

  return (
    <svg
      viewBox="0 0 40 40"
      className={`${className} shrink-0`}
      role={decorative ? undefined : 'img'}
      aria-label={decorative ? undefined : 'GRAFT logo mark'}
      aria-hidden={decorative || undefined}
    >
      <rect
        x="1"
        y="1"
        width="38"
        height="38"
        rx="2"
        fill="#12110f"
        stroke="#d9952a"
        strokeWidth="1.75"
      />
      <path
        d="M27.5 14.5A9.5 9.5 0 1 0 29 22.2V20h-8.5"
        fill="none"
        stroke="#e9ae46"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
