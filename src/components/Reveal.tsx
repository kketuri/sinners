import { motion, useReducedMotion, type Variants } from 'motion/react'
import type { CSSProperties, ReactNode } from 'react'

export function Reveal({
  children,
  className,
  style,
  delay = 0,
  y = 20,
}: {
  children: ReactNode
  className?: string
  style?: CSSProperties
  delay?: number
  y?: number
}) {
  const reduce = useReducedMotion()

  const variants: Variants = {
    hidden: { opacity: 0, transform: reduce ? 'none' : `translateY(${y}px)` },
    show: {
      opacity: 1,
      transform: 'translateY(0px)',
      transition: { duration: 0.6, delay, ease: [0.23, 1, 0.32, 1] },
    },
  }

  return (
    <motion.div
      className={className}
      style={style}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.3 }}
      variants={variants}
    >
      {children}
    </motion.div>
  )
}
