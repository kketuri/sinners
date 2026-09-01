import { motion, useMotionTemplate, useTransform, type MotionValue } from 'motion/react'
import { Bubble } from '../Bubble'
import { INGREDIENTS } from '../../lib/content'

const POSITIONS = [
  { top: '18%', side: 'left' as const },
  { top: '15%', side: 'right' as const },
  { top: '42%', side: 'left' as const },
  { top: '46%', side: 'right' as const },
  { top: '68%', side: 'left' as const },
]

export function IngredientBubble({ index, progress }: { index: number; progress: MotionValue<number> }) {
  const item = INGREDIENTS[index]
  const pos = POSITIONS[index]

  const start = 0.36 + index * 0.02
  const full = start + 0.07
  const fadeStart = 0.6 + index * 0.015
  const fadeEnd = fadeStart + 0.05

  const opacityRaw = useTransform(progress, [start, full, fadeStart, fadeEnd], [0, 1, 1, 0])
  const scale = useTransform(progress, [start, full], [0.9, 1])
  const y = useTransform(progress, [start, full], [10, 0])

  const opacity = useMotionTemplate`${opacityRaw}`
  const transform = useMotionTemplate`translateY(${y}px) scale(${scale})`

  return (
    <div className="absolute w-60 sm:w-72" style={{ top: pos.top, [pos.side]: 'clamp(0.75rem, 3vw, 3rem)' }}>
      <motion.div style={{ opacity, transform }}>
        <Bubble tail={pos.side === 'left' ? 'right' : 'left'} accent={item.color}>
          <span className="font-display text-2xl font-bold sm:text-3xl" style={{ color: item.color }}>
            {item.amount}
          </span>
          <p className="mt-0.5 text-base font-semibold text-[var(--color-ink)] sm:text-lg">{item.name}</p>
          <p className="mt-1.5 text-sm leading-snug text-[var(--color-ink-dim)]">{item.note}</p>
        </Bubble>
      </motion.div>
    </div>
  )
}
