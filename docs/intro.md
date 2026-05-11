---
sidebar_position: 1
slug: /intro
---

# MathModelWorkspace (MMW)

**AI 原生数学建模工作空间** — 一条命令，完整环境。可复现、可协作、AI 增强的建模体验。

## 为什么需要 MMW？

数学建模竞赛（MCM/ICM、CUMCM 等）的痛点：

| 痛点 | 传统做法 | MMW 方案 |
|------|---------|---------|
| 环境配置浪费时间 | 每人手装 Python + LaTeX + 各种包 | Dev Containers 一键就绪 |
| 团队环境不一致 | "我这能跑你那不行" | 容器化，100% 一致 |
| LaTeX 排版痛苦 | 编译慢、报错难懂 | Typst 毫秒级编译 |
| AI 辅助无章法 | 东一句西一句问 ChatGPT | 9 个阶段化 Skills 引导 |
| 流程混乱 | 每次比赛重新摸索 | 标准化十步工作流 |

## 核心特性

- **Dev Containers** — Cursor / VS Code 打开项目 → "Reopen in Container" → Python + Typst + Pandoc 全部就绪
- **9 个 Skills** — 从读题到提交 PDF，每个阶段有专属 AI Skill 驱动
- **Agent 模式** — AI 自主推进全流程，在决策点暂停等待人工确认
- **Markdown → Typst → PDF** — 论文管线，内置美赛模板，编译秒级完成
- **Agent 驱动** — 所有操作由 AI Agent 完成，用户只需对话
- **多 IDE 支持** — Cursor（零配置）、Claude Code（AGENTS.md）、VS Code、Gemini CLI

## 30 秒快速体验

```bash
git clone <repo-url> mathmodelworkspace
cd mathmodelworkspace
cursor .   # 点击 "Reopen in Container"

# 容器就绪后，在 Cursor 聊天窗口：
# "帮我分析这道题" 或 /agent-mode
```

## 下一步

- [安装 Docker](getting-started/install-docker) — 环境准备
- [Dev Containers 配置](getting-started/dev-containers) — 推荐方式
- [工作流概览](workflow/overview) — 十步建模流程
