---
sidebar_position: 2
---

# LaTeX 模板（可选）

MathModelAgent 保留了传统 LaTeX 模板作为可选方案，适合已熟悉 LaTeX 的团队。

## 模板位置

```
templates/latex/mcmthesis/
```

这是标准的 `mcmthesis` 模板，广泛用于 MCM/ICM 竞赛。

## 使用方式

### 本地编译

需要安装 TeXLive：

```bash
# macOS
brew install --cask mactex

# Linux
sudo apt install texlive-full   # ~2GB

# 编译
cd templates/latex/mcmthesis
pdflatex main.tex
bibtex main
pdflatex main.tex
pdflatex main.tex
```

### 为什么推荐 Typst

| 方面 | Typst | LaTeX |
|------|-------|-------|
| 首次编译 | 秒级 | 分钟级（含安装可能数小时） |
| 修改后编译 | 毫秒 | 秒到分钟 |
| 安装体积 | 30MB | 2GB+ |
| 报错可读性 | 指向具体行 | 常常不知所云 |
| AI 生成 | 出错率低 | 宏嵌套易出错 |

除非团队有强烈的 LaTeX 偏好，否则建议使用 Typst。

## 从 LaTeX 迁移到 Typst

参考 [Typst 模板页面](typst-template) 的 "LaTeX → Typst 对照" 表格。

主要变化：
- `\begin{...}...\end{...}` → 函数调用 `#func(...)`
- 反斜杠命令 `\textbf` → 标记语法 `*bold*`
- 环境声明式 → 函数调用式
