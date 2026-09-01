import { ArrowRight } from '@phosphor-icons/react'
import { useRef, type MouseEvent as ReactMouseEvent, type ReactNode } from 'react'
import { FLAVORS } from '../../lib/content'
import { Reveal } from '../Reveal'

const BUNDLE = {
  name: 'Variety 4-Pack',
  body: FLAVORS.map((f) => f.name).join(', '),
}

function FlavorCan({ name, colors }: { name: string; colors: readonly [string, string] }) {
  return (
    <div
      className="flex h-full w-20 shrink-0 items-center justify-center overflow-hidden rounded-[1.75rem] shadow-[0_16px_32px_-16px_rgba(0,0,0,0.55)]"
      style={{ background: `linear-gradient(155deg, ${colors[0]}, ${colors[1]})` }}
    >
      <span
        className="font-display text-lg font-extrabold whitespace-nowrap text-[var(--color-cream)]"
        style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
      >
        {name}
      </span>
    </div>
  )
}

function BundleCan() {
  return (
    <div className="flex h-full w-20 shrink-0 gap-1 overflow-hidden rounded-[1.75rem] shadow-[0_16px_32px_-16px_rgba(0,0,0,0.55)]">
      {FLAVORS.map((flavor) => (
        <div key={flavor.name} className="h-full flex-1" style={{ background: flavor.colors[0] }} />
      ))}
    </div>
  )
}

function FlavorCard({ name, body, delay, children }: { name: string; body: string; delay: number; children: ReactNode }) {
  return (
    <Reveal delay={delay} className="flex w-64 shrink-0 snap-start flex-col items-center gap-5 sm:w-72">
      <div className="flex h-80 w-full items-center justify-center rounded-[2rem] bg-[var(--color-cream)]/[0.06] p-6">
        {children}
      </div>
      <div className="text-center">
        <p className="font-display text-lg font-bold text-[var(--color-cream)] sm:text-xl">{name}</p>
        <p className="mt-1.5 text-sm leading-snug text-[var(--color-mustard)] sm:text-base">{body}</p>
      </div>
    </Reveal>
  )
}

export function Flavors() {
  const scrollerRef = useRef<HTMLDivElement>(null)

  function onDragStart(e: ReactMouseEvent) {
    const el = scrollerRef.current
    if (!el) return
    const startX = e.clientX
    const startScroll = el.scrollLeft
    el.classList.add('cursor-grabbing')

    function onMove(ev: MouseEvent) {
      el!.scrollLeft = startScroll - (ev.clientX - startX)
    }
    function onUp() {
      el!.classList.remove('cursor-grabbing')
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseup', onUp)
    }
    window.addEventListener('mousemove', onMove)
    window.addEventListener('mouseup', onUp)
  }

  return (
    <section id="flavors" className="bg-[var(--color-ink)] py-20 sm:py-28">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <div className="flex items-end justify-between gap-6">
          <Reveal>
            <h2 className="font-display text-5xl leading-[0.95] font-extrabold text-[var(--color-cream)] sm:text-7xl">
              Four ways to sin
            </h2>
          </Reveal>
          <p className="hidden shrink-0 items-center gap-2 text-sm font-medium tracking-wide text-[var(--color-cream-dim)] sm:flex">
            Drag to view
            <ArrowRight size={16} weight="bold" />
          </p>
        </div>

        <div
          ref={scrollerRef}
          onMouseDown={onDragStart}
          className="no-scrollbar mt-12 flex cursor-grab gap-6 overflow-x-auto scroll-smooth select-none snap-x snap-mandatory pb-2"
        >
          {FLAVORS.map((flavor, i) => (
            <FlavorCard key={flavor.name} name={flavor.name} body={flavor.body} delay={i * 0.05}>
              <FlavorCan name={flavor.name} colors={flavor.colors} />
            </FlavorCard>
          ))}
          <FlavorCard name={BUNDLE.name} body={BUNDLE.body} delay={FLAVORS.length * 0.05}>
            <BundleCan />
          </FlavorCard>
        </div>
      </div>
    </section>
  )
}
