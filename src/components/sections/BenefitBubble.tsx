import { Barbell, Lightning, Target } from '@phosphor-icons/react'
import { motion, useMotionTemplate, useTransform, type MotionValue } from 'motion/react'
import { Bubble } from '../Bubble'
import { BENEFITS } from '../../lib/content'

const ICONS = { energized: Lightning, focused: Target, workouts: Barbell }

const TOPS = ['20%', '46%', '72%']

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
      className="absolute w-52 sm:w-60"
      style={{ top: TOPS[index], right: 'clamp(0.75rem, 4vw, 4.5rem)' }}
    >
      <motion.div style={{ opacity, transform }}>
        <Bubble tail="left" accent={item.color}>
          <div className="flex items-center gap-2">
            <div
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl"
              style={{ background: `${item.color}26`, color: item.color }}
            >
              <Icon size={16} weight="bold" />
            </div>
            <span className="font-display text-lg font-bold text-[var(--color-ink)]">{item.title}</span>
          </div>
          <p className="mt-1.5 text-xs leading-snug text-[var(--color-ink-dim)]">{item.body}</p>
          <div className="mt-2 flex items-baseline gap-1.5">
            <span className="font-display text-xl font-extrabold" style={{ color: item.color }}>
              {item.stat}
            </span>
            <span className="text-[10px] text-[var(--color-ink-dim)]">{item.statLabel}</span>
          </div>
        </Bubble>
      </motion.div>
    </div>
  )
}
