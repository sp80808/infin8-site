import { ArrowDownRight, Briefcase, Cpu } from 'lucide-react';
import { STUDIO_FULL_NAME } from '../data/studio';
import { Infin8Logo } from './BrandLogo';

export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="studio-strata relative border-b border-obsidian-800 overflow-hidden"
    >
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24 lg:py-28">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="flex flex-col justify-center lg:col-span-7">
            <p className="infin8-gradient-text mb-4 w-fit text-sm font-medium tracking-[0.14em]">
              Independent games studio &amp; engine hub
            </p>

            <h1
              id="hero-heading"
              className="font-display text-[clamp(3.25rem,8vw,6.25rem)] font-bold leading-[0.94] tracking-[0.015em] text-stone-100"
            >
              <span className="infin8-gradient-text">infin8</span>{' '}
              <span className="text-stone-100">studio</span>
            </h1>

            <p className="sr-only">{STUDIO_FULL_NAME}</p>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-stone-300 sm:text-lg">
              infin8 is an independent games company founded and owned 50/50 by
              Harry and Jordan. We build original games with a native Rust and
              wgpu foundation and Web Audio sound.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <a
                href="#games"
                className="interactive-control inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-[2px] border border-forest-600/80 bg-forest-700 px-6 py-3 text-sm font-semibold tracking-wide text-stone-100 whitespace-nowrap shrink-0 hover:border-violet-400/70 hover:bg-forest-600 hover:shadow-[0_10px_28px_-14px_rgba(26,115,89,0.7)]"
              >
                <span>View games</span>
                <ArrowDownRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              </a>

              <a
                href="#applications"
                className="interactive-control inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-[2px] border border-violet-400/55 bg-violet-900/40 px-6 py-3 text-sm font-semibold tracking-wide text-violet-300 whitespace-nowrap shrink-0 hover:border-violet-300 hover:bg-violet-700/60 hover:text-stone-100"
              >
                <Briefcase className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                <span>Jobs &amp; volunteering</span>
              </a>

              <a
                href="#engine"
                className="interactive-control inline-flex min-h-11 min-w-11 items-center justify-center gap-2 px-3 py-2.5 text-sm font-medium text-stone-300 underline decoration-forest-400/55 underline-offset-4 whitespace-nowrap shrink-0 hover:text-forest-300 hover:decoration-forest-300"
              >
                <Cpu className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                <span>Explore engine</span>
              </a>
            </div>
          </div>

          <div className="flex flex-col lg:col-span-5">
            <div className="studio-panel studio-card-hover relative flex h-full min-h-[260px] flex-col justify-between overflow-hidden rounded-[2px] border border-obsidian-700 p-6 sm:p-8">
              <div className="relative flex flex-1 items-center justify-center py-6">
                <svg
                  viewBox="0 0 420 220"
                  className="pointer-events-none absolute inset-0 h-full w-full opacity-90"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id="studioHorizon" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#145a46" stopOpacity="0.1" />
                      <stop offset="48%" stopColor="#4ade9d" stopOpacity="0.65" />
                      <stop offset="100%" stopColor="#a78bfa" stopOpacity="0.45" />
                    </linearGradient>
                  </defs>
                  <g stroke="#292f38" strokeWidth="1">
                    <line x1="0" y1="55" x2="420" y2="55" />
                    <line x1="0" y1="110" x2="420" y2="110" />
                    <line x1="0" y1="165" x2="420" y2="165" />
                    <line x1="105" y1="0" x2="105" y2="220" />
                    <line x1="210" y1="0" x2="210" y2="220" />
                    <line x1="315" y1="0" x2="315" y2="220" />
                  </g>
                  <rect x="0" y="109" width="420" height="2" fill="url(#studioHorizon)" />
                </svg>

                <div className="relative z-10 flex flex-col items-center gap-3 rounded-[2px] border border-obsidian-700/90 bg-obsidian-950/75 px-8 py-6 backdrop-blur-xs">
                  <Infin8Logo className="h-20 w-32" />
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between gap-4 border-t border-obsidian-700/80 pt-4 text-xs text-stone-400">
                <span>Decorative studio mark</span>
                <span>Harry &amp; Jordan (50/50)</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
