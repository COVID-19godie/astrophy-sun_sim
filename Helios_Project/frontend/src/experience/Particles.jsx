import React, { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import useStore from '../stores/useStore'

const COUNT = 2000; // 粒子数量，可根据电脑性能调整

export default function Particles() {
  const meshRef = useRef()
  const solarActivity = useStore((state) => state.solarActivity)
  
  // 1. 初始化所有粒子的起始数据
  // 我们不直接操作 Mesh，而是操作这个"虚拟物体"，最后把它的矩阵给 Mesh
  const dummy = useMemo(() => new THREE.Object3D(), [])

  // 存储每个粒子的私有数据：[x, y, z] 位置, [vx, vy, vz] 速度, life 寿命
  const particles = useMemo(() => {
    const temp = []
    for (let i = 0; i < COUNT; i++) {
      const r = 1.5 + Math.random() * 0.5 // 初始半径 (太阳半径是1.5)
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      
      const x = r * Math.sin(phi) * Math.cos(theta)
      const y = r * Math.sin(phi) * Math.sin(theta)
      const z = r * Math.cos(phi)
      
      temp.push({
        pos: new THREE.Vector3(x, y, z),
        // 给每个粒子一个基础速度方向（向外辐射）
        velocity: new THREE.Vector3(x, y, z).normalize().multiplyScalar(0.05),
        speedOffset: Math.random(), // 速度随机差异
        life: Math.random() * 100   // 随机寿命，用于重置
      })
    }
    return temp
  }, [])

  useFrame((state, delta) => {
    if (!meshRef.current) return

    // 获取当前太阳活动的强度（来自后端）
    const activityFactor = solarActivity; // 1.0 ~ 1.2

    particles.forEach((particle, i) => {
      // --- 物理计算部分 ---
      
      // 1. 移动粒子
      // 速度 = 基础速度 * 太阳活跃度 * 随机因子
      const speed = 2.0 * delta * activityFactor * (0.5 + particle.speedOffset * 0.5);
      
      particle.pos.add(particle.velocity.clone().multiplyScalar(speed));

      // 2. 帕克螺旋效应 (Parker Spiral)
      // 随着距离增加，粒子会因为太阳自转而滞后（旋转）
      // 简单的模拟：绕 Y 轴反向旋转一点点
      const dist = particle.pos.length();
      const rotationSpeed = 0.5 * delta / dist; 
      particle.pos.applyAxisAngle(new THREE.Vector3(0, 1, 0), -rotationSpeed);

      // 3. 边界检查：如果飞太远，就重置回表面
      if (dist > 8.0) {
        // 重置回太阳表面附近
        const r = 1.5
        const theta = Math.random() * Math.PI * 2
        const phi = Math.acos(2 * Math.random() - 1)
        particle.pos.set(
            r * Math.sin(phi) * Math.cos(theta),
            r * Math.sin(phi) * Math.sin(theta),
            r * Math.cos(phi)
        )
        // 重置方向
        particle.velocity.copy(particle.pos).normalize().multiplyScalar(0.05)
      }

      // --- 渲染更新部分 ---
      
      dummy.position.copy(particle.pos)
      
      // 粒子越远越小
      const scale = Math.max(0, (8.0 - dist) / 8.0) * 0.05;
      dummy.scale.set(scale, scale, scale)
      
      dummy.updateMatrix()
      
      // 将矩阵应用到第 i 个实例
      meshRef.current.setMatrixAt(i, dummy.matrix)
    })
    
    // 告诉 Three.js 这一帧矩阵变了，需要重新渲染
    meshRef.current.instanceMatrix.needsUpdate = true
  })

  return (
    // InstancedMesh: 只要一个 draw call 就能画 2000 个物体
    <instancedMesh ref={meshRef} args={[null, null, COUNT]}>
      <dodecahedronGeometry args={[1, 0]} /> {/* 低多边形球体 */}
      <meshBasicMaterial color="#ffffaa" transparent opacity={0.6} />
    </instancedMesh>
  )
}