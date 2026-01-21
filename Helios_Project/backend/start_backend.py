#!/usr/bin/env python
import sys
import os

# 添加当前目录到 Python 路径
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from uvicorn import run
from app.main import app

if __name__ == "__main__":
    run(app, host="127.0.0.1", port=8000)