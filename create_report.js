const { Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
        ImageRun, Header, Footer, AlignmentType, HeadingLevel, BorderStyle,
        WidthType, ShadingType, PageNumber, PageBreak, LevelFormat } = require('docx');
const fs = require('fs');

// Image helpers – preserve aspect ratio, max width ~6.2 inches (approx 620px at 100dpi display)
function loadImage(path, maxWidthPx) {
  const data = fs.readFileSync(path);
  // We will set width; height is calculated by Word from the image itself if we only set width,
  // but docx-js requires both. Use approximate ratios from known sizes.
  return data;
}

const img1 = fs.readFileSync('figures/01_longterm_growth_by_sector.png');
const img2 = fs.readFileSync('figures/02_timeseries_leading_lagging.png');
const img3 = fs.readFileSync('figures/03_yoy_hightech_vs_traditional.png');
const img4 = fs.readFileSync('figures/04_heatmap_sector_year.png');

// Aspect ratios (width/height)
const r1 = 1486 / 1036; // ~1.43
const r2 = 1787 / 886;  // ~2.02
const r3 = 1187 / 887;  // ~1.34
const r4 = 1682 / 1032; // ~1.63

const W = 550; // display width in points-ish (docx uses pixels for transformation)

const border = { style: BorderStyle.SINGLE, size: 1, color: "999999" };
const borders = { top: border, bottom: border, left: border, right: border };
const headerBorder = { style: BorderStyle.SINGLE, size: 1, color: "1F4E79" };
const headerBorders = { top: headerBorder, bottom: headerBorder, left: headerBorder, right: headerBorder };

function headerCell(text, width) {
  return new TableCell({
    borders: headerBorders,
    width: { size: width, type: WidthType.DXA },
    shading: { fill: "1F4E79", type: ShadingType.CLEAR },
    margins: { top: 60, bottom: 60, left: 80, right: 80 },
    children: [new Paragraph({
      children: [new TextRun({ text, bold: true, color: "FFFFFF", size: 20, font: "Arial" })]
    })]
  });
}

function cell(text, width, opts = {}) {
  return new TableCell({
    borders,
    width: { size: width, type: WidthType.DXA },
    shading: opts.fill ? { fill: opts.fill, type: ShadingType.CLEAR } : undefined,
    margins: { top: 50, bottom: 50, left: 80, right: 80 },
    children: [new Paragraph({
      children: [new TextRun({ text, size: 20, font: "Arial", bold: opts.bold || false })]
    })]
  });
}

