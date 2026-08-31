import type { MotionValue } from 'motion/react'
import { Reveal } from '../Reveal'
import { CandyCoin, Sparkle, WrappedCandy } from '../brand/CandyBits'
import { LazyGummyStage } from '../three/LazyGummyStage'

export function HeroBeat({ progress }: { progress: MotionValue<number> }) {
  return (
    <div id="hero" className="relative flex min-h-dvh flex-col justify-center px-5 pt-24 pb-16 sm:px-8 lg:pl-8 lg:pr-4 lg:pt-24">
      <WrappedCandy className="pointer-events-none absolute right-8 top-28 hidden h-6 w-12 rotate-12 opacity-70 sm:block lg:right-0" />
      <Sparkle className="pointer-events-none absolute left-3 top-24 hidden h-5 w-5 opacity-80 sm:block" />
      <CandyCoin className="pointer-events-none absolute right-6 bottom-10 h-6 w-6 opacity-50 sm:hidden" />

      <Reveal>
        <h1 className="max-w-xl font-display text-5xl leading-[1.05] font-extrabold text-[var(--color-cream)] sm:text-6xl lg:text-7xl">
          Sinfully delicious.
          <br />
          <span className="text-[var(--color-sin-red)]">Deviously</span> energizing.
        </h1>
      </Reveal>

      <Reveal delay={0.08}>
        <p className="mt-6 max-w-md text-lg leading-relaxed text-[var(--color-cream-dim)]">
          Caffeinated gummies made for the reckless. Real buzz, real focus, zero halo
          required.
        </p>
      </Reveal>

      <Reveal delay={0.16}>
        <div className="mt-9 flex flex-wrap items-center gap-3">
          <a
            href="#cta"
            className="press-feedback rounded-full bg-[var(--color-sin-red)] px-7 py-4 text-base font-semibold text-[var(--color-ink)] shadow-[var(--shadow-glow-red)] transition-transform duration-200 ease-out hover:scale-[1.03]"
          >
            Shop Sinners
          </a>
          <a
            href="#ingredients"
            className="press-feedback rounded-full border border-white/15 px-7 py-4 text-base font-semibold text-[var(--color-cream)] transition-colors duration-200 ease-out hover:bg-white/5"
          >
            See What&apos;s Inside
          </a>
        </div>
      </Reveal>

      <LazyGummyStage progress={progress} className="mt-10 h-[300px] w-full lg:hidden" />
    </div>
  )
}
