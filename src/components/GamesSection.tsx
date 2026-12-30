import { useState, type MouseEvent } from 'react';
import { ArrowUpRight, AtSign, AudioWaveform, Gamepad2, Mail } from 'lucide-react';
import { GAMES, type GameProject, type GameStatusBadge } from '../data/studio';
import { getExternalLinkAttrs } from '../utils/studio';
import { GraftMark } from './BrandLogo';
import { GameArtwork } from './GameArtwork';

function getBadgeClasses(badge: GameStatusBadge): string {
  switch (badge) {
    case 'Coming Soon':
      return 'border-amber-core/75 bg-amber-core/15 text-amber-bright';
    case 'Playable Now':
      return 'border-forest-400/60 bg-forest-900/75 text-forest-300';
    case 'Showcase':
      return 'border-violet-400/55 bg-violet-900/75 text-violet-300';
  }
}

export function GamesSection() {
  const [placeholderMessage, setPlaceholderMessage] = useState<string>('');
  const headlineGames = GAMES.filter((game) => game.tier === 'headline');
  const showcaseGames = GAMES.filter((game) => game.tier === 'showcase');

  function handlePlaceholderClick(event: MouseEvent<HTMLAnchorElement>, label: string) {
    event.preventDefault();
    setPlaceholderMessage(`${label} is not yet published in this mock prototype.`);
  }

  return (
    <section
      id="games"
      aria-labelledby="games-heading"
      className="border-b border-obsidian-800 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-12 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="infin8-gradient-text mb-2 flex w-fit items-center gap-2 text-xs font-medium tracking-[0.14em]">
              <Gamepad2 className="h-4 w-4 text-forest-300" strokeWidth={1.75} aria-hidden="true" />
              <span>Projects</span>
            </p>
            <h2
              id="games-heading"
              className="font-display text-[clamp(2.1rem,4vw,3.15rem)] font-bold leading-tight tracking-[0.015em] text-stone-100"
            >
              Games
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-stone-400">
            All artwork panels below are CSS/SVG placeholder visuals created for
            this mock prototype.
          </p>
        </div>

        {/* Two headline projects side by side */}
        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-2">
          {headlineGames.map((game) =>
            game.id === 'graft' ? (
              <GraftHeadlineCard
                key={game.id}
                game={game}
                placeholderMessage={placeholderMessage}
                onPlaceholderClick={handlePlaceholderClick}
              />
            ) : (
              <StudioHeadlineCard key={game.id} game={game} />
            ),
          )}
        </div>

        {/* Secondary smaller showcase card */}
        {showcaseGames.length > 0 && (
          <div className="mt-6 space-y-6">
            {showcaseGames.map((game) => (
              <ShowcaseCompactCard key={game.id} game={game} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

function StudioHeadlineCard({ game }: { game: GameProject }) {
  const linkAttrs = getExternalLinkAttrs(game.primaryAction.external);

  return (
    <article
      id={game.id}
      className="studio-panel studio-card-hover flex h-full flex-col overflow-hidden rounded-[2px] border border-obsidian-700"
    >
      <div className="p-4 sm:p-5 pb-0 sm:pb-0">
        <GameArtwork
          gameId={game.id}
          title={game.title}
          label={game.artworkLabel}
        />
      </div>

      <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
        <div>
          <div className="mb-3.5 flex items-center gap-2.5">
            <Gamepad2 className="h-4 w-4 text-forest-300" strokeWidth={1.75} aria-hidden="true" />
            <span
              className={`inline-block rounded-[2px] border px-2.5 py-1 text-xs font-semibold tracking-wide ${getBadgeClasses(game.badge)}`}
            >
              {game.badge}
            </span>
          </div>

          <h3 className="font-display text-[clamp(1.75rem,2.6vw,2.2rem)] font-bold leading-tight tracking-[0.015em] text-stone-100">
            {game.title}
          </h3>

          <p className="mt-3 text-base leading-relaxed text-stone-300">
            {game.summary}
          </p>
        </div>

        <div className="mt-8 pt-2">
          <a
            href={game.primaryAction.href}
            {...linkAttrs}
            className="interactive-control inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-[2px] border border-forest-400/70 bg-forest-700 px-5 py-2.5 text-sm font-semibold text-stone-100 whitespace-nowrap shrink-0 hover:border-forest-300 hover:bg-forest-600 hover:shadow-[0_10px_24px_-14px_rgba(26,115,89,0.7)]"
            aria-label={`${game.primaryAction.label} — ${game.title} (opens in a new tab)`}
          >
            <span>{game.primaryAction.label}</span>
            <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  );
}

interface GraftHeadlineCardProps {
  game: GameProject;
  placeholderMessage: string;
  onPlaceholderClick: (event: MouseEvent<HTMLAnchorElement>, label: string) => void;
}

function GraftHeadlineCard({
  game,
  placeholderMessage,
  onPlaceholderClick,
}: GraftHeadlineCardProps) {
  return (
    <article
      id={game.id}
      className="graft-surface stone-panel graft-card-hover flex h-full flex-col overflow-hidden rounded-[2px] border border-grit-700"
    >
      <div className="p-4 sm:p-5 pb-0 sm:pb-0">
        <GameArtwork
          gameId={game.id}
          title={game.title}
          label={game.artworkLabel}
        />
      </div>

      <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
        <div>
          <div className="mb-3.5 flex items-center gap-3">
            <GraftMark className="h-7 w-7" />
            <span
              className={`inline-block rounded-[2px] border px-2.5 py-1 text-xs font-semibold tracking-wide ${getBadgeClasses(game.badge)}`}
            >
              {game.badge}
            </span>
          </div>

          <h3 className="font-display text-[clamp(1.75rem,2.6vw,2.2rem)] font-bold leading-tight tracking-[0.015em] text-stone-100">
            {game.title}
          </h3>

          <p className="mt-3 text-base leading-relaxed text-stone-300">
            {game.summary}
          </p>
        </div>

        <div className="mt-7 space-y-4">
          <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center">
            <a
              href={game.primaryAction.href}
              className="interactive-control inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-[2px] bg-amber-core px-5 py-2.5 text-sm font-semibold text-grit-950 whitespace-nowrap shrink-0 hover:bg-amber-bright hover:shadow-[0_10px_24px_-14px_rgba(233,174,70,0.65)]"
            >
              <Mail className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              <span>{game.primaryAction.label}</span>
            </a>

            {game.secondaryAction && (
              <a
                href={game.secondaryAction.href}
                onClick={(event) => onPlaceholderClick(event, game.secondaryAction!.label)}
                className="interactive-control inline-flex min-h-11 min-w-11 items-center justify-center rounded-[2px] border border-grit-600 bg-grit-900/75 px-4 py-2.5 text-sm font-medium text-stone-300 hover:border-amber-core/75 hover:text-amber-bright"
              >
                {game.secondaryAction.label}
              </a>
            )}
          </div>

          {/* GRAFT game-only contact & PlayGraft social/site identity */}
          {game.graftMeta && (
            <div className="border-t border-grit-700/80 pt-3.5 text-xs text-stone-300 space-y-1">
              <div className="flex flex-wrap items-center gap-x-2">
                <span className="text-stone-400">{game.graftMeta.emailLabel}:</span>
                <a
                  href={`mailto:${game.graftMeta.email}`}
                  className="inline-flex min-h-11 min-w-11 items-center font-medium text-amber-bright underline decoration-amber-core/50 underline-offset-4 transition-colors hover:text-stone-100"
                >
                  {game.graftMeta.email}
                </a>
              </div>
              <div className="flex flex-wrap items-center gap-x-2">
                <AtSign className="h-3.5 w-3.5 text-amber-bright shrink-0" strokeWidth={1.75} aria-hidden="true" />
                <a
                  href={game.graftMeta.socialHref}
                  onClick={(event) => onPlaceholderClick(event, game.graftMeta!.socialLabel)}
                  className="inline-flex min-h-11 min-w-11 items-center text-stone-300 underline decoration-grit-600 underline-offset-4 transition-colors hover:text-amber-bright hover:decoration-amber-core"
                >
                  {game.graftMeta.socialLabel}
                </a>
              </div>
              <p className="text-[11px] text-stone-400">
                PlayGraft is the social and site identity for GRAFT: West Yorkshire only.
              </p>
            </div>
          )}

          <div aria-live="polite">
            {placeholderMessage && (
              <p className="border-t border-grit-700/80 pt-3 text-xs text-amber-bright">
                {placeholderMessage}
              </p>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

function ShowcaseCompactCard({ game }: { game: GameProject }) {
  const linkAttrs = getExternalLinkAttrs(game.primaryAction.external);

  return (
    <article
      id={game.id}
      className="studio-panel studio-card-hover grid grid-cols-1 items-center gap-6 overflow-hidden rounded-[2px] border border-obsidian-700 p-5 sm:p-6 md:grid-cols-12"
    >
      <div className="md:col-span-4 lg:col-span-3">
        <GameArtwork
          gameId={game.id}
          title={game.title}
          label={game.artworkLabel}
        />
      </div>

      <div className="flex flex-col gap-2 md:col-span-5 lg:col-span-6">
        <div className="flex items-center gap-2.5">
          <AudioWaveform className="h-4 w-4 text-violet-300" strokeWidth={1.75} aria-hidden="true" />
          <span
            className={`inline-block rounded-[2px] border px-2.5 py-1 text-xs font-semibold tracking-wide ${getBadgeClasses(game.badge)}`}
          >
            {game.badge}
          </span>
        </div>

        <h3 className="font-display text-2xl font-bold leading-snug tracking-[0.015em] text-stone-100">
          {game.title}
        </h3>

        <p className="text-sm leading-relaxed text-stone-300 sm:text-base">
          {game.summary}
        </p>
      </div>

      <div className="flex md:col-span-3 md:justify-end">
        <a
          href={game.primaryAction.href}
          {...linkAttrs}
          className="interactive-control inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-[2px] border border-violet-400/65 bg-violet-900/45 px-5 py-2.5 text-sm font-semibold text-violet-300 whitespace-nowrap shrink-0 hover:bg-violet-700 hover:text-stone-100"
          aria-label={`${game.primaryAction.label} — ${game.title} (opens in a new tab)`}
        >
          <span>{game.primaryAction.label}</span>
          <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
        </a>
      </div>
    </article>
  );
}
