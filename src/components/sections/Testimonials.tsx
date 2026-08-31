import { Quotes } from '@phosphor-icons/react'
import { TESTIMONIALS } from '../../lib/content'
import { Reveal } from '../Reveal'

export function Testimonials() {
  return (
    <section id="reviews" className="border-t border-white/5 bg-[var(--color-ink)] py-20 sm:py-28">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <Reveal>
          <h2 className="max-w-md font-display text-4xl font-extrabold leading-tight text-[var(--color-cream)] sm:text-5xl">
            Repeat offenders
          </h2>
        </Reveal>

        <div className="mt-10 flex flex-col gap-5">
          {TESTIMONIALS.map((t, i) => (
            <Reveal
              key={t.name}
              delay={i * 0.06}
              className={`max-w-xl rounded-3xl border border-white/10 bg-[var(--color-teal-900)] p-7 sm:p-8 ${
                i % 2 === 1 ? 'self-end text-right' : 'self-start'
              }`}
            >
              <Quotes
                size={28}
                weight="fill"
                className={i % 2 === 1 ? 'ml-auto text-[var(--color-sin-red)]' : 'text-[var(--color-sin-red)]'}
              />
              <p className="mt-4 text-lg leading-relaxed text-[var(--color-cream)]">{t.quote}</p>
              <p className="mt-5 text-sm font-semibold text-[var(--color-cream)]">
                {t.name}
                <span className="ml-2 font-normal text-[var(--color-cream-dim)]">{t.role}</span>
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
