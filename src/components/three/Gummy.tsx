import { useFrame } from '@react-three/fiber'
import type { MotionValue } from 'motion/react'
import { useMemo, useRef } from 'react'
import * as THREE from 'three'

const ROTATION = Math.PI
const BASE_YAW = Math.PI * 0.22

export function Gummy({
  progress,
  colors = ['#ec6a55', '#ef9c3b', '#6fa9cf'],
}: {
  progress: MotionValue<number>
  colors?: [string, string, string]
}) {
  const group = useRef<THREE.Group>(null!)
  const clock = useRef(0)
  const tilt = useRef({ x: 0, y: 0 })

  const stops = useMemo(() => colors.map((c) => new THREE.Color(c)), [colors])

  const material = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: stops[0],
        transmission: 0.38,
        thickness: 0.9,
        roughness: 0.32,
        ior: 1.35,
        clearcoat: 0.45,
        clearcoatRoughness: 0.25,
        attenuationColor: stops[0],
        attenuationDistance: 0.6,
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  )

  useFrame((state, delta) => {
    if (!group.current) return
    clock.current += delta

    const targetTiltX = state.pointer.y * -0.18
    const targetTiltY = state.pointer.x * 0.22
    tilt.current.x = THREE.MathUtils.damp(tilt.current.x, targetTiltX, 4, delta)
    tilt.current.y = THREE.MathUtils.damp(tilt.current.y, targetTiltY, 4, delta)

    const p = progress.get()
    group.current.rotation.y = BASE_YAW + p * ROTATION + tilt.current.y
    group.current.rotation.x = tilt.current.x
    group.current.rotation.z = Math.sin(clock.current * 0.5) * 0.045
    group.current.position.y = Math.sin(clock.current * 0.7) * 0.07 - p * 0.15

    const seg = p * (stops.length - 1)
    const i = Math.min(Math.floor(seg), stops.length - 2)
    const t = seg - i
    material.color.lerpColors(stops[i], stops[i + 1], t)
    material.attenuationColor.lerpColors(stops[i], stops[i + 1], t)
  })

  return (
    <group ref={group} scale={1.15} dispose={null}>
      <mesh rotation={[Math.PI / 2, 0, 0]} material={material} castShadow receiveShadow>
        <cylinderGeometry args={[0.62, 0.62, 0.26, 64]} />
      </mesh>
    </group>
  )
}
