import { BRAND_SCENES } from '../../lib/content'
import { Mascot } from '../brand/Mascot'
import { Reveal } from '../Reveal'

export function BrandWorld() {
  return (
    <section className="border-t border-white/5 bg-[var(--color-ink)] py-20 sm:py-28">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <Reveal>
          <h2 className="max-w-lg font-display text-4xl font-extrabold leading-tight text-[var(--color-cream)] sm:text-5xl">
            He is not a good angel.
          </h2>
          <p className="mt-3 max-w-md text-base leading-relaxed text-[var(--color-cream-dim)]">
            Wings for show, horns for everything else. Follow him around the factory.
          </p>
        </Reveal>
      </div>

      <div className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 sm:px-8">
        {BRAND_SCENES.map((scene, i) => (
          <Reveal
            key={scene.title}
            delay={i * 0.06}
            className="w-[78vw] shrink-0 snap-center rounded-3xl border border-white/10 p-8 sm:w-[380px]"
            style={{ background: scene.bg }}
          >
            <div
              className="flex h-16 w-16 items-center justify-center rounded-2xl"
              style={{ background: `${scene.accent}26` }}
            >
              <Mascot className="h-11 w-11" horn={scene.accent} />
            </div>
            <h3 className="mt-6 font-display text-2xl font-bold text-[var(--color-cream)]">{scene.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-[var(--color-cream-dim)]">{scene.body}</p>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
