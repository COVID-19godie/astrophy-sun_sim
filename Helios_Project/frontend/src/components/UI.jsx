import useStore from '../stores/useStore'

export default function UI() {
  const { time, windSpeed, isFlaring } = useStore((state) => state.physicsState)
  const connected = useStore((state) => state.connected)

  return (
    <div style={{
      position: 'absolute', top: 20, left: 20, color: 'white', 
      fontFamily: 'monospace', zIndex: 10, pointerEvents: 'none'
    }}>
      <h3>Helios Engine v2.0</h3>
      <p>Status: <span style={{color: connected ? '#0f0' : '#f00'}}>{connected ? 'ONLINE' : 'OFFLINE'}</span></p>
      <p>Server Time: {time.toFixed(2)}s</p>
      <p>Solar Wind: {windSpeed.toFixed(1)} km/s</p>
      <p>Event: {isFlaring ? <span style={{color: 'red', fontWeight: 'bold'}}>FLARE DETECTED</span> : 'Normal'}</p>
    </div>
  )
}