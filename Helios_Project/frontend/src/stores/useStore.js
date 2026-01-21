import { create } from 'zustand'

const useStore = create((set, get) => ({
  // --- 状态数据 (State) ---
  simulationTime: 0,
  solarActivity: 1.0,  // 太阳当前的"活跃度"
  isConnected: false,

  // --- 动作 (Actions) ---
  
  // 启动 WebSocket 连接
  connect: () => {
    if (get().isConnected) return;

    const socket = new WebSocket('ws://localhost:8000/ws/simulation');

    socket.onopen = () => {
      console.log('🔗 已连接到 Helios 物理引擎');
      set({ isConnected: true });
    };

    socket.onmessage = (event) => {
      // 解析后端发来的 JSON
      const data = JSON.parse(event.data);
      
      // 更新 Store，这会触发订阅组件的重新渲染
      // 注意：高频更新时，尽量只更新必要的数据
      set({ 
        simulationTime: data.time,
        solarActivity: data.solar_activity
      });
    };

    socket.onclose = () => {
      console.log('❌ 连接断开');
      set({ isConnected: false });
    };
  }
}))

export default useStore;