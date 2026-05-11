---
sidebar_position: 1
---

# Cursor 配置

Cursor 是 MMW 的首选 IDE。Skills 零配置，打开项目即可使用。

## 为什么推荐 Cursor

- 原生读取 `.cursor/skills/` — 打开项目后 Skills 自动加载
- 内置 Jupyter Notebook 支持
- AI 聊天窗口直接调用 Skills（输入 `/`）
- 基于 VS Code，兼容 Dev Containers 扩展

## 安装

1. 下载 [Cursor](https://cursor.com)
2. 安装 Dev Containers 扩展（扩展市场搜索 "Dev Containers"）

## 使用

```bash
# 打开项目
cursor /path/to/mathmodelworkspace

# 点击 "Reopen in Container"（Dev Containers 模式）
# 或直接使用本地环境
```

### 调用 Skills

在 Cursor 聊天窗口：

1. 输入 `/` — 弹出 Skill 列表
2. 选择一个 Skill（如 `problem-analyze`）
3. 补充说明（如 "分析第一问"）
4. AI 按 Skill 指引执行

### 运行 Notebook

1. 在文件管理器中打开任意 `.ipynb` 文件
2. 右上角点击 "Select Kernel"
3. 选择 Python 3.10（容器内核 或 本地 venv）
4. 运行 Cell

### 使用终端

Cursor 内置终端直接连接到容器（Dev Containers 模式）或本地 shell。所有操作通过 Agent 完成：

```
# 在 Cursor 聊天窗口
"帮我创建 MCM 2026 C 题的工作区"
/typst-build
/agent-mode
```

## Skills 目录结构

```
.cursor/skills/
├── problem-analyze/SKILL.md
├── data-preprocess/SKILL.md
├── modeling/
│   ├── SKILL.md
│   └── reference.md
├── sensitivity/SKILL.md
├── academic-writing/
│   ├── SKILL.md
│   └── reference/
├── typst-build/SKILL.md
├── ai-report/SKILL.md
├── review/SKILL.md
└── agent-mode/SKILL.md
```

Cursor 自动发现所有 `SKILL.md` 文件，无需额外配置。
