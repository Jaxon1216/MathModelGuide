---
sidebar_position: 2
---

# 模型配置详细说明

## 配置字段

前端 API 配置弹窗和 `backend/.env.dev` 共享以下字段，分别对应四个角色（coordinator、modeler、coder、writer）：

| 字段 | 说明 | 必填 |
|------|------|------|
| API 类型 | `openai-chat`、`openai-responses`、`anthropic` | 是 |
| API Key | 模型服务 API Key | 是 |
| Base URL | 官方 API 留空；中转/代理服务填代理地址（末尾带 `/v1`） | 否 |
| Model ID | `provider/model` 格式，如 `openai/gpt-4.1` | 是 |
| 上下文窗口 | token 上限 | 否 |
| OpenAlex Email | 文献检索功能需要，在 [OpenAlex](https://openalex.org/) 注册 | 否 |

未选 API 类型时默认走 `openai-chat`。

## API 类型

三种选项覆盖主流服务：

- `openai-chat`：兼容 OpenAI Chat Completions 协议的服务（包括大多数中转/代理）
- `openai-responses`：OpenAI Responses API
- `anthropic`：Anthropic Messages API

## Model ID 格式

项目通过 LiteLLM 兼容多家 provider，使用 `provider/model` 格式区分 provider 和具体 model。

```text
gemini/gemini-2.5-flash-preview-04-17
openai/DeepSeek-V3-Fast
deepseek/deepseek-chat
```

支持列表：https://docs.litellm.ai/docs/providers

## 配置场景

### 使用官方 API

- `API Key` 填官方 key
- `Base URL` 留空
- `Model ID` 按 `provider/model` 格式

### 使用中转/代理服务

额外填写 `Base URL`：

```env
COORDINATOR_BASE_URL=https://your-proxy.example.com/v1
```

## 配置保存机制

- **前端**：通过浏览器 localStorage 持久化，记住填写内容
- **后端**：前端保存时调用 `/save-api-config`，写入当前进程的 `settings` 对象（运行时生效，不写回 `.env.dev` 文件）

长期默认值应配置在 `backend/.env.dev` 中。

## OpenAlex Email

文献检索功能依赖此字段。未填写时 `OpenAlexScholar.search_papers()` 会抛出错误。不需要文献检索功能可留空。

## 一键验证失败排查

1. API 类型是否正确
2. API Key 是否有效
3. Model ID 是否存在（检查 provider/model 拼写）
4. 使用中转时 Base URL 是否正确
5. 使用文献检索时 OpenAlex Email 是否填写
