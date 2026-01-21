from fastapi import APIRouter, WebSocket, WebSocketDisconnect
from app.physics.engine import PhysicsEngine
import asyncio
import json

router = APIRouter()
engine = PhysicsEngine()

@router.websocket("/ws/simulation")
async def simulation_endpoint(websocket: WebSocket):
    await websocket.accept()
    print("前端已连接")
    
    try:
        while True:
            # 1. 计算下一帧物理数据
            data = await engine.tick()
            
            # 2. 发送给前端 (JSON控制信号)
            await websocket.send_json(data)
            
            # 3. 控制发送频率 (比如 30Hz，避免前端处理不过来)
            await asyncio.sleep(0.033) 
            
    except WebSocketDisconnect:
        print("前端断开连接")