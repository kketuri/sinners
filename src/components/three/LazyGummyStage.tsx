import type { MotionValue } from 'motion/react'
import { lazy, Suspense } from 'react'

const GummyStage = lazy(() => import('./GummyStage').then((m) => ({ default: m.GummyStage })))

export function LazyGummyStage({
  progress,
  colors,
  className,
}: {
  progress: MotionValue<number>
  colors?: [string, string, string]
  className?: string
}) {
  return (
    <Suspense
      fallback={
        <div className={className} aria-hidden="true">
          <div
            className="mx-auto h-full w-full max-w-xs animate-pulse rounded-full opacity-40"
            style={{ background: 'radial-gradient(circle, var(--color-sin-red), transparent 70%)' }}
          />
        </div>
      }
    >
      <GummyStage progress={progress} colors={colors} className={className} />
    </Suspense>
  )
}
