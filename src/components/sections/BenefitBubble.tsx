import { Barbell, Lightning, Target } from '@phosphor-icons/react'
import { motion, useMotionTemplate, useTransform, type MotionValue } from 'motion/react'
import { Bubble } from '../Bubble'
import { BENEFITS } from '../../lib/content'

const ICONS = { energized: Lightning, focused: Target, workouts: Barbell }

const TOPS = ['18%', '46%', '74%']

export function BenefitBubble({ index, progress }: { index: number; progress: MotionValue<number> }) {
  const item = BENEFITS[index]
  const Icon = ICONS[item.key as keyof typeof ICONS]

  const start = 0.72 + index * 0.04
  const full = start + 0.08

  const opacityRaw = useTransform(progress, [start, full], [0, 1])
  const scale = useTransform(progress, [start, full], [0.9, 1])
  const y = useTransform(progress, [start, full], [10, 0])

  const opacity = useMotionTemplate`${opacityRaw}`
  const transform = useMotionTemplate`translateY(${y}px) scale(${scale})`

  return (
    <div
      className="absolute w-64 sm:w-80"
      style={{ top: TOPS[index], right: 'clamp(0.75rem, 4vw, 4.5rem)' }}
    >
      <motion.div style={{ opacity, transform }}>
        <Bubble tail="left" accent={item.color}>
          <div className="flex items-center gap-3">
            <div
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl"
              style={{ background: `${item.color}26`, color: item.color }}
            >
              <Icon size={22} weight="bold" />
            </div>
            <span className="font-display text-2xl font-bold text-[var(--color-ink)] sm:text-3xl">
              {item.title}
            </span>
          </div>
          <p className="mt-2 text-sm leading-snug text-[var(--color-ink-dim)] sm:text-base">{item.body}</p>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="font-display text-3xl font-extrabold" style={{ color: item.color }}>
              {item.stat}
            </span>
            <span className="text-xs text-[var(--color-ink-dim)]">{item.statLabel}</span>
          </div>
        </Bubble>
      </motion.div>
    </div>
  )
}
