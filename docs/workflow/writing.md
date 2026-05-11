---
sidebar_position: 6
---

# Step 7: 学术写作

**Skill**: `academic-writing`

**触发词**: 写论文 / 润色 / abstract / paper structure / 学术写作

## 做什么

基于前面所有阶段的产出（problem breakdown、建模结果、敏感性分析），生成完整的论文 Markdown 初稿。

## 输入

- `report/problem_breakdown.md`
- `report/pN_guide.md`（每题的建模说明）
- `report/sensitivity_guide.md`
- `figures/` 下的所有图表
- `results/` 下的所有数据

## 输出

`report/paper.md` — 完整论文 Markdown，包含以下结构：

```markdown
# Abstract
# Introduction
## Problem background
## Problem restatement
## Our approach
# Preparation for modeling
## Assumptions
## Notations
## Data overview and preprocessing
# Problem 1: [title]
## Model description
## Results
# Problem 2: [title]
...
# Sensitivity analysis
# Model evaluation
## Strengths
## Weaknesses
# Conclusion
# References
```

## 写作原则

### 摘要 (Abstract)

- 200-350 词
- 四要素：背景、方法、结果、结论
- 必须提到具体模型名称（不只是 "we built a model"）
- 至少包含一个量化结果（如 "R² = 0.94"）

### 润色规则

- 每段首句必须是该段的主题句
- 避免口语化表达
- 数学符号首次出现时定义
- 图表在文中必须被引用
- 引用格式统一

### O 奖论文特征

Skill 内置了 6 篇 O 奖论文的结构分析（见 `reference/` 目录），关键特征：

1. 摘要精确提到模型名和关键数值
2. 每个模型有清晰的假设列表
3. 结果部分有可视化支撑
4. 敏感性分析充分
5. Strengths & Weaknesses 诚实且具体

## 验证

```bash
python .cursor/skills/academic-writing/scripts/validate.py -c <competition-id>
```

检查项：
- `report/paper.md` 存在且 > 200 行
- 不含遗留的 LaTeX 命令
- `report/abstract.md` 或 paper.md 中的 Abstract 在 100-400 词之间
