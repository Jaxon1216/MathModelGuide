---
sidebar_position: 9
---

# Step 10: 全文审查

**Skill**: `review`

**触发词**: 审稿 / 检查论文 / final review / pre-submission check

## 做什么

对完整论文进行 7 维度质量审计，输出结构化的问题列表。

## 7 个审查维度

| 维度 | 检查内容 |
|------|---------|
| **结构完整性** | Summary Sheet、各必要章节是否齐全且有序 |
| **页数限制** | 主体 ≤ 25 页，AI 报告单独成页 |
| **摘要质量** | ≤ 1 页、200-350 词、含模型名和量化结果 |
| **图表规范** | 图表被引用、有标签和单位、高分辨率、按序引用 |
| **数学严谨** | 变量先定义、假设显式声明、优化方向明确、单位一致 |
| **引用规范** | 引用与文献一一对应、格式统一、无伪造引用 |
| **AI 报告** | 存在、工具版本完整、有 Post-Processing |

## 严重级别

| 级别 | 含义 | 行动 |
|------|------|------|
| `CRITICAL` | 可能导致扣分或取消资格 | 必须修复 |
| `WARNING` | 可能被评委注意到 | 尽量修复 |
| `INFO` | 小改进机会 | 有时间就改 |

## 输出

`report/review_report.md`：

```markdown
# Pre-Submission Review Report

## Summary

| 维度            | 结果     | 问题数 |
|-----------------|----------|--------|
| 结构            | PASS     | 0      |
| 页数            | PASS     | 0      |
| 摘要            | WARNING  | 1      |
| 图表            | WARNING  | 2      |
| 数学            | PASS     | 0      |
| 引用            | CRITICAL | 1      |
| AI 报告         | PASS     | 0      |

Total: 1 CRITICAL, 2 WARNING, 0 INFO

## Issue details
...
```

## 人工确认点

Review 完成后，AI 会展示汇总：

> "审查完成：1 个 CRITICAL、2 个 WARNING。需要我帮忙修复 CRITICAL 问题吗？"

## 验证

```bash
python .cursor/skills/review/scripts/validate.py -c <competition-id>
```
