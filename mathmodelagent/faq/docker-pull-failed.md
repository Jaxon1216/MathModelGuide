---
sidebar_position: 3
---

# Docker 镜像拉不下来怎么办

如果你已经按 Docker 部署文档操作了，但卡在镜像下载，这页就是给你的。

这类问题的重点通常不是项目本身，而是：

- Docker Hub 拉取不通
- 基础镜像元数据获取失败
- 你需要先把镜像拉到本地，再让项目构建继续

## 先看结论

不要一上来就改 Dockerfile。

更稳的思路是：

1. 想办法把镜像拉到本地
2. 给这些镜像打回项目默认需要的标签
3. 再让 `docker-compose build` 使用本地镜像

## 哪些镜像最关键

根据当前项目根目录的 `docker-compose.yml` 和前后端 Dockerfile，常见卡点通常集中在这些基础镜像：

- `node:20`
- `python:3.12-slim`
- `ghcr.io/astral-sh/uv:latest`

## 典型报错场景

你一般会在执行下面命令时卡住：

```bash
docker-compose build
```

或者：

```bash
docker compose up -d --build
```

如果报错集中在镜像拉取和 metadata 解析，继续往下看就对了。

## 第一步：先试一次直接手动拉取

```bash
docker pull node:20
docker pull python:3.12-slim
docker pull ghcr.io/astral-sh/uv:latest
```

如果这一步能成功，后面就简单很多。

## 第二步：如果官方镜像拉不动，就换能访问的镜像源

你之前给的那篇弱网络文档里，用的是华为云镜像源。做法可以压缩成下面三条：

```bash
docker pull swr.cn-north-4.myhuaweicloud.com/ddn-k8s/docker.io/library/node:20
docker pull swr.cn-north-4.myhuaweicloud.com/ddn-k8s/docker.io/python:3.12-slim
docker pull swr.cn-north-4.myhuaweicloud.com/ddn-k8s/ghcr.io/astral-sh/uv:latest
```

## 第三步：给镜像重新打标签

这一步不能省。

因为项目默认找的是：

- `node:20`
- `python:3.12-slim`
- `ghcr.io/astral-sh/uv:latest`

不是镜像源里的长地址。

```bash
docker tag swr.cn-north-4.myhuaweicloud.com/ddn-k8s/docker.io/library/node:20 node:20
docker tag swr.cn-north-4.myhuaweicloud.com/ddn-k8s/docker.io/python:3.12-slim python:3.12-slim
docker tag swr.cn-north-4.myhuaweicloud.com/ddn-k8s/ghcr.io/astral-sh/uv:latest ghcr.io/astral-sh/uv:latest
```

## 第四步：确认本地镜像已经准备好了

macOS / Linux:

```bash
docker images | grep -E "node|python|uv"
```

Windows PowerShell:

```powershell
docker images | Select-String "node|python|uv"
```

只要你能看到默认标签已经存在，后面的构建就有机会直接走本地镜像。

## 第五步：重新构建项目

回到项目根目录执行：

```bash
docker-compose build --no-cache
```

构建成功后，再启动：

```bash
docker-compose up -d
```

## 如果这样还不行，再检查什么

如果你已经做了：

- 手动拉取镜像
- 重新打标签
- `docker images` 能看到默认标签
- `docker-compose build --no-cache` 仍然失败

那问题可能就不是“单纯网络差”了，而是：

- Docker Desktop 本身状态异常
- 当前目录不对
- 项目文件已经被改动过

这时先回去核对：

- [第一步：下载 Docker](../getting-started/install-docker)
- [第二步：运行 Docker](../getting-started/start-docker)
- [第三步：进入项目并运行 Compose](../getting-started/docker-deploy)

## 下一步

- [第三步：进入项目并运行 Compose](../getting-started/docker-deploy)
- [模型配置详细说明](model-config)
