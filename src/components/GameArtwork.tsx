import type { GameProject } from '../data/studio';

interface GameArtworkProps {
  gameId: GameProject['id'];
  title: string;
  label: string;
  featured?: boolean;
}

export function GameArtwork({ gameId, title, label, featured = false }: GameArtworkProps) {
  const isGraft = gameId === 'graft';

  return (
    <div
      className={`relative flex flex-col justify-between overflow-hidden border ${
        isGraft ? 'border-grit-700 bg-grit-900' : 'border-obsidian-700 bg-obsidian-900'
      } ${featured ? 'min-h-[250px] lg:min-h-full' : 'aspect-[16/10] w-full'}`}
    >
      {gameId === 'graft' && <GraftPlaceholderSvg title={title} />}
      {gameId === 'mexico-ssgw' && <MexicoPlaceholderSvg title={title} />}
      {gameId === 'recording-studio-tycoon' && <TycoonPlaceholderSvg title={title} />}

      <div
        className={`pointer-events-none relative z-10 mt-auto flex items-center justify-between bg-gradient-to-t ${
          isGraft
            ? 'from-grit-950/95 via-grit-950/75 to-transparent'
            : 'from-obsidian-950/95 via-obsidian-950/75 to-transparent'
        } px-4 py-3 text-xs text-stone-300`}
      >
        <span>{label}</span>
      </div>
    </div>
  );
}

function GraftPlaceholderSvg({ title }: { title: string }) {
  return (
    <svg
      viewBox="0 0 640 380"
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 h-full w-full"
      role="img"
      aria-label={`Placeholder mock artwork for ${title}, showing abstract Yorkshire valley strata and silhouette blocks`}
    >
      <defs>
        <linearGradient id="graftSky" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#141210" />
          <stop offset="58%" stopColor="#1e1913" />
          <stop offset="100%" stopColor="#3c2a12" />
        </linearGradient>
        <radialGradient id="graftGlow" cx="62%" cy="56%" r="48%">
          <stop offset="0%" stopColor="#e9ae46" stopOpacity="0.34" />
          <stop offset="55%" stopColor="#d9952a" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#141210" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="640" height="380" fill="url(#graftSky)" />
      <rect width="640" height="380" fill="url(#graftGlow)" />

      <path
        d="M0 220 L85 186 L180 202 L290 162 L415 190 L525 168 L640 208 L640 380 L0 380 Z"
        fill="#1a1612"
      />
      <path
        d="M0 264 L130 232 L260 250 L370 218 L480 242 L640 226 L640 380 L0 380 Z"
        fill="#13110e"
        stroke="#3a2f22"
        strokeWidth="1"
      />

      <g fill="#0c0b0a" stroke="#2c261f" strokeWidth="1">
        <rect x="64" y="218" width="54" height="100" />
        <rect x="118" y="236" width="84" height="82" />
        <rect x="148" y="152" width="16" height="84" />
        <rect x="202" y="256" width="60" height="62" />
        <rect x="380" y="242" width="90" height="76" />
        <rect x="470" y="210" width="76" height="108" />
        <rect x="546" y="238" width="54" height="80" />
      </g>

      <g fill="#d9952a" opacity="0.72">
        <rect x="78" y="240" width="6" height="9" />
        <rect x="96" y="240" width="6" height="9" />
        <rect x="136" y="258" width="6" height="8" />
        <rect x="158" y="258" width="6" height="8" />
        <rect x="488" y="234" width="6" height="9" />
        <rect x="510" y="234" width="6" height="9" />
        <rect x="404" y="264" width="6" height="8" />
      </g>

      <line x1="0" y1="316" x2="640" y2="316" stroke="#d9952a" strokeOpacity="0.32" strokeWidth="1" />
    </svg>
  );
}

