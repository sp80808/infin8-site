import test from 'node:test';
import assert from 'node:assert/strict';
import {
  APPLICATION_CHECKLIST,
  APPLICATION_TRACKS,
  FOUNDERS,
  GAMES,
  GRAFT_EMAIL,
  GRAFT_SOCIAL_HANDLE,
  MOCK_NOTICE,
  NAV_ITEMS,
  STUDIO_APPLICATION_ROUTE_PLACEHOLDER,
  STUDIO_CONTACT_PLACEHOLDER,
  STUDIO_FULL_NAME,
  STUDIO_NAME,
  STUDIO_SOCIALS_PLACEHOLDER,
} from '../data/studio';
import {
  areExternalUrlsVerified,
  buildMailtoUrl,
  containsPlayGraftText,
  getExternalLinkAttrs,
  hasExactBadgeSet,
  isPlaceholderHref,
} from './studio';

test('games list contains two headline cards and one showcase card with exact badges', () => {
  assert.equal(GAMES.length, 3);
  assert.equal(hasExactBadgeSet(GAMES), true);
  assert.deepEqual(
    GAMES.map((g) => ({ id: g.id, tier: g.tier, badge: g.badge })),
    [
      { id: 'mexico-ssgw', tier: 'headline', badge: 'Playable Now' },
      { id: 'graft', tier: 'headline', badge: 'Coming Soon' },
      { id: 'recording-studio-tycoon', tier: 'showcase', badge: 'Showcase' },
    ],
  );
});

test('all external game links match verified live URLs', () => {
  assert.equal(areExternalUrlsVerified(GAMES), true);
  const mexico = GAMES.find((g) => g.id === 'mexico-ssgw');
  const tycoon = GAMES.find((g) => g.id === 'recording-studio-tycoon');
  assert.equal(mexico?.primaryAction.href, 'https://mexico-ssgw.vercel.app');
  assert.equal(
    tycoon?.primaryAction.href,
    'https://recording-studio-tycoon-pi.vercel.app',
  );
});

test('PlayGraft branding and email are strictly scoped to GRAFT only', () => {
  const studioStrings = [
    STUDIO_NAME,
    STUDIO_FULL_NAME,
    STUDIO_CONTACT_PLACEHOLDER,
    STUDIO_SOCIALS_PLACEHOLDER,
    STUDIO_APPLICATION_ROUTE_PLACEHOLDER,
    MOCK_NOTICE,
  ];
  for (const text of studioStrings) {
    assert.equal(containsPlayGraftText(text), false, `Unexpected PlayGraft in: ${text}`);
  }

  const graft = GAMES.find((g) => g.id === 'graft');
  assert.ok(graft?.graftMeta);
  assert.equal(graft.graftMeta.email, GRAFT_EMAIL);
  assert.equal(isPlaceholderHref(graft.graftMeta.socialHref), true);
  assert.match(graft.graftMeta.socialLabel, new RegExp(GRAFT_SOCIAL_HANDLE));
  assert.match(graft.graftMeta.socialLabel, /link to confirm/i);
  assert.ok(graft.secondaryAction);
  assert.equal(isPlaceholderHref(graft.secondaryAction.href), true);
});

test('buildMailtoUrl encodes optional subject cleanly', () => {
  assert.equal(buildMailtoUrl(GRAFT_EMAIL), 'mailto:playgraft@proton.me');
  assert.equal(
    buildMailtoUrl(GRAFT_EMAIL, 'GRAFT beta & voice acting'),
    'mailto:playgraft@proton.me?subject=GRAFT%20beta%20%26%20voice%20acting',
  );
});

test('getExternalLinkAttrs adds target _blank and rel noopener noreferrer', () => {
  assert.deepEqual(getExternalLinkAttrs(false), {});
  assert.deepEqual(getExternalLinkAttrs(true), {
    target: '_blank',
    rel: 'noopener noreferrer',
  });
});

test('nav, team, and expression-of-interest tracks match brief', () => {
  assert.deepEqual(
    NAV_ITEMS.map((item) => item.label),
    ['Games', 'Engine', 'Team', 'Applications', 'Contact'],
  );
  assert.deepEqual(
    FOUNDERS.map((founder) => ({
      name: founder.name,
      role: founder.role,
      ownership: founder.ownership,
    })),
    [
      { name: 'Harry', role: 'Co-founder', ownership: '50% co-owner' },
      { name: 'Jordan', role: 'Co-founder', ownership: '50% co-owner' },
    ],
  );
  assert.deepEqual(
    APPLICATION_TRACKS.map((track) => track.title),
    [
      'Beta testing',
      'Voice acting',
      'Volunteering / collaboration',
      'Future roles',
    ],
  );
  assert.equal(APPLICATION_CHECKLIST.length, 4);
});
