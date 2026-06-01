---
sidebar_position: 5
---

# 环境变量配置

克隆项目后，你需要在 `backend/` 目录下创建 `.env.dev` 文件来配置模型和服务参数。配置完成后，前端页面也支持直接填写 API Key。

## 创建配置文件

```bash
cp backend/.env.example backend/.env.dev
```

如果没有 `.env.example`，手动创建 `backend/.env.dev`，内容如下：

## `.env.dev` 完整模板

```bash title="backend/.env.dev"
ENV=dev

# ============================================================
# 模型配置（支持所有 LiteLLM 兼容的模型）
# 查看支持列表：https://docs.litellm.ai/docs/providers
# 示例：gpt-4.1, deepseek/deepseek-chat, claude-sonnet-4-20250514
# ============================================================

# —— Coordinator（协调 Agent）——
COORDINATOR_API_KEY=
COORDINATOR_MODEL=
# COORDINATOR_BASE_URL=        # 如需中转地址，末尾加 /v1
# COORDINATOR_MAX_TOKENS=

# —— Modeler（建模 Agent，推荐 thinking model）——
MODELER_API_KEY=
MODELER_MODEL=
# MODELER_BASE_URL=
# MODELER_MAX_TOKENS=

# —— Coder（编程 Agent）——
CODER_API_KEY=
CODER_MODEL=
# CODER_BASE_URL=
# CODER_MAX_TOKENS=

# —— Writer（写作 Agent）——
WRITER_API_KEY=
WRITER_MODEL=
# WRITER_BASE_URL=
# WRITER_MAX_TOKENS=

# ============================================================
# Agent 行为参数
# ============================================================
MAX_CHAT_TURNS=70          # 模型最大问答轮数
MAX_RETRIES=5              # 思考反思重试次数

# ============================================================
# 服务配置
# ============================================================
SERVER_HOST=http://localhost:8000

# 代码沙盒（默认调用本地 Python，无需填写）
# E2B_API_KEY=

# 文献检索（使用邮箱注册 https://openalex.org/）
OPENALEX_EMAIL=

# ============================================================
# Redis 配置（确保已安装 Redis）
# ============================================================
# Docker 部署使用：
REDIS_URL=redis://redis:6379/0
# 本地部署使用：
# REDIS_URL=redis://localhost:6379/0
REDIS_MAX_CONNECTIONS=20

# ============================================================
# 跨域 & 调试
# ============================================================
CORS_ALLOW_ORIGINS=http://localhost:5173,http://localhost:3000
LOG_LEVEL=DEBUG
DEBUG=true
```

## 配置说明

### 模型选择建议

| Agent | 推荐模型 | 说明 |
|-------|---------|------|
| Coordinator | `gpt-4.1` / `deepseek/deepseek-chat` | 负责任务分发和协调 |
| Modeler | `o3` / `deepseek/deepseek-reasoner` | 建模推理，推荐 thinking model |
| Coder | `gpt-4.1` / `claude-sonnet-4-20250514` | 代码生成与执行 |
| Writer | `gpt-4.1` / `deepseek/deepseek-chat` | 论文撰写 |

:::tip 省钱方案
如果所有 Agent 使用同一个 API Key，只需填写一次即可。不同 Agent 可以使用不同供应商的模型。
:::

### Redis 配置

- **Docker 部署**：使用 `redis://redis:6379/0`（容器间通过服务名通信）
- **本地部署**：使用 `redis://localhost:6379/0`

### BASE_URL 说明

仅在使用第三方中转服务时需要配置，例如：

```bash
COORDINATOR_BASE_URL=https://your-proxy.com/v1
```

注意末尾需要加 `/v1`。

## 前端填写 API Key

启动服务后，你也可以直接在前端页面的设置中填写 API Key，无需手动编辑文件。前端设置会覆盖 `.env.dev` 中的对应值。
