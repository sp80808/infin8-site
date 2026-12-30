import { MOCK_NOTICE } from '../data/studio';

export function NoticeBanner() {
  return (
    <div
      role="note"
      aria-label="Prototype notice"
      className="relative z-40 border-b border-obsidian-700/90 bg-obsidian-900 px-4 py-2 text-center text-xs tracking-wide text-stone-300"
    >
      <span className="font-medium text-violet-300">{MOCK_NOTICE}</span>
    </div>
  );
}
