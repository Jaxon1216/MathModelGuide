---
sidebar_position: 8
---

# 贡献指南

欢迎为 MathModelWorkspace 贡献代码、Skills 或文档。

## 如何贡献 Skill

### 1. 创建 Skill 目录

```bash
mkdir -p .cursor/skills/my-new-skill/scripts
```

### 2. 编写 SKILL.md

```markdown
---
name: my-new-skill
description: 一句话描述 Skill 功能和触发场景。
---

# my-new-skill

Skill 的详细说明...

## When to apply
...

## Inputs
...

## Outputs
...

## Workflow
...

## Validation
...
```

**要求**：
- YAML frontmatter 必须包含 `name` 和 `description`
- `description` 用第三人称
- 总行数 ≤ 500 行
- 大段参考内容放入 `reference.md`

### 3. 编写验证脚本

```python
# .cursor/skills/my-new-skill/scripts/validate.py
#!/usr/bin/env python3
"""Validator for my-new-skill."""
import argparse, sys
from pathlib import Path

def validate(comp_dir: Path):
    checks = []
    # 检查产出物是否存在...
    return passed, total, checks

def main():
    # 解析参数，找到竞赛目录，调用 validate()
    ...

if __name__ == "__main__":
    sys.exit(main())
```

### 4. 测试

```bash
python .cursor/skills/my-new-skill/scripts/validate.py -c <competition-id>
```

### 5. 提交 PR

```bash
git checkout -b feat/skill-my-new-skill
git add .cursor/skills/my-new-skill/
git commit -m "feat: add my-new-skill Skill"
git push origin HEAD
```

## 如何贡献模板

### Typst 模板

放入 `templates/typst/`，遵循现有模板的函数命名风格。

### Notebook 模板

放入 `templates/notebooks/`，确保 notebook 可在空数据集上运行（不崩溃）。

## 如何贡献文档

文档站源码在 `mathmodelguide/` 仓库。

```bash
cd mathmodelguide
npm install
npm start   # localhost:3000 预览

# 编辑 docs/ 下的 .md 文件
# 提交 PR
```

## 代码规范

- Python：遵循 PEP 8
- Markdown：每行不超过 120 字符（长 URL 除外）
- Commit message：`feat:` / `fix:` / `docs:` 前缀

## 报告问题

在 GitHub Issues 中提交，说明：
1. 使用的操作系统和 IDE
2. Python/Typst/Pandoc 版本
3. 重现步骤
4. 预期行为 vs 实际行为
