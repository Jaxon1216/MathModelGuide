---
sidebar_position: 1
---

# Typst 模板

MathModelAgent 默认使用 Typst 排版，内置美赛模板。

## 为什么选 Typst

| 对比 | Typst | LaTeX |
|------|-------|-------|
| 编译速度 | 毫秒级 | 分钟级 |
| 安装体积 | ~30MB | ~2GB (TeXLive) |
| 语法 | 简洁直观 | 宏语法陡峭 |
| AI 友好度 | 高 | 低 |
| 错误信息 | 清晰 | 常常难懂 |

## 模板文件

| 文件 | 作用 |
|------|------|
| `templates/typst/mcm-template.typ` | 函数库：页头、Summary Sheet、三线表、图表、备忘录 |
| `templates/typst/mcm-paper.typ` | 论文骨架，带占位符 |

## 构建

```bash
pandoc report/paper.md -t typst -o report/paper.typ
typst compile report/paper.typ out/paper.pdf --root .
```

## LaTeX → Typst 对照

| LaTeX | Typst |
|-------|-------|
| `\textbf{bold}` | `*bold*` |
| `\textit{italic}` | `_italic_` |
| `\begin{equation}...\end{equation}` | `$ ... $ <eq:label>` |
| `\ref{fig:x}` | `@fig:x` |
| `\eqref{eq:x}` | `@eq:x` |
| `\begin{figure}[H]...\end{figure}` | `#mcm-figure("path.pdf", "Caption")` |
| `booktabs` 三线表 | `#mcm-table(columns, header, rows, caption)` |
| `\memoto{...}` | `#memo(to:, from:, subject:)[...]` |

## 自定义

### 修改元数据

编辑 `mcm-paper.typ` 顶部：

```typst
#let team-number = "0000000"
#let problem = "C"
#let year = "2026"
#let paper-title = "Your Paper Title"
```

### 插入图表

```typst
#mcm-figure(
  "../figures/p1_prediction.pdf",
  "Predicted vs. actual values",
  label-name: "fig:p1-pred"
)
```

### 三线表

```typst
#mcm-table(
  columns: 3,
  header: ("Rank", "Blogger ID", "New Followers"),
  rows: (
    ("1", "B1234", "156"),
    ("2", "B5678", "142"),
  ),
  caption: "Top-5 bloggers",
  label-name: "tab:top5"
)
```

### 交叉引用

```typst
As shown in @fig:p1-pred, ...
Results in @tab:top5 indicate ...
```

## 已知问题

| 问题 | 解决方案 |
|------|---------|
| 水平线不渲染 | 替换为 `#horizontalrule` |
| 合并单元格丢失 | 手写 `#table(...)` |
| 交叉引用无标签 | 手动添加 `<fig:foo>` |
| 图片路径大小写 | Linux 区分大小写，注意文件名 |
