---
sidebar_position: 2
---

# 最大聊天次数怎么改

这页解决的是“任务轮数太多或太少，我想自己控制”的问题。

先说结论：

**当前 `mathmodelagent` 仓库里的默认值是 `None`，也就是默认不限制聊天轮数。**

这个默认值就在：

- `backend/app/config/setting.py`

对应字段：

```python
MAX_CHAT_TURNS: Optional[int] = None
```

## 什么时候你会想改这个值

常见原因有三个：

- 想限制单个任务的最长对话轮次
- 想减少长任务反复尝试带来的成本
- 想通过更明确的上限来控制运行时间

## 推荐做法：先改环境变量

如果你只是想让当前部署实例生效，而不是改项目默认行为，优先用环境变量。

打开：

```text
backend/.env.dev
```

加入或修改：

```env
MAX_CHAT_TURNS=500
```

你可以把 `500` 改成任何适合自己的值。

## Docker 部署怎么让它生效

如果你当前用的是 Docker Compose，改完以后重建后端容器：

```bash
docker compose up -d --force-recreate backend
```

如果你希望连镜像一起重建：

```bash
docker compose up -d --build --force-recreate backend
```

## 如果你想改项目默认行为，再改源码

打开：

```text
backend/app/config/setting.py
```

把：

```python
MAX_CHAT_TURNS: Optional[int] = None
```

改成例如：

```python
MAX_CHAT_TURNS: Optional[int] = 500
```

但这里要注意一件事：如果 `backend/.env.dev` 里已经配置了 `MAX_CHAT_TURNS`，环境变量会覆盖源码默认值。

也就是说：

- 想用环境变量控制，就保留 `.env.dev`
- 想只用源码默认值，就删除 `.env.dev` 里的 `MAX_CHAT_TURNS`

## 怎么验证有没有生效

如果你当前用 Docker，可以直接执行：

```bash
docker exec mathmodelagent_backend /bin/sh -lc "tr '\0' '\n' < /proc/1/environ | grep '^MAX_CHAT_TURNS='"
```

当前仓库的 `docker-compose.yml` 里已经把后端容器名写成了 `mathmodelagent_backend`。如果你自己改过 compose 文件，就把这里替换成你实际在跑的容器名。

如果输出：

```text
MAX_CHAT_TURNS=500
```

说明当前运行中的后端已经读到了这个环境变量。

## 最实用的选择建议

- 只是临时调大或调小：改环境变量
- 希望项目默认就是某个值：改源码默认值

前者更稳，后者影响范围更大。

## 下一步

- [模型配置详细说明](model-config)
- [Docker 镜像拉不下来怎么办](docker-pull-failed)
