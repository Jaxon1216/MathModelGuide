---
sidebar_position: 8
---

# Step 9: AI 报告

**Skill**: `ai-report`

**触发词**: AI 报告 / AI 使用披露 / AI disclosure / Report on Use of AI Tools

## 做什么

生成符合 COMAP (MCM/ICM) 规则的 "Report on Use of AI Tools" 附录。该报告放在 25 页主报告之后，不计入页数限制。

## 输出

| 文件 | 内容 |
|------|------|
| `report/ai_report.md` | AI 报告 Markdown 源文件 |
| `report/ai_report.typ` | Typst 版本（可直接编译） |

## 格式要求

```
Report on Use of AI Tools

Team Control Number: [队伍号]
Date: [Month Day, Year]

1. [Developer] [Tool] ([version] version)

Purpose: [具体用途]
Post-Processing: [人工处理过程]

2. [Developer] [Tool] ([version] version, [model])

Query: [精确输入]
Output: [AI 输出摘要]
Post-Processing: [人工处理过程]
```

## 工具命名规范

| 工具 | 正确格式 |
|------|---------|
| ChatGPT | OpenAI ChatGPT (GPT-4, Nov 5, 2023 version) |
| Claude | Anthropic Claude (Claude 3.5 Sonnet, Oct 2024 version) |
| Cursor | Anysphere Cursor (with Claude 3.5 Sonnet, version date) |
| Copilot | GitHub Copilot (Oct 2024 version) |
| DeepL | DeepL Translator (Pro version, 2024) |

**禁止**：GPT（无版本）、百度翻译（中文名）、"AI工具"（模糊指代）

## 未使用 AI 的声明

即使未使用任何 AI 工具，也必须声明：

```
This team did not use any AI tools. All content, models, and code
were independently created and verified by team members.
```

## 禁区

- AI 主导核心工作（设计模型、推导公式、解读结果）
- 生成虚假数据或参考文献
- 未实质修改的 AI 原始输出占比 > 50%
- 隐瞒使用（即使只用于语法校对）

## 验证

```bash
python .cursor/skills/ai-report/scripts/validate.py -c <competition-id>
```
