---
sidebar_position: 3
---

# 不使用 Docker（本地安装）

如果你不想使用 Docker，可以在本地直接安装所有依赖。

## macOS

```bash
# 1. 创建虚拟环境
python3 -m venv .venv
source .venv/bin/activate

# 2. 安装 Python 依赖
pip install -r requirements.txt

# 3. 安装 Typst 和 Pandoc
brew install typst pandoc

# 4. 验证（可选）
typst --version && pandoc --version && python --version
```

## Linux (Ubuntu/Debian)

```bash
# 1. 虚拟环境
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt

# 2. Pandoc
sudo apt install pandoc

# 3. Typst (从 GitHub Releases)
curl -fsSL https://github.com/typst/typst/releases/latest/download/typst-x86_64-unknown-linux-musl.tar.xz | tar xJ
sudo mv typst-*/typst /usr/local/bin/

# 4. 验证（可选）
typst --version && pandoc --version && python --version
```

## Windows

```powershell
# 1. 虚拟环境
python -m venv .venv
.venv\Scripts\Activate.ps1
pip install -r requirements.txt

# 2. 安装 Typst
# 从 https://github.com/typst/typst/releases 下载 Windows .exe
# 放入 PATH 中的目录

# 3. 安装 Pandoc
# 从 https://pandoc.org/installing.html 下载 Windows 安装包

# 4. 验证（可选）
typst --version; pandoc --version; python --version
```

## Notebook 内核配置

本地安装时，需要确保 IDE 能找到你的 Python 内核：

```bash
# 确认 ipykernel 已安装
pip install ipykernel

# 在 Cursor/VS Code 中打开 .ipynb 文件
# 点击右上角的 "Select Kernel" → 选择 .venv 中的 Python
```

## 与 Docker 模式的区别

| 方面 | Docker (Dev Containers) | 本地安装 |
|------|------------------------|---------|
| 环境一致性 | 100% 一致 | 依赖本地版本 |
| 首次配置 | 2-3 分钟自动构建 | 需手动安装多个工具 |
| 团队协作 | 环境零差异 | 可能 "在我这能跑" |
| Skills 加载 | 自动 | 自动（Cursor）或 `python scripts/install_skills.py` |
| 磁盘占用 | ~2GB（Docker 镜像） | ~500MB（venv + 工具） |
