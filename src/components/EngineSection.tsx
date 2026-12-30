import { AudioWaveform, Cpu, Layers } from 'lucide-react';
import { ENGINE_LAYERS, type EngineLayer } from '../data/studio';

function EngineIcon({ id }: { id: EngineLayer['id'] }) {
  switch (id) {
    case 'rust':
      return <Cpu className="h-5 w-5 text-forest-300" strokeWidth={1.75} aria-hidden="true" />;
    case 'wgpu':
      return <Layers className="h-5 w-5 text-violet-300" strokeWidth={1.75} aria-hidden="true" />;
    case 'web-audio':
      return <AudioWaveform className="h-5 w-5 text-forest-300" strokeWidth={1.75} aria-hidden="true" />;
  }
}

export function EngineSection() {
  return (
    <section
      id="engine"
      aria-labelledby="engine-heading"
      className="border-b border-obsidian-800 bg-obsidian-900/65 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-center lg:col-span-5">
            <p className="infin8-gradient-text mb-2 flex w-fit items-center gap-2 text-xs font-medium tracking-[0.14em]">
              <Cpu className="h-4 w-4 text-forest-300" strokeWidth={1.75} aria-hidden="true" />
              <span>Technology</span>
            </p>
            <h2
              id="engine-heading"
              className="font-display text-[clamp(2.1rem,4vw,3.15rem)] font-bold leading-tight tracking-[0.015em] text-stone-100"
            >
              Engine &amp; foundations
            </h2>
            <p className="mt-4 text-base leading-relaxed text-stone-300">
              Our engine work is built on native Rust with wgpu for graphics and
              Web Audio for sound — a straightforward foundation designed to
              keep our projects clean and focused.
            </p>

            {/* Minimal architectural stack diagram */}
            <div className="studio-card-hover mt-8 rounded-[2px] border border-obsidian-700 bg-obsidian-950/80 p-5">
              <svg
                viewBox="0 0 360 132"
                className="w-full h-auto"
                role="img"
                aria-label="Schematic diagram of the three technology layers: Rust core, wgpu graphics, and Web Audio sound"
              >
                <defs>
                  <linearGradient id="engineRustBorder" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#4ade9d" />
                    <stop offset="100%" stopColor="#a78bfa" />
                  </linearGradient>
                </defs>
                <rect x="8" y="8" width="344" height="32" fill="#15181c" stroke="url(#engineRustBorder)" strokeWidth="1.25" />
                <text x="22" y="29" fill="#f2ede4" fontFamily="DM Sans, sans-serif" fontSize="13" fontWeight="600">
                  Rust
                </text>
                <text x="338" y="29" textAnchor="end" fill="#7ae8b8" fontFamily="DM Sans, sans-serif" fontSize="11">
                  Core
                </text>

                <rect x="8" y="50" width="166" height="32" fill="#15181c" stroke="#3c4450" strokeWidth="1" />
                <text x="22" y="71" fill="#f2ede4" fontFamily="DM Sans, sans-serif" fontSize="13" fontWeight="600">
                  wgpu
                </text>
                <text x="160" y="71" textAnchor="end" fill="#c4b5fd" fontFamily="DM Sans, sans-serif" fontSize="11">
                  Graphics
                </text>

                <rect x="186" y="50" width="166" height="32" fill="#15181c" stroke="#3c4450" strokeWidth="1" />
                <text x="200" y="71" fill="#f2ede4" fontFamily="DM Sans, sans-serif" fontSize="13" fontWeight="600">
                  Web Audio
                </text>
                <text x="338" y="71" textAnchor="end" fill="#7ae8b8" fontFamily="DM Sans, sans-serif" fontSize="11">
                  Sound
                </text>

                <line x1="91" y1="40" x2="91" y2="50" stroke="#4ade9d" strokeOpacity="0.65" strokeWidth="1" />
                <line x1="269" y1="40" x2="269" y2="50" stroke="#a78bfa" strokeOpacity="0.65" strokeWidth="1" />

                <line x1="8" y1="102" x2="352" y2="102" stroke="#292f38" strokeWidth="1" />
                <text x="8" y="120" fill="#a89f91" fontFamily="DM Sans, sans-serif" fontSize="11">
                  Simplified overview of our core technology stack
                </text>
              </svg>
            </div>
          </div>

          <div className="flex flex-col justify-center lg:col-span-7">
            <ol className="divide-y divide-obsidian-700/90 border-y border-obsidian-700/90">
              {ENGINE_LAYERS.map((layer, index) => (
                <li
                  key={layer.id}
                  className="grid grid-cols-1 gap-3 py-6 sm:grid-cols-12 sm:items-baseline sm:gap-6"
                >
                  <div className="sm:col-span-4 flex items-center gap-3">
                    <EngineIcon id={layer.id} />
                    <span className="tabular-nums text-xs font-medium text-violet-300">
                      0{index + 1}
                    </span>
                    <h3 className="font-display text-2xl font-bold tracking-[0.02em] text-stone-100">
                      {layer.name}
                    </h3>
                  </div>
                  <div className="sm:col-span-8">
                    <p className="text-xs font-medium tracking-wide text-stone-400">
                      {layer.category}
                    </p>
                    <p className="mt-1.5 text-base leading-relaxed text-stone-300">
                      {layer.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
