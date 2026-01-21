from fastapi import FastAPI, WebSocket
from fastapi.middleware.cors import CORSMiddleware
import asyncio
import json
from app.physics.engine import PhysicsEngine

app = FastAPI()

# 允许跨域
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

app = FastAPI()

# ✅ 新增：根路径欢迎页，防止浏览器直接访问报错 Not Found
@app.get("/")
async def root():
    return {"status": "online", "message": "Helios Engine Backend is Running 🚀"}

engine = PhysicsEngine()

engine = PhysicsEngine()

@app.websocket("/ws")
async def websocket_endpoint(websocket: WebSocket):
    await websocket.accept()
    print("Client connected via WebSocket")
    
    try:
        while True:
            state = engine.update()
            await websocket.send_text(json.dumps(state))
            # 20 FPS 更新频率
            await asyncio.sleep(0.05) 
    except Exception as e:
        print(f"Client disconnected: {e}")