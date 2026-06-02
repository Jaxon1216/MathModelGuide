---
sidebar_position: 2
---

# 最大聊天次数

`MAX_CHAT_TURNS` 控制单次任务的最大对话轮数。默认为 `None`（不限制），定义在 `backend/app/config/setting.py`：

```python
MAX_CHAT_TURNS: Optional[int] = None
```

## 修改方式

### 通过环境变量（推荐）

编辑 `backend/.env.dev`：

```env
MAX_CHAT_TURNS=500
```

Docker 部署时重建容器使配置生效：

```bash
docker compose up -d --force-recreate backend
```

需要同时重建镜像：

```bash
docker compose up -d --build --force-recreate backend
```

### 修改源码默认值

编辑 `backend/app/config/setting.py`：

```python
MAX_CHAT_TURNS: Optional[int] = 500
```

环境变量优先级高于源码默认值。如果 `.env.dev` 中已配置 `MAX_CHAT_TURNS`，会覆盖源码中的值。

## 验证是否生效

```bash
docker exec mathmodelagent_backend /bin/sh -lc "tr '\0' '\n' < /proc/1/environ | grep '^MAX_CHAT_TURNS='"
```

输出 `MAX_CHAT_TURNS=500` 表示已生效。容器名以实际 `docker compose ps` 输出为准。
