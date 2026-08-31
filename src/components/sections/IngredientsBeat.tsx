import { INGREDIENTS } from '../../lib/content'
import { Reveal } from '../Reveal'

export function IngredientsBeat() {
  const [feature, ...rest] = INGREDIENTS

  return (
    <div id="ingredients" className="flex min-h-dvh flex-col justify-center px-5 py-20 sm:px-8 lg:pl-8 lg:pr-4">
      <Reveal>
        <p className="text-xs font-semibold tracking-[0.18em] text-[var(--color-candy-orange)] uppercase">
          The Contents
        </p>
        <h2 className="mt-3 max-w-md font-display text-4xl font-extrabold leading-tight text-[var(--color-cream)] sm:text-5xl">
          What&apos;s actually in the pack
        </h2>
      </Reveal>

      <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-4 sm:grid-rows-2">
        <Reveal
          className="rounded-3xl border border-white/10 p-6 sm:col-span-2 sm:row-span-2"
          style={{ background: `linear-gradient(155deg, ${feature.color}33, var(--color-teal-900))` }}
          delay={0.05}
        >
          <span className="font-display text-5xl font-extrabold" style={{ color: feature.color }}>
            {feature.amount}
          </span>
          <p className="mt-2 text-xl font-semibold text-[var(--color-cream)]">{feature.name}</p>
          <p className="mt-2 max-w-[32ch] text-sm leading-relaxed text-[var(--color-cream-dim)]">
            {feature.note}
          </p>
        </Reveal>

        {rest.map((item, i) => (
          <Reveal
            key={item.name}
            delay={0.08 + i * 0.05}
            className="rounded-3xl border border-white/10 bg-[var(--color-teal-900)] p-5"
          >
            <span className="font-display text-2xl font-bold" style={{ color: item.color }}>
              {item.amount}
            </span>
            <p className="mt-1 text-sm font-semibold text-[var(--color-cream)]">{item.name}</p>
            <p className="mt-1.5 text-xs leading-relaxed text-[var(--color-cream-dim)]">{item.note}</p>
          </Reveal>
        ))}
      </div>
    </div>
  )
}
