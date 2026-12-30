import { useState } from 'react';
import {
  Briefcase,
  Check,
  Copy,
  FlaskConical,
  Handshake,
  Mail,
  Mic,
} from 'lucide-react';
import {
  APPLICATION_CHECKLIST,
  APPLICATION_TRACKS,
  GRAFT_EMAIL,
  STUDIO_APPLICATION_ROUTE_PLACEHOLDER,
  type ApplicationTrack,
} from '../data/studio';
import { buildMailtoUrl } from '../utils/studio';
import { GraftMark, Infin8Logo } from './BrandLogo';

function TrackIcon({ id }: { id: ApplicationTrack['id'] }) {
  switch (id) {
    case 'beta-testing':
      return <FlaskConical className="h-5 w-5 text-amber-bright" strokeWidth={1.75} aria-hidden="true" />;
    case 'voice-acting':
      return <Mic className="h-5 w-5 text-amber-bright" strokeWidth={1.75} aria-hidden="true" />;
    case 'volunteering':
      return <Handshake className="h-5 w-5 text-forest-300" strokeWidth={1.75} aria-hidden="true" />;
    case 'future-roles':
      return <Briefcase className="h-5 w-5 text-violet-300" strokeWidth={1.75} aria-hidden="true" />;
  }
}

export function ApplicationsSection() {
  const [copied, setCopied] = useState(false);

  async function handleCopyGraftEmail() {
    try {
      await navigator.clipboard.writeText(GRAFT_EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 3000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <section
      id="applications"
      aria-labelledby="applications-heading"
      className="border-b border-obsidian-800 bg-obsidian-900/65 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-12 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="infin8-gradient-text mb-2 flex w-fit items-center gap-2 text-xs font-medium tracking-[0.14em]">
              <Briefcase className="h-4 w-4 text-forest-300" strokeWidth={1.75} aria-hidden="true" />
              <span>Expressions of interest</span>
            </p>
            <h2
              id="applications-heading"
              className="font-display text-[clamp(2.1rem,4vw,3.15rem)] font-bold leading-tight tracking-[0.015em] text-stone-100"
            >
              Jobs &amp; volunteering — applications
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-stone-300">
            These are open expressions of interest only — there are no specific
            job listings, salaries, or deadlines published on this mock page.
          </p>
        </div>

        {/* Four expression-of-interest cards */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {APPLICATION_TRACKS.map((track) => {
            const hasGraftScope = track.scope === 'graft-and-studio';

            return (
              <article
                key={track.id}
                className={`flex h-full flex-col justify-between rounded-[2px] border p-6 sm:p-7 ${
                  hasGraftScope
                    ? 'graft-surface stone-panel graft-card-hover border-grit-700'
                    : 'studio-panel studio-card-hover border-obsidian-700'
                }`}
              >
                <div>
                  <div className="mb-3 flex items-center gap-2.5">
                    <TrackIcon id={track.id} />
                    <h3 className="font-display text-2xl font-bold tracking-[0.015em] text-stone-100">
                      {track.title}
                    </h3>
                  </div>

                  <p className="text-sm leading-relaxed text-stone-300 sm:text-base">
                    {track.description}
                  </p>
                </div>

                <p className="mt-5 border-t border-obsidian-700/70 pt-3.5 text-xs text-stone-400">
                  {track.details.map((detail, idx) => (
                    <span key={detail}>
                      {idx > 0 && (
                        <span aria-hidden="true" className="mx-2 text-stone-400">
                          ·
                        </span>
                      )}
                      <span>{detail}</span>
                    </span>
                  ))}
                </p>
              </article>
            );
          })}
        </div>

        {/* What to include */}
        <div className="mt-8 rounded-[2px] border border-obsidian-700 bg-obsidian-950/75 px-6 py-5 sm:px-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <h3 className="font-display text-xl font-bold tracking-[0.02em] text-stone-100">
              What to include in an application
            </h3>
            <ul className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-stone-300">
              {APPLICATION_CHECKLIST.map((item, idx) => (
                <li key={item} className="inline-flex items-center">
                  {idx > 0 && (
                    <span aria-hidden="true" className="mr-3 text-stone-400">
                      ·
                    </span>
                  )}
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Separate application routes: GRAFT vs infin8 studio */}
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* GRAFT-specific applications */}
          <div className="graft-surface stone-panel graft-card-hover flex flex-col justify-between rounded-[2px] border border-grit-700 p-6 sm:p-8">
            <div>
              <div className="mb-3 flex items-center gap-2.5">
                <GraftMark className="h-7 w-7" />
                <h3 className="font-display text-2xl font-bold tracking-[0.015em] text-stone-100">
                  GRAFT: West Yorkshire applications
                </h3>
              </div>
              <p className="text-sm leading-relaxed text-stone-300">
                Beta testing, voice acting, and collaboration enquiries
                specifically for GRAFT: West Yorkshire go to the GRAFT game
                enquiries address below.
              </p>
            </div>

            <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href={buildMailtoUrl(
                  GRAFT_EMAIL,
                  'GRAFT: West Yorkshire — expression of interest',
                )}
                className="interactive-control inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-[2px] bg-amber-core px-5 py-2.5 text-sm font-semibold text-grit-950 whitespace-nowrap shrink-0 hover:bg-amber-bright hover:shadow-[0_10px_24px_-14px_rgba(233,174,70,0.65)]"
              >
                <Mail className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                <span>Apply for GRAFT ({GRAFT_EMAIL})</span>
              </a>

              <button
                type="button"
                onClick={handleCopyGraftEmail}
                className="interactive-control inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-[2px] border border-grit-600 bg-grit-900 px-4 py-2.5 text-sm font-medium text-stone-200 whitespace-nowrap shrink-0 hover:border-amber-core/75 hover:text-amber-bright"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-amber-bright" strokeWidth={1.75} aria-hidden="true" />
                    <span>GRAFT email copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                    <span>Copy GRAFT email</span>
                  </>
                )}
              </button>

              <span className="sr-only" aria-live="polite">
                {copied ? `${GRAFT_EMAIL} copied to clipboard.` : ''}
              </span>
            </div>
          </div>

          {/* Studio-level applications */}
          <div className="studio-panel studio-card-hover flex flex-col justify-between rounded-[2px] border border-obsidian-700 p-6 sm:p-8">
            <div>
              <div className="mb-3 flex items-center gap-2.5">
                <Infin8Logo className="h-6 w-9" decorative />
                <h3 className="font-display text-2xl font-bold tracking-[0.015em] text-stone-100">
                  infin8 studio applications
                </h3>
              </div>
              <p className="text-sm leading-relaxed text-stone-300">
                General studio-level volunteering, collaboration, and future
                role enquiries for infin8 will open once a dedicated studio
                contact route is confirmed.
              </p>
            </div>

            <div className="mt-6">
              <p className="inline-flex min-h-11 items-center rounded-[2px] border border-violet-400/50 bg-violet-900/35 px-4 py-2.5 text-sm font-medium text-violet-300">
                {STUDIO_APPLICATION_ROUTE_PLACEHOLDER}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
