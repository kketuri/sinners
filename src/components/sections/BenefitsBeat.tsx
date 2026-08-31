import { Barbell, Lightning, Target } from '@phosphor-icons/react'
import { BENEFITS } from '../../lib/content'
import { Reveal } from '../Reveal'

const ICONS = { energized: Lightning, focused: Target, workouts: Barbell }

export function BenefitsBeat() {
  const [primary, ...rest] = BENEFITS

  return (
    <div id="benefits" className="flex min-h-dvh flex-col justify-center px-5 py-20 sm:px-8 lg:pl-8 lg:pr-4">
      <Reveal>
        <h2 className="max-w-md font-display text-4xl font-extrabold leading-tight text-[var(--color-ink)] sm:text-5xl">
          Built for what&apos;s next
        </h2>
        <p className="mt-3 max-w-sm text-base leading-relaxed text-[var(--color-ink-dim)]">
          One formula, three reasons people keep a pack in every bag they own.
        </p>
      </Reveal>

      <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-5">
        <BenefitTile item={primary} large />
        <div className="grid grid-cols-1 gap-3 sm:col-span-2 sm:grid-rows-2">
          {rest.map((item, i) => (
            <BenefitTile key={item.key} item={item} delay={0.08 + i * 0.06} />
          ))}
        </div>
      </div>
    </div>
  )
}

function BenefitTile({
  item,
  large,
  delay = 0,
}: {
  item: (typeof BENEFITS)[number]
  large?: boolean
  delay?: number
}) {
  const Icon = ICONS[item.key as keyof typeof ICONS]

  return (
    <Reveal
      delay={delay}
      className={`rounded-3xl border border-black/5 bg-white p-6 shadow-[var(--shadow-card)] ${large ? 'sm:col-span-3' : ''}`}
      style={{ background: `linear-gradient(160deg, ${item.color}22, #ffffff)` }}
    >
      <div
        className="flex h-11 w-11 items-center justify-center rounded-2xl"
        style={{ background: `${item.color}26`, color: item.color }}
      >
        <Icon size={22} weight="bold" />
      </div>
      <h3 className="mt-4 font-display text-2xl font-bold text-[var(--color-ink)]">{item.title}</h3>
      <p className="mt-2 max-w-[38ch] text-sm leading-relaxed text-[var(--color-ink-dim)]">{item.body}</p>
      <div className="mt-4 flex items-baseline gap-2">
        <span className="font-display text-3xl font-extrabold" style={{ color: item.color }}>
          {item.stat}
        </span>
        <span className="text-xs text-[var(--color-ink-dim)]">{item.statLabel}</span>
      </div>
    </Reveal>
  )
}
