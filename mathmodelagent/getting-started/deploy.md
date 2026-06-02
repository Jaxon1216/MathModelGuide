---
sidebar_position: 2
---

# 部署项目

Docker 环境就绪后，拉取项目并启动服务。

## 克隆项目

```bash
git clone https://github.com/jihe520/MathModelAgent.git
cd MathModelAgent
```

如果下载 ZIP 包，解压后进入包含 `docker-compose.yml` 的目录即可。

## 创建环境变量文件

`docker-compose.yml` 依赖 `backend/.env.dev`。首次部署创建空文件即可，后端 `REDIS_URL` 默认值已匹配 Compose 中的服务名：

```bash
touch backend/.env.dev
```

需要自定义配置时，再编辑此文件。模板参考 [配置模型](configure-model)。

## 启动服务

```bash
docker compose up -d --build
```

旧版 Docker 使用 `docker-compose up -d --build`。

此命令会启动三个服务：`redis`、`backend`、`frontend`。

## 验证服务状态

```bash
docker compose ps
```

三个服务都应处于 `Up` 或 `running` 状态。

排查日志：

```bash
docker compose logs -f backend
docker compose logs -f frontend
```

## 访问

- 前端：`http://localhost:5173`
- 后端：`http://localhost:8000`

页面能打开即部署成功。下一步配置模型 Key。

## 常见问题

### 镜像拉取失败

弱网络环境下最常见的问题，见 [Docker 镜像拉不下来怎么办](../faq/docker-pull-failed)。

### 页面打开但任务无法执行

通常是模型 Key 未配置，见 [配置模型](configure-model)。
