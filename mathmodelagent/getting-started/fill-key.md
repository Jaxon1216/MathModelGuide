---
sidebar_position: 4
---

# 第四步：填写 Key

前面三步解决的是“把服务跑起来”，这一步解决的是“让项目真的能工作”。

页面能打开，不代表任务已经能跑。MathModelAgent 真正开始工作，取决于你有没有把模型参数填对。

## 去哪里填

项目 README 给出的入口是：

- 侧边栏
- 头像
- `API Key`

打开页面后，按这个路径进入模型配置弹窗就可以。

默认地址：

- 前端：`http://localhost:5173`
- 后端：`http://localhost:8000`

## 第一次先填最少必要项

当前前端弹窗定义在 `frontend/src/pages/chat/components/ApiDialog.vue`，第一次真正需要关心的字段主要就是这些：

- `API 类型`
- `API Key`
- `Base URL`
- `Model ID`
- `OpenAlex Email`

其中：

- 用官方 API 时，`Base URL` 通常可以留空
- 用中转或代理时，`Base URL` 需要自己填写
- 如果你要用文献检索相关能力，再补 `OpenAlex Email`

## 第一次最稳的填法

如果你现在的目标只是“先把任务跑通”，最稳的思路不是给四个角色分别折腾不同模型，而是先用一套确定可用的配置把链路打通。

也就是说，第一次可以先让：

- `coordinator`
- `modeler`
- `coder`
- `writer`

都使用同一家服务、同一套可用的 key 和 model。

等项目已经稳定跑起来以后，再考虑把不同角色拆成不同模型。

## API Type 先怎么选

当前前端里真实提供的选项是：

- `openai-chat`
- `openai-responses`
- `anthropic`

如果你拿的是兼容 OpenAI 协议的大多数服务，第一次一般从 `openai-chat` 开始就够了。

## Model ID 怎么写更稳

项目本身和 README 都在强调一件事：模型名尽量按 `provider/model` 来写。

例如：

```text
gemini/gemini-2.5-flash-preview-04-17
openai/DeepSeek-V3-Fast
```

因为 MathModelAgent 当前走的是 LiteLLM 兼容路径，这种写法更容易区分“你在用哪家 provider”和“具体用哪个 model”。

可以参考：

- https://docs.litellm.ai/docs/providers

## 保存之后会发生什么

这里有两层行为：

- 浏览器侧会通过 `frontend/src/stores/apiKeys.ts` 记住你填过的值
- 后端会通过 `backend/app/routers/modeling_router.py` 把配置更新到当前运行进程的 `settings`

所以第一次使用时，你可以直接在页面里完成这一步，不需要先回到代码里手工改环境变量。

## 如果你还是不会填

这页只负责让你先跑通。

如果你想继续搞清楚：

- `Base URL` 到底什么时候要填
- 为什么推荐 `provider/model`
- `OpenAlex Email` 到底有什么用

直接去看：

- [模型配置详细说明](../faq/model-config)

## 下一步

- [模型配置详细说明](../faq/model-config)
- [最大聊天次数怎么改](../faq/max-chat-turns)
