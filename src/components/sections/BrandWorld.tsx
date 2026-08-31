import sceneCornerStore from '../../assets/brand/scene-corner-store.svg'
import sceneFactory from '../../assets/brand/scene-factory.svg'
import sceneVendingHeist from '../../assets/brand/scene-vending-heist.svg'
import { BRAND_SCENES } from '../../lib/content'
import { Reveal } from '../Reveal'

const SCENE_IMAGES = [sceneVendingHeist, sceneFactory, sceneCornerStore]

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
            className="w-[85vw] shrink-0 snap-center overflow-hidden rounded-3xl border border-white/10 bg-[var(--color-teal-950)] sm:w-[460px]"
          >
            <img
              src={SCENE_IMAGES[i]}
              alt={`${scene.title}: ${scene.body}`}
              loading="lazy"
              decoding="async"
              className="aspect-[1584/672] w-full object-cover"
              draggable={false}
            />
            <div className="p-6">
              <h3 className="font-display text-2xl font-bold text-[var(--color-cream)]">{scene.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--color-cream-dim)]">{scene.body}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
