---
sidebar_position: 3
---

# Step 2: 数据预处理

**Skill**: `data-preprocess`

**触发词**: 清洗数据 / 处理缺失值 / EDA / 预处理 / data preprocessing

## 做什么

加载原始数据，执行清洗、缺失值处理、异常值检测、类型转换和特征工程，输出标准化的 `processed.csv` 供后续建模使用。

## 输入

`data/` 下的原始 CSV、Excel 或其他数据文件。

## 输出

| 文件 | 内容 |
|------|------|
| `data/processed.csv` | 清洗后的主数据集 |
| `data/quality_report.csv` | 数据质量报告（缺失率、异常值比例等） |
| `notebooks/00_preprocess.ipynb` | 完整预处理流程 notebook |
| `report/preprocess_guide.md` | 给写作手的预处理说明 |

## 典型流程

1. **加载数据**：读取 CSV/Excel，检查编码
2. **基本统计**：shape、dtypes、describe、缺失值比例
3. **缺失值处理**：删除/填充/插值
4. **异常值检测**：IQR / Z-Score / 业务逻辑
5. **类型转换**：时间戳解析、分类编码
6. **特征工程**：根据 problem_breakdown.md 的建议
7. **EDA 图表**：分布图、相关性热力图、时间趋势
8. **输出**：保存 processed.csv + 质量报告

## 注意事项

- **不要数据泄露**：如果有训练/测试集之分，预处理参数只能从训练集计算
- **保留原始数据**：processed.csv 是新文件，不要覆盖原始数据
- **记录决策**：每个处理步骤在 notebook 中说明理由

## 验证

```bash
python .cursor/skills/data-preprocess/scripts/validate.py -c <competition-id>
```

检查项：
- `notebooks/00_preprocess.ipynb` 存在且合法
- `data/processed.csv` 存在且非空
- `data/quality_report.csv` 存在
- `report/preprocess_guide.md` 存在
