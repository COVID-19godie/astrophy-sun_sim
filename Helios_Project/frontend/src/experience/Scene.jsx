import React from 'react'
import { OrbitControls, Stars } from '@react-three/drei'
import Sun from './Sun'
import Particles from './Particles'     // 新增
import Atmosphere from './Atmosphere'   // 新增

export default function Scene() {
  return (
    <>
      <OrbitControls makeDefault minDistance={3} maxDistance={20} />

      <color attach="background" args={['#000000']} />
      <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />

      <ambientLight intensity={0.1} />
      <pointLight position={[0, 0, 0]} intensity={2} color="#ffaa00" distance={50} decay={2} />

      {/* 核心天体组 */}
      <group>
        <Sun />
        <Atmosphere />
        <Particles />
      </group>
    </>
  )
}