import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS, STUDIO_NAME } from '../data/studio';
import { Infin8Logo } from './BrandLogo';

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) {
      return;
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-50 border-b border-obsidian-700/80 bg-obsidian-950/92 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-5 sm:px-8">
        <a
          href="#top"
          className="interactive-control inline-flex min-h-11 min-w-11 items-center gap-2.5 px-1 font-display text-2xl font-bold tracking-[0.06em] text-stone-100 whitespace-nowrap shrink-0 hover:text-forest-300"
          aria-label="infin8 studio home"
        >
          <Infin8Logo className="h-6 w-9" />
          <span>{STUDIO_NAME}</span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-2 text-sm font-medium text-stone-300"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative inline-flex min-h-11 min-w-11 items-center justify-center px-3 whitespace-nowrap shrink-0 transition-colors hover:text-stone-100 after:absolute after:bottom-2.5 after:left-3 after:right-3 after:h-px after:origin-left after:scale-x-0 after:bg-gradient-to-r after:from-forest-400 after:to-violet-400 after:transition-transform after:duration-200 hover:after:scale-x-100"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center shrink-0">
          <a
            href="#applications"
            className="interactive-control inline-flex min-h-11 min-w-11 items-center justify-center rounded-[2px] border border-forest-600/80 bg-forest-700 px-4 py-2.5 text-xs font-semibold tracking-wide text-stone-100 whitespace-nowrap shrink-0 hover:border-violet-400/60 hover:bg-forest-600"
          >
            Apply
          </a>
        </div>

        <button
          type="button"
          className="interactive-control inline-flex h-11 w-11 items-center justify-center rounded-[2px] border border-obsidian-700 bg-obsidian-900 text-stone-100 md:hidden hover:border-violet-400/70 hover:text-forest-300"
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? (
            <X className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
          )}
        </button>
      </div>

      {menuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="border-t border-obsidian-700/80 bg-obsidian-900 px-5 py-4 md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex min-h-11 items-center border-b border-obsidian-800 px-2 text-base font-medium text-stone-200 transition-colors hover:text-forest-300"
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li className="pt-3">
              <a
                href="#applications"
                onClick={() => setMenuOpen(false)}
                className="interactive-control flex min-h-11 w-full items-center justify-center rounded-[2px] border border-forest-600/80 bg-forest-700 px-4 py-2.5 text-sm font-semibold text-stone-100 hover:border-violet-400/60 hover:bg-forest-600"
              >
                Apply
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
