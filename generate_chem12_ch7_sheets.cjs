const fs = require('fs');
const path = require('path');

// 6 Worksheets mapped directly to uploaded NCERT pages:
// Page 1 (Book P. 193): Introduction & Functional Classification
// Page 2 (Book P. 194): Mono, Di, Tri & sp3 C-OH Classification (Primary, Secondary, Tertiary, Allylic, Benzylic)
// Page 3 (Book P. 195): Vinylic, Phenols, Ethers & Intext Questions 7.1, 7.2
// Page 4 (Book P. 196): IUPAC Nomenclature of Alcohols (Rules & Table 7.1)
// Page 5 (Book P. 197): IUPAC of Phenols & Ethers (Table 7.2)
// Page 6 (Book P. 198): Example 7.1, Intext 7.3 & Structures of Functional Groups (Bond Angles & Dipoles)

const chemSheets = [
  {
    pageNo: 1,
    bookPage: 193,
    title: "Unit 7: Introduction & Functional Nature of Alcohols, Phenols and Ethers",
    qTitle: "Comprehensive Structural & Functional Analysis:",
    qStatement: "Based on the facing left page (NCERT Page 193: Unit 7 Introduction), analyze the fundamental structural distinctions between Alcohols, Phenols, and Ethers. Explain how substitution of a hydrogen atom in aliphatic and aromatic hydrocarbons yields these classes, and describe why ordinary spirit, sugars, and paper represent hydroxyl-bearing compounds in daily life.",
    subPoints: [
      "Explain the structural formula of Alcohols (R-OH) vs Phenols (Ar-OH) vs Ethers (R-O-R' / Ar-O-R).",
      "Observe the Model Answer (1) below showing the direct functional definition and hybridization takeoff.",
      "In the DIY space, write the comparative note on their industrial applications (spirit/ethanol, cellulose/paper) and oxygen connectivity."
    ],
    hints: "Alcohol: -OH attached to aliphatic sp3 carbon • Phenol: -OH attached directly to aromatic benzene sp2 ring • Ether: Oxygen bonded to two alkyl/aryl groups (R-O-R') • Aliphatic vs Aromatic bonding characteristics.",
    takeoff: "Start your analysis with: 'Alcohols and phenols may be considered as hydroxy derivatives of hydrocarbons formed by the replacement of one or more hydrogen atoms by -OH groups...'",
    modelTitle: "Model Definition & Structural Takeoff",
    modelContent: "<strong>1. Alcohols (R-OH):</strong> Formed when an H atom of an aliphatic hydrocarbon is replaced by -OH (e.g., CH3OH, C2H5OH). The -OH carbon is sp3 hybridized.<br><strong>2. Phenols (Ar-OH):</strong> Formed when an H atom of an aromatic ring is replaced by -OH (e.g., C6H5OH). The -OH is directly bonded to an sp2 carbon.<br><strong>3. Ethers (R-O-R'):</strong> Formed by replacing an H of an alcohol/hydrocarbon with an alkoxy (-OR) or aryloxy (-OAr) group.",
    diyPrompt: "Explain the everyday industrial importance of ethanol (ordinary spirit), cotton/paper (polyhydroxy cellulose), and contrast ether connectivity with hydroxyl groups:"
  },
  {
    pageNo: 2,
    bookPage: 194,
    title: "Section 7.1: Classification of Alcohols (Mono, Di, Trihydric & Primary, Secondary, Tertiary, Allylic)",
    qTitle: "Classification of Monohydric Alcohols & Hybridization States:",
    qStatement: "Based on facing left page (NCERT Page 194: Section 7.1.1), classify alcohols based on the number of -OH groups (Monohydric, Dihydric, Trihydric) and the hybridization state of the alpha carbon atom. Distinguish with exact structural illustrations between Primary (1°), Secondary (2°), Tertiary (3°), and Allylic alcohols.",
    subPoints: [
      "(1) Monohydric vs Dihydric (Ethylene glycol) vs Trihydric (Glycerol) alcohols.",
      "(2) Primary (-CH2-OH), Secondary (>CH-OH), and Tertiary (\\>C-OH) carbinol centres.",
      "(3) Allylic alcohols: State the exact definition of allylic carbon (sp3 carbon adjacent to carbon-carbon double bond)."
    ],
    hints: "Monohydric: C2H5OH • Dihydric: CH2OH-CH2OH (Ethane-1,2-diol) • Trihydric: CH2OH-CHOH-CH2OH (Propane-1,2,3-triol) • Allylic: -OH bonded to sp3 carbon next to C=C bond (e.g., CH2=CH-CH2OH).",
    takeoff: "Primary alcohol has -OH on -CH2- carbon bonded to 0 or 1 carbon; Secondary has -OH on >CH- carbon bonded to 2 carbons; Tertiary has -OH on \\>C- carbon bonded to 3 carbons.",
    modelTitle: "Model Classification Formula & Benchmark",
    modelContent: "<strong>• Monohydric:</strong> C2H5OH (1 -OH group) &nbsp;|&nbsp; <strong>Dihydric:</strong> Ethane-1,2-diol (2 -OH groups) &nbsp;|&nbsp; <strong>Trihydric:</strong> Propane-1,2,3-triol (Glycerol, 3 -OH groups)<br><strong>• 1° (Primary):</strong> -CH2OH &nbsp;|&nbsp; <strong>2° (Secondary):</strong> >CHOH &nbsp;|&nbsp; <strong>3° (Tertiary):</strong> \\>COH<br><strong>• Allylic Alcohol:</strong> -OH is attached to an sp3 hybridised carbon atom next to a C=C double bond (Allylic carbon). Example: CH2=CH-CH2-OH (Primary allylic).",
    diyPrompt: "Draw/Write secondary & tertiary allylic alcohol structural formulas and differentiate them from simple aliphatic alcohols:"
  },
  {
    pageNo: 3,
    bookPage: 195,
    title: "Section 7.1.2 & Intext Questions 7.1 & 7.2 (Classification & Allylic Identification)",
    qTitle: "Benzylic, Vinylic, Phenols, Ethers & Intext Practice:",
    qStatement: "Solve the official Intext Questions 7.1 and 7.2 based on facing left page (NCERT Page 195). Classify each of the six given compounds (i to vi) as primary (1°), secondary (2°), or tertiary (3°) alcohols, and identify which among them are allylic alcohols. In addition, classify ethers as symmetrical (simple) or unsymmetrical (mixed).",
    subPoints: [
      "(i) (CH3)3C-CH2OH &nbsp;|&nbsp; (ii) H2C=CH-CH2OH &nbsp;|&nbsp; (iii) CH3-CH2-CH2-OH",
      "(iv) C6H5-CH(OH)-CH3 &nbsp;|&nbsp; (v) C6H5-CH2-CH(OH)-CH3 &nbsp;|&nbsp; (vi) C6H5-CH=CH-C(CH3)2-OH",
      "Intext 7.2: Identify all allylic alcohols from the above six examples."
    ],
    hints: "Benzylic: -OH on sp3 carbon adjacent to aromatic ring • Vinylic: -OH directly on sp2 double-bonded carbon (CH2=CH-OH) • Symmetrical ether: R-O-R (Diethyl ether C2H5-O-C2H5) • Unsymmetrical ether: R-O-R' (Ethyl methyl ether C2H5-O-CH3).",
    takeoff: "Observe Model Answers for (i) and (ii) below, then complete (iii), (iv), (v), (vi) and solve Intext 7.2 in the writing space.",
    modelTitle: "Model Solutions for Intext 7.1 (i & ii)",
    modelContent: "<strong>• (i) (CH3)3C-CH2OH:</strong> Primary (1°) alcohol (since the -OH bearing -CH2- group is attached to only one quaternary carbon).<br><strong>• (ii) H2C=CH-CH2OH:</strong> Primary (1°) Allylic alcohol (the -OH group is on an sp3 carbon adjacent to a C=C double bond).",
    diyPrompt: "Classify compounds (iii), (iv), (v), (vi) and answer Intext 7.2 (Identify all allylic alcohols with scientific reason):"
  },
  {
    pageNo: 4,
    bookPage: 196,
    title: "Section 7.2: IUPAC Nomenclature of Alcohols (Rules & Table 7.1)",
    qTitle: "IUPAC Nomenclature & Systematic Locant Rules for Alcohols:",
    qStatement: "Based on facing left page (NCERT Page 196: Table 7.1), demonstrate the IUPAC naming system for monohydric and polyhydric alcohols. Explain the rule for replacing terminal '-e' of alkane by '-ol', the lowest locant rule for the principal functional group (-OH), and write the IUPAC names and common names for the benchmark compounds in Table 7.1.",
    subPoints: [
      "(1) Rule for numbering the parent carbon chain from the end nearest to the -OH group.",
      "(2) Polyhydric rule: retaining 'e' of alkane and adding -diol, -triol (e.g., Ethane-1,2-diol, Propane-1,2,3-triol).",
      "(3) Cyclic alcohols nomenclature using prefix 'cyclo-' with -OH at C-1 position."
    ],
    hints: "Isobutyl alcohol = 2-Methylpropan-1-ol • tert-Butyl alcohol = 2-Methylpropan-2-ol • sec-Butyl alcohol = Butan-2-ol • Glycerol = Propane-1,2,3-triol • Ethylene glycol = Ethane-1,2-diol.",
    takeoff: "Model IUPAC conversions are solved in the table below. Complete the IUPAC systematic names for the remaining branched & cyclic alcohols.",
    modelTitle: "Model Nomenclature Table (NCERT Table 7.1 Excerpts)",
    modelContent: "<strong>• n-Propyl alcohol:</strong> CH3-CH2-CH2-OH ➔ <strong>Propan-1-ol</strong><br><strong>• Isopropyl alcohol:</strong> CH3-CH(OH)-CH3 ➔ <strong>Propan-2-ol</strong><br><strong>• Isobutyl alcohol:</strong> (CH3)2CH-CH2-OH ➔ <strong>2-Methylpropan-1-ol</strong><br><strong>• Ethylene glycol:</strong> HO-CH2-CH2-OH ➔ <strong>Ethane-1,2-diol</strong>",
    diyPrompt: "Provide the systematic IUPAC names and structural formulas for sec-Butyl alcohol, tert-Butyl alcohol, Glycerol, Cyclohexanol, and 2-Methylcyclopentanol:"
  },
  {
    pageNo: 5,
    bookPage: 197,
    title: "Section 7.2 (b & c): Nomenclature of Phenols and Ethers (Table 7.2)",
    qTitle: "IUPAC & Common Names of Substituted Phenols and Ethers:",
    qStatement: "Based on facing left page (NCERT Page 197: Table 7.2), analyze the systematic IUPAC and traditional common nomenclature of substituted phenols (Cresols, Catechol, Resorcinol, Quinol) and Ethers (Alkoxyalkanes). Explain the rule that in ethers, the larger alkyl group is chosen as the parent hydrocarbon while the smaller group forms the alkoxy substituent.",
    subPoints: [
      "(1) Phenols: ortho (1,2-), meta (1,3-), and para (1,4-) cresol isomers.",
      "(2) Dihydroxy benzenes: Benzene-1,2-diol (Catechol), Benzene-1,3-diol (Resorcinol), Benzene-1,4-diol (Hydroquinone/Quinol).",
      "(3) Ethers: Symmetrical (Ethoxyethane) vs Unsymmetrical (1-Methoxypropane, Anisole, Phenetole)."
    ],
    hints: "Anisole = Methoxybenzene (C6H5-O-CH3) • Phenetole = Ethoxybenzene (C6H5-O-C2H5) • Methyl isopropyl ether = 2-Methoxypropane • Diethyl ether = Ethoxyethane.",
    takeoff: "Ethers are named as Alkoxyalkanes: the smaller alkyl group attached to oxygen forms 'Alkoxy-' and the longer carbon chain forms the parent 'alkane'.",
    modelTitle: "Model Phenol & Ether IUPAC Benchmark",
    modelContent: "<strong>• o-Cresol:</strong> 2-Methylphenol &nbsp;|&nbsp; <strong>m-Cresol:</strong> 3-Methylphenol &nbsp;|&nbsp; <strong>p-Cresol:</strong> 4-Methylphenol<br><strong>• Catechol:</strong> Benzene-1,2-diol &nbsp;|&nbsp; <strong>Resorcinol:</strong> Benzene-1,3-diol &nbsp;|&nbsp; <strong>Quinol:</strong> Benzene-1,4-diol<br><strong>• Anisole:</strong> Methoxybenzene (C6H5-OCH3) &nbsp;|&nbsp; <strong>Phenetole:</strong> Ethoxybenzene (C6H5-OC2H5)",
    diyPrompt: "Write the systematic IUPAC names for: Methyl isopropyl ether, Phenyl isopentyl ether, 1,2-Dimethoxyethane, and 2-Ethoxy-1,1-dimethylcyclohexane:"
  },
  {
    pageNo: 6,
    bookPage: 198,
    title: "Section 7.3: Structures of Functional Groups & Example 7.1 / Intext 7.3",
    qTitle: "Stereochemistry, Bond Angles & IUPAC Practice (Example 7.1 / Intext 7.3):",
    qStatement: "Based on facing left page (NCERT Page 198: Fig. 7.1 & Example 7.1), analyze the geometrical structures of Methanol, Phenol, and Methoxymethane. Explain why the C-O-H bond angle in alcohols (108.9°) is slightly less than the tetrahedral angle (109.8°), why the C-O bond length in phenol (136 pm) is shorter than in methanol (142 pm), and why the C-O-C bond angle in methoxymethane (111.7°) is greater than the tetrahedral angle.",
    subPoints: [
      "(1) Effect of two lone pairs on oxygen in alcohol (lone pair-lone pair repulsion reduces angle to 108.9°).",
      "(2) Partial double bond character of C-O bond in phenol due to resonance with benzene ring (136 pm vs 142 pm) and sp2 hybridized carbon.",
      "(3) Steric repulsion between bulky methyl groups in ether widening C-O-C angle to 111.7°.",
      "(4) Solve Example 7.1 & Intext 7.3 nomenclature exercises."
    ],
    hints: "Alcohol C-O-H: 108.9° (lp-lp repulsion) • Phenol C-O: 136 pm (sp2 carbon + resonance) • Ether C-O-C: 111.7° (steric crowding of bulky alkyl groups).",
    takeoff: "Observe the Model Explanations for bond parameters below, then solve the IUPAC structures from Intext 7.3 in the ruled space.",
    modelTitle: "Model Structural Analysis & Bond Parameters (Fig 7.1)",
    modelContent: "<strong>1. Methanol C-O-H angle (108.9°):</strong> Slightly less than tetrahedral angle (109°28') due to repulsion between the unshared electron pairs (lone pairs) of oxygen.<br><strong>2. Phenol C-O length (136 pm):</strong> Shorter than methanol (142 pm) because of (a) partial double bond character from resonance of -OH lone pair with benzene ring, and (b) oxygen is bonded to sp2 hybridized carbon.<br><strong>3. Methoxymethane C-O-C angle (111.7°):</strong> Greater than tetrahedral angle due to strong repulsive interaction between the two bulky alkyl (-CH3) groups.",
    diyPrompt: "Solve Intext Question 7.3: Give systematic IUPAC names for compounds (i) to (v) shown on Page 198 including the allylic double-bond and bromo-derivatives:"
  }
];

function generateChemHtmlFiles() {
  chemSheets.forEach(sheet => {
    const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Class 12 Chemistry - Unit 7 Sheet ${sheet.pageNo}</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap" rel="stylesheet">
  <style>
    @page {
      size: 595.28pt 841.89pt;
      margin: 12pt 16pt;
    }
    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }
    body {
      font-family: 'Inter', -apple-system, sans-serif;
      background: #ffffff;
      color: #000000;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
      width: 563.28pt;
      height: 817.89pt;
      margin: 0 auto;
    }

    .worksheet-page {
      width: 100%;
      height: 100%;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
    }

    /* Master WS Header */
    .master-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      border: 1.5pt solid #000000;
      border-radius: 6pt;
      padding: 4.5pt 10pt;
      background: #ffffff;
      margin-bottom: 5pt;
    }
    .header-left {
      display: flex;
      align-items: center;
      gap: 10pt;
    }
    .header-logo-container {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
    }
    .header-logo-badge {
      display: flex;
      align-items: center;
      justify-content: center;
      background: #07141f;
      width: 25pt;
      height: 25pt;
      border-radius: 5pt;
      box-shadow: 0 1pt 3pt rgba(0,0,0,0.3);
    }
    .logo-w {
      color: #00d084;
      font-size: 12.5pt;
      font-weight: 900;
      font-family: 'Inter', sans-serif;
      margin-right: -1pt;
    }
    .logo-s {
      color: #ffffff;
      font-size: 12.5pt;
      font-weight: 900;
      font-family: 'Inter', sans-serif;
    }
    .logo-ws-text {
      font-size: 6.5pt;
      font-weight: 800;
      letter-spacing: 0.8pt;
      color: #000000;
      margin-top: 1pt;
    }

    .header-titles {
      display: flex;
      flex-direction: column;
    }
    .header-main-title {
      font-size: 9.8pt;
      font-weight: 900;
      color: #000000;
      letter-spacing: 0.2pt;
    }
    .header-sub-title {
      font-size: 7.6pt;
      font-weight: 700;
      color: #000000;
      margin-top: 1pt;
    }

    .header-badges {
      display: flex;
      flex-direction: column;
      align-items: flex-end;
      gap: 2pt;
    }
    .header-pill {
      background: #000000;
      color: #ffffff;
      font-size: 7.2pt;
      font-weight: 800;
      padding: 2pt 8pt;
      border-radius: 12pt;
      letter-spacing: 0.3pt;
    }
    .header-meta {
      font-size: 6.8pt;
      font-weight: 800;
      color: #000000;
    }

    /* Student Metadata Strip */
    .student-meta-strip {
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 8pt;
      font-weight: 800;
      color: #000000;
      border-bottom: 1.5pt solid #000000;
      padding-bottom: 3pt;
      margin-bottom: 5pt;
    }
    .meta-field {
      display: inline-block;
      border-bottom: 1pt solid #000000;
      width: 110pt;
      margin-left: 4pt;
    }

    /* Content Area */
    .content-area {
      flex: 1;
      display: flex;
      flex-direction: column;
      gap: 5pt;
    }

    /* Question Container */
    .q-container {
      border: 1.5pt solid #000000;
      border-radius: 5pt;
      padding: 5pt 8pt;
      background: #ffffff;
    }
    .q-head-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 3pt;
      padding-bottom: 2pt;
      border-bottom: 1pt solid #000000;
    }
    .q-title {
      font-size: 8.8pt;
      font-weight: 900;
      color: #000000;
    }
    .q-score {
      font-size: 7.2pt;
      font-weight: 900;
      background: #000000;
      color: #ffffff;
      padding: 1.5pt 5pt;
      border-radius: 3pt;
    }
    .q-body {
      font-size: 8pt;
      font-weight: 700;
      line-height: 1.35;
      color: #000000;
      margin-bottom: 3pt;
    }
    .sub-transactions {
      font-size: 7.5pt;
      font-weight: 600;
      color: #000000;
      margin-left: 10pt;
      line-height: 1.3;
      margin-bottom: 3pt;
    }
    .sub-transactions li {
      margin-bottom: 1.5pt;
    }

    /* Hint Box */
    .hint-box {
      background: #f0fdf4;
      border-left: 3pt solid #10b981;
      border-top: 1pt solid #86efac;
      border-right: 1pt solid #86efac;
      border-bottom: 1pt solid #86efac;
      padding: 3pt 6pt;
      font-size: 7.2pt;
      font-weight: 700;
      line-height: 1.3;
      color: #000000;
      border-radius: 3pt;
      margin-bottom: 2.5pt;
    }

    /* Starter Box */
    .starter-box {
      background: #fffbeb;
      border-left: 3pt solid #f59e0b;
      border-top: 1pt solid #fde68a;
      border-right: 1pt solid #fde68a;
      border-bottom: 1pt solid #fde68a;
      padding: 3pt 6pt;
      font-size: 7.2pt;
      font-weight: 700;
      line-height: 1.3;
      color: #000000;
      border-radius: 3pt;
    }

    /* Model & DIY Writing Cards */
    .model-card {
      border: 1.5pt solid #000000;
      border-radius: 4pt;
      background: #f8fafc;
      padding: 5pt 7pt;
    }
    .model-card-head {
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-bottom: 0.75pt solid #000000;
      padding-bottom: 2pt;
      margin-bottom: 3pt;
    }
    .model-card-title {
      font-size: 7.8pt;
      font-weight: 900;
      color: #000000;
    }
    .badge-model {
      background: #10b981;
      color: #ffffff;
      font-size: 5.8pt;
      font-weight: 900;
      padding: 1pt 4pt;
      border-radius: 2pt;
    }
    .model-content {
      font-size: 7.4pt;
      font-weight: 600;
      line-height: 1.35;
      color: #0f172a;
      background: #eff6ff;
      border: 1pt solid #bfdbfe;
      border-radius: 3pt;
      padding: 4pt 6pt;
    }

    /* DIY Exercise Box */
    .diy-card {
      border: 1.5pt solid #000000;
      border-radius: 4pt;
      background: #ffffff;
      padding: 5pt 7pt;
      flex: 1;
      display: flex;
      flex-direction: column;
    }
    .diy-card-head {
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-bottom: 0.75pt solid #000000;
      padding-bottom: 2pt;
      margin-bottom: 3pt;
    }
    .diy-card-title {
      font-size: 7.8pt;
      font-weight: 900;
      color: #000000;
    }
    .badge-diy {
      background: #f59e0b;
      color: #000000;
      font-size: 5.8pt;
      font-weight: 900;
      padding: 1pt 4pt;
      border-radius: 2pt;
    }
    .diy-prompt {
      font-size: 7.5pt;
      font-weight: 700;
      color: #000000;
      margin-bottom: 3pt;
    }
    .ruled-writing-lines {
      flex: 1;
      display: flex;
      flex-direction: column;
      justify-content: space-around;
      min-height: 150pt;
    }
    .ruled-blank-line {
      border-bottom: 0.75pt dashed #94a3b8;
      height: 14pt;
      width: 100%;
    }

    /* Page Footer */
    .page-footer {
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-top: 1.5pt solid #000000;
      padding-top: 3pt;
      font-size: 7pt;
      font-weight: 800;
      color: #000000;
      margin-top: 4pt;
    }
  </style>
