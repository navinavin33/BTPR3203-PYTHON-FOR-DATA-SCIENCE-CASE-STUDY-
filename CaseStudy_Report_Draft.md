# BTPR3203 Python for Data Science  
## Case Study Report (20%)  
**Semester B, 2026**

---

### 1. Cover Page

**Course** : BTPR3203 Python for Data Science  
**Assignment** : Case Study – Sustainable Manufacturing & Industrial Automation in Malaysia  
**Student Name** : [Your Full Name]  
**Student ID** : [Your Student ID]  
**Submission Date** : [Insert Date]

---

### 2. Research Questions

Three SMART research questions were formulated to guide the analysis of official Malaysian manufacturing production data.

**Q1 (Data Preparation)**  
*What is the completeness, structure, and basic distribution of monthly manufacturing production indices across Malaysian industry groups from January 2015 to June 2026, and which data cleaning or feature-engineering steps are required to enable reliable sectoral and temporal analysis?*  

**Relevance** : Understanding data quality is a prerequisite for any credible analysis of industrial modernisation. The question is answerable directly from the DOSM IPI dataset through descriptive statistics, missing-value checks, and feature creation.

**Q2 (Analysis)**  
*Which manufacturing broad sectors in Malaysia have shown the strongest and weakest growth in production volume between 2015 and 2026, and is there a statistically observable difference in growth trajectories between high-tech (E&E, Machinery) and traditional/resource-intensive sectors?*  

**Relevance** : Identifies leaders and laggards in industrial expansion—information that policymakers and investors need when prioritising automation and sustainability support. Answered by ranking long-term growth rates and performing a Welch t-test on year-on-year growth distributions.

**Q3 (Visualisation)**  
*How have production trends evolved over time for the top-performing versus lagging manufacturing sectors in Malaysia (2015–2026), and what do the patterns suggest about the uneven pace of industrial modernisation relevant to sustainable automation?*  

**Relevance** : Visual evidence of divergence supports evidence-based recommendations on where automation and green-technology investment should be concentrated. Answered through time-series plots, boxplots and a sector-year heatmap.

---

### 3. Dataset Description

**Source**  
Department of Statistics Malaysia (DOSM) – Industrial Production Index (IPI) by MSIC 3-digit Group, published on OpenDOSM (https://open.dosm.gov.my/data-catalogue/ipi_3d).  
Direct file: `https://storage.dosm.gov.my/ipi/ipi_3d.parquet`

**Overview**  
- **Records used** : 9,660 (absolute index series only)  
- **Time coverage** : January 2015 – June 2026 (monthly)  
- **Key fields** : date, msic_group (3-digit code), industry_name, broad_sector, ipi_index (2015 = 100)  
- **Dimensions covered** : Temporal + Industry/Sector (manufacturing performance)

**Justification of suitability**  
The IPI is the official measure of real manufacturing output in Malaysia. Growth and structural change in production volume are necessary (though not sufficient) conditions for assessing the pace of automation adoption and the environmental footprint of industry. The dataset therefore provides a robust, government-sourced foundation for the research questions.

**Known limitations**  
- No direct measures of energy consumption, GHG emissions, robotics stock, or automation capital expenditure.  
- No state-level geographic breakdown.  
- Production volume is only a proxy for technological modernisation; higher output can coexist with either clean or dirty processes.  
These limitations are acknowledged when interpreting findings and formulating recommendations.

---

### 4. Methodology

| Research Question | Analytical Method | Rationale |
|-------------------|-------------------|-----------|
| Q1 | Descriptive statistics, missing-value & duplicate audits, feature engineering (YoY growth, broad-sector mapping) | Establishes data integrity and creates the variables required for subsequent steps. |
| Q2 | (1) Percentage change in mean IPI 2015 → 2025/26 by broad sector; (2) Welch’s t-test comparing mean YoY growth of high-tech vs traditional sectors | Ranking identifies leaders/laggards; the t-test tests whether average growth rates differ statistically. |
| Q3 | Line charts of selected sectors, boxplot of YoY distributions, heatmap of sector-year averages | Visual methods communicate divergence and temporal dynamics more effectively than tables alone. |

**Assumptions**  
- The 2015 base year remains a valid reference throughout the series.  
- Broad-sector aggregation does not obscure critical within-sector heterogeneity.  
- Missing early YoY values (first 12 months per series) are handled by list-wise deletion for growth analyses.

**Alternatives considered**  
Correlation with external energy or investment series was considered but rejected because matching monthly industry-level energy data at the same MSIC granularity is not publicly available in open form.

---

### 5. Findings

Findings are presented in the same order as the research questions.

#### 5.1 Data Preparation Results (Q1)

The cleaned dataset contains 9,660 complete monthly observations across 70 MSIC 3-digit groups. No missing values or duplicate industry-month pairs were detected. Feature engineering produced:
- `broad_sector` (12 analytically meaningful groups),
- `ipi_yoy` (year-on-year percentage change).

These steps created a tidy, analysis-ready table suitable for sectoral ranking and temporal visualisation.

#### 5.2 Sectoral Growth Ranking and Statistical Comparison (Q2)

**Long-term growth ranking (2015 → 2025/26 average IPI)**  

| Rank | Broad Sector                        | Growth (%) |
|------|-------------------------------------|------------|
| 1    | Food, Beverages & Tobacco           | +70.8      |
| 2    | Rubber & Plastic Products           | +63.6      |
| 3    | Machinery & Equipment               | +61.6      |
| 4    | Electrical & Electronics (E&E)      | +56.6      |
| 5    | Textiles, Apparel & Leather         | +55.9      |
| …    | …                                   | …          |
| 11   | Transport Equipment                  | +2.6       |
| 12   | Mining (Petroleum & Gas)            | –4.6       |

**Statistical test**  
High-tech sectors (E&E, Machinery, Transport) recorded a mean YoY growth of 9.91 % versus 8.36 % for traditional/resource sectors. Welch’s t-test yielded *t* = 0.389, *p* = 0.698 → **no statistically significant difference** at α = 0.05.

**Interpretation**  
Production expansion has been broad-based. However, the ranking reveals clear leaders (Food, Rubber/Plastic, Machinery, E&E) and clear laggards (Transport Equipment, Mining). The absence of a significant mean-difference does not imply uniformity of modernisation; composition and volatility still differ.

*(Insert Figure 1: Long-term growth bar chart)*  
*(Insert Figure 3: Boxplot High-tech vs Traditional)*

#### 5.3 Temporal Patterns and Visual Evidence (Q3)

Time-series plots of the three fastest-growing versus three slowest-growing sectors show sustained upward trajectories for Food, Rubber/Plastic and Machinery, while Transport Equipment remained essentially flat and Mining declined slightly. The sector-year heatmap confirms that the strongest absolute index levels in recent years are concentrated in E&E and Food-related groups.

Volatility analysis further indicates that Furniture and Transport Equipment experience extreme year-to-year swings, whereas Machinery and E&E display comparatively stable growth—conditions more conducive to long-horizon automation and energy-efficiency investment.

*(Insert Figure 2: Time-series leading vs lagging)*  
*(Insert Figure 4: Heatmap)*

**Overall meaning for sustainable manufacturing**  
Malaysia’s manufacturing expansion is real but uneven. High-growth sectors that are also relatively stable (E&E, Machinery) are the natural candidates for accelerated automation and green-technology programmes. Laggard or highly volatile sectors may require different policy instruments (demand support, skills, infrastructure) before automation investments can yield reliable sustainability gains.

---

### 6. Recommendations

**Recommendation 1**  
**Stakeholder** : Malaysian Investment Development Authority (MIDA) & Ministry of Investment, Trade and Industry (MITI)  
**Action** : Prioritise Automation Capital Allowance (ACA) and Industry 4.0 matching grants toward the Machinery & Equipment and Electrical & Electronics sectors, which have demonstrated both strong and relatively stable production growth.  
**Limitation** : Production growth is only a proxy; firm-level data on actual robotics density and energy intensity would strengthen targeting.

**Recommendation 2**  
**Stakeholder** : Department of Environment (DOE) & Ministry of Natural Resources and Environmental Sustainability  
**Action** : Commission a joint study linking IPI series with facility-level energy and emissions data for the top-growth sectors (Food, Rubber/Plastic, E&E) to test whether production expansion is being accompanied by absolute or intensity-based environmental improvements.  
**Limitation** : Current open datasets do not provide matched industry-level emissions; new primary data collection or controlled access to DOE records is required.

**Recommendation 3**  
**Stakeholder** : State economic development corporations (especially Penang, Selangor, Johor) and SIRIM  
**Action** : Develop sector-specific technology roadmaps for the lagging Transport Equipment sector, combining demand-side measures with targeted automation pilot projects, given its near-stagnant production trajectory.  
**Limitation** : Without state-disaggregated IPI or investment data, the recommendation remains national in scope; sub-national evidence would improve precision.

**Cross-cutting limitation**  
All recommendations rest on production-volume evidence only. A fuller evidence base would integrate MIDA approved-investment microdata, DOE compliance records, and energy-consumption surveys at the same MSIC granularity.

---

### 7. References

Department of Statistics Malaysia. (2026). *Industrial Production Index by MSIC Group (3-digit)*. OpenDOSM. https://open.dosm.gov.my/data-catalogue/ipi_3d

Malaysian Investment Development Authority. (2024). *Guideline for New Automation Capital Allowance (Manufacturing & Services)*. https://www.mida.gov.my

Ministry of Investment, Trade and Industry. (n.d.). *National Policy on Industry 4.0 (Industry4WRD)*. Putrajaya: MITI.

---

**End of Report**

*Note to student: Replace placeholders (name, ID, date). Embed the four PNG figures in the appropriate Findings subsections. Convert this Markdown (or a Word version) to PDF for submission.*
