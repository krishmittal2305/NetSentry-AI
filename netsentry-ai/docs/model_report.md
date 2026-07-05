# Model Performance Report

This document tracks the performance metrics of our Machine Learning models across various iterations and phases.

## 1. Classifier Baseline (v1)
*Algorithm: Shallow Random Forest (max_depth=5, class_weight='balanced')*  
*Dataset: NSL-KDD (Processed)*

### Metrics
- **Accuracy:** 86.77%
- **Precision (Macro):** 61.27%
- **Recall (Macro):** 90.89%
- **F1 Score (Macro):** 63.71%

### Confusion Matrix
*(Rows: True Class, Columns: Predicted Class)*  
*(Classes mapping inferred from label encoder order: ['DoS', 'Normal', 'Probe', 'R2L', 'U2R'])*

```text
[[7500  118  232  158    0]
 [   8 9201  230 1864  255]
 [   2    0 2062   47    1]
 [   0    4   20  551    7]
 [   0    1    0    1   16]]
```

### Analysis
The baseline classifier is doing exactly what we told it to do: by enforcing class weights on a severely imbalanced dataset, it achieves an excellent Macro Recall (~91%), meaning it successfully flags most of the minority attacks (like U2R/R2L). However, because it's a shallow tree (max_depth=5), it suffers from many False Positives (especially flagging 'Normal' traffic as 'R2L' or 'U2R'), heavily dragging down the Macro Precision (~61%) and Macro F1 Score (~64%). 

Overall Accuracy (86.7%) is mediocre but expected for a highly constrained baseline.

---

## 2. Forecaster Baseline (v1)
*Algorithm: Simple Moving Average (window=5)*  
*Target: Aggregate sum of `src_bytes` per 500 network flows*

### Metrics
- **Mean Actual Value:** 34.25
- **Mean Absolute Error (MAE):** 71.39
- **Root Mean Squared Error (RMSE):** 145.35
- **Error Percentage (MAE / Mean):** 208.42%

### Analysis
The baseline Simple Moving Average model performs extremely poorly. The MAE (71.39) is literally double the Mean Actual Value (34.25), resulting in an error percentage of >200%. This happens because network traffic byte volume is highly bursty and non-linear, which completely breaks a linear moving average assumption. A sophisticated sequential model (like LSTM or Prophet) will easily beat this in Phase 7.

---

## 3. Improved Classifier (v2)
*Algorithm: XGBoost (multi:softmax, n_estimators=100, max_depth=5, learning_rate=0.05)*  
*Dataset: NSL-KDD (Processed)*

### Metrics vs Baseline
| Metric | Baseline (v1) | Improved (v2) | Delta |
|---|---|---|---|
| **Accuracy** | 86.77% | 97.01% | +10.24% |
| **Precision (Macro)** | 61.27% | 73.16% | +11.89% |
| **Recall (Macro)** | 90.89% | 98.18% | +7.29% |
| **F1 Score (Macro)** | 63.71% | 77.74% | +14.03% |

### Analysis
By switching to XGBoost with sample weights, we achieved a massive leap in performance. The False Positives plummeted, increasing Accuracy to 97% and Precision by ~12%. At the same time, we actually *improved* our already great Recall to 98.18%, meaning we almost perfectly identify minority attacks like U2R and R2L. 

### Explainability
SHAP analysis has been generated for this model:
- **Global Feature Importance:** View `docs/model_explainability/shap_global_summary.png`
- **Local Explanation (Single Prediction):** View `docs/model_explainability/shap_local_waterfall.png`

---

## 4. Improved Forecaster (v2)
*Algorithm: Meta Prophet (Daily Seasonality Enabled)*  
*Target: Aggregate sum of `src_bytes` per 500 network flows*

### Metrics vs Baseline
| Metric | Baseline (v1) | Improved (v2) |
|---|---|---|
| **MAE** | 71.39 | 41.10 |
| **RMSE** | 145.35 | 131.77 |
| **Error %** | 208.42% | 119.99% |

### Analysis
Prophet cut our Mean Absolute Error almost in half compared to the baseline SMA. Network byte volume remains highly volatile (error is still high relative to the mean), but Prophet is successfully capturing the baseline seasonality and ignoring massive outlier spikes far better than the moving average.
