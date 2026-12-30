import { AtSign, Briefcase, Mail } from 'lucide-react';
import {
  MOCK_NOTICE,
  NAV_ITEMS,
  STUDIO_CONTACT_PLACEHOLDER,
  STUDIO_NAME,
  STUDIO_SOCIALS_PLACEHOLDER,
} from '../data/studio';
import { Infin8Logo } from './BrandLogo';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-obsidian-950 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 border-b border-obsidian-800 pb-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <a
              href="#top"
              className="interactive-control inline-flex min-h-11 min-w-11 items-center gap-2.5 pr-2 font-display text-3xl font-bold tracking-[0.06em] text-stone-100 hover:text-forest-300"
              aria-label="infin8 studio home"
            >
              <Infin8Logo className="h-7 w-11" />
              <span>{STUDIO_NAME}</span>
            </a>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-stone-400">
              Independent games company founded and owned 50/50 by Harry and
              Jordan.
            </p>
          </div>

          <div className="md:col-span-4">
            <h2
              id="contact-heading"
              className="font-display text-xl font-bold tracking-[0.03em] text-stone-100"
            >
              Studio contact
            </h2>
            <dl className="mt-4 space-y-4 text-sm">
              <div>
                <dt className="flex items-center gap-1.5 text-xs text-stone-400">
                  <Mail className="h-3.5 w-3.5 text-forest-300" strokeWidth={1.75} aria-hidden="true" />
                  <span>Email</span>
                </dt>
                <dd className="mt-1 text-stone-200">
                  {STUDIO_CONTACT_PLACEHOLDER}
                </dd>
              </div>
              <div>
                <dt className="flex items-center gap-1.5 text-xs text-stone-400">
                  <AtSign className="h-3.5 w-3.5 text-violet-300" strokeWidth={1.75} aria-hidden="true" />
                  <span>Socials</span>
                </dt>
                <dd className="mt-1 text-stone-200">
                  {STUDIO_SOCIALS_PLACEHOLDER}
                </dd>
              </div>
            </dl>

            <div className="mt-5">
              <a
                href="#applications"
                className="interactive-control inline-flex min-h-11 min-w-11 items-center gap-2 text-sm font-medium text-forest-300 underline decoration-forest-400/50 underline-offset-4 hover:text-violet-300 hover:decoration-violet-300"
              >
                <Briefcase className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                <span>Go to jobs &amp; volunteering</span>
              </a>
            </div>
          </div>

          <div className="md:col-span-3">
            <h2 className="font-display text-xl font-bold tracking-[0.03em] text-stone-100">
              Sections
            </h2>
            <ul className="mt-3 space-y-0.5 text-sm text-stone-400">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="inline-flex min-h-11 min-w-11 items-center px-1 transition-colors hover:text-forest-300"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-3 pt-8 text-xs text-stone-400 sm:flex-row sm:items-center sm:justify-between">
          <p className="tabular-nums">
            &copy; {year} {STUDIO_NAME}. All rights reserved.
          </p>
          <p className="font-medium text-violet-300">{MOCK_NOTICE}</p>
        </div>
      </div>
    </footer>
  );
}
