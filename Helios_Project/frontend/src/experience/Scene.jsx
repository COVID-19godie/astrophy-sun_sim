import { Canvas } from '@react-three/fiber'
import { OrbitControls, Stars } from '@react-three/drei'
import Sun from './Sun'
import Particles from './Particles'

// 引入辅助工具
export default function Scene() {
  return (
    // 1. 给外层 div 一个鲜艳的背景色 (比如深灰色)，
    // 如果你看到灰色，说明 div 渲染了；如果你看到白色，说明 div 高度还是 0
    <div style={{ width: '100vw', height: '100vh', background: '#222' }}>
      
      {/* 2. 调整相机位置，确保离得够远 */}
      <Canvas camera={{ position: [0, 20, 20], fov: 60 }}>
        
        {/* 3. 强力环境光，防止物体全黑 */}
        <ambientLight intensity={2.0} />
        
        {/* 4. 添加调试辅助线：红色X轴，绿色Y轴，蓝色Z轴 */}
        <axesHelper args={[10]} />
        <gridHelper args={[20, 20]} />

        <Sun />
        <Particles />
        <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
        
        <OrbitControls />
      </Canvas>
    </div>
  )
}