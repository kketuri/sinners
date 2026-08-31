import { Barbell, Lightning, Target } from '@phosphor-icons/react'
import { motion, useMotionTemplate, useMotionValue, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'
import heroBg from '../../assets/brand/hero-park-factory.webp'
import { BENEFITS, INGREDIENTS } from '../../lib/content'
import { Bubble } from '../Bubble'
import { Reveal } from '../Reveal'
import { LazyGummyStage } from '../three/LazyGummyStage'
import { BenefitBubble } from './BenefitBubble'
import { IngredientBubble } from './IngredientBubble'

const STAGE_COLORS: [string, string, string] = ['#ec6a55', '#ef9c3b', '#6fa9cf']
const ICONS = { energized: Lightning, focused: Target, workouts: Barbell }

export function ProductStory() {
  const wrapperRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress: progress } = useScroll({
    target: wrapperRef,
    offset: ['start start', 'end end'],
  })

  const gummyXvw = useTransform(progress, [0, 0.26, 0.36, 0.62, 0.7, 1], [24, 24, 0, 0, -24, -24])
  const gummyTransform = useMotionTemplate`translateX(${gummyXvw}vw)`

  const bgPosY = useTransform(progress, [0, 1], [6, 94])
  const bgObjectPosition = useMotionTemplate`center ${bgPosY}%`

  const heroOpacityRaw = useTransform(progress, [0, 0.1, 0.18], [1, 1, 0])
  const heroOpacity = useMotionTemplate`${heroOpacityRaw}`
  const heroYPx = useTransform(progress, [0, 0.1, 0.18], [0, 0, -24])
  const heroTransform = useMotionTemplate`translateY(-50%) translateY(${heroYPx}px)`

  return (
    <section id="top" className="relative">
      {/* Desktop: pinned scroll sequence — gummy travels right -> center -> left as bubbles arrive */}
      <div id="story" ref={wrapperRef} className="relative hidden lg:block" style={{ height: '380vh' }}>
        <div className="sticky top-0 h-dvh overflow-hidden">
          <motion.img
            src={heroBg}
            alt=""
            className="absolute inset-0 h-full w-full object-cover"
            style={{ objectPosition: bgObjectPosition }}
            draggable={false}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[var(--color-ink)]/30 via-transparent to-[var(--color-ink)]/20" />
          <div className="absolute inset-y-0 left-0 w-[45%] bg-gradient-to-r from-[var(--color-ink)]/55 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-[var(--color-paper)]" />

          <div className="relative z-10 mx-auto h-full max-w-[1400px] px-8">
            <motion.div
              className="absolute left-8 top-1/2 max-w-md"
              style={{ opacity: heroOpacity, transform: heroTransform }}
            >
              <h1 className="font-display text-5xl leading-[1.05] font-extrabold text-[var(--color-cream)] sm:text-6xl">
                Sinfully delicious.
                <br />
                <span className="text-[var(--color-sin-red)]">Deviously</span> energizing.
              </h1>
              <p className="mt-6 max-w-md text-lg leading-relaxed text-[var(--color-cream)]/85">
                Caffeinated gummies made for the reckless. Real buzz, real focus, zero halo
                required.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#shop"
                  className="press-feedback rounded-full bg-[var(--color-sin-red)] px-7 py-4 text-base font-semibold text-[var(--color-cream)] shadow-[var(--shadow-glow-red)] transition-[transform,box-shadow] duration-200 ease-out hover:scale-[1.05] hover:shadow-[var(--shadow-glow-red-lg)]"
                >
                  Shop Sinners
                </a>
                <a
                  href="#story"
                  onClick={(e) => {
                    e.preventDefault()
                    const el = wrapperRef.current
                    if (!el) return
                    window.scrollTo({ top: el.offsetTop + el.offsetHeight * 0.4, behavior: 'smooth' })
                  }}
                  className="press-feedback rounded-full border border-white/30 px-7 py-4 text-base font-semibold text-[var(--color-cream)] transition-colors duration-200 ease-out hover:bg-white/10"
                >
                  See What&apos;s Inside
                </a>
              </div>
            </motion.div>

            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
              <motion.div style={{ transform: gummyTransform }} className="h-[55vh] w-full max-w-xl">
                <LazyGummyStage progress={progress} colors={STAGE_COLORS} className="h-full w-full" />
              </motion.div>
            </div>

            {INGREDIENTS.map((_, i) => (
              <IngredientBubble key={i} index={i} progress={progress} />
            ))}

            {BENEFITS.map((_, i) => (
              <BenefitBubble key={i} index={i} progress={progress} />
            ))}
          </div>
        </div>
      </div>

      {/* Mobile / tablet: static stacked fallback, no scroll-hijacking */}
      <MobileStory />
    </section>
  )
}

