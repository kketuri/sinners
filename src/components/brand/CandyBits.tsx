export function WrappedCandy({ className, fill = 'var(--color-sin-red)' }: { className?: string; fill?: string }) {
  return (
    <svg viewBox="0 0 64 32" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M12 4 2 10v12l10 6z" fill={fill} opacity="0.85" />
      <path d="M52 4l10 6v12l-10 6z" fill={fill} opacity="0.85" />
      <rect x="12" y="6" width="40" height="20" rx="10" fill={fill} />
    </svg>
  )
}

export function CandyCoin({ className, fill = 'var(--color-candy-orange)' }: { className?: string; fill?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="20" cy="20" r="18" fill={fill} />
      <circle cx="20" cy="20" r="12" stroke="var(--color-ink)" strokeOpacity="0.25" strokeWidth="2" fill="none" />
    </svg>
  )
}

export function Sparkle({ className, fill = 'var(--color-cream)' }: { className?: string; fill?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M12 1c0 6 4.5 10.5 10.5 11-6 0.5-10.5 5-10.5 11 0-6-4.5-10.5-10.5-11C7.5 11.5 12 7 12 1Z" fill={fill} />
    </svg>
  )
}
