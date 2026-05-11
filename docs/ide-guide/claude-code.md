---
sidebar_position: 2
---

# Claude Code 配置

Claude Code 通过根目录的 `AGENTS.md` 读取 Skills 内容。

## 安装 Skills

MMW 提供自动安装脚本：

```bash
python scripts/install_skills.py --ide claude
# 或让脚本自动检测
python scripts/install_skills.py
```

该命令会生成 `AGENTS.md`，将全部 9 个 Skills 的内容聚合为一个文件。

## AGENTS.md 工作原理

Claude Code 启动时自动读取项目根目录的 `AGENTS.md` 作为项目级指令。MMW 的 `AGENTS.md` 包含：

- 每个 Skill 的完整内容（去掉 YAML frontmatter）
- Skill 间的分隔标记
- 工作流引导

## 使用

在 Claude Code 对话中，直接说明任务：

```
分析题目，拆解子问题
```

Claude Code 会根据 `AGENTS.md` 中的 Skill 内容执行。

## 更新 Skills

如果修改了 `.cursor/skills/` 中的 Skill 文件，重新生成 `AGENTS.md`：

```bash
python scripts/install_skills.py --ide claude
```

## 注意事项

- `AGENTS.md` 是自动生成的，不要手动编辑
- 文件较大（~1700 行），Claude Code 会自动截取相关部分
- Dev Containers 在 Claude Code 中需要通过 `docker compose exec` 进入容器