function MexicoPlaceholderSvg({ title }: { title: string }) {
  return (
    <svg
      viewBox="0 0 480 300"
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 h-full w-full"
      role="img"
      aria-label={`Placeholder mock artwork for ${title}, showing abstract urban street-grid geometry`}
    >
      <defs>
        <linearGradient id="mexicoBg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#121c1a" />
          <stop offset="100%" stopColor="#0d0f12" />
        </linearGradient>
        <radialGradient id="mexicoGlow" cx="76%" cy="32%" r="48%">
          <stop offset="0%" stopColor="#4ade9d" stopOpacity="0.22" />
          <stop offset="55%" stopColor="#8b5cf6" stopOpacity="0.08" />
          <stop offset="100%" stopColor="#0d0f12" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="480" height="300" fill="url(#mexicoBg)" />
      <rect width="480" height="300" fill="url(#mexicoGlow)" />

      <g stroke="#293634" strokeWidth="1">
        <line x1="0" y1="190" x2="480" y2="190" />
        <line x1="240" y1="150" x2="0" y2="285" />
        <line x1="240" y1="150" x2="115" y2="300" />
        <line x1="240" y1="150" x2="240" y2="300" />
        <line x1="240" y1="150" x2="365" y2="300" />
        <line x1="240" y1="150" x2="480" y2="285" />
      </g>

      <g fill="#0e1215" stroke="#364644" strokeWidth="1">
        <rect x="24" y="132" width="68" height="68" />
        <rect x="102" y="110" width="54" height="90" />
        <rect x="314" y="118" width="70" height="82" />
        <rect x="394" y="136" width="62" height="64" />
      </g>

      <circle cx="364" cy="86" r="24" fill="none" stroke="#4ade9d" strokeWidth="1.5" strokeOpacity="0.65" />
      <line x1="0" y1="200" x2="480" y2="200" stroke="#4ade9d" strokeOpacity="0.35" strokeWidth="1.5" />
    </svg>
  );
}

function TycoonPlaceholderSvg({ title }: { title: string }) {
  return (
    <svg
      viewBox="0 0 480 300"
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 h-full w-full"
      role="img"
      aria-label={`Placeholder mock artwork for ${title}, showing abstract studio level bars and acoustic panel lines`}
    >
      <defs>
        <linearGradient id="tycoonBg" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#171422" />
          <stop offset="100%" stopColor="#0d0e11" />
        </linearGradient>
        <linearGradient id="tycoonBarGrad" x1="0%" y1="100%" x2="0%" y2="0%">
          <stop offset="0%" stopColor="#145a46" />
          <stop offset="100%" stopColor="#a78bfa" />
        </linearGradient>
      </defs>

      <rect width="480" height="300" fill="url(#tycoonBg)" />

      <g stroke="#292738" strokeWidth="1">
        <line x1="0" y1="60" x2="480" y2="60" />
        <line x1="0" y1="120" x2="480" y2="120" />
        <line x1="0" y1="180" x2="480" y2="180" />
        <line x1="0" y1="240" x2="480" y2="240" />
      </g>

      <g>
        {[
          { x: 64, h: 68, accent: false },
          { x: 96, h: 112, accent: true },
          { x: 128, h: 86, accent: false },
          { x: 160, h: 138, accent: true },
          { x: 192, h: 102, accent: false },
          { x: 224, h: 152, accent: true },
          { x: 256, h: 94, accent: false },
          { x: 288, h: 128, accent: true },
          { x: 320, h: 78, accent: false },
          { x: 352, h: 116, accent: true },
          { x: 384, h: 62, accent: false },
        ].map((bar) => (
          <rect
            key={bar.x}
            x={bar.x}
            y={224 - bar.h}
            width="18"
            height={bar.h}
            fill={bar.accent ? 'url(#tycoonBarGrad)' : '#252936'}
            fillOpacity={bar.accent ? 0.85 : 0.9}
          />
        ))}
      </g>

      <line x1="48" y1="224" x2="432" y2="224" stroke="#a78bfa" strokeOpacity="0.45" strokeWidth="1.5" />
    </svg>
  );
}
