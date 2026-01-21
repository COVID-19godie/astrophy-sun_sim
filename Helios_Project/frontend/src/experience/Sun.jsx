import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import useStore from '../stores/useStore'

export default function Sun() {
  const meshRef = useRef()

  useFrame(() => {
    // 太阳颜色随爆发状态改变
    const { isFlaring } = useStore.getState().physicsState
    if (meshRef.current) {
        const targetScale = isFlaring ? 1.2 : 1.0
        meshRef.current.scale.lerp({x: targetScale, y: targetScale, z: targetScale}, 0.1)
    }
  })

  return (
    <mesh ref={meshRef}>
      <sphereGeometry args={[1.5, 32, 32]} />
      <meshStandardMaterial emissive="#ff4400" emissiveIntensity={2} color="orange" />
    </mesh>
  )
}