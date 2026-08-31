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
    <div className={`sticker-card-sm relative rounded-[1.5rem] bg-[var(--color-cream)] p-5 ${className}`}>
      {children}
      <span
        aria-hidden="true"
        className={`absolute top-1/2 z-[-1] h-6 w-6 -translate-y-1/2 rotate-45 rounded-[5px] border-[var(--color-ink)] ${
          tail === 'right' ? '-right-[10px] border-t-[2.5px] border-r-[2.5px]' : '-left-[10px] border-b-[2.5px] border-l-[2.5px]'
        }`}
        style={{ background: accent }}
      />
    </div>
  )
}
