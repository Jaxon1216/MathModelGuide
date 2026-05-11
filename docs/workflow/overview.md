---
sidebar_position: 1
---

# 工作流概览

MMW 将数学建模竞赛分为 **10 个阶段**，每个阶段由一个 Skill 驱动。

## 十步流程

```
Step 1   /problem-analyze     读题 → 子问题拆解 → 候选模型表
  │
Step 2   /data-preprocess     数据清洗 → EDA → 特征工程
  │
Step 3-5 /modeling (逐题)     建模 → 训练 → 评估 → 图表
  │
Step 6   /sensitivity          参数扰动 → CV → Bootstrap CI
  │
Step 7   /academic-writing     论文结构 → 摘要 → 各章节 → 润色
  │
Step 8   /typst-build          Markdown → Typst → PDF
  │
Step 9   /ai-report            AI 工具使用报告
  │
Step 10  /review               全文质量审计 → 提交前检查
```

## 三人团队分工

| 角色 | Day 1 | Day 2 | Day 3 | Day 4 |
|------|-------|-------|-------|-------|
| **建模手** | 读题、选模型 (Step 1) | 完善假设、推导 | 敏感性分析 (Step 6) | 审稿修改 |
| **编程手** | 数据预处理 (Step 2) | Problem 1-3 编码 (Step 3-5) | Problem 4 + 图表 | 修复 review 问题 |
| **写作手** | 搜集文献、整理假设 | Introduction + 模型描述 | 结果分析 + 灵敏度 | 排版 + AI 报告 |

## Agent 自主模式

不想手动逐步调用？使用 Agent 模式：

```
/agent-mode
```

AI 自动执行 Step 1 → Step 9，在每个决策节点暂停：

- 模型选择：展示候选表，等你确认
- 假设设计：列出假设，等你审核
- 结论撰写：展示摘要草稿，等你修改

最终 Step 10（人工审核 → 提交）由你完成。

## 验证

每个 Skill 执行完后 Agent 会自动运行验证。你也可以手动检查：

```bash
python scripts/validate_skill.py                  # 全部 Skill
python scripts/validate_skill.py modeling         # 仅 modeling
python scripts/validate_skill.py modeling -c mcm-2026-c  # 指定竞赛目录
```

每个 Skill 的详细说明见后续页面。
