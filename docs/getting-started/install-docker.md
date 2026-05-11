---
sidebar_position: 1
---

# 安装 Docker

MMW 推荐使用 Dev Containers 运行，需要先安装 Docker Desktop。

## macOS

1. 访问 [Docker Desktop for Mac](https://www.docker.com/products/docker-desktop/)
2. 下载并安装（Apple Silicon 和 Intel 均支持）
3. 启动 Docker Desktop，等待左下角图标变为绿色

```bash
# 验证
docker --version
# Docker version 27.x.x
```

:::tip Apple Silicon 用户
Docker Desktop 原生支持 ARM64，MMW 的 Dockerfile 也做了架构自适应（自动下载对应 Typst 版本）。
:::

## Windows

1. 确保已启用 WSL 2（Windows 10 2004+ 或 Windows 11）
   ```powershell
   wsl --install
   ```
2. 下载 [Docker Desktop for Windows](https://www.docker.com/products/docker-desktop/)
3. 安装时勾选 "Use WSL 2 instead of Hyper-V"
4. 启动 Docker Desktop

```powershell
docker --version
```

## Linux (Ubuntu/Debian)

```bash
# 安装 Docker Engine
curl -fsSL https://get.docker.com -o get-docker.sh
sudo sh get-docker.sh

# 将当前用户加入 docker 组（免 sudo）
sudo usermod -aG docker $USER
newgrp docker

# 验证
docker --version
docker compose version
```

## 镜像加速（中国大陆）

如果 Docker 拉取镜像很慢，配置镜像源：

### Docker Desktop（macOS / Windows）

Settings → Docker Engine → 添加：

```json
{
  "registry-mirrors": [
    "https://docker.mirrors.ustc.edu.cn",
    "https://hub-mirror.c.163.com"
  ]
}
```

### Linux

```bash
sudo mkdir -p /etc/docker
sudo tee /etc/docker/daemon.json <<EOF
{
  "registry-mirrors": [
    "https://docker.mirrors.ustc.edu.cn",
    "https://hub-mirror.c.163.com"
  ]
}
EOF
sudo systemctl restart docker
```

## 下一步

Docker 就绪后，前往 [Dev Containers 配置](dev-containers) 启动 MMW 工作环境。
