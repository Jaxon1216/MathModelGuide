---
sidebar_position: 1
---

# 第一步：下载 Docker

第一次部署 MathModelAgent，不要先看模型参数，也不要先折腾前后端。先把 Docker 装好。

## 这一步做成什么算完成

- 你的机器上已经装好了 Docker
- 终端里能识别 `docker`
- 终端里能识别 `docker compose`

## 你应该装哪个

### macOS / Windows

优先安装 `Docker Desktop`。

对这两个平台来说，这也是最省事的路径。后面文档里提到的 `docker compose`、容器查看、日志排查，都可以直接沿用。

如果你当前网络能正常访问官网，就不要先找第三方包，直接下载 `Docker Desktop` 最稳。

### 官网下不来怎么办

如果不是项目问题，而是 `Docker Desktop` 安装包本身下不下来，再考虑镜像或离线安装包。

更稳的顺序是：

1. 先试官方安装包
2. 官方站点实在打不开，再换你当前网络里能访问的软件镜像或离线安装包
3. 安装完成后，回到终端实际验证 `docker --version` 和 `docker compose version`

这里要分清两件事：

- `Docker Desktop` 安装包下不下来：这是软件下载问题
- 容器基础镜像拉不下来：这是后面 `docker pull` / `docker compose build` 阶段的问题

第二种不要在这一页处理，直接看：

- [Docker 镜像拉不下来怎么办](../faq/docker-pull-failed)

### Linux

如果你平时已经在 Linux 上用 Docker Engine，那就继续用你熟悉的方式，不必为了这个项目专门换工作流。

重点不是“装哪一个名字的发行版”，而是后面两条命令能不能正常返回：

```bash
docker --version
docker compose version
```

## Windows 额外提醒

如果 Docker Desktop 在安装或第一次启动时提示你处理 WSL 2，不要跳过。

常见情况是：

- Docker Desktop 自动提示安装
- 你需要手动执行一次 `wsl --install`

如果这一步没做完，后面项目还没开始启动，你就会先卡在 Docker 本身。

## 装完先验一下

```bash
docker --version
docker compose version
```

只要这两条命令都能正常返回版本号，这一步就算过了。

## 现在先别急着进项目

装完 Docker，不代表 Docker 已经真的跑起来了。下一步先确认 Docker 服务本身可用，再进入项目执行 compose。

## 下一步

- [第二步：运行 Docker](start-docker)
- [Docker 镜像拉不下来怎么办](../faq/docker-pull-failed)
