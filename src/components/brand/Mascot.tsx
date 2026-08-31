type MascotProps = {
  className?: string
  skin?: string
  horn?: string
  hair?: string
  wing?: string
}

/**
 * Simplified vector mark of the Sinners cherub, hand-built (no source art
 * was available to trace). Kept iconographic on purpose: a bust mark that
 * reads at 24px in the nav and scales cleanly to a section-size hero prop.
 */
export function Mascot({
  className,
  skin = '#f2c199',
  horn = '#e0685f',
  hair = '#e0a952',
  wing = '#f7f0e2',
}: MascotProps) {
  return (
    <svg
      viewBox="0 0 120 120"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Sinners cherub mark"
    >
      <path
        d="M22 58C10 66 8 84 20 92c8 5 16 2 20-6"
        stroke={wing}
        strokeWidth="7"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M98 58c12 8 14 26 2 34-8 5-16 2-20-6"
        stroke={wing}
        strokeWidth="7"
        strokeLinecap="round"
        fill="none"
      />

      <path d="M40 30c-2-9 5-16 12-11 3-8 13-8 16 0 7-5 14 2 12 11" fill={hair} />

      <path
        d="M34 22c2-6 8-9 12-4M86 22c-2-6-8-9-12-4"
        stroke={horn}
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />

      <circle cx="60" cy="56" r="30" fill={skin} />

      <path d="M46 50c2-4 8-4 10 0M64 50c2-4 8-4 10 0" stroke="#3a2418" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M50 68c4 4 16 4 20 0" stroke="#3a2418" strokeWidth="3.5" strokeLinecap="round" fill="none" />
      <circle cx="42" cy="62" r="5" fill={horn} opacity="0.55" />
      <circle cx="78" cy="62" r="5" fill={horn} opacity="0.55" />
    </svg>
  )
}