const doc = new Document({
  styles: {
    default: { document: { run: { font: "Arial", size: 22 } } },
    paragraphStyles: [
      { id: "Heading1", name: "Heading 1", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { size: 32, bold: true, font: "Arial", color: "1F4E79" },
        paragraph: { spacing: { before: 360, after: 200 }, outlineLevel: 0 } },
      { id: "Heading2", name: "Heading 2", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { size: 26, bold: true, font: "Arial", color: "2E75B6" },
        paragraph: { spacing: { before: 280, after: 140 }, outlineLevel: 1 } },
      { id: "Heading3", name: "Heading 3", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { size: 24, bold: true, font: "Arial", color: "404040" },
        paragraph: { spacing: { before: 200, after: 100 }, outlineLevel: 2 } },
    ]
  },
  numbering: {
    config: [
      { reference: "bullets",
        levels: [{ level: 0, format: LevelFormat.BULLET, text: "•", alignment: AlignmentType.LEFT,
          style: { paragraph: { indent: { left: 720, hanging: 360 } } } }] },
      { reference: "numbers",
        levels: [{ level: 0, format: LevelFormat.DECIMAL, text: "%1.", alignment: AlignmentType.LEFT,
          style: { paragraph: { indent: { left: 720, hanging: 360 } } } }] },
      { reference: "recs",
        levels: [{ level: 0, format: LevelFormat.DECIMAL, text: "%1.", alignment: AlignmentType.LEFT,
          style: { paragraph: { indent: { left: 720, hanging: 360 } } } }] },
    ]
  },
  sections: [{
    properties: {
      page: {
        size: { width: 12240, height: 15840 }, // US Letter
        margin: { top: 1080, right: 1080, bottom: 1080, left: 1080 }
      }
    },
    headers: {
      default: new Header({
        children: [new Paragraph({
          children: [
            new TextRun({ text: "BTPR3203 Python for Data Science – Case Study", size: 18, color: "666666", font: "Arial" })
          ],
          border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: "1F4E79", space: 4 } }
        })]
      })
    },
    footers: {
      default: new Footer({
        children: [new Paragraph({
          alignment: AlignmentType.CENTER,
          children: [
            new TextRun({ text: "Page ", size: 18, font: "Arial" }),
            new TextRun({ children: [PageNumber.CURRENT], size: 18, font: "Arial" }),
            new TextRun({ text: " of ", size: 18, font: "Arial" }),
            new TextRun({ children: [PageNumber.TOTAL_PAGES], size: 18, font: "Arial" })
          ]
        })]
      })
    },
    children: [
      // ========== COVER ==========
      new Paragraph({ spacing: { before: 600 }, children: [] }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        children: [new TextRun({ text: "BTPR3203 PYTHON FOR DATA SCIENCE", size: 36, bold: true, font: "Arial", color: "1F4E79" })]
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { before: 200 },
        children: [new TextRun({ text: "CASE STUDY REPORT (20%)", size: 32, bold: true, font: "Arial" })]
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { before: 120 },
        children: [new TextRun({ text: "SEMESTER B, 2026", size: 26, font: "Arial", color: "404040" })]
      }),
      new Paragraph({ spacing: { before: 400 }, children: [] }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        children: [new TextRun({ text: "Sustainable Manufacturing and Industrial Automation in Malaysia:", size: 24, font: "Arial" })]
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { before: 60 },
        children: [new TextRun({ text: "An Evidence-Based Analysis Using Official Production Data", size: 24, font: "Arial" })]
      }),
      new Paragraph({ spacing: { before: 600 }, children: [] }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        children: [new TextRun({ text: "Student Name: [Your Full Name]", size: 22, font: "Arial" })]
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { before: 80 },
        children: [new TextRun({ text: "Student ID: [Your Student ID]", size: 22, font: "Arial" })]
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { before: 80 },
        children: [new TextRun({ text: "Submission Date: [Insert Date]", size: 22, font: "Arial" })]
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { before: 400 },
        children: [new TextRun({ text: "Dataset Source: Department of Statistics Malaysia (DOSM) – OpenDOSM", size: 20, italics: true, color: "666666", font: "Arial" })]
      }),

      new Paragraph({ children: [new PageBreak()] }),

      // ========== 2. RESEARCH QUESTIONS ==========
      new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("2. Research Questions")] }),
      new Paragraph({
        spacing: { after: 160 },
        children: [new TextRun({ text: "Three SMART research questions were formulated to guide the analysis of official Malaysian manufacturing production data.", size: 22 })]
      }),

      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("Q1 (Data Preparation)")] }),
      new Paragraph({
        spacing: { after: 80 },
        children: [new TextRun({ text: "What is the completeness, structure, and basic distribution of monthly manufacturing production indices across Malaysian industry groups from January 2015 to June 2026, and which data cleaning or feature-engineering steps are required to enable reliable sectoral and temporal analysis?", size: 22, italics: true })]
      }),
      new Paragraph({
        spacing: { after: 160 },
        children: [
          new TextRun({ text: "Relevance: ", bold: true, size: 22 }),
          new TextRun({ text: "Understanding data quality is a prerequisite for any credible analysis of industrial modernisation. The question is answerable directly from the DOSM IPI dataset through descriptive statistics, missing-value checks, and feature creation.", size: 22 })
        ]
      }),

      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("Q2 (Analysis)")] }),
      new Paragraph({
        spacing: { after: 80 },
        children: [new TextRun({ text: "Which manufacturing broad sectors in Malaysia have shown the strongest and weakest growth in production volume between 2015 and 2026, and is there a statistically observable difference in growth trajectories between high-tech (E&E, Machinery) and traditional/resource-intensive sectors?", size: 22, italics: true })]
      }),
      new Paragraph({
        spacing: { after: 160 },
        children: [
          new TextRun({ text: "Relevance: ", bold: true, size: 22 }),
          new TextRun({ text: "Identifies leaders and laggards in industrial expansion—information that policymakers and investors need when prioritising automation and sustainability support. Answered by ranking long-term growth rates and performing a Welch t-test on year-on-year growth distributions.", size: 22 })
        ]
      }),

      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("Q3 (Visualisation)")] }),
      new Paragraph({
        spacing: { after: 80 },
        children: [new TextRun({ text: "How have production trends evolved over time for the top-performing versus lagging manufacturing sectors in Malaysia (2015–2026), and what do the patterns suggest about the uneven pace of industrial modernisation relevant to sustainable automation?", size: 22, italics: true })]
      }),
      new Paragraph({
        spacing: { after: 160 },
        children: [
          new TextRun({ text: "Relevance: ", bold: true, size: 22 }),
          new TextRun({ text: "Visual evidence of divergence supports evidence-based recommendations on where automation and green-technology investment should be concentrated. Answered through time-series plots, boxplots and a sector-year heatmap.", size: 22 })
        ]
      }),

      // ========== 3. DATASET DESCRIPTION ==========
      new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("3. Dataset Description")] }),

      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("Source")] }),
      new Paragraph({
        spacing: { after: 120 },
        children: [new TextRun({ text: "Department of Statistics Malaysia (DOSM) – Industrial Production Index (IPI) by MSIC 3-digit Group, published on OpenDOSM (https://open.dosm.gov.my/data-catalogue/ipi_3d). Direct file: https://storage.dosm.gov.my/ipi/ipi_3d.parquet", size: 22 })]
      }),

      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("Overview")] }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [new TextRun({ text: "Records used: 9,660 (absolute index series only)", size: 22 })] }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [new TextRun({ text: "Time coverage: January 2015 – June 2026 (monthly)", size: 22 })] }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [new TextRun({ text: "Key fields: date, msic_group (3-digit code), industry_name, broad_sector, ipi_index (2015 = 100)", size: 22 })] }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, spacing: { after: 120 }, children: [new TextRun({ text: "Dimensions covered: Temporal + Industry/Sector (manufacturing performance)", size: 22 })] }),

      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("Justification of Suitability")] }),
      new Paragraph({
        spacing: { after: 120 },
        children: [new TextRun({ text: "The IPI is the official measure of real manufacturing output in Malaysia. Growth and structural change in production volume are necessary (though not sufficient) conditions for assessing the pace of automation adoption and the environmental footprint of industry. The dataset therefore provides a robust, government-sourced foundation for the research questions.", size: 22 })]
      }),

      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("Known Limitations")] }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [new TextRun({ text: "No direct measures of energy consumption, GHG emissions, robotics stock, or automation capital expenditure.", size: 22 })] }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [new TextRun({ text: "No state-level geographic breakdown.", size: 22 })] }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, spacing: { after: 120 }, children: [new TextRun({ text: "Production volume is only a proxy for technological modernisation; higher output can coexist with either clean or dirty processes.", size: 22 })] }),
      new Paragraph({
        spacing: { after: 160 },
        children: [new TextRun({ text: "These limitations are acknowledged when interpreting findings and formulating recommendations.", size: 22 })]
      }),

      // ========== 4. METHODOLOGY ==========
      new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("4. Methodology")] }),
      new Paragraph({
        spacing: { after: 120 },
        children: [new TextRun({ text: "The analytical approach maps each research question to a specific method:", size: 22 })]
      }),

      // Methodology table
      new Table({
        width: { size: 10080, type: WidthType.DXA },
        columnWidths: [1800, 4200, 4080],
        rows: [
          new TableRow({ children: [
            headerCell("Question", 1800),
            headerCell("Analytical Method", 4200),
            headerCell("Rationale", 4080)
          ]}),
          new TableRow({ children: [
            cell("Q1", 1800, { bold: true }),
            cell("Descriptive statistics, missing-value & duplicate audits, feature engineering (YoY growth, broad-sector mapping)", 4200),
            cell("Establishes data integrity and creates the variables required for subsequent steps.", 4080)
          ]}),
          new TableRow({ children: [
            cell("Q2", 1800, { bold: true, fill: "F2F2F2" }),
            cell("(1) Percentage change in mean IPI 2015 → 2025/26 by broad sector; (2) Welch’s t-test comparing mean YoY growth of high-tech vs traditional sectors", 4200, { fill: "F2F2F2" }),
            cell("Ranking identifies leaders/laggards; the t-test tests whether average growth rates differ statistically.", 4080, { fill: "F2F2F2" })
          ]}),
          new TableRow({ children: [
            cell("Q3", 1800, { bold: true }),
            cell("Line charts of selected sectors, boxplot of YoY distributions, heatmap of sector-year averages", 4200),
            cell("Visual methods communicate divergence and temporal dynamics more effectively than tables alone.", 4080)
          ]}),
        ]
      }),

      new Paragraph({ spacing: { before: 200 }, children: [] }),
      new Paragraph({
        spacing: { after: 80 },
        children: [new TextRun({ text: "Assumptions: ", bold: true, size: 22 }), new TextRun({ text: "The 2015 base year remains a valid reference; broad-sector aggregation does not obscure critical within-sector heterogeneity; missing early YoY values are handled by list-wise deletion.", size: 22 })]
      }),
      new Paragraph({
        spacing: { after: 160 },
        children: [new TextRun({ text: "Alternatives considered: ", bold: true, size: 22 }), new TextRun({ text: "Correlation with external energy or investment series was considered but rejected because matching monthly industry-level energy data at the same MSIC granularity is not publicly available in open form.", size: 22 })]
      }),

      // ========== 5. FINDINGS ==========
      new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("5. Findings")] }),
      new Paragraph({
        spacing: { after: 120 },
        children: [new TextRun({ text: "Findings are presented in the same order as the research questions.", size: 22 })]
      }),

      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("5.1 Data Preparation Results (Q1)")] }),
      new Paragraph({
        spacing: { after: 120 },
        children: [new TextRun({ text: "The cleaned dataset contains 9,660 complete monthly observations across 70 MSIC 3-digit groups. No missing values or duplicate industry-month pairs were detected. Feature engineering produced broad_sector (12 analytically meaningful groups) and ipi_yoy (year-on-year percentage change). These steps created a tidy, analysis-ready table suitable for sectoral ranking and temporal visualisation.", size: 22 })]
      }),

      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("5.2 Sectoral Growth Ranking and Statistical Comparison (Q2)")] }),
      new Paragraph({
        spacing: { after: 120 },
        children: [new TextRun({ text: "Long-term growth ranking (average IPI 2015 → 2025/26):", size: 22 })]
      }),

      new Table({
        width: { size: 7000, type: WidthType.DXA },
        columnWidths: [1000, 4500, 1500],
        rows: [
          new TableRow({ children: [headerCell("Rank", 1000), headerCell("Broad Sector", 4500), headerCell("Growth (%)", 1500)] }),
          new TableRow({ children: [cell("1", 1000), cell("Food, Beverages & Tobacco", 4500), cell("+70.8", 1500)] }),
          new TableRow({ children: [cell("2", 1000, { fill: "F2F2F2" }), cell("Rubber & Plastic Products", 4500, { fill: "F2F2F2" }), cell("+63.6", 1500, { fill: "F2F2F2" })] }),
          new TableRow({ children: [cell("3", 1000), cell("Machinery & Equipment", 4500), cell("+61.6", 1500)] }),
          new TableRow({ children: [cell("4", 1000, { fill: "F2F2F2" }), cell("Electrical & Electronics (E&E)", 4500, { fill: "F2F2F2" }), cell("+56.6", 1500, { fill: "F2F2F2" })] }),
          new TableRow({ children: [cell("5", 1000), cell("Textiles, Apparel & Leather", 4500), cell("+55.9", 1500)] }),
          new TableRow({ children: [cell("…", 1000, { fill: "F2F2F2" }), cell("…", 4500, { fill: "F2F2F2" }), cell("…", 1500, { fill: "F2F2F2" })] }),
          new TableRow({ children: [cell("11", 1000), cell("Transport Equipment", 4500), cell("+2.6", 1500)] }),
          new TableRow({ children: [cell("12", 1000, { fill: "F2F2F2" }), cell("Mining (Petroleum & Gas)", 4500, { fill: "F2F2F2" }), cell("–4.6", 1500, { fill: "F2F2F2" })] }),
        ]
      }),

      new Paragraph({ spacing: { before: 200 }, children: [] }),
      new Paragraph({
        spacing: { after: 120 },
        children: [new TextRun({ text: "Statistical test: ", bold: true, size: 22 }), new TextRun({ text: "High-tech sectors (E&E, Machinery, Transport) recorded a mean YoY growth of 9.91% versus 8.36% for traditional/resource sectors. Welch’s t-test yielded t = 0.389, p = 0.698 → no statistically significant difference at α = 0.05.", size: 22 })]
      }),
      new Paragraph({
        spacing: { after: 120 },
        children: [new TextRun({ text: "Interpretation: ", bold: true, size: 22 }), new TextRun({ text: "Production expansion has been broad-based. However, the ranking reveals clear leaders (Food, Rubber/Plastic, Machinery, E&E) and clear laggards (Transport Equipment, Mining). The absence of a significant mean-difference does not imply uniformity of modernisation; composition and volatility still differ.", size: 22 })]
      }),

      // Figure 1
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { before: 200 },
        children: [new ImageRun({
          type: "png",
          data: img1,
          transformation: { width: W, height: Math.round(W / r1) },
          altText: { name: "Long-term growth chart", description: "Horizontal bar chart of long-term manufacturing production growth by broad sector", title: "Figure 1" }
        })]
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { after: 200 },
        children: [new TextRun({ text: "Figure 1. Long-term Manufacturing Production Growth by Broad Sector, Malaysia 2015–2025/26", size: 18, italics: true, color: "404040" })]
      }),

      // Figure 3
      new Paragraph({
        alignment: AlignmentType.CENTER,
        children: [new ImageRun({
          type: "png",
          data: img3,
          transformation: { width: 480, height: Math.round(480 / r3) },
          altText: { name: "YoY boxplot", description: "Boxplot comparing YoY growth of high-tech vs traditional sectors", title: "Figure 3" }
        })]
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { after: 200 },
        children: [new TextRun({ text: "Figure 3. Distribution of YoY Production Growth: High-tech vs Traditional Manufacturing (2016–2026)", size: 18, italics: true, color: "404040" })]
      }),

      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("5.3 Temporal Patterns and Visual Evidence (Q3)")] }),
      new Paragraph({
        spacing: { after: 120 },
        children: [new TextRun({ text: "Time-series plots of the three fastest-growing versus three slowest-growing sectors show sustained upward trajectories for Food, Rubber/Plastic and Machinery, while Transport Equipment remained essentially flat and Mining declined slightly. The sector-year heatmap confirms that the strongest absolute index levels in recent years are concentrated in E&E and Food-related groups.", size: 22 })]
      }),
      new Paragraph({
        spacing: { after: 120 },
        children: [new TextRun({ text: "Volatility analysis further indicates that Furniture and Transport Equipment experience extreme year-to-year swings, whereas Machinery and E&E display comparatively stable growth—conditions more conducive to long-horizon automation and energy-efficiency investment.", size: 22 })]
      }),

      // Figure 2
      new Paragraph({
        alignment: AlignmentType.CENTER,
        children: [new ImageRun({
          type: "png",
          data: img2,
          transformation: { width: W, height: Math.round(W / r2) },
          altText: { name: "Time series chart", description: "Line chart of leading vs lagging manufacturing sectors over time", title: "Figure 2" }
        })]
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { after: 200 },
        children: [new TextRun({ text: "Figure 2. Production Trends: Leading vs Lagging Manufacturing Sectors, Malaysia 2015–2026", size: 18, italics: true, color: "404040" })]
      }),

      // Figure 4
      new Paragraph({
        alignment: AlignmentType.CENTER,
        children: [new ImageRun({
          type: "png",
          data: img4,
          transformation: { width: W, height: Math.round(W / r4) },
          altText: { name: "Heatmap", description: "Heatmap of average IPI by broad sector and year", title: "Figure 4" }
        })]
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { after: 200 },
        children: [new TextRun({ text: "Figure 4. Heatmap of Average Production Index by Broad Sector and Year, Malaysia 2015–2026", size: 18, italics: true, color: "404040" })]
      }),

      new Paragraph({
        spacing: { after: 160 },
        children: [
          new TextRun({ text: "Overall meaning for sustainable manufacturing: ", bold: true, size: 22 }),
          new TextRun({ text: "Malaysia’s manufacturing expansion is real but uneven. High-growth sectors that are also relatively stable (E&E, Machinery) are the natural candidates for accelerated automation and green-technology programmes. Laggard or highly volatile sectors may require different policy instruments (demand support, skills, infrastructure) before automation investments can yield reliable sustainability gains.", size: 22 })
        ]
      }),

      // ========== 6. RECOMMENDATIONS ==========
      new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("6. Recommendations")] }),

      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("Recommendation 1")] }),
      new Paragraph({
        spacing: { after: 60 },
        children: [new TextRun({ text: "Stakeholder: ", bold: true, size: 22 }), new TextRun({ text: "Malaysian Investment Development Authority (MIDA) & Ministry of Investment, Trade and Industry (MITI)", size: 22 })]
      }),
      new Paragraph({
        spacing: { after: 60 },
        children: [new TextRun({ text: "Action: ", bold: true, size: 22 }), new TextRun({ text: "Prioritise Automation Capital Allowance (ACA) and Industry 4.0 matching grants toward the Machinery & Equipment and Electrical & Electronics sectors, which have demonstrated both strong and relatively stable production growth.", size: 22 })]
      }),
      new Paragraph({
        spacing: { after: 160 },
        children: [new TextRun({ text: "Limitation: ", bold: true, size: 22 }), new TextRun({ text: "Production growth is only a proxy; firm-level data on actual robotics density and energy intensity would strengthen targeting.", size: 22 })]
      }),

      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("Recommendation 2")] }),
      new Paragraph({
        spacing: { after: 60 },
        children: [new TextRun({ text: "Stakeholder: ", bold: true, size: 22 }), new TextRun({ text: "Department of Environment (DOE) & Ministry of Natural Resources and Environmental Sustainability", size: 22 })]
      }),
      new Paragraph({
        spacing: { after: 60 },
        children: [new TextRun({ text: "Action: ", bold: true, size: 22 }), new TextRun({ text: "Commission a joint study linking IPI series with facility-level energy and emissions data for the top-growth sectors (Food, Rubber/Plastic, E&E) to test whether production expansion is being accompanied by absolute or intensity-based environmental improvements.", size: 22 })]
      }),
      new Paragraph({
        spacing: { after: 160 },
        children: [new TextRun({ text: "Limitation: ", bold: true, size: 22 }), new TextRun({ text: "Current open datasets do not provide matched industry-level emissions; new primary data collection or controlled access to DOE records is required.", size: 22 })]
      }),

      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("Recommendation 3")] }),
      new Paragraph({
        spacing: { after: 60 },
        children: [new TextRun({ text: "Stakeholder: ", bold: true, size: 22 }), new TextRun({ text: "State economic development corporations (especially Penang, Selangor, Johor) and SIRIM", size: 22 })]
      }),
      new Paragraph({
        spacing: { after: 60 },
        children: [new TextRun({ text: "Action: ", bold: true, size: 22 }), new TextRun({ text: "Develop sector-specific technology roadmaps for the lagging Transport Equipment sector, combining demand-side measures with targeted automation pilot projects, given its near-stagnant production trajectory.", size: 22 })]
      }),
      new Paragraph({
        spacing: { after: 160 },
        children: [new TextRun({ text: "Limitation: ", bold: true, size: 22 }), new TextRun({ text: "Without state-disaggregated IPI or investment data, the recommendation remains national in scope; sub-national evidence would improve precision.", size: 22 })]
      }),

      new Paragraph({
        spacing: { after: 160 },
        children: [
          new TextRun({ text: "Cross-cutting limitation: ", bold: true, size: 22 }),
          new TextRun({ text: "All recommendations rest on production-volume evidence only. A fuller evidence base would integrate MIDA approved-investment microdata, DOE compliance records, and energy-consumption surveys at the same MSIC granularity.", size: 22 })
        ]
      }),

      // ========== 7. REFERENCES ==========
      new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("7. References")] }),
      new Paragraph({
        spacing: { after: 100 },
        indent: { left: 360, hanging: 360 },
        children: [new TextRun({ text: "Department of Statistics Malaysia. (2026). Industrial Production Index by MSIC Group (3-digit). OpenDOSM. https://open.dosm.gov.my/data-catalogue/ipi_3d", size: 20 })]
      }),
      new Paragraph({
        spacing: { after: 100 },
        indent: { left: 360, hanging: 360 },
        children: [new TextRun({ text: "Malaysian Investment Development Authority. (2024). Guideline for New Automation Capital Allowance (Manufacturing & Services). https://www.mida.gov.my", size: 20 })]
      }),
      new Paragraph({
        spacing: { after: 100 },
        indent: { left: 360, hanging: 360 },
        children: [new TextRun({ text: "Ministry of Investment, Trade and Industry. (n.d.). National Policy on Industry 4.0 (Industry4WRD). Putrajaya: MITI.", size: 20 })]
      }),
    ]
  }]
});

Packer.toBuffer(doc).then(buffer => {
  fs.writeFileSync("BTPR3203_CaseStudy_Report.docx", buffer);
  console.log("Word report created: BTPR3203_CaseStudy_Report.docx");
});
