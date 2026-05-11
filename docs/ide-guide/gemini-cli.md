---
sidebar_position: 4
---

# Gemini CLI 配置

Gemini CLI 通过根目录的 `GEMINI.md` 文件读取项目指令。

## 安装 Skills

```bash
python scripts/install_skills.py --ide gemini
```

该命令生成 `GEMINI.md`，格式与 `AGENTS.md` 类似，聚合全部 Skills 内容。

## 使用

```bash
# 进入项目目录
cd mathmodelworkspace

# 使用 Gemini CLI
gemini "分析 data/questions.txt 中的题目，拆解子问题"
```

Gemini CLI 会读取 `GEMINI.md` 中的 Skill 指引执行任务。

## 环境

Gemini CLI 运行在本地终端。推荐配合 Docker：

```bash
# 进入容器
docker compose run --rm workspace bash

# 在容器内使用 Gemini CLI（需要在容器内安装）
# 或者本地运行 Gemini CLI，只用 Docker 做构建
pandoc report/paper.md -t typst -o report/paper.typ && typst compile report/paper.typ out/paper.pdf --root .
```

## 更新 Skills

修改 Skills 后重新生成：

```bash
python scripts/install_skills.py --ide gemini
```
