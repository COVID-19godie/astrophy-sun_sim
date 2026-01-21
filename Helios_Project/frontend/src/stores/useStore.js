import { create } from 'zustand'

const useStore = create((set, get) => ({
  // 物理状态 (来自后端)
  physicsState: {
    time: 0,
    windSpeed: 50,
    solarActivity: 1.0,
    isFlaring: false,
  },
  
  // 连接状态
  connected: false,

  // 初始化 WebSocket
  connect: () => {
    const ws = new WebSocket('ws://127.0.0.1:9000/ws')

    ws.onopen = () => {
      console.log('Connected to Helios Engine')
      set({ connected: true })
    }

    ws.onmessage = (event) => {
      const data = JSON.parse(event.data)
      // 更新 Store 中的非响应式引用 (为了性能，也可以选择更新 state)
      // 这里我们直接更新状态以便 UI 也能看到，
      // 但对于粒子系统，我们会直接读取这个值而不依赖 useEffect
      set({ 
        physicsState: {
            time: data.time,
            windSpeed: data.global_wind_speed,
            solarActivity: data.solar_activity,
            isFlaring: data.is_flaring
        }
      })
    }

    ws.onclose = () => set({ connected: false })
  }
}))

export default useStore