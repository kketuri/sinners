import { InstagramLogo, TiktokLogo, XLogo } from '@phosphor-icons/react'
import { Logo } from './brand/Logo'
import { Sparkle } from './brand/CandyBits'

const COLUMNS = [
  {
    heading: 'Shop',
    links: ['All Flavors', 'Variety Pack', 'Subscribe & Save'],
  },
  {
    heading: 'Company',
    links: ['About', 'Ingredients', 'Contact'],
  },
  {
    heading: 'Legal',
    links: ['Terms', 'Privacy', 'Accessibility'],
  },
]

export function Footer() {
  return (
    <footer className="relative overflow-hidden rounded-t-[2.5rem] bg-[var(--color-ink)] px-5 pb-10 pt-16 sm:px-8">
      <Sparkle className="pointer-events-none absolute right-10 top-10 h-5 w-5 opacity-30" fill="var(--color-candy-lilac)" />
      <div className="mx-auto max-w-[1400px]">
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-5">
          <div className="col-span-2">
            <Logo className="h-16" />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[var(--color-cream-dim)]">
              Caffeinated gummies for staying energized, focused, and dialed in. Sinfully
              delicious, on purpose.
            </p>
            <div className="mt-5 flex items-center gap-3">
              <a
                href="#top"
                aria-label="Sinners on Instagram"
                className="press-feedback flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-[var(--color-cream-dim)] transition-colors duration-200 ease-out hover:text-[var(--color-cream)]"
              >
                <InstagramLogo size={18} />
              </a>
              <a
                href="#top"
                aria-label="Sinners on TikTok"
                className="press-feedback flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-[var(--color-cream-dim)] transition-colors duration-200 ease-out hover:text-[var(--color-cream)]"
              >
                <TiktokLogo size={18} />
              </a>
              <a
                href="#top"
                aria-label="Sinners on X"
                className="press-feedback flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-[var(--color-cream-dim)] transition-colors duration-200 ease-out hover:text-[var(--color-cream)]"
              >
                <XLogo size={18} />
              </a>
            </div>
          </div>

          {COLUMNS.map((col) => (
            <div key={col.heading}>
              <p className="text-sm font-semibold text-[var(--color-cream)]">{col.heading}</p>
              <ul className="mt-4 flex flex-col gap-3">
                {col.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#top"
                      className="text-sm text-[var(--color-cream-dim)] transition-colors duration-200 ease-out hover:text-[var(--color-cream)]"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/5 pt-6 text-xs text-[var(--color-cream-dim)]/70 sm:flex-row sm:items-center sm:justify-between">
          <p>Copyright {new Date().getFullYear()} Sinners. All rights reserved.</p>
          <p>Contains caffeine. Not intended for children.</p>
        </div>
      </div>
    </footer>
  )
}
