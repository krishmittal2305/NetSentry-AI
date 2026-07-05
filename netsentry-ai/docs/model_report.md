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
