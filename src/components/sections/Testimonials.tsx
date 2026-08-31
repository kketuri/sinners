import { Quotes } from '@phosphor-icons/react'
import { TESTIMONIALS } from '../../lib/content'
import { Reveal } from '../Reveal'

export function Testimonials() {
  return (
    <section id="reviews" className="bg-[var(--color-sky-bold)] py-20 sm:py-28">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <Reveal>
          <h2 className="max-w-lg font-display text-5xl leading-[0.95] font-extrabold text-[var(--color-cream)] text-stroke-lg sm:text-6xl">
            Repeat offenders
          </h2>
        </Reveal>

        <div className="mt-12 flex flex-col gap-6">
          {TESTIMONIALS.map((t, i) => (
            <Reveal
              key={t.name}
              delay={i * 0.06}
              className={`sticker-card max-w-xl rounded-[1.75rem] bg-[var(--color-cream)] p-7 sm:p-9 ${
                i % 2 === 1 ? 'self-end text-right' : 'self-start'
              }`}
            >
              <Quotes
                size={32}
                weight="fill"
                className={i % 2 === 1 ? 'ml-auto text-[var(--color-sin-red)]' : 'text-[var(--color-sin-red)]'}
              />
              <p className="mt-4 text-xl leading-relaxed text-[var(--color-ink)] sm:text-2xl">{t.quote}</p>
              <p className="mt-6 text-base font-semibold text-[var(--color-ink)]">
                {t.name}
                <span className="ml-2 font-normal text-[var(--color-ink-dim)]">{t.role}</span>
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
