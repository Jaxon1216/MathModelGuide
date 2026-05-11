---
sidebar_position: 7
---

# 常见问题 (FAQ)

## 环境

### "Reopen in Container" 没有弹出？

1. 确认 Docker Desktop 正在运行
2. 确认安装了 Dev Containers 扩展
3. 确认 `.devcontainer/devcontainer.json` 存在
4. 手动触发：`Ctrl/Cmd + Shift + P` → "Dev Containers: Reopen in Container"

### 首次构建容器很慢？

正常，需要下载基础镜像和安装依赖（2-3 分钟）。之后复用缓存，秒级启动。

中国大陆用户可配置 pip 镜像源加速。详见 [安装 Docker](getting-started/install-docker)。

### Apple Silicon 兼容吗？

完全兼容。Dockerfile 中 Typst 下载自动选择 aarch64 版本。

### 不想用 Docker 可以吗？

可以。参考 [不使用 Docker](getting-started/without-docker)。

## Notebook

### 怎么运行 .ipynb？

在 Cursor / VS Code 中直接打开。IDE 内置 Jupyter 支持，选择内核后即可运行。不需要启动 JupyterLab。

### 为什么没有 JupyterLab？

v0.3.0 移除了 JupyterLab。MMW 是 IDE-first 项目，Notebook 在 IDE 中原生运行，体验更好。

### 选不到 Python 内核？

安装以下扩展：
- Python (`ms-python.python`)
- Jupyter (`ms-toolsai.jupyter`)

Dev Containers 模式下这些扩展自动安装。

## Skills

### Skills 没有自动加载？

确认 `.cursor/skills/` 目录存在且包含 `SKILL.md` 文件。在 Cursor 聊天窗口输入 `/` 应能看到列表。

### 不用 Cursor 怎么用 Skills？

```bash
python scripts/install_skills.py   # 自动检测 IDE 并安装
```

### 验证全部 FAIL？

正常。验证检查竞赛工作区的产出物。需要先让 Agent 创建工作区并运行 Skills 后再验证。

## 构建

### pandoc / typst not found？

- Dev Containers：确保在容器终端中运行
- 本地：`brew install typst pandoc` (macOS)

### PDF 超 25 页？

运行 `/review`，它会在 "Page limits" 维度报告具体页数和瘦身建议。

### Typst 编译报错？

常见原因：
1. 图片路径不正确（注意大小写）
2. 图片文件不存在
3. 语法错误（检查 Typst 错误信息，它会指向具体行号）

## 团队协作

### 多人怎么协作？

推荐 Git 分支模型。大型 CSV 放入 `.gitignore`，通过网盘同步。

### 竞赛期间的 Git 工作流？

```bash
# Agent 自动创建竞赛目录后
git add -A && git commit -m "init"

# 每完成一阶段
git add -A && git commit -m "完成 problem-1"

# 提交前（Agent 运行 /review 确认无误后）
git add -A && git commit -m "final"
```
