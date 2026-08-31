import { FLAVORS } from '../../lib/content'
import { Reveal } from '../Reveal'

export function Flavors() {
  return (
    <section id="flavors" className="bg-[var(--color-mustard)] py-20 sm:py-28">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <Reveal>
          <h2 className="max-w-2xl font-display text-5xl leading-[0.95] font-extrabold text-[var(--color-cream)] text-stroke-lg sm:text-7xl">
            Four ways to sin
          </h2>
          <p className="mt-5 max-w-md text-base leading-relaxed text-[var(--color-ink)]">
            Four flavors in the first batch. Each one looks harmless. Each one hits back.
          </p>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-4 sm:grid-rows-2">
          {FLAVORS.map((flavor, i) => (
            <Reveal
              key={flavor.name}
              delay={i * 0.05}
              className={`sticker-card group relative rounded-[1.75rem] bg-[var(--color-cream)] p-6 transition-transform duration-200 ease-out hover:-translate-y-1 sm:p-7 ${
                flavor.big ? 'sm:col-span-2 sm:row-span-2' : i === 1 ? 'sm:col-span-2' : ''
              }`}
            >
              <span
                className="sticker-badge absolute right-5 top-5 h-11 w-11 rounded-full transition-transform duration-200 ease-out group-hover:scale-110 sm:h-14 sm:w-14"
                style={{ background: flavor.colors[0] }}
              />
              <p className="text-xs font-bold tracking-[0.18em] text-[var(--color-ink-dim)] uppercase">
                No. 0{i + 1}
              </p>
              <h3
                className="mt-2 max-w-[80%] font-display text-3xl font-extrabold leading-[0.95] text-stroke sm:text-4xl"
                style={{ color: flavor.colors[0] }}
              >
                {flavor.name}
              </h3>
              <p className="mt-3 max-w-[32ch] text-sm leading-relaxed text-[var(--color-ink-dim)] sm:text-base">
                {flavor.body}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
