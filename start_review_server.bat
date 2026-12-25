@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo 正在启动 四级与三级通关台（英语四级60天实战开口 + 计算机三级网络技术 · 支持 PC + 手机扫码）...
start "" "http://localhost:8765"
python start_ios_server.py --port 8765
