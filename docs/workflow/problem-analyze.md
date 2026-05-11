---
sidebar_position: 2
---

# Step 1: 题目分析

**Skill**: `problem-analyze`

**触发词**: 分析题目 / 读题 / 题型 / problem analyze / parse the problem

## 做什么

读取竞赛题目（PDF 或文本），提取子问题，为每个子问题匹配候选模型，生成结构化分析报告。

## 输入

将题目文件放入竞赛目录：

```
competitions/<id>/data/
├── problem.pdf          # 或
├── questions.txt        # 题目文本
├── attachment1.csv      # 附件数据
└── attachment2.csv
```

## 输出

`report/problem_breakdown.md`，包含：

| 内容 | 说明 |
|------|------|
| 竞赛信息 | 类型、领域、数据文件 |
| 子问题表 | 编号、要求、类型标签、候选模型、所需数据 |
| 待确认假设 | 需要团队讨论的假设列表 |
| 数据概览 | 各文件的行数、列名、时间范围 |
| 推荐管线 | 后续各步骤的建议调用顺序 |

## 子问题类型标签

| 标签 | 含义 | 典型模型 |
|------|------|---------|
| `forecast` | 预测未来值 | ARIMA, XGBoost, LSTM |
| `classify` | 分类/检测 | Random Forest, SVM, LightGBM |
| `cluster` | 无标签分组 | K-Means, DBSCAN, GMM |
| `optimize` | 优化问题 | 线性规划, 遗传算法 |
| `evaluate` | 评价/排名 | AHP, TOPSIS, DEA |
| `simulate` | 仿真 | Monte Carlo, Agent-Based |
| `recommend` | 推荐 | 协同过滤, LightGCN |
| `causal` | 因果推断 | DID, 回归不连续 |

## 人工确认点

AI 生成分析后会暂停，展示子问题表：

> "我识别了 4 个子问题，候选模型如上。要调整吗？"

确认后才进入下一步。

## 验证

```bash
python .cursor/skills/problem-analyze/scripts/validate.py -c <competition-id>
```

检查项：
- `report/problem_breakdown.md` 存在且 > 20 行
- 包含子问题表（至少 2 行）
- 每个子问题都有候选模型
