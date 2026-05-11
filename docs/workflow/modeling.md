---
sidebar_position: 4
---

# Step 3-5: 建模

**Skill**: `modeling`

**触发词**: 建模 / 预测 / 分类 / 聚类 / 优化 / 回归

## 做什么

针对每个子问题分别建模。每次调用处理一个问题，产出独立的 notebook、图表和结果文件。

## 调用方式

逐题调用，明确说明在解决哪个问题：

```
/modeling 第一问：预测各博主新增关注数
/modeling 第二问：预测用户新关注行为
/modeling 第三问：在线状态+互动关系预测
/modeling 第四问：时段级互动预测
```

## 每题输出

| 文件 | 内容 |
|------|------|
| `notebooks/0N_problem_N.ipynb` | 建模 notebook |
| `figures/pN_*.pdf` | 图表（至少 1 张） |
| `results/pN_summary.csv` | 关键数值结果 |
| `report/pN_guide.md` | 给写作手的模型说明 |

## 建模流程

```
1. 读取 processed.csv
2. 根据问题类型选择模型（参考 problem_breakdown.md）
3. 特征选择 / 数据切分
4. 模型训练
5. 模型评估（指标 + 图表）
6. 结果输出（填写题目要求的表格）
7. 保存 notebook + figures + results
```

## 常用模型速查

| 问题类型 | 推荐模型 | 评估指标 |
|---------|---------|---------|
| 回归预测 | XGBoost, Random Forest, Ridge | R², MAE, RMSE |
| 分类 | LightGBM, SVM, Logistic Reg. | Accuracy, F1, AUC |
| 聚类 | K-Means, DBSCAN, GMM | Silhouette, Davies-Bouldin |
| 优化 | PuLP (LP), CVXPY, 遗传算法 | 目标函数值, 约束满足 |
| 推荐 | 协同过滤, LightGCN | Hit@K, NDCG, Precision |
| 时间序列 | ARIMA, Prophet, LSTM | MAE, MAPE |

## 图表规范

- 矢量格式：保存为 PDF（`plt.savefig("figures/p1_xxx.pdf")`）
- 坐标轴必须有标签和单位
- 配色统一（使用 Skill 内置配色方案）
- 图题描述性强（不只是 "Figure 1"）

## 验证

```bash
python .cursor/skills/modeling/scripts/validate.py -c <competition-id>
```

检查项：
- 至少一个 `notebooks/0*_problem*.ipynb` 存在
- 至少一个 `figures/p*_*.pdf` 存在
- 至少一个 `results/p*_summary.csv` 存在
- 至少一个 `report/p*_guide.md` 存在
