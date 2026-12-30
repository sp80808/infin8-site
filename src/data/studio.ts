export type GameStatusBadge = 'Coming Soon' | 'Playable Now' | 'Showcase';

export interface GameActionLink {
  label: string;
  href: string;
  external: boolean;
  placeholder?: boolean;
}

export interface GameProject {
  id: 'mexico-ssgw' | 'graft' | 'recording-studio-tycoon';
  title: string;
  badge: GameStatusBadge;
  tier: 'headline' | 'showcase';
  summary: string;
  artworkLabel: string;
  primaryAction: GameActionLink;
  secondaryAction?: GameActionLink;
  graftMeta?: {
    email: string;
    emailLabel: string;
    socialLabel: string;
    socialHref: string;
  };
}

export interface Founder {
  id: 'harry' | 'jordan';
  name: string;
  initial: string;
  role: string;
  ownership: string;
}

export interface EngineLayer {
  id: 'rust' | 'wgpu' | 'web-audio';
  name: string;
  category: string;
  description: string;
}

export interface ApplicationTrack {
  id: 'beta-testing' | 'voice-acting' | 'volunteering' | 'future-roles';
  title: string;
  scope: 'graft-and-studio' | 'studio';
  description: string;
  details: string[];
}

export interface NavItem {
  label: string;
  href: string;
}

export const STUDIO_NAME = 'infin8';
export const STUDIO_FULL_NAME = 'infin8 studio';
export const STUDIO_CONTACT_PLACEHOLDER = 'Studio contact email to confirm';
export const STUDIO_SOCIALS_PLACEHOLDER = 'infin8 studio socials (links to confirm)';
export const STUDIO_APPLICATION_ROUTE_PLACEHOLDER = 'Studio application route to confirm';
export const MOCK_NOTICE = 'Mock landing page — not yet published';

// Scoped strictly to GRAFT: West Yorkshire — never use for infin8 studio branding
export const GRAFT_EMAIL = 'playgraft@proton.me';
export const GRAFT_SOCIAL_HANDLE = 'PlayGraft';

export const APPLICATION_CHECKLIST: ReadonlyArray<string> = [
  'Name',
  'Role interest',
  'Experience or links',
  'Availability',
];

export const NAV_ITEMS: NavItem[] = [
  { label: 'Games', href: '#games' },
  { label: 'Engine', href: '#engine' },
  { label: 'Team', href: '#team' },
  { label: 'Applications', href: '#applications' },
  { label: 'Contact', href: '#contact' },
];

// Two headline projects first (Mexico SSGW + GRAFT), followed by Recording Studio Tycoon showcase
export const GAMES: GameProject[] = [
  {
    id: 'mexico-ssgw',
    title: 'Mexico: Street-side Gang Wars (Mexico SSGW)',
    badge: 'Playable Now',
    tier: 'headline',
    summary: 'Available to play right now via its live web build.',
    artworkLabel: 'Placeholder artwork — mock visual',
    primaryAction: {
      label: 'Play now',
      href: 'https://mexico-ssgw.vercel.app',
      external: true,
    },
  },
  {
    id: 'graft',
    title: 'GRAFT: West Yorkshire',
    badge: 'Coming Soon',
    tier: 'headline',
    summary:
      'A narrative RPG set around Bingley and Leeds, West Yorkshire. Currently in development, with expressions of interest open for beta testing and voice acting.',
    artworkLabel: 'Placeholder artwork — mock visual',
    primaryAction: {
      label: 'GRAFT enquiries',
      href: `mailto:${GRAFT_EMAIL}?subject=${encodeURIComponent('GRAFT: West Yorkshire — enquiries / beta / voice acting')}`,
      external: false,
    },
    secondaryAction: {
      label: 'GRAFT landing page (link to confirm)',
      href: '#',
      external: false,
      placeholder: true,
    },
    graftMeta: {
      email: GRAFT_EMAIL,
      emailLabel: 'GRAFT enquiries',
      socialLabel: `GRAFT socials: ${GRAFT_SOCIAL_HANDLE} (link to confirm)`,
      socialHref: '#',
    },
  },
  {
    id: 'recording-studio-tycoon',
    title: 'Recording Studio Tycoon',
    badge: 'Showcase',
    tier: 'showcase',
    summary: 'An interactive showcase build available to explore online.',
    artworkLabel: 'Placeholder artwork — mock visual',
    primaryAction: {
      label: 'View showcase',
      href: 'https://recording-studio-tycoon-pi.vercel.app',
      external: true,
    },
  },
];

export const ENGINE_LAYERS: EngineLayer[] = [
  {
    id: 'rust',
    name: 'Rust',
    category: 'Core language',
    description: 'Native game logic and engine foundations written in Rust.',
  },
  {
    id: 'wgpu',
    name: 'wgpu',
    category: 'Graphics',
    description: 'Rendering built with wgpu for structured graphics output.',
  },
  {
    id: 'web-audio',
    name: 'Web Audio',
    category: 'Sound',
    description: 'Audio playback and sound handling powered by Web Audio.',
  },
];

export const FOUNDERS: Founder[] = [
  {
    id: 'harry',
    name: 'Harry',
    initial: 'H',
    role: 'Co-founder',
    ownership: '50% co-owner',
  },
  {
    id: 'jordan',
    name: 'Jordan',
    initial: 'J',
    role: 'Co-founder',
    ownership: '50% co-owner',
  },
];

export const APPLICATION_TRACKS: ApplicationTrack[] = [
  {
    id: 'beta-testing',
    title: 'Beta testing',
    scope: 'graft-and-studio',
    description:
      'Expression of interest for helping test upcoming builds and sharing clear, practical feedback — especially for GRAFT: West Yorkshire.',
    details: ['GRAFT: West Yorkshire', 'Upcoming studio builds'],
  },
  {
    id: 'voice-acting',
    title: 'Voice acting',
    scope: 'graft-and-studio',
    description:
      'Expression of interest for voice actors keen to contribute dialogue and character performances, particularly for GRAFT: West Yorkshire.',
    details: ['GRAFT: West Yorkshire', 'Share reels or links if available'],
  },
  {
    id: 'volunteering',
    title: 'Volunteering / collaboration',
    scope: 'studio',
    description:
      'Open note for volunteers and independent collaborators interested in working alongside infin8 on future or ongoing projects.',
    details: ['Expression of interest only', 'No fixed schedule'],
  },
  {
    id: 'future-roles',
    title: 'Future roles',
    scope: 'studio',
    description:
      'General expression of interest for anyone wanting to be kept in mind as infin8 grows. No specific openings, salaries, or deadlines are listed here.',
    details: ['General studio register', 'No active job listings'],
  },
];
