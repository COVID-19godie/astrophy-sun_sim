import numpy as np
import math
import time

class PhysicsEngine:
    def __init__(self):
        self.start_time = time.time()
        # 初始状态
        self.state = {
            "time": 0.0,
            "global_wind_speed": 50.0, # 基础风速
            "solar_activity": 1.0,     # 太阳活动强度
            "is_flaring": False,       # 是否发生耀斑
        }

    def update(self):
        """
        物理这一帧的计算逻辑 (大脑思考)
        """
        current_time = time.time() - self.start_time
        self.state["time"] = current_time
        
        # 模拟：风速随时间呈正弦波波动 (模拟太阳周期)
        cycle = math.sin(current_time * 0.5) 
        self.state["global_wind_speed"] = 50.0 + (cycle * 20.0)
        
        # 模拟：随机触发耀斑事件
        # 在真实物理引擎中，这里会计算磁重联
        if np.random.random() < 0.005: 
            self.state["is_flaring"] = True
            self.state["solar_activity"] = 5.0 # 爆发强度
        else:
            self.state["is_flaring"] = False
            # 缓慢恢复平静
            self.state["solar_activity"] = max(1.0, self.state["solar_activity"] * 0.95)

        return self.state