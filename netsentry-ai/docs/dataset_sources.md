# Dataset Sources

This document details the public datasets used for NetSentry AI, their features, origin, usage terms, and reasons for selection.

## 1. CICIDS2017 (Primary Dataset)

**Source URL:** [https://www.unb.ca/cic/datasets/ids-2017.html](https://www.unb.ca/cic/datasets/ids-2017.html)

- **Origin:** Canadian Institute for Cybersecurity (CIC) at the University of New Brunswick (UNB).
- **License / Usage Terms:** Publicly available for academic and research purposes.
- **Contents:** 
  - Over 2.8 million flows (approx. 80% benign, 20% attacks).
  - Roughly 80+ network traffic features extracted via CICFlowMeter (e.g., Flow Duration, Total Fwd Packets, Flow Bytes/s).
  - 14 different attack profiles (DDoS, DoS, PortScan, Brute Force, Web Attacks, Botnet, Infiltration, Heartbleed).
  - **Size:** The raw PCAPs are ~50GB, but the pre-extracted `MachineLearningCSV.zip` containing the flow features is approximately 1.2GB uncompressed (split across 8 CSV files).
- **Why chosen:** It provides a realistic, highly unbalanced, modern dataset with extensive feature sets and clearly labeled modern attacks (like DoS Hulk, Slowloris, Heartbleed), making it an industry standard for IDS evaluation.

### ⚠️ Manual Download Instructions

The UNB CIC website requires user registration (Name, Email, Organization) to access the download links. Therefore, we cannot reliably automate this download without circumventing their terms.

**To manually add CICIDS2017 to this project:**
1. Visit the [CICIDS2017 Dataset Page](https://www.unb.ca/cic/datasets/ids-2017.html) and click the **Download** button.
2. Fill out the short registration form.
3. You will be redirected to an AWS S3 directory listing. Download the file named `MachineLearningCSV.zip` (it contains the pre-extracted flow features we need).
4. Extract the `.zip` archive.
5. Place the 8 resulting `.csv` files into `netsentry-ai/ml/data/raw/cicids2017/`. (Create the `cicids2017` subfolder if it does not exist).


## 2. NSL-KDD (Secondary / Benchmark Dataset)

**Source URL:** [https://www.unb.ca/cic/datasets/nsl.html](https://www.unb.ca/cic/datasets/nsl.html) (Hosted publicly by many GitHub mirrors)

- **Origin:** A refined version of the classic KDD Cup '99 dataset, originally collected by DARPA. 
- **License / Usage Terms:** Public domain / Academic research.
- **Contents:**
  - 41 extracted features (e.g., duration, protocol_type, service, flag, src_bytes).
  - ~125,973 training records and ~22,544 test records.
  - 4 broad attack families: DoS, Probe, U2R (User to Root), and R2L (Root to Local).
- **Why chosen:** NSL-KDD removes the redundant records found in KDD'99, making it a reliable, lightweight dataset. It is ideal for rapid prototyping, CI/CD pipeline tests, and ensuring our ML models work end-to-end without loading gigabytes of data.

**Automated Download:** 
A script is provided to automate the download of this dataset from a stable public mirror. 
Simply run: `python scripts/download_nslkdd.py`
