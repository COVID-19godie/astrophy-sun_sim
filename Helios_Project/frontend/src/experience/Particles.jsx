import { useRef, useMemo, useEffect } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import useStore from '../stores/useStore'

const COUNT = 5000 // 粒子数量

export default function Particles() {
  const meshRef = useRef()
  
  // 初始化粒子位置数据
  const particles = useMemo(() => {
    const temp = []
    for (let i = 0; i < COUNT; i++) {
      const angle = Math.random() * Math.PI * 2
      const radius = 2 + Math.random() * 3 // 初始距离太阳中心的距离
      const y = (Math.random() - 0.5) * 2
      temp.push({ 
        x: Math.cos(angle) * radius, 
        y: y, 
        z: Math.sin(angle) * radius,
        baseSpeed: Math.random() * 0.5 + 0.5, // 粒子自身的随机速度差异
        angle: angle,
        radius: radius
      })
    }
    return temp
  }, [])

  const dummy = new THREE.Object3D()

  useFrame((state, delta) => {
    if (!meshRef.current) return

    // 1. 从 Store 获取当前后端计算出的“物理法则”
    const { windSpeed, solarActivity } = useStore.getState().physicsState

    // 2. 更新每一个粒子
    particles.forEach((particle, i) => {
      // 核心物理逻辑：速度 = 基础速度 * 全局风速(来自后端) * 爆发系数
      const currentSpeed = particle.baseSpeed * (windSpeed / 20) * solarActivity * delta

      // 简单的向外扩散逻辑 (帕克螺旋简化版)
      particle.radius += currentSpeed
      
      // 如果飞太远，重置回中心 (循环)
      if (particle.radius > 20) {
        particle.radius = 2 + Math.random()
      }

      // 计算新坐标
      const x = Math.cos(particle.angle) * particle.radius
      const z = Math.sin(particle.angle) * particle.radius
      
      // 更新矩阵
      dummy.position.set(x, particle.y, z)
      
      // 根据太阳活动调整大小
      const scale = 0.05 * solarActivity
      dummy.scale.set(scale, scale, scale)
      
      dummy.updateMatrix()
      meshRef.current.setMatrixAt(i, dummy.matrix)
    })

    // 通知 GPU 更新
    meshRef.current.instanceMatrix.needsUpdate = true
  })

  return (
    <instancedMesh ref={meshRef} args={[null, null, COUNT]}>
      <sphereGeometry args={[1, 8, 8]} />
      <meshBasicMaterial color="#ffaa00" transparent opacity={0.6} />
    </instancedMesh>
  )
}