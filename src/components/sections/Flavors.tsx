import { FLAVORS } from '../../lib/content'
import { Reveal } from '../Reveal'

export function Flavors() {
  return (
    <section id="flavors" className="border-t border-white/5 bg-[var(--color-teal-950)] py-20 sm:py-28">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <Reveal>
          <p className="text-xs font-semibold tracking-[0.18em] text-[var(--color-candy-lilac)] uppercase">
            Pick Your Flavor
          </p>
          <h2 className="mt-3 max-w-md font-display text-4xl font-extrabold leading-tight text-[var(--color-cream)] sm:text-5xl">
            Four ways to sin
          </h2>
        </Reveal>

        <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-4 sm:grid-rows-2">
          {FLAVORS.map((flavor, i) => (
            <Reveal
              key={flavor.name}
              delay={i * 0.05}
              className={`group rounded-3xl border border-white/10 bg-[var(--color-teal-900)] p-6 transition-colors duration-200 ease-out hover:border-white/20 ${
                flavor.big ? 'sm:col-span-2 sm:row-span-2' : i === 1 ? 'sm:col-span-2' : ''
              }`}
            >
              <div className="flex -space-x-3">
                {flavor.colors.map((c, j) => (
                  <span
                    key={j}
                    className="h-10 w-10 rounded-full border-2 border-[var(--color-teal-900)] transition-transform duration-200 ease-out group-hover:translate-y-[-2px]"
                    style={{ background: c }}
                  />
                ))}
              </div>
              <h3 className="mt-5 font-display text-xl font-bold text-[var(--color-cream)]">{flavor.name}</h3>
              <p className="mt-2 max-w-[32ch] text-sm leading-relaxed text-[var(--color-cream-dim)]">
                {flavor.body}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
