# Helios Project - GitHub 上传指南

## 📦 将会上传的文件

### ✅ 后端文件
```
backend/
├── requirements.txt              # Python 依赖配置
└── app/
    ├── __init__.py            # 应用初始化
    ├── main.py                # FastAPI 入口 + CORS
    ├── api.py                # WebSocket 处理
    └── physics/
        ├── __init__.py        # 物理引擎初始化
        └── engine.py         # 物理计算核心
```

### ✅ 前端文件
```
frontend/
├── index.html                # HTML 入口
├── package.json             # Node 依赖配置
├── vite.config.js           # Vite 配置
└── src/
    ├── main.jsx             # React 渲染入口
    ├── App.jsx             # 应用主组件 + HUD
    ├── index.css           # 全局样式
    ├── experience/
    │   ├── Scene.jsx      # 3D 场景容器
    │   ├── Sun.jsx        # Shader 太阳
    │   ├── Atmosphere.jsx # Fresnel 光晕
    │   └── Particles.jsx # 粒子系统
    └── stores/
        └── useStore.js    # Zustand 状态管理 + WebSocket
```

### ❌ 自动排除的文件
- `node_modules/` - 前端依赖包（太大）
- `__pycache__/` - Python 缓存（自动生成）
- `*.log` - 日志文件
- `.vscode/`, `.idea/` - 编辑器配置（个人设置）
- `frontend/dist/`, `frontend/.vite/` - 构建输出
- `.env` - 环境变量（敏感信息）

---

## 🚀 快速上传方法

### 方法一：Windows 批处理脚本（推荐）
```bash
# 双击运行或在命令行执行
d:/astrophy/Helios_Project/upload_to_github.bat
```

### 方法二：手动命令
```bash
cd d:/astrophy/Helios_Project

# 1. 初始化 Git 仓库
git init

# 2. 添加所有文件（.gitignore 自动排除不需要的）
git add .

# 3. 查看将要上传的文件
git status

# 4. 创建首次提交
git commit -m "feat: Helios Solar Wind Simulation System"

# 5. 添加远程仓库（替换为你的 URL）
git remote add origin https://github.com/你的用户名/helios-project.git

# 6. 推送到 GitHub
git branch -M main
git push -u origin main
```

---

## 📋 GitHub 仓库创建步骤

1. 访问 [GitHub](https://github.com/new)
2. 仓库名称：`helios-project`
3. **重要**：不要初始化 README、.gitignore 或 license
4. 点击 "Create repository"

---

## 🔧 克隆后如何运行

### 后端启动
```bash
cd backend
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

### 前端启动
```bash
cd frontend
npm install
npm run dev
```

### 访问应用
打开浏览器访问前端地址（通常是 `http://localhost:5173`）

---

## 📊 项目特性

### 后端
- **FastAPI** - 现代异步 Web 框架
- **WebSocket** - 实时数据推送（30Hz）
- **物理引擎** - 太阳活动正弦波模拟

### 前端
- **React** - 现代 UI 框架
- **Three.js** - 3D 图形库
- **Zustand** - 轻量级状态管理
- **自定义 Shader** - GPU 加速的太阳表面效果
- **InstancedMesh** - 高效粒子渲染（2000 个实例）
- **帕克螺旋** - 真实太阳风物理模拟

---

## ⚠️ 注意事项

1. **首次上传** - 确保在 GitHub 创建了空仓库
2. **不要上传** - `node_modules/` 和 `__pycache__/`
3. **GitHub Pages** - 如果需要部署，可以配置静态文件托管
4. **README** - 推送后可以在 GitHub 上创建 README

---

## 🎯 预期效果

上传后，任何人克隆项目并按步骤启动即可看到：
- 🔥 表面流动的太阳（Shader 驱动）
- 💫 2000 个粒子向外辐射（帕克螺旋效应）
- ✨ 太阳边缘的橙红色光晕（Fresnel 效果）
- 📊 实时数据驱动的太阳活动模拟
- 🌌 黑色太空背景配星空粒子

---

## 📝 提交信息建议

首次提交信息：
```
feat: Helios Solar Wind Simulation System

- Backend: FastAPI + WebSocket physics engine
- Frontend: React + Three.js + custom shaders
- Features: Sun with shader, particle system, atmosphere
- Data-driven: Real-time solar activity simulation
```

后续更新建议：
- `feat:` - 新功能
- `fix:` - 修复 bug
- `docs:` - 文档更新
- `style:` - 代码格式调整
- `refactor:` - 代码重构
- `test:` - 测试相关
- `chore:` - 构建/工具相关