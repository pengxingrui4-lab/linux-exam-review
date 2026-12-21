#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Linux 考点通关台 · PC + iOS 手机网页双栖服务器
- 绑定 0.0.0.0:8765（兼容电脑 localhost:8765 与手机局域网 Wi-Fi 访问）
- 自动过滤虚拟网卡（如 198.18.x.x Mihomo TUN），识别真实局域网 IP
- 自动通过系统内置 OpenSSH 建立免安装临时 HTTPS 公网网页隧道（localhost.run），iPhone 5G/校园网可直接打开！
"""
import argparse
import http.server
import json
import os
import re
import socket
import socketserver
import subprocess
import sys
import threading
import time

PORT = 8765
ROOT_DIR = os.path.dirname(os.path.abspath(__file__))
SERVER_STATE = {
    "port": PORT,
    "lanUrls": [],
    "publicHttpsUrl": None,
}


def detect_lan_ips():
    ips = []
    try:
        # 首选 UDP 路由探测真实出口局域网网卡 IP
        s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
        s.connect(("223.5.5.5", 80))
        primary = s.getsockname()[0]
        s.close()
        if primary and not primary.startswith(("127.", "198.18.", "169.254.")):
            ips.append(primary)
    except Exception:
        pass

    try:
        host_ips = socket.gethostbyname_ex(socket.gethostname())[2]
        for ip in host_ips:
            if ip.startswith(("127.", "198.18.", "169.254.")):
                continue
            if ip not in ips:
                ips.append(ip)
    except Exception:
        pass

    # 将 192.168.* 与 10.* 排在最前
    ips.sort(key=lambda x: (0 if x.startswith("192.168.") else 1 if x.startswith("10.") else 2, x))
    return ips


def start_ssh_https_tunnel(port):
    """利用 Windows 自带 ssh 免安装建立 localhost.run 免费 HTTPS 公网网页链接"""
    cmd = [
        "ssh",
        "-o", "StrictHostKeyChecking=no",
        "-o", "UserKnownHostsFile=/dev/null" if os.name != "nt" else "UserKnownHostsFile=NUL",
        "-o", "ServerAliveInterval=30",
        "-o", "ConnectTimeout=10",
        "-R", f"80:127.0.0.1:{port}",
        "nokey@localhost.run",
    ]
    url_pattern = re.compile(r"(https://[a-zA-Z0-9.-]+\.lhr\.life\b)")
    while True:
        try:
            proc = subprocess.Popen(
                cmd,
                stdin=subprocess.PIPE,
                stdout=subprocess.PIPE,
                stderr=subprocess.STDOUT,
                text=True,
                encoding="utf-8",
                errors="replace",
            )
            for line in proc.stdout:
                m = url_pattern.search(line)
                if m:
                    pub_url = m.group(1) + "/"
                    if SERVER_STATE["publicHttpsUrl"] != pub_url:
                        SERVER_STATE["publicHttpsUrl"] = pub_url
                        print(f"\n[🌐 iOS 公网网页版已就绪（5G/任意网络秒开）] => {pub_url}", flush=True)
                        try:
                            with open(os.path.join(ROOT_DIR, ".latest_public_url.txt"), "w", encoding="utf-8") as f:
                                f.write(pub_url)
                        except Exception:
                            pass
            proc.wait()
        except Exception as e:
            print(f"[Tunnel 提示] 公网隧道暂不可用 ({e})，局域网仍可正常访问。", flush=True)
            break
        time.sleep(3)


class ReviewRequestHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=ROOT_DIR, **kwargs)

    def end_headers(self):
        if self.path.endswith(".webmanifest"):
            self.send_header("Content-Type", "application/manifest+json; charset=utf-8")
        self.send_header("Cache-Control", "no-cache")
        super().end_headers()

    def do_GET(self):
        clean_path = self.path.split("?", 1)[0]
        if clean_path == "/api/server-info":
            lan_ips = detect_lan_ips()
            SERVER_STATE["lanUrls"] = [f"http://{ip}:{SERVER_STATE['port']}/" for ip in lan_ips]
            body = json.dumps(SERVER_STATE, ensure_ascii=False).encode("utf-8")
            self.send_response(200)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.send_header("Content-Length", str(len(body)))
            self.end_headers()
            self.wfile.write(body)
            return
        super().do_GET()

    def log_message(self, fmt, *args):
        pass


class ThreadedHTTPServer(socketserver.ThreadingMixIn, http.server.HTTPServer):
    daemon_threads = True
    allow_reuse_address = True


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--port", type=int, default=8765)
    parser.add_argument("--no-tunnel", action="store_true")
    args = parser.parse_args()

    SERVER_STATE["port"] = args.port
    lan_ips = detect_lan_ips()
    SERVER_STATE["lanUrls"] = [f"http://{ip}:{args.port}/" for ip in lan_ips]

    print("=" * 62, flush=True)
    print("  Web考点通关台 (210题刷题 + 12关大题0基础速成) · PC & iOS 网页服务已启动", flush=True)
    print(f"  💻 电脑本机访问: http://localhost:{args.port}/", flush=True)
    for u in SERVER_STATE["lanUrls"]:
        print(f"  📶 手机同 Wi-Fi: {u}", flush=True)
    print("=" * 62, flush=True)

    if not args.no_tunnel:
        t = threading.Thread(target=start_ssh_https_tunnel, args=(args.port,), daemon=True)
        t.start()

    with ThreadedHTTPServer(("0.0.0.0", args.port), ReviewRequestHandler) as httpd:
        httpd.serve_forever()


if __name__ == "__main__":
    main()
