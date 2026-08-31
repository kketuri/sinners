import type { ReactNode } from 'react'

export function Bubble({
  children,
  tail,
  accent,
  className = '',
}: {
  children: ReactNode
  /** Which edge the pointer tail sits on (the direction the bubble points). */
  tail: 'left' | 'right'
  accent: string
  className?: string
}) {
  return (
    <div
      className={`relative rounded-3xl bg-white p-4 shadow-[var(--shadow-card)] ${className}`}
      style={{ boxShadow: `0 16px 34px -16px rgb(14 36 41 / 0.22), inset 0 0 0 1px ${accent}26` }}
    >
      {children}
      <span
        aria-hidden="true"
        className={`absolute top-1/2 z-[-1] h-5 w-5 -translate-y-1/2 rotate-45 rounded-[4px] bg-white ${
          tail === 'right' ? '-right-[8px]' : '-left-[8px]'
        }`}
      />
    </div>
  )
}
