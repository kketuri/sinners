const LETTER_COLORS = [
  'var(--color-candy-blue)',
  'var(--color-candy-orange)',
  'var(--color-candy-lilac)',
  'var(--color-candy-olive)',
  'var(--color-sin-red)',
  'var(--color-candy-blue)',
  'var(--color-candy-orange)',
]

export function Logo({ className = 'text-3xl' }: { className?: string }) {
  const letters = 'SINNERS'.split('')

  return (
    <span
      className={`font-display inline-flex select-none items-baseline ${className}`}
      style={{ fontWeight: 800 }}
      aria-label="Sinners"
    >
      {letters.map((letter, i) => (
        <span
          key={i}
          className="text-outline-ink"
          style={{ color: LETTER_COLORS[i % LETTER_COLORS.length] }}
        >
          {letter}
        </span>
      ))}
    </span>
  )
}
