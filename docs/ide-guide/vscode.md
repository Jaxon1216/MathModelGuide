---
sidebar_position: 3
---

# VS Code 配置

VS Code 通过 Dev Containers 使用 MMW 环境，Skills 通过符号链接或 AGENTS.md 方式加载。

## 环境配置

### 安装扩展

必装：
- **Dev Containers** — 容器内开发
- **Python** (`ms-python.python`) — Python 支持
- **Jupyter** (`ms-toolsai.jupyter`) — Notebook 支持

推荐：
- **Typst LSP** (`nvarner.typst-lsp`) — Typst 语法高亮和补全

### 打开项目

```bash
code /path/to/mathmodelworkspace
# 点击 "Reopen in Container"
```

## Skills 安装

VS Code 不原生支持 `.cursor/skills/`，需要通过安装脚本配置：

```bash
python scripts/install_skills.py --ide vscode
```

该命令会：
1. 创建 `.vscode/skills/` 符号链接指向 `.cursor/skills/`
2. 生成 `AGENTS.md` 供 GitHub Copilot Chat 参考

## 使用 Copilot Chat

如果你有 GitHub Copilot，可以在聊天中引用 Skills：

```
@workspace 参考 .vscode/skills/modeling/SKILL.md，帮我对第一问建模
```

## 运行 Notebook

与 Cursor 相同：直接在 VS Code 中打开 `.ipynb`，选择内核运行。

## 构建与验证

终端中（容器内）手动运行：

```bash
pandoc competitions/<id>/report/paper.md -t typst -o competitions/<id>/report/paper.typ
typst compile competitions/<id>/report/paper.typ competitions/<id>/out/paper.pdf --root competitions/<id>
python scripts/validate_skill.py
```
