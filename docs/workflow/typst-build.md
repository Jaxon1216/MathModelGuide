---
sidebar_position: 7
---

# Step 8: 构建 PDF

**Skill**: `typst-build`

**触发词**: 编译 PDF / build the paper / typst / 生成论文

## 做什么

将 Markdown 论文通过 Pandoc 转为 Typst，再由 Typst 编译为 PDF。

## 构建管线

```
report/paper.md  →  pandoc -t typst  →  report/paper.typ  →  typst compile  →  out/paper.pdf
```

## 使用

### 通过 Agent

在 Cursor 聊天中输入 `/typst-build`，Agent 自动执行构建。

### 手动命令（在竞赛目录内）

```bash
pandoc report/paper.md -t typst -o report/paper.typ
typst compile report/paper.typ out/paper.pdf --root .
```

## Typst 模板

MMW 内置美赛模板，包含：

- 页头格式（Team Control Number + Page X of Y）
- Summary Sheet
- 三线表（`#mcm-table`）
- 图表容器（`#mcm-figure`）
- 备忘录格式（`#memo`）
- AI 报告页（`#ai-report-section`）

详见 [Typst 模板指南](../templates/typst)。

## 常见构建问题

| 问题 | 解决方案 |
|------|---------|
| pandoc not found | Dev Containers 内自动包含；本地需 `brew install pandoc` |
| typst compile 报错 | 检查路径大小写、图片文件是否存在 |
| PDF 超 25 页 | 运行 `/review` 获取瘦身建议 |
| 水平线不渲染 | pandoc → typst 已知问题，替换为 `#horizontalrule` |
| 交叉引用失效 | 手动添加 `<fig:foo>` 标签，用 `@fig:foo` 引用 |

## 验证

```bash
python .cursor/skills/typst-build/scripts/validate.py -c <competition-id>
```

检查项：
- `out/paper.pdf` 存在且 > 1KB
- `report/paper.typ` 存在
- PDF 页数合理（1-30 页）
