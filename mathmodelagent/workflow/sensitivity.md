---
sidebar_position: 5
---

# Step 6: 敏感性分析

**Skill**: `sensitivity`

**触发词**: 敏感性分析 / 鲁棒性 / 稳定性 / robustness / Bootstrap

## 做什么

在所有问题建模完成后，统一进行参数敏感性分析、交叉验证和 Bootstrap 置信区间估计，评估模型稳健性。

## 输入

- 所有已完成的 modeling notebook 和模型
- `data/processed.csv`
- `results/pN_summary.csv`（基线指标）

## 输出

| 文件 | 内容 |
|------|------|
| `notebooks/sensitivity.ipynb` | 统一分析 notebook |
| `figures/sens_*.pdf` | 敏感性图表 |
| `results/sens_summary.csv` | 参数-指标对照表 |
| `report/sensitivity_guide.md` | 给写作手的分析报告 |

## 分析内容

### 参数扫描

每个问题选 2-3 个关键参数，测试不同取值对结果的影响：

```python
param_values = [50, 100, 200, 500]
for n in param_values:
    model = RandomForestRegressor(n_estimators=n)
    model.fit(X_train, y_train)
    score = model.score(X_test, y_test)
```

### K-fold 交叉验证

```python
from sklearn.model_selection import KFold
kf = KFold(n_splits=10, shuffle=True, random_state=42)
scores = cross_val_score(model, X, y, cv=kf)
print(f"10-fold CV: mean={scores.mean():.4f}, std={scores.std():.4f}")
```

### Bootstrap 置信区间

```python
from sklearn.utils import resample
boot_scores = []
for _ in range(1000):
    X_boot, y_boot = resample(X_test, y_test)
    boot_scores.append(model.score(X_boot, y_boot))
ci = np.percentile(boot_scores, [2.5, 97.5])
print(f"95% CI: [{ci[0]:.4f}, {ci[1]:.4f}]")
```

## 论文中如何表述

`report/sensitivity_guide.md` 会提供推荐的论文用语：

> To assess robustness, we vary the number of estimators over {50, 100, 200, 500}. The R² remains within [0.91, 0.94], confirming that our predictions are stable under reasonable parameter perturbations.

## 验证

Agent 自动检查 `notebooks/sensitivity.ipynb`、`figures/sens_*.pdf`、`results/sens_summary.csv` 是否生成。
