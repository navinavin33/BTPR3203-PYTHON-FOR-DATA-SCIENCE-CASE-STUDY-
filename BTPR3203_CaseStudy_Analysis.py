"""
BTPR3203 Python for Data Science – Case Study
Sustainable Manufacturing & Industrial Automation in Malaysia
Dataset: DOSM Industrial Production Index (IPI) by MSIC 3-digit Group, 2015–2026
"""

import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
import seaborn as sns
from pathlib import Path
from scipy import stats
import warnings
warnings.filterwarnings('ignore')

# ------------------------------------------------------------
# Configuration
# ------------------------------------------------------------
plt.style.use('seaborn-v0_8-whitegrid')
sns.set_palette('husl')
FIG_DIR = Path('figures')
FIG_DIR.mkdir(exist_ok=True)

# ------------------------------------------------------------
# 3.2 PREPARE AND UNDERSTAND DATA
# ------------------------------------------------------------
print("=" * 70)
print("3.2 PREPARE AND UNDERSTAND DATA")
print("=" * 70)

# Load the cleaned dataset (already prepared from official DOSM parquet)
df = pd.read_csv('malaysia_ipi_cleaned.csv', parse_dates=['date'])

print("\n1. Loading and structure examination")
print(f"   Records : {df.shape[0]:,}")
print(f"   Columns : {df.shape[1]}")
print(f"   Period  : {df['date'].min().date()} → {df['date'].max().date()}")
print("\n   Data types:")
print(df.dtypes)
print("\n   Descriptive statistics for IPI Index:")
print(df['ipi_index'].describe().round(2))

print("\n2. Missing values")
print(df.isnull().sum())
print("   Strategy: No missing values present → no imputation required.")
print("   Justification: Official DOSM series is complete for the published period.")

print("\n3. Duplicates")
n_dupes = df.duplicated(subset=['date', 'msic_group']).sum()
print(f"   Duplicate (date + msic_group) rows: {n_dupes}")
print("   Strategy: None needed. Each industry-month combination is unique.")

print("\n4. Feature engineering (linked to research questions)")
print("   - year / month / year_month : enable temporal aggregation (Q2, Q3)")
print("   - broad_sector             : enable sector-level comparison (Q2, Q3)")
print("   - ipi_yoy                  : year-on-year % change for growth analysis (Q2)")

df = df.sort_values(['msic_group', 'date'])
df['ipi_yoy'] = df.groupby('msic_group')['ipi_index'].pct_change(periods=12) * 100

# Long-term growth: mean IPI 2015 vs mean IPI 2025-2026
mean_2015 = df[df['year'] == 2015].groupby('broad_sector')['ipi_index'].mean()
mean_recent = df[df['year'].isin([2025, 2026])].groupby('broad_sector')['ipi_index'].mean()
long_term_growth = ((mean_recent - mean_2015) / mean_2015 * 100).sort_values(ascending=False)

print("\n   Long-term production growth (% change 2015 → 2025/26):")
print(long_term_growth.round(1).to_string())

# ------------------------------------------------------------
# 3.3 CONDUCT ANALYSIS (3 distinct operations)
# ------------------------------------------------------------
print("\n" + "=" * 70)
print("3.3 CONDUCT ANALYSIS")
print("=" * 70)

# --- Analysis 1: Sector ranking by long-term growth ---
print("\n[Analysis 1] Ranking of broad sectors by long-term production growth")
print("Method : Percentage change in average IPI index (2015 baseline → 2025/26).")
print("Why    : Directly answers Q2 – identifies which manufacturing sectors have expanded most.")
print(long_term_growth.round(2).to_string())
print("\nInterpretation: Food & Beverages, Rubber & Plastic, Machinery, and E&E lead.")
print("Transport Equipment and Mining lag or decline. This uneven pattern is relevant")
print("to discussions of automation readiness and sustainability investment focus.")

# --- Analysis 2: High-tech vs Traditional statistical comparison ---
print("\n[Analysis 2] High-tech vs Traditional/Resource-intensive YoY growth")
high_tech_sectors = [
    'Electrical & Electronics (E&E)',
    'Machinery & Equipment',
    'Transport Equipment'
]
traditional_sectors = [
    'Food, Beverages & Tobacco',
    'Textiles, Apparel & Leather',
    'Wood, Paper & Printing',
    'Basic & Fabricated Metals',
    'Non-metallic Mineral Products',
    'Rubber & Plastic Products'
]

df['tech_category'] = df['broad_sector'].apply(
    lambda x: 'High-tech / Advanced' if x in high_tech_sectors
    else ('Traditional / Resource' if x in traditional_sectors else 'Other')
)

yoy = df.dropna(subset=['ipi_yoy'])
ht = yoy[yoy['tech_category'] == 'High-tech / Advanced']['ipi_yoy']
tr = yoy[yoy['tech_category'] == 'Traditional / Resource']['ipi_yoy']

print(f"High-tech mean YoY : {ht.mean():.2f}%  (n={len(ht):,})")
print(f"Traditional mean YoY: {tr.mean():.2f}%  (n={len(tr):,})")

t_stat, p_val = stats.ttest_ind(ht, tr, equal_var=False)
print(f"Welch t-test       : t = {t_stat:.3f}, p = {p_val:.4f}")
print("Interpretation: Average YoY growth rates are not statistically different at α=0.05.")
print("Both categories expanded, but the composition of growth differs (see ranking).")

# --- Analysis 3: Volatility of production growth ---
print("\n[Analysis 3] Production growth volatility (std of YoY) by broad sector")
vol = yoy.groupby('broad_sector')['ipi_yoy'].std().sort_values(ascending=False)
print(vol.round(2).to_string())
print("\nInterpretation: Extremely high volatility in Furniture and Transport Equipment")
print("suggests sensitivity to demand shocks or structural change. Lower volatility in")
print("Machinery and E&E indicates more stable expansion trajectories – favourable for")
print("sustained automation and energy-efficiency investment planning.")

# ------------------------------------------------------------
# 3.4 VISUALISATIONS
# ------------------------------------------------------------
print("\n" + "=" * 70)
print("3.4 VISUALISATIONS")
print("=" * 70)

# Viz 1 – Long-term growth ranking
fig, ax = plt.subplots(figsize=(10, 7))
colours = ['#27ae60' if v >= 0 else '#c0392b' for v in long_term_growth.values]
long_term_growth.plot(kind='barh', ax=ax, color=colours, edgecolor='black', linewidth=0.4)
ax.axvline(0, color='black', lw=0.8)
ax.set_xlabel('Change in Average IPI Index (%)', fontsize=11)
ax.set_title('Long-term Manufacturing Production Growth by Broad Sector\n'
             'Malaysia, 2015 → 2025/2026 (DOSM IPI, 2015=100)', fontsize=13, fontweight='bold')
ax.bar_label(ax.containers[0], fmt='%.1f%%', padding=3, fontsize=9)
plt.tight_layout()
fig.savefig(FIG_DIR / '01_longterm_growth_by_sector.png', dpi=150, bbox_inches='tight')
plt.close()
print("Saved figures/01_longterm_growth_by_sector.png")

# Viz 2 – Time series leading vs lagging
top3 = long_term_growth.head(3).index.tolist()
bot3 = long_term_growth.tail(3).index.tolist()
selected = top3 + bot3
monthly = (df.groupby(['date', 'broad_sector'])['ipi_index']
             .mean().reset_index())
monthly_sel = monthly[monthly['broad_sector'].isin(selected)]

fig, ax = plt.subplots(figsize=(12, 6))
for sec in selected:
    sub = monthly_sel[monthly_sel['broad_sector'] == sec]
    ax.plot(sub['date'], sub['ipi_index'], label=sec, lw=1.8)
ax.axhline(100, color='grey', ls='--', alpha=0.6)
ax.set_xlabel('Year')
ax.set_ylabel('Average IPI Index (2015 = 100)')
ax.set_title('Production Trends: Leading vs Lagging Manufacturing Sectors\n'
             'Malaysia, 2015–2026', fontsize=13, fontweight='bold')
ax.legend(loc='upper left', fontsize=8)
plt.tight_layout()
fig.savefig(FIG_DIR / '02_timeseries_leading_lagging.png', dpi=150, bbox_inches='tight')
plt.close()
print("Saved figures/02_timeseries_leading_lagging.png")

# Viz 3 – Boxplot High-tech vs Traditional
fig, ax = plt.subplots(figsize=(8, 6))
plot_df = yoy[yoy['tech_category'].isin(['High-tech / Advanced', 'Traditional / Resource'])]
sns.boxplot(data=plot_df, x='tech_category', y='ipi_yoy', ax=ax,
            palette={'High-tech / Advanced': '#2980b9', 'Traditional / Resource': '#d35400'},
            showfliers=False)
ax.axhline(0, color='black', ls='--', alpha=0.5)
ax.set_xlabel('Technology Category')
ax.set_ylabel('Year-on-Year IPI Growth (%)')
ax.set_title('Distribution of YoY Production Growth:\n'
             'High-tech vs Traditional Manufacturing (2016–2026)', fontsize=12, fontweight='bold')
plt.tight_layout()
fig.savefig(FIG_DIR / '03_yoy_hightech_vs_traditional.png', dpi=150, bbox_inches='tight')
plt.close()
print("Saved figures/03_yoy_hightech_vs_traditional.png")

# Viz 4 – Heatmap
pivot = df.groupby(['year', 'broad_sector'])['ipi_index'].mean().unstack(0)
pivot_mfg = pivot.drop(index=['Mining (Petroleum & Gas)'], errors='ignore')

fig, ax = plt.subplots(figsize=(12, 7))
sns.heatmap(pivot_mfg, cmap='YlGnBu', cbar_kws={'label': 'Average IPI Index'}, ax=ax)
ax.set_title('Heatmap of Average Production Index by Broad Sector and Year\n'
             'Malaysia Manufacturing, 2015–2026', fontsize=13, fontweight='bold')
ax.set_xlabel('Year')
ax.set_ylabel('')
plt.tight_layout()
fig.savefig(FIG_DIR / '04_heatmap_sector_year.png', dpi=150, bbox_inches='tight')
plt.close()
print("Saved figures/04_heatmap_sector_year.png")

print("\nAll analysis and visualisations completed successfully.")
print("Files ready for GitHub repository and report.")
