---
sidebar_position: 3
---

# Docker 镜像拉不下来

部署时卡在镜像下载，通常是 Docker Hub 访问问题，不是项目问题。

## 关键镜像

项目依赖以下基础镜像：

- `node:20`
- `python:3.12-slim`
- `ghcr.io/astral-sh/uv:latest`

## 解决步骤

### 1. 尝试直接拉取

```bash
docker pull node:20
docker pull python:3.12-slim
docker pull ghcr.io/astral-sh/uv:latest
```

拉取成功则后续构建直接使用本地镜像。

### 2. 换镜像源拉取

如果官方源不通，使用国内镜像源：

```bash
docker pull swr.cn-north-4.myhuaweicloud.com/ddn-k8s/docker.io/library/node:20
docker pull swr.cn-north-4.myhuaweicloud.com/ddn-k8s/docker.io/python:3.12-slim
docker pull swr.cn-north-4.myhuaweicloud.com/ddn-k8s/ghcr.io/astral-sh/uv:latest
```

### 3. 重新打标签

项目 Dockerfile 引用的是短标签，不是镜像源长地址：

```bash
docker tag swr.cn-north-4.myhuaweicloud.com/ddn-k8s/docker.io/library/node:20 node:20
docker tag swr.cn-north-4.myhuaweicloud.com/ddn-k8s/docker.io/python:3.12-slim python:3.12-slim
docker tag swr.cn-north-4.myhuaweicloud.com/ddn-k8s/ghcr.io/astral-sh/uv:latest ghcr.io/astral-sh/uv:latest
```

### 4. 确认本地镜像

```bash
docker images | grep -E "node|python|uv"
```

### 5. 重新构建

```bash
docker compose build --no-cache
docker compose up -d
```

## 如果仍然失败

检查 Docker Desktop 状态、当前目录是否正确、项目文件是否被修改。
