---
sidebar_position: 2
---

# 模型配置详细说明

如果你只是第一次启动项目，先去看：

- [第四步：填写 Key](../getting-started/fill-key)

这页不是“最快上手版”，而是把模型配置里真正容易混淆的细节拆开讲清楚。

## 先看当前前端到底有哪些字段

当前前端 API 配置弹窗定义在：

- `frontend/src/pages/chat/components/ApiDialog.vue`

页面里现在有这几类输入：

- `API 类型`
- `API Key`
- `Base URL`
- `Model ID`
- `上下文窗口（token）`
- `OpenAlex Email`

并且会分别给四个角色配置模型：

- `coordinator`
- `modeler`
- `coder`
- `writer`

对应的前端持久化 store 在：

- `frontend/src/stores/apiKeys.ts`

## API 类型该怎么选

当前前端给出的选项是：

- `openai-chat`
- `openai-responses`
- `anthropic`

这同样可以在 `ApiDialog.vue` 里直接看到。

如果你拿的是兼容 OpenAI 协议的服务，大多数情况下会落在 `openai-chat` 或 `openai-responses` 这条线上；如果你直接走 Anthropic 体系，则选 `anthropic`。

如果你什么都没选，当前前端验证逻辑会优先按 `openai-chat` 走，这也是最常见的默认路径。

## Model ID 为什么建议写成 `provider/model`

项目自己的教程和 README 都在强调这件事。

原因很简单：MathModelAgent 当前通过 LiteLLM 兼容多家模型服务，`provider/model` 这种写法更适合区分“走哪家 provider”和“用哪个 model”。

你可以直接参考 LiteLLM 官方 providers 列表：

- https://docs.litellm.ai/docs/providers

## 两种最常见的填写场景

### 场景一：你使用官方 API

一般做法：

- `API Key` 填你自己的 key
- `Base URL` 留空，或者保持默认官方地址
- `Model ID` 按 `provider/model` 形式写

例如：

```env
COORDINATOR_API_KEY=xxx
COORDINATOR_MODEL=gemini/gemini-2.5-flash-preview-04-17
```

### 场景二：你使用中转或代理服务

这时除了 `API Key` 和 `Model ID`，还要额外填：

- `Base URL`

例如：

```env
COORDINATOR_API_KEY=xxxx
COORDINATOR_MODEL=openai/DeepSeek-V3-Fast
COORDINATOR_BASE_URL=https://your-proxy.example.com/v1
```

## 页面里点“保存”之后，配置到底存到哪里

这里必须分清两层：

### 前端本地持久化

前端会通过 Pinia 持久化当前配置，定义在：

- `frontend/src/stores/apiKeys.ts`

也就是说，**浏览器侧会记住你填过的内容**。

### 后端运行时设置

页面调用的后端接口在：

- `backend/app/routers/modeling_router.py`

其中 `/save-api-config` 会把这些值写进后端当前进程的 `settings` 对象，例如：

- `COORDINATOR_API_KEY`
- `COORDINATOR_MODEL`
- `COORDINATOR_BASE_URL`
- `OPENALEX_EMAIL`

但这里要注意：**这是运行时更新，不等于自动帮你写回环境变量文件。**

如果你希望某些设置成为长期默认值，还是应该回到后端环境变量或部署配置里处理。

## OpenAlex Email 是干什么的

前端弹窗里有一个单独的 `OpenAlex Email` 输入项，这不是装饰字段。

对应后端实现可以直接看：

- `backend/app/tools/openalex_scholar.py`

当前实现里，如果没有提供 email，`OpenAlexScholar.search_papers()` 会直接抛出：

- `配置OpenAlex邮箱获取访问文献权利`

所以如果你需要项目里的文献检索相关能力，`OpenAlex Email` 不是可有可无。

## 如果一键验证失败，优先排查什么

当前后端验证接口同样在 `modeling_router.py` 里，页面常见失败原因大致是：

- `API Key` 无效或已过期
- `Model ID` 不存在
- `Base URL` 填错
- 你把官方 API 和中转 API 的填法混用了

## 最后给一个最实用的判断顺序

如果你现在只想把参数填对，按这个顺序查：

1. `API Type` 选对没
2. `API Key` 可用没
3. `Model ID` 是否写成了更稳的 `provider/model`
4. 如果走中转，`Base URL` 是否正确
5. 如果用文献相关能力，`OpenAlex Email` 是否填了

## 下一步

- [填写 Key](../getting-started/fill-key)
- [最大聊天次数怎么改](max-chat-turns)
- [Docker 镜像拉不下来怎么办](docker-pull-failed)