function MobileStory() {
  const idleProgress = useMotionValue(0)

  return (
    <div className="relative lg:hidden">
      <div className="relative min-h-dvh overflow-hidden">
        <img
          src={heroBg}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
          style={{ objectPosition: 'center 30%' }}
          draggable={false}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[var(--color-ink)]/35 via-[var(--color-ink)]/10 to-[var(--color-paper)]" />

        <div className="relative z-10 flex min-h-dvh flex-col justify-center px-5 pt-24 pb-16 sm:px-8">
          <Reveal>
            <h1 className="max-w-xl font-display text-5xl leading-[1.05] font-extrabold text-[var(--color-cream)] sm:text-6xl">
              Sinfully delicious.
              <br />
              <span className="text-[var(--color-sin-red)]">Deviously</span> energizing.
            </h1>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-[var(--color-cream)]/85">
              Caffeinated gummies made for the reckless. Real buzz, real focus, zero halo
              required.
            </p>
          </Reveal>
          <Reveal delay={0.16}>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a
                href="#shop"
                className="press-feedback rounded-full bg-[var(--color-sin-red)] px-7 py-4 text-base font-semibold text-[var(--color-cream)] shadow-[var(--shadow-glow-red)] transition-transform duration-200 ease-out hover:scale-[1.03]"
              >
                Shop Sinners
              </a>
              <a
                href="#story-mobile"
                className="press-feedback rounded-full border border-white/30 px-7 py-4 text-base font-semibold text-[var(--color-cream)] transition-colors duration-200 ease-out hover:bg-white/10"
              >
                See What&apos;s Inside
              </a>
            </div>
          </Reveal>
          <LazyGummyStage progress={idleProgress} colors={STAGE_COLORS} className="mt-10 h-[280px] w-full" />
        </div>
      </div>

      <div id="story-mobile" className="bg-[var(--color-paper)] px-5 py-16 sm:px-8">
        <Reveal>
          <p className="text-xs font-bold tracking-[0.18em] text-[var(--color-candy-orange)] uppercase">
            The Contents
          </p>
          <h2 className="mt-3 font-display text-4xl leading-[0.95] font-extrabold text-[var(--color-ink)]">
            What&apos;s actually in the pack
          </h2>
        </Reveal>
        <div className="mt-7 flex flex-col gap-4">
          {INGREDIENTS.map((item, i) => (
            <Reveal key={item.name} delay={i * 0.04}>
              <Bubble tail="right" accent={item.color} className="max-w-md">
                <span className="font-display text-2xl font-bold" style={{ color: item.color }}>
                  {item.amount}
                </span>
                <p className="mt-0.5 text-base font-semibold text-[var(--color-ink)]">{item.name}</p>
                <p className="mt-1.5 text-sm leading-snug text-[var(--color-ink-dim)]">{item.note}</p>
              </Bubble>
            </Reveal>
          ))}
        </div>
      </div>

      <div className="bg-[var(--color-tint-peach)] px-5 py-16 sm:px-8">
        <Reveal>
          <h2 className="font-display text-4xl leading-[0.95] font-extrabold text-[var(--color-ink)]">
            Built for what&apos;s next
          </h2>
        </Reveal>
        <div className="mt-7 flex flex-col gap-4">
          {BENEFITS.map((item, i) => {
            const Icon = ICONS[item.key as keyof typeof ICONS]
            return (
              <Reveal key={item.key} delay={i * 0.04}>
                <Bubble tail="left" accent={item.color} className="max-w-md">
                  <div className="flex items-center gap-3">
                    <div
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl"
                      style={{ background: `${item.color}26`, color: item.color }}
                    >
                      <Icon size={22} weight="bold" />
                    </div>
                    <span className="font-display text-2xl font-bold text-[var(--color-ink)]">{item.title}</span>
                  </div>
                  <p className="mt-2 text-sm leading-snug text-[var(--color-ink-dim)]">{item.body}</p>
                  <div className="mt-3 flex items-baseline gap-2">
                    <span className="font-display text-3xl font-extrabold" style={{ color: item.color }}>
                      {item.stat}
                    </span>
                    <span className="text-xs text-[var(--color-ink-dim)]">{item.statLabel}</span>
                  </div>
                </Bubble>
              </Reveal>
            )
          })}
        </div>
      </div>
    </div>
  )
}
