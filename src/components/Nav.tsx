import { List, X } from '@phosphor-icons/react'
import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'
import { Logo } from './brand/Logo'

function jumpToIngredients() {
  const desktop = document.getElementById('story')
  if (desktop && desktop.offsetHeight > 0) {
    window.scrollTo({ top: desktop.offsetTop + desktop.offsetHeight * 0.4, behavior: 'smooth' })
    return
  }
  document.getElementById('story-mobile')?.scrollIntoView({ behavior: 'smooth' })
}

const LINKS = [
  { label: "What's Inside", onClick: jumpToIngredients },
  { label: 'Shop', href: '#shop' },
  { label: 'Flavors', href: '#flavors' },
  { label: 'Reviews', href: '#reviews' },
] as const

export function Nav() {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <nav className="mx-auto flex h-20 max-w-[1400px] items-center justify-between px-5 sm:h-24 sm:px-8">
        <div className="flex h-full items-center rounded-full border border-black/5 bg-[var(--color-cream)]/90 px-3 shadow-[var(--shadow-card)] backdrop-blur-md sm:px-4">
          <a href="#top" className="press-feedback">
            <Logo className="h-16 sm:h-20" />
          </a>
        </div>

        <div className="hidden items-center gap-1 rounded-full border border-black/5 bg-[var(--color-cream)]/90 px-2 py-2 shadow-[var(--shadow-card)] backdrop-blur-md lg:flex">
          {LINKS.map((link) => (
            <a
              key={link.label}
              href={'href' in link ? link.href : '#story'}
              onClick={
                'onClick' in link
                  ? (e) => {
                      e.preventDefault()
                      link.onClick()
                    }
                  : undefined
              }
              className="press-feedback rounded-full px-4 py-2 text-sm font-medium text-[var(--color-ink-soft)] transition-colors duration-200 ease-out hover:bg-black/5 hover:text-[var(--color-ink)]"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <a
            href="#shop"
            className="press-feedback hidden rounded-full bg-[var(--color-sin-red)] px-5 py-3 text-sm font-semibold text-[var(--color-cream)] shadow-[var(--shadow-glow-red)] transition-[transform,box-shadow] duration-200 ease-out hover:scale-[1.05] hover:shadow-[var(--shadow-glow-red-lg)] sm:inline-block"
          >
            Shop Sinners
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            className="press-feedback flex h-11 w-11 items-center justify-center rounded-full border border-black/5 bg-[var(--color-cream)]/90 text-[var(--color-ink)] shadow-[var(--shadow-card)] backdrop-blur-md lg:hidden"
          >
            {open ? <X size={20} weight="bold" /> : <List size={20} weight="bold" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, transform: 'translateY(-8px) scale(0.98)' }}
            animate={{ opacity: 1, transform: 'translateY(0px) scale(1)' }}
            exit={{ opacity: 0, transform: 'translateY(-8px) scale(0.98)' }}
            transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
            style={{ transformOrigin: 'top right' }}
            className="mx-5 mt-2 flex flex-col gap-1 rounded-3xl border border-black/5 bg-[var(--color-cream)] p-3 shadow-2xl lg:hidden"
          >
            {LINKS.map((link) => (
              <a
                key={link.label}
                href={'href' in link ? link.href : '#story-mobile'}
                onClick={(e) => {
                  setOpen(false)
                  if ('onClick' in link) {
                    e.preventDefault()
                    link.onClick()
                  }
                }}
                className="press-feedback rounded-2xl px-4 py-3 text-base font-medium text-[var(--color-ink)] hover:bg-black/5"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#shop"
              onClick={() => setOpen(false)}
              className="press-feedback mt-1 rounded-2xl bg-[var(--color-sin-red)] px-4 py-3 text-center text-base font-semibold text-[var(--color-cream)]"
            >
              Shop Sinners
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
