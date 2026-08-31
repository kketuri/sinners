import { Canvas } from '@react-three/fiber'
import type { MotionValue } from 'motion/react'
import { Suspense } from 'react'
import { GummyBear } from './GummyBear'

export function GummyStage({
  progress,
  colors,
  className,
}: {
  progress: MotionValue<number>
  colors?: [string, string, string]
  className?: string
}) {
  return (
    <div className={className} aria-hidden="true">
      <Canvas
        dpr={[1, 1.75]}
        gl={{ alpha: true, antialias: true }}
        camera={{ position: [0, 0.05, 6], fov: 32 }}
      >
        <ambientLight intensity={0.7} />
        <directionalLight position={[3, 4, 3]} intensity={1.1} color="#fff2df" />
        <pointLight position={[-3, -0.5, -1.5]} intensity={3} color="#8ec1e0" />
        <pointLight position={[2.5, -2, 2]} intensity={2} color="#f0a94e" />
        <Suspense fallback={null}>
          <GummyBear progress={progress} colors={colors} />
        </Suspense>
      </Canvas>
    </div>
  )
}
