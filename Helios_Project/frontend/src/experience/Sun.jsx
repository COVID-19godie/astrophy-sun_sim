import React, { useRef, useMemo } from 'react'
import { useFrame, extend } from '@react-three/fiber'
import { shaderMaterial } from '@react-three/drei'
import * as THREE from 'three'
import useStore from '../stores/useStore'

// --- 1. 定义 Shader (显卡代码) ---
// 这里定义了太阳表面的"材质法则"。
// 这是一个简单的噪声算法，模拟等离子体的流动。

const SunMaterial = shaderMaterial(
  {
    uTime: 0,
    uColorWait: new THREE.Color('#ff8800'), // 暗部颜色 (橙红)
    uColorHot: new THREE.Color('#ffff00'),  // 亮部颜色 (黄白)
    uActivity: 1.0,                         // 关键：来自后端的数据！
  },
  // Vertex Shader (顶点着色器): 处理形状
  `
    varying vec2 vUv;
    varying float vDisplacement;
    uniform float uTime;
    uniform float uActivity;

    // 简单的伪随机噪声函数
    float random(vec2 st) {
        return fract(sin(dot(st.xy, vec2(12.9898,78.233))) * 43758.5453123);
    }

    void main() {
      vUv = uv;
      
      // 让顶点基于正弦波和噪声进行"起伏"，模拟沸腾
      // uActivity 越大，起伏越剧烈
      float noise = sin(position.y * 10.0 + uTime * 2.0) * cos(position.x * 10.0 + uTime);
      vDisplacement = noise * 0.1 * uActivity; 

      vec3 newPosition = position + normal * vDisplacement;
      
      gl_Position = projectionMatrix * modelViewMatrix * vec4(newPosition, 1.0);
    }
  `,
  // Fragment Shader (片元着色器): 处理颜色
  `
    uniform float uTime;
    uniform vec3 uColorWait;
    uniform vec3 uColorHot;
    varying float vDisplacement;
    varying vec2 vUv;

    void main() {
      // 基于顶点的凸起程度混合颜色
      // 凸起的地方更亮，凹陷的地方更暗
      float mixStrength = smoothstep(-0.1, 0.1, vDisplacement);
      vec3 color = mix(uColorWait, uColorHot, mixStrength);
      
      // 增加一点自发光的感觉
      gl_FragColor = vec4(color, 1.0);
    }
  `
)

// 让 React 识别这个自定义材质
extend({ SunMaterial })

// --- 2. React 组件 ---

export default function Sun() {
  const materialRef = useRef()
  
  // 从 Store 获取后端传来的实时数据
  const solarActivity = useStore((state) => state.solarActivity)

  useFrame((state, delta) => {
    if (materialRef.current) {
      // 1. 更新时间，让岩浆流动
      materialRef.current.uTime += delta
      
      // 2. 将后端的数据传给显卡 (GPU)
      // 使用 lerp 做一个平滑过渡，避免数据跳变导致画面闪烁
      materialRef.current.uActivity = THREE.MathUtils.lerp(
        materialRef.current.uActivity, 
        solarActivity, 
        0.1
      )
    }
  })

  return (
    <mesh>
      {/* 球体细分度要高一些(64, 64)，否则Shader效果看起来有棱角 */}
      <sphereGeometry args={[1.5, 64, 64]} /> 
      {/* 使用我们要定义的 material */}
      <sunMaterial ref={materialRef} />
    </mesh>
  )
}