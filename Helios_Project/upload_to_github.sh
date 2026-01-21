#!/bin/bash

echo "========================================"
echo "  Helios Project - GitHub 上传脚本"
echo "========================================"
echo ""

echo "[1/6] 初始化 Git 仓库..."
git init
echo ""

echo "[2/6] 添加文件到暂存区..."
git add .
echo ""

echo "[3/7] 查看将要上传的文件..."
git status
echo ""

echo "检查上面的文件列表，确认只有必要的源码被添加。"
echo "如果有问题，现在可以按 Ctrl+C 取消。"
read -p "按 Enter 继续..."
echo ""

echo "[4/6] 创建首次提交..."
git commit -m "feat: Helios Solar Wind Simulation System

- Backend: FastAPI + WebSocket physics engine
- Frontend: React + Three.js + custom shaders
- Features: Sun with shader, particle system, atmosphere
- Data-driven: Real-time solar activity simulation"

echo ""
echo "[5/7] 请按以下步骤操作："
echo "   1. 在 GitHub 上创建新仓库"
echo "   2. 不要初始化 README, .gitignore 或 license"
echo "   3. 创建后，复制仓库 URL"
echo ""
read -p "请输入你的 GitHub 仓库 URL: " REPO_URL

echo ""
echo "[6/7] 添加远程仓库..."
git remote add origin $REPO_URL

echo ""
echo "[7/7] 推送到 GitHub..."
git branch -M main
git push -u origin main

echo ""
echo "========================================"
echo "  🎉 上传完成！"
echo "========================================"
echo ""