---
sidebar_position: 1
slug: /
---

# MathModelAgent 文档概览

如果你是第一次来到这个站点，先记住一件事：

**先按四步把 Docker 路线走通，再回头处理问题。**

这套文档解决以下问题：

- 怎么按四步把 MathModelAgent 跑起来
- 模型配置、镜像拉取和最大聊天次数这些问题怎么排查
- 建模工作流的十个阶段各自做什么
- 算法选择和模板使用的参考资料

## 你现在应该看哪一页

### 如果你是第一次部署

就按下面四页顺序往下做：

- [第一步：下载 Docker](getting-started/install-docker)
- [第二步：运行 Docker](getting-started/start-docker)
- [第三步：进入项目并运行 Compose](getting-started/docker-deploy)
- [第四步：填写 Key](getting-started/fill-key)

### 如果你页面已经打开，想了解建模流程

直接看：

- [工作流概览](workflow/overview) — 十步流程全景图

### 如果你想搞清楚模型参数细节

直接看：

- [模型配置详细说明](faq/model-config)
- [环境变量配置](getting-started/env-config)

### 如果你想控制聊天轮数或排查部署细节

直接看：

- [最大聊天次数怎么改](faq/max-chat-turns)
- [Docker 镜像拉不下来怎么办](faq/docker-pull-failed)

## 当前文档目录

### 项目说明

- 文档概览（当前页）
- [授权说明](project/license)
- [贡献指南](project/contributing)

### 快速开始

- [第一步：下载 Docker](getting-started/install-docker)
- [第二步：运行 Docker](getting-started/start-docker)
- [第三步：进入项目并运行 Compose](getting-started/docker-deploy)
- [第四步：填写 Key](getting-started/fill-key)
- [环境变量配置（可选）](getting-started/env-config)

### 建模工作流

- [工作流概览](workflow/overview)
- [Step 1: 题目分析](workflow/problem-analyze)
- [Step 2: 数据预处理](workflow/data-preprocess)
- [Step 3-5: 建模](workflow/modeling)
- [Step 6: 敏感性分析](workflow/sensitivity)
- [Step 7: 学术写作](workflow/writing)
- [Step 8: 构建 PDF](workflow/typst-build)
- [Step 9: AI 报告](workflow/ai-report)
- [Step 10: 全文审查](workflow/review)

### 参考资料

- [算法选择决策指南](reference/algorithm-selection)
- [Typst 模板](reference/typst-template)
- [LaTeX 模板（可选）](reference/latex-template)

### 常见问题

- [模型配置详细说明](faq/model-config)
- [最大聊天次数怎么改](faq/max-chat-turns)
- [Docker 镜像拉不下来怎么办](faq/docker-pull-failed)

## 建议阅读顺序

第一次使用时，推荐这样看：

1. [第一步：下载 Docker](getting-started/install-docker)
2. [第二步：运行 Docker](getting-started/start-docker)
3. [第三步：进入项目并运行 Compose](getting-started/docker-deploy)
4. [第四步：填写 Key](getting-started/fill-key)
5. 服务跑通后，阅读 [工作流概览](workflow/overview) 了解建模流程
6. 遇到具体问题，按常见问题逐项排查
