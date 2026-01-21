import React, { useEffect } from 'react'
import { Canvas } from '@react-three/fiber'
import Scene from './experience/Scene'
import useStore from './stores/useStore'

function App() {
  const connect = useStore((state) => state.connect)
  const isConnected = useStore((state) => state.isConnected)
  const solarActivity = useStore((state) => state.solarActivity)

  useEffect(() => {
    connect()
  }, [])

  return (
    <div style={{ width: '100vw', height: '100vh', background: 'black' }}>
      
      {/* UI 面板 (HUD) */}
      <div style={{ 
        position: 'absolute', 
        top: 20, 
        left: 20, 
        color: '#00ff00', 
        fontFamily: 'monospace',
        zIndex: 10,
        pointerEvents: 'none' 
      }}>
        <h2>📡 HELIOS METETRY</h2>
        <p>STATUS: {isConnected ? 'LINKED' : 'SEARCHING...'}</p>
        <p>SOLAR ACTIVITY: {solarActivity.toFixed(3)}</p>
      </div>

      {/* 3D 画布 */}
      <Canvas camera={{ position: [0, 0, 6], fov: 45 }}>
        <Scene />
      </Canvas>
    </div>
  )
}

export default App