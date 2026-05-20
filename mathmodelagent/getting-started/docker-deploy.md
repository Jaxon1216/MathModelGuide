---
sidebar_position: 3
---

# 第三步：进入项目并运行 Compose

前两步做完后，这一步就很直接了：进入项目目录，执行 compose，把前后端和 Redis 一次性拉起来。

## 这一步做成什么算完成

- 你已经进入 `MathModelAgent` 项目根目录
- `redis`、`backend`、`frontend` 三个服务已经启动
- 浏览器里能打开 `http://localhost:5173`
- 你知道下一步该去哪里填 key

## 第一步：进入项目目录

```bash
git clone https://github.com/jihe520/MathModelAgent.git
cd MathModelAgent
```

如果你不是通过 Git 拉代码，而是下载压缩包，也一样要进入包含 `docker-compose.yml` 的那个目录。

## 第二步：先把运行时配置文件补齐

当前仓库里的 `docker-compose.yml` 会读取两个环境文件：

- `backend/.env.dev`
- `frontend/.env.development`

其中前端这个文件在仓库里已经存在；后端这个文件通常需要你自己准备。

如果你刚 clone 下来就直接执行 `docker compose up`，最常见的第一类报错不是镜像问题，而是 `backend/.env.dev` 不存在。

最稳的做法是先手动创建它：

```bash
touch backend/.env.dev
```

如果你现在只是想先把服务跑起来，这个文件先留空也可以。当前后端的 `REDIS_URL` 默认值本来就是 `redis://redis:6379/0`，和 Docker Compose 里的服务名能对上。

## 第三步：执行 compose 命令

在项目根目录执行：

```bash
docker compose up -d --build
```

如果你本机还在使用旧版命令，也可以写成：

```bash
docker-compose up -d --build
```

根据当前项目根目录的 `docker-compose.yml`，这个命令会做三件事：

- 启动 `redis`
- 构建并启动 `backend`
- 构建并启动 `frontend`

## 第四步：确认服务真的起来了

```bash
docker compose ps
```

正常情况下，你应该能看到：

- `redis`
- `backend`
- `frontend`

都处于 `Up` 或 `running` 状态。

如果你需要继续排查，可以看日志：

```bash
docker compose logs -f backend
docker compose logs -f frontend
```

## 第五步：打开页面

默认访问地址：

- 前端：`http://localhost:5173`
- 后端：`http://localhost:8000`

如果前端页面能打开，说明“服务启动”这一步已经基本走通。

## 这一步做完后不要停

页面打开以后，项目还没算真正跑通。下一步先去填 key。

直接看：

- [第四步：填写 Key](fill-key)

## 常见卡点

### 镜像拉不下来

这是弱网络环境最常见的问题。不要先改 Dockerfile，直接去看：

- [Docker 镜像拉不下来怎么办](../faq/docker-pull-failed)

### 页面能打开，但任务跑不动

这通常不是 compose 没启动，而是 key 还没填对。优先去看：

- [第四步：填写 Key](fill-key)

## 下一步

- [第四步：填写 Key](fill-key)
- [模型配置详细说明](../faq/model-config)
