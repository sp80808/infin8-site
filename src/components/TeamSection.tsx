import { Users } from 'lucide-react';
import { FOUNDERS } from '../data/studio';

export function TeamSection() {
  return (
    <section
      id="team"
      aria-labelledby="team-heading"
      className="border-b border-obsidian-800 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-12">
          <p className="infin8-gradient-text mb-2 flex w-fit items-center gap-2 text-xs font-medium tracking-[0.14em]">
            <Users className="h-4 w-4 text-violet-300" strokeWidth={1.75} aria-hidden="true" />
            <span>Ownership</span>
          </p>
          <h2
            id="team-heading"
            className="font-display text-[clamp(2.1rem,4vw,3.15rem)] font-bold leading-tight tracking-[0.015em] text-stone-100"
          >
            Team
          </h2>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-stone-300">
            infin8 is equally owned and founded by Harry and Jordan.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {FOUNDERS.map((founder, index) => (
            <article
              key={founder.id}
              className="studio-panel studio-card-hover flex items-center gap-6 rounded-[2px] border border-obsidian-700 p-6 sm:p-8"
            >
              <div
                aria-hidden="true"
                className={`flex h-20 w-20 shrink-0 items-center justify-center rounded-[2px] border bg-obsidian-950/90 font-display text-4xl font-bold ${
                  index === 0
                    ? 'border-forest-400/55 text-forest-300'
                    : 'border-violet-400/55 text-violet-300'
                }`}
              >
                {founder.initial}
              </div>

              <div>
                <h3 className="font-display text-3xl font-bold leading-none tracking-[0.02em] text-stone-100">
                  {founder.name}
                </h3>
                <p className="mt-2 text-sm text-stone-300">
                  <span>{founder.role}</span>
                  <span aria-hidden="true" className="mx-2 text-stone-400">
                    ·
                  </span>
                  <span className={`tabular-nums ${index === 0 ? 'text-forest-300' : 'text-violet-300'}`}>
                    {founder.ownership}
                  </span>
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
