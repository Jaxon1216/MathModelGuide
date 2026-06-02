---
sidebar_position: 1
---

# 安装并启动 Docker

部署 MathModelAgent 需要 Docker 环境。本节涵盖安装和启动验证。

## 安装

### macOS / Windows

安装 [Docker Desktop](https://www.docker.com/products/docker-desktop/)。

如果官网无法访问，可改用镜像源或离线安装包。

Windows 用户在安装过程中如果提示 WSL 2，不要跳过。安装后执行：

```powershell
wsl --install
```

重启系统后再打开 Docker Desktop。

### Linux

使用系统包管理器安装 Docker Engine。例如 Ubuntu：

```bash
sudo apt install docker.io docker-compose-v2
```

## 启动并验证

启动 Docker Desktop（macOS / Windows）或 Docker 服务（Linux），然后验证：

```bash
docker --version
docker compose version
docker info
```

三条命令都正常返回版本和环境信息，Docker 环境即就绪。

## 常见问题

### Windows 上 Docker Desktop 启动后 docker info 报错

检查 WSL 2 是否已安装并重启。如果问题持续，优先排查 Docker Desktop 自身状态。

### 镜像拉取失败

这是部署阶段的问题，见 [Docker 镜像拉不下来怎么办](../faq/docker-pull-failed)。
