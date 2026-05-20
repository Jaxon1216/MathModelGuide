---
sidebar_position: 2
---

# 第二步：运行 Docker

这一页只解决一件事：**让 Docker 真正处于可用状态。**

很多人以为“装完 Docker”就结束了，实际上第一次部署最常见的卡点，是 Docker 应用装上了，但 Docker daemon 还没正常工作。

## 这一步做成什么算完成

- Docker 已经启动
- `docker info` 能正常返回环境信息
- 你可以继续进入项目目录执行 `docker compose`

## macOS / Windows 怎么做

直接启动 `Docker Desktop`，然后等它完全就绪。

不要只看到应用窗口打开就往下走，最好实际执行一次：

```bash
docker info
```

如果这条命令还报错，说明 Docker 还没进入可用状态。

## Linux 怎么做

如果你是自己维护 Docker 服务的 Linux 环境，启动你当前机器上的 Docker 服务，然后再执行：

```bash
docker info
```

对这套文档来说，关键标准只有一个：`docker info` 是否正常。

## Windows 常见卡点

### WSL 2 没准备好

如果你在 Windows 上启动 Docker Desktop 时卡在 WSL 2，先把这一步处理掉，再往下走。

常见命令是：

```powershell
wsl --install
```

执行完以后，通常需要重启系统，再重新打开 Docker Desktop。

### Docker Desktop 打开了，但 `docker info` 还是报错

这种情况先不要继续启动项目。优先排查 Docker Desktop 本身，而不是怀疑 MathModelAgent。

## 现在可以进入项目了吗

如果下面三条命令里，至少后两条都能正常返回，你就可以进入下一步：

```bash
docker --version
docker compose version
docker info
```

## 下一步

- [第三步：进入项目并运行 Compose](docker-deploy)
- [Docker 镜像拉不下来怎么办](../faq/docker-pull-failed)
