import { CheckCircle } from '@phosphor-icons/react'
import { animate, useMotionValue, type MotionValue } from 'motion/react'
import { useRef, useState, type CSSProperties, type MouseEvent } from 'react'
import { FLAVORS } from '../../lib/content'
import { LazyGummyStage } from '../three/LazyGummyStage'
import { Reveal } from '../Reveal'

const TRAITS = [
  { key: 'sweet', label: 'Sweet' },
  { key: 'sour', label: 'Sour' },
  { key: 'buzz', label: 'Buzz' },
] as const

// THREE.Color can't parse `var(--token)` strings, so resolve them to their computed hex first.
function resolveCssVar(value: string): string {
  const match = /^var\((--[\w-]+)\)$/.exec(value.trim())
  if (!match) return value
  const resolved = getComputedStyle(document.documentElement).getPropertyValue(match[1]).trim()
  return resolved || value
}

function threeStops(colors: readonly [string, string]): [string, string, string] {
  const a = resolveCssVar(colors[0])
  const b = resolveCssVar(colors[1])
  return [a, b, a]
}

function TasteBar({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <div className="flex items-center gap-2">
      <span className="w-9 shrink-0 text-[0.65rem] font-semibold tracking-wide text-[var(--color-ink-dim)] uppercase">
        {label}
      </span>
      <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-[var(--color-ink)]/10">
        <div className="h-full rounded-full" style={{ width: `${value * 10}%`, background: color }} />
      </div>
    </div>
  )
}

function FlavorPreview({ progress, colors, name, index }: { progress: MotionValue<number>; colors: [string, string, string]; name: string; index: number }) {
  return (
    <div className="sticker-card-sm hidden w-44 shrink-0 flex-col items-center rounded-[1.5rem] bg-[var(--color-cream)] p-4 sm:flex">
      <LazyGummyStage progress={progress} colors={colors} className="h-28 w-28" />
      <p className="mt-1 text-[0.65rem] font-bold tracking-[0.18em] text-[var(--color-ink-dim)] uppercase">
        No. 0{index + 1}
      </p>
      <p className="text-center font-display text-base leading-tight font-bold text-[var(--color-ink)]">{name}</p>
    </div>
  )
}

export function Flavors() {
  const [selected, setSelected] = useState(0)
  const spinProgress = useMotionValue(0)
  const spinTarget = useRef(0)

  function selectFlavor(i: number) {
    if (i === selected) return
    setSelected(i)
    spinTarget.current = spinTarget.current === 0 ? 1 : 0
    animate(spinProgress, spinTarget.current, { duration: 0.8, ease: [0.23, 1, 0.32, 1] })
  }

  function handleShine(e: MouseEvent<HTMLButtonElement>) {
    const rect = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--mx', `${((e.clientX - rect.left) / rect.width) * 100}%`)
    e.currentTarget.style.setProperty('--my', `${((e.clientY - rect.top) / rect.height) * 100}%`)
  }

  const active = FLAVORS[selected]

  return (
    <section id="flavors" className="bg-[var(--color-mustard)] py-20 sm:py-28">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-end">
          <Reveal>
            <h2 className="max-w-2xl font-display text-5xl leading-[0.95] font-extrabold text-[var(--color-ink)] text-stroke-lg sm:text-7xl">
              Four ways to sin
            </h2>
            <p className="mt-5 max-w-md text-base leading-relaxed text-[var(--color-ink)]">
              Four flavors in the first batch. Each one looks harmless. Each one hits back.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <FlavorPreview progress={spinProgress} colors={threeStops(active.colors)} name={active.name} index={selected} />
          </Reveal>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-4 sm:grid-rows-2">
          {FLAVORS.map((flavor, i) => (
            <Reveal
              key={flavor.name}
              delay={i * 0.05}
              className={flavor.big ? 'sm:col-span-2 sm:row-span-2' : i === 1 ? 'sm:col-span-2' : ''}
            >
              <button
                type="button"
                onClick={() => selectFlavor(i)}
                onMouseMove={handleShine}
                aria-pressed={selected === i}
                style={{ '--mx': '50%', '--my': '50%' } as CSSProperties}
                className={`sticker-card group relative w-full overflow-hidden rounded-[1.75rem] bg-[var(--color-cream)] p-6 text-left transition-transform duration-200 ease-out hover:-translate-y-1 sm:p-7 ${
                  selected === i ? '-translate-y-1' : ''
                }`}
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 ease-out group-hover:opacity-100"
                  style={{
                    background: 'radial-gradient(circle at var(--mx) var(--my), rgba(255,255,255,0.55), transparent 55%)',
                  }}
                />

                <span
                  className="sticker-badge absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full transition-transform duration-200 ease-out group-hover:scale-110 sm:h-14 sm:w-14"
                  style={{ background: flavor.colors[0] }}
                >
                  {selected === i && (
                    <CheckCircle size={20} weight="fill" className="text-[var(--color-cream)]" />
                  )}
                </span>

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

                <div className="mt-5 flex flex-col gap-2">
                  {TRAITS.map((trait) => (
                    <TasteBar
                      key={trait.key}
                      label={trait.label}
                      value={flavor.profile[trait.key]}
                      color={flavor.colors[0]}
                    />
                  ))}
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
