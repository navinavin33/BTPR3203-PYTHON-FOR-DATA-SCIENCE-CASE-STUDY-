# BTPR3203 Python for Data Science – Case Study

**Sustainable Manufacturing and Industrial Automation in Malaysia**  
Semester B, 2026 | 20% Coursework

---

## Project Overview

This repository contains a complete data-science case study analysing the state of manufacturing production in Malaysia using official government data. The work addresses three SMART research questions related to sectoral growth, high-tech versus traditional performance, and the implications for sustainable automation and industrial modernisation.

The analysis is directly linked to themes discussed at the **RINC 2026 Technology Symposium** (digitalisation, AI, sustainability and robotics).

---

## Research Questions

1. **Q1 (Data Preparation)**  
   What is the completeness, structure and basic distribution of monthly manufacturing production indices across Malaysian industry groups (Jan 2015 – Jun 2026), and which cleaning / feature-engineering steps are required?

2. **Q2 (Analysis)**  
   Which manufacturing broad sectors show the strongest and weakest production growth between 2015 and 2026, and is there a statistically significant difference between high-tech and traditional/resource-intensive sectors?

3. **Q3 (Visualisation)**  
   How have production trends evolved for leading versus lagging sectors, and what do the patterns suggest about the uneven pace of industrial modernisation?

---

## Dataset

| Item | Detail |
|------|--------|
| **Source** | Department of Statistics Malaysia (DOSM) – OpenDOSM |
| **Dataset** | Industrial Production Index (IPI) by MSIC 3-digit Group |
| **URL** | https://open.dosm.gov.my/data-catalogue/ipi_3d |
| **Records used** | 9,660 (absolute index series) |
| **Period** | January 2015 – June 2026 (monthly) |
| **Key variables** | date, msic_group, industry_name, broad_sector, ipi_index, ipi_yoy |

**Files in this repo**
- `malaysia_ipi_manufacturing_2015_2026.csv` – initial cleaned extract
- `malaysia_ipi_cleaned.csv` – final analysis-ready dataset (includes YoY growth)

---

## Repository Structure

```
├── README.md
├── BTPR3203_CaseStudy_Analysis.ipynb   # Fully executed Jupyter notebook
├── BTPR3203_CaseStudy_Analysis.py      # Equivalent Python script
├── malaysia_ipi_manufacturing_2015_2026.csv
├── malaysia_ipi_cleaned.csv
├── figures/
│   ├── 01_longterm_growth_by_sector.png
│   ├── 02_timeseries_leading_lagging.png
│   ├── 03_yoy_hightech_vs_traditional.png
│   └── 04_heatmap_sector_year.png
└── BTPR3203_CaseStudy_Report.docx      # Word version of the report
```

---

## How to Run

1. Clone the repository.
2. Install dependencies:
   ```bash
   pip install pandas numpy matplotlib seaborn scipy pyarrow
   ```
3. Open and run the Jupyter notebook:
   ```bash
   jupyter notebook BTPR3203_CaseStudy_Analysis.ipynb
   ```
   or execute the script:
   ```bash
   python BTPR3203_CaseStudy_Analysis.py
   ```

All visualisations are saved automatically to the `figures/` folder.

---

## Key Findings (Summary)

- **Strongest long-term growth (2015 → 2025/26)**: Food & Beverages (+70.8%), Rubber & Plastic (+63.6%), Machinery & Equipment (+61.6%), Electrical & Electronics (+56.6%).
- **Weakest**: Transport Equipment (+2.6%), Mining (–4.6%).
- High-tech and traditional sectors show **no statistically significant difference** in average YoY growth (Welch t-test, p = 0.70), but differ in composition and volatility.
- Machinery and E&E display relatively stable expansion → favourable candidates for sustained automation and green-technology investment.

---

## Recommendations (High-level)

1. **MIDA / MITI** – Prioritise Automation Capital Allowance and Industry 4.0 grants toward Machinery and E&E.
2. **DOE / NRES** – Link IPI series with facility-level energy and emissions data for top-growth sectors.
3. **State EDCs & SIRIM** – Develop targeted technology roadmaps for the lagging Transport Equipment sector.

Full recommendations, limitations and references are contained in the report.

---

## Deliverables Checklist

- [x] Fully executed notebook / script with visible outputs
- [x] Markdown explanations and interpretations
- [x] ≥ 3 analytical operations
- [x] ≥ 3 visualisations (PNG)
- [x] Dataset files
- [x] Structured report (Word / PDF)

---

## Author

Neil Navineiz 
Student ID: B240007A
BTPR3203 – Semester B, 2026

---

## Licence & Acknowledgement

Dataset © Department of Statistics Malaysia, released under Creative Commons Attribution 4.0 International (CC BY 4.0).  
Analysis code and report prepared for academic assessment purposes only.
