---
sidebar_position: 2
---

# Dev Containers（推荐）

这是使用 MMW 最简单的方式。IDE 直接运行在 Docker 容器内，所有依赖预装就绪。

## 前置要求

- Docker Desktop 已安装并运行（见 [安装 Docker](install-docker)）
- Cursor 或 VS Code（安装 Dev Containers 扩展）

## 步骤

### 1. 克隆仓库

```bash
git clone <your-fork-url> mathmodelworkspace
cd mathmodelworkspace
```

### 2. 用 IDE 打开

```bash
cursor .
# 或
code .
```

### 3. Reopen in Container

打开后，IDE 右下角会弹出提示：

> **Folder contains a Dev Container configuration file.** Reopen folder to develop in a container.

点击 **"Reopen in Container"**。

:::info 首次构建
第一次会构建 Docker 镜像，需要 2-3 分钟（下载 Python 基础镜像 + 安装依赖）。之后每次打开复用缓存，秒级启动。
:::

如果没有弹出提示，手动触发：`Ctrl/Cmd + Shift + P` → 搜索 "Dev Containers: Reopen in Container"。

### 4. 开始使用

容器就绪后，终端自动显示 MMW 的工具就绪信息：

```
  Python      : 3.10.x (scientific stack ready)
  Typst       : 0.13.1
  Pandoc      : 3.x
  Skills      : 9 skills loaded
===============================================================================
```

容器就绪后，直接在 Cursor 聊天窗口开始对话：

> "帮我分析题目" / "开始建模" / "/agent-mode"

## 容器内你可以做什么

| 操作 | 方式 |
|------|------|
| 运行 Notebook | 在 IDE 中打开 `.ipynb`，选择 Python 3.10 内核 |
| 使用 Skills | Cursor 聊天窗口输入 `/` 查看 Skill 列表 |
| Agent 全流程 | 输入 `/agent-mode`，Agent 自动完成全流程 |
| 编译 PDF | Agent 调用 pandoc + typst compile |
| Git 操作 | 正常使用 `git add` / `git commit` 等 |

## 工作原理

```
┌─────────────────────────────────────────┐
│  Cursor / VS Code (IDE)                 │
│                                         │
│  ┌─────────────────────────────────┐    │
│  │  Docker Container               │    │
│  │  Python 3.10 + Typst + Pandoc   │    │
│  │  + numpy/pandas/sklearn/...     │    │
│  │                                 │    │
│  │  /workspace (你的项目文件)       │    │
│  │  .cursor/skills/ (Skills)       │    │
│  │  Agent Skills                    │    │
│  └─────────────────────────────────┘    │
│                                         │
│  文件编辑 → 容器内执行 → 结果同步到本地  │
└─────────────────────────────────────────┘
```

IDE 的编辑器、终端、Notebook 运行器、Git 全部在容器内工作。文件通过 volume mount 在本地和容器之间同步。

## 常见问题

**Q: 关闭 IDE 后容器会停止吗？**

A: 是的。重新打开项目时会自动重启容器（秒级，因为镜像已构建）。

**Q: 如何重新构建镜像（更新了 requirements.txt 后）？**

A: `Ctrl/Cmd + Shift + P` → "Dev Containers: Rebuild Container"。

**Q: 安装了新 pip 包后，下次开容器还在吗？**

A: 不在。`pip install` 安装到容器内存中，容器重建后丢失。持久化方法：将包名加入 `requirements.txt`，然后 Rebuild Container。