</head>
<body>
  <div class="worksheet-page">
    
    <!-- 1. Header -->
    <header class="master-header">
      <div class="header-left">
        <div class="header-logo-container">
          <div class="header-logo-badge">
            <span class="logo-w">W</span>
            <span class="logo-s">S</span>
          </div>
          <span class="logo-ws-text">WORKSHEET</span>
        </div>

        <div class="header-titles">
          <div class="header-main-title">NEXTSEM STUDYGUIDE | NCERT CLASS 12 CHEMISTRY (CHEMISTRY-II)</div>
          <div class="header-sub-title">${sheet.title}</div>
        </div>
      </div>

      <div class="header-badges">
        <span class="header-pill">RIGHT FACING PAGE (Sheet ${sheet.pageNo})</span>
        <span class="header-meta">CBSE Board In-Situ Practice | Marks: 10</span>
      </div>
    </header>

    <!-- 2. Student Metadata Strip -->
    <div class="student-meta-strip">
      <span>Student Name: <span class="meta-field"></span></span>
      <span>Roll No: <span class="meta-field" style="width: 70pt;"></span></span>
      <span>Date: <span class="meta-field" style="width: 70pt;"></span></span>
      <span>Facing Book Page: <strong>NCERT P. ${sheet.bookPage}</strong></span>
    </div>

    <!-- 3. Content Area -->
    <div class="content-area">
      <!-- Master Question Card -->
      <div class="q-container">
        <div class="q-head-row">
          <span class="q-title">${sheet.qTitle}</span>
          <span class="q-score">10 Marks | Time: 15 Mins</span>
        </div>

        <div class="q-body">
          ${sheet.qStatement}
        </div>

        <ul class="sub-transactions">
          ${sheet.subPoints.map(p => `<li>• ${p}</li>`).join('')}
        </ul>

        <div class="hint-box">
          💡 <strong>Key Rules & Hints:</strong> ${sheet.hints}
        </div>

        <div class="starter-box">
          ✍️ <strong>Takeoff Guidance:</strong> ${sheet.takeoff}
        </div>
      </div>

      <!-- Model Benchmark Card -->
      <div class="model-card">
        <div class="model-card-head">
          <span class="model-card-title">${sheet.modelTitle}</span>
          <span class="badge-model">MODEL BENCHMARK</span>
        </div>
        <div class="model-content">
          ${sheet.modelContent}
        </div>
      </div>

      <!-- Student DIY Writing Area -->
      <div class="diy-card">
        <div class="diy-card-head">
          <span class="diy-card-title">Student Practice & Comprehensive Working Space</span>
          <span class="badge-diy">DO IT (100% Zero Blank Space)</span>
        </div>
        <div class="diy-prompt">
          ✍️ ${sheet.diyPrompt}
        </div>
        <div class="ruled-writing-lines">
          <div class="ruled-blank-line"></div>
          <div class="ruled-blank-line"></div>
          <div class="ruled-blank-line"></div>
          <div class="ruled-blank-line"></div>
          <div class="ruled-blank-line"></div>
          <div class="ruled-blank-line"></div>
          <div class="ruled-blank-line"></div>
          <div class="ruled-blank-line"></div>
          <div class="ruled-blank-line"></div>
          <div class="ruled-blank-line"></div>
          <div class="ruled-blank-line"></div>
        </div>
      </div>
    </div>

    <!-- 4. Page Footer -->
    <footer class="page-footer">
      <span>NextSem StudyGuide | ncert.nextsem.online | Unit 7: Alcohols, Phenols and Ethers (lech202)</span>
      <span>Laser Print Standard A4 Worksheet | Facing Right Page (Book P. ${sheet.bookPage}) | Marks: [ &nbsp;&nbsp;&nbsp; / 10 ]</span>
    </footer>

  </div>
</body>
</html>`;

    fs.writeFileSync(`public/chem12_ch7_ws${sheet.pageNo}_a4.html`, html);
  });
  console.log('SUCCESS: All 6 High-Contrast Guided Worksheets generated in public/chem12_ch7_ws[1-6]_a4.html');
}

generateChemHtmlFiles();
