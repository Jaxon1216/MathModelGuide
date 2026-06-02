---
sidebar_position: 3
---

# 配置模型

服务启动后，需要配置模型参数项目才能正常工作。支持两种方式：前端 UI 填写（推荐）和 `.env.dev` 文件配置。

## 前端 UI 填写（推荐）

打开 `http://localhost:5173`，通过侧边栏或头像菜单进入 **API Key** 配置弹窗。

四个角色（coordinator、modeler、coder、writer）各自可配独立模型。首次使用建议四个角色共用同一套配置快速跑通，后续再按需拆分。

### 必填字段

| 字段 | 说明 |
|------|------|
| API 类型 | `openai-chat`（兼容 OpenAI 协议的服务）、`openai-responses`、`anthropic` |
| API Key | 模型服务的 API Key |
| Base URL | 官方 API 可留空；中转/代理服务填写代理地址（末尾带 `/v1`） |
| Model ID | 按 `provider/model` 格式填写，如 `openai/gpt-4.1`、`deepseek/deepseek-chat` |
| OpenAlex Email | 使用文献检索功能时需要，在 [OpenAlex](https://openalex.org/) 注册 |

保存后，浏览器本地记住配置，同时后端运行时生效。

### 验证配置

前端提供一键验证功能，失败时依次检查：API 类型 → API Key 有效性 → Model ID 格式 → Base URL（如使用中转）。

## .env.dev 文件配置

适合批量配置或持久化需求。编辑 `backend/.env.dev`：

```bash
ENV=dev

# —— 模型配置 ——
COORDINATOR_API_KEY=
COORDINATOR_MODEL=
# COORDINATOR_BASE_URL=

MODELER_API_KEY=
MODELER_MODEL=

CODER_API_KEY=
CODER_MODEL=

WRITER_API_KEY=
WRITER_MODEL=

# —— Agent 行为 ——
MAX_CHAT_TURNS=70
MAX_RETRIES=5

# —— 服务配置 ——
SERVER_HOST=http://localhost:8000
OPENALEX_EMAIL=

# —— Redis ——
REDIS_URL=redis://redis:6379/0
REDIS_MAX_CONNECTIONS=20

# —— 跨域 & 调试 ——
CORS_ALLOW_ORIGINS=http://localhost:5173,http://localhost:3000
LOG_LEVEL=DEBUG
DEBUG=true
```

### 模型选择建议

| Agent | 推荐模型 | 说明 |
|-------|---------|------|
| Coordinator | `gpt-4.1` / `deepseek/deepseek-chat` | 任务分发和协调 |
| Modeler | `o3` / `deepseek/deepseek-reasoner` | 建模推理，推荐 thinking model |
| Coder | `gpt-4.1` / `claude-sonnet-4-20250514` | 代码生成与执行 |
| Writer | `gpt-4.1` / `deepseek/deepseek-chat` | 论文撰写 |

所有 Agent 可使用同一个 API Key，也可分别使用不同供应商的模型。

### Redis 地址

- Docker 部署：`redis://redis:6379/0`（容器间通过服务名通信）
- 本地部署：`redis://localhost:6379/0`

## Model ID 格式

项目通过 LiteLLM 兼容多 provider，`provider/model` 格式可明确区分 provider 和具体 model。

支持列表参考：https://docs.litellm.ai/docs/providers

## 常见问题

### 一键验证失败

按顺序排查：API 类型是否正确 → API Key 是否有效 → Model ID 是否存在 → Base URL 是否正确。

### 更多细节

见 [模型配置详细说明](../faq/model-config)。
