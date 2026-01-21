#!/usr/bin/env python
import sys
import os

# 添加当前目录到 Python 路径
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from fastapi import FastAPI, WebSocket
from fastapi.middleware.cors import CORSMiddleware
import asyncio
import json
from physics.engine import PhysicsEngine

app = FastAPI()

# 允许跨域 (方便前端开发)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

engine = PhysicsEngine()

@app.websocket("/ws")
async def websocket_endpoint(websocket: WebSocket):
    await websocket.accept()
    print("Client connected")
    
    try:
        while True:
            # 1. 计算下一帧物理状态
            state = engine.update()
            
            # 2. 发送 JSON 控制信号 (10Hz - 60Hz 均可，取决于网络)
            # 实际生产中建议 10Hz-20Hz 广播状态，前端插值
            await websocket.send_text(json.dumps(state))
            
            # 模拟物理计算耗时
            await asyncio.sleep(0.05) 
    except Exception as e:
        print(f"Connection lost: {e}")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="127.0.0.1", port=9000)