import type { GameProject, GameStatusBadge } from '../data/studio';

export const ALLOWED_BADGES: ReadonlyArray<GameStatusBadge> = [
  'Coming Soon',
  'Playable Now',
  'Showcase',
];

export const VERIFIED_EXTERNAL_URLS: ReadonlyArray<string> = [
  'https://mexico-ssgw.vercel.app',
  'https://recording-studio-tycoon-pi.vercel.app',
];

export function buildMailtoUrl(email: string, subject?: string): string {
  const cleanEmail = email.trim();
  if (!subject || !subject.trim()) {
    return `mailto:${cleanEmail}`;
  }
  return `mailto:${cleanEmail}?subject=${encodeURIComponent(subject.trim())}`;
}

export function isPlaceholderHref(href: string): boolean {
  return href.trim() === '#';
}

export function hasExactBadgeSet(games: ReadonlyArray<GameProject>): boolean {
  if (games.length !== ALLOWED_BADGES.length) {
    return false;
  }
  const seen = new Set(games.map((game) => game.badge));
  return ALLOWED_BADGES.every((badge) => seen.has(badge));
}

export function getExternalLinkAttrs(external: boolean): {
  target?: '_blank';
  rel?: 'noopener noreferrer';
} {
  if (!external) {
    return {};
  }
  return {
    target: '_blank',
    rel: 'noopener noreferrer',
  };
}

export function areExternalUrlsVerified(games: ReadonlyArray<GameProject>): boolean {
  const allowed = new Set(VERIFIED_EXTERNAL_URLS);
  for (const game of games) {
    const actions = [game.primaryAction, game.secondaryAction].filter(
      (action): action is NonNullable<typeof action> => Boolean(action),
    );
    for (const action of actions) {
      if (action.external && !allowed.has(action.href)) {
        return false;
      }
    }
  }
  return true;
}

export function containsPlayGraftText(value: string): boolean {
  return /playgraft/i.test(value);
}
