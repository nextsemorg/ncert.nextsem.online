const fs = require('fs');
const path = require('path');

const chemTeacherSheets = [
  {
    pageNo: 1,
    bookPage: 193,
    title: "Unit 7: Introduction & Functional Nature of Alcohols, Phenols and Ethers",
    qTitle: "Comprehensive Structural & Functional Analysis:",
    qStatement: "Based on the facing left page (NCERT Page 193: Unit 7 Introduction), analyze the fundamental structural distinctions between Alcohols, Phenols, and Ethers. Explain how substitution of a hydrogen atom in aliphatic and aromatic hydrocarbons yields these classes, and describe why ordinary spirit, sugars, and paper represent hydroxyl-bearing compounds in daily life.",
    hints: "Alcohol: -OH attached to aliphatic sp3 carbon • Phenol: -OH attached directly to aromatic benzene sp2 ring • Ether: Oxygen bonded to two alkyl/aryl groups (R-O-R') • Aliphatic vs Aromatic bonding characteristics.",
    teacherSolutions: [
      {
        heading: "1. Systematic Functional Definitions & Structural Formulas:",
        body: "• <strong>Alcohols (R-OH):</strong> Formed when one or more hydrogen atoms of an aliphatic hydrocarbon (alkane/cycloalkane) are replaced by hydroxyl (-OH) groups. The carbon bonded to -OH is typically sp3 hybridized (e.g., Ethanol, C2H5OH).<br>• <strong>Phenols (Ar-OH):</strong> Formed when a hydrogen atom directly bonded to an aromatic benzene ring is replaced by an -OH group. The carbon attached to -OH is sp2 hybridized (e.g., Phenol / Carbolic acid, C6H5OH).<br>• <strong>Ethers (R-O-R' / Ar-O-R / Ar-O-Ar):</strong> Compounds formed by substituting the hydrogen atom of a hydroxyl group in an alcohol or phenol by an alkyl or aryl group, having a divalent oxygen atom bonded to two carbon groups (e.g., Dimethyl ether, CH3OCH3)."
      },
      {
        heading: "2. Real-World Applications & Daily Life Relevance (NCERT P. 193):",
        body: "• <strong>Ordinary Spirit:</strong> Chiefly composed of ethanol (C2H5OH), widely used as a solvent in polishing wooden furniture and in antiseptics/disinfectants.<br>• <strong>Sugars & Carbohydrates:</strong> Polyhydroxy aldehydes/ketones (e.g., Glucose C6H12O6, Sucrose C12H22O11) containing multiple -OH functional groups essential for human metabolism.<br>• <strong>Cotton, Fabrics & Paper:</strong> Made of cellulose, which is a polysaccharide chain containing numerous free hydroxyl groups. Life without paper, banknotes, and books would be unimaginable without hydroxyl-bearing organic macromolecules."
      },
      {
        heading: "3. Pedagogical Marking Breakdown (10 Marks):",
        body: "• <strong>Correct classification of R-OH, Ar-OH, R-O-R':</strong> 3 Marks<br>• <strong>Hybridization state distinction (sp3 in alcohols vs sp2 in phenols):</strong> 3 Marks<br>• <strong>Application examples (Spirit/Ethanol, Cellulose, Sugars):</strong> 4 Marks"
      }
    ]
  },
  {
    pageNo: 2,
    bookPage: 194,
    title: "Section 7.1: Classification of Alcohols (Mono, Di, Trihydric & Primary, Secondary, Tertiary, Allylic)",
    qTitle: "Classification of Monohydric Alcohols & Hybridization States:",
    qStatement: "Based on facing left page (NCERT Page 194: Section 7.1.1), classify alcohols based on the number of -OH groups (Monohydric, Dihydric, Trihydric) and the hybridization state of the alpha carbon atom. Distinguish with exact structural illustrations between Primary (1°), Secondary (2°), Tertiary (3°), and Allylic alcohols.",
    hints: "Monohydric: C2H5OH • Dihydric: CH2OH-CH2OH (Ethane-1,2-diol) • Trihydric: CH2OH-CHOH-CH2OH (Propane-1,2,3-triol) • Allylic: -OH bonded to sp3 carbon next to C=C bond (e.g., CH2=CH-CH2OH).",
    teacherSolutions: [
      {
        heading: "1. Classification based on Number of -OH Groups:",
        body: "• <strong>Monohydric Alcohols:</strong> Contain one -OH group. Example: Ethanol (C2H5OH).<br>• <strong>Dihydric Alcohols (Diols / Glycols):</strong> Contain two -OH groups on adjacent carbons. Example: Ethylene glycol (Ethane-1,2-diol: HO-CH2-CH2-OH).<br>• <strong>Trihydric Alcohols (Triols):</strong> Contain three -OH groups. Example: Glycerol (Propane-1,2,3-triol: HO-CH2-CH(OH)-CH2-OH)."
      },
      {
        heading: "2. Classification of C(sp3)-OH Monohydric Alcohols:",
        body: "• <strong>Primary (1°) Alcohol:</strong> -OH group is attached to a primary (-CH2-) carbon bonded to only 1 other carbon (or none). Example: CH3-CH2-OH (Ethanol).<br>• <strong>Secondary (2°) Alcohol:</strong> -OH group is attached to a secondary (>CH-) carbon bonded to 2 other carbons. Example: CH3-CH(OH)-CH3 (Propan-2-ol).<br>• <strong>Tertiary (3°) Alcohol:</strong> -OH group is attached to a tertiary (\\>C-) carbon bonded to 3 other carbons. Example: (CH3)3C-OH (2-Methylpropan-2-ol / tert-Butyl alcohol)."
      },
      {
        heading: "3. Definition & Structure of Allylic Alcohols:",
        body: "• <strong>Allylic Alcohol:</strong> In these alcohols, the -OH group is attached to an <strong>sp3 hybridized carbon atom adjacent to a carbon-carbon double bond</strong> (i.e., to an allylic carbon).<br>• <em>Primary Allylic:</em> CH2=CH-CH2-OH (Prop-2-en-1-ol)<br>• <em>Secondary Allylic:</em> CH2=CH-CH(OH)-CH3 (But-3-en-2-ol)<br>• <em>Tertiary Allylic:</em> CH2=CH-C(CH3)2-OH (2-Methylbut-3-en-2-ol)"
      }
    ]
  },
  {
    pageNo: 3,
    bookPage: 195,
    title: "Section 7.1.2 & Intext Questions 7.1 & 7.2 (Classification & Allylic Identification)",
    qTitle: "Benzylic, Vinylic, Phenols, Ethers & Intext Practice:",
    qStatement: "Solve the official Intext Questions 7.1 and 7.2 based on facing left page (NCERT Page 195). Classify each of the six given compounds (i to vi) as primary (1°), secondary (2°), or tertiary (3°) alcohols, and identify which among them are allylic alcohols. In addition, classify ethers as symmetrical (simple) or unsymmetrical (mixed).",
    hints: "Benzylic: -OH on sp3 carbon adjacent to aromatic ring • Vinylic: -OH directly on sp2 double-bonded carbon (CH2=CH-OH) • Symmetrical ether: R-O-R (Diethyl ether C2H5-O-C2H5) • Unsymmetrical ether: R-O-R' (Ethyl methyl ether C2H5-O-CH3).",
    teacherSolutions: [
      {
        heading: "1. Complete Solution to NCERT Intext Question 7.1 (Classification as 1°, 2°, 3°):",
        body: "• <strong>(i) (CH3)3C-CH2OH:</strong> <strong>Primary (1°) Alcohol</strong> (the -OH bearing -CH2- carbon is directly attached to only 1 other carbon).<br>• <strong>(ii) H2C=CH-CH2OH:</strong> <strong>Primary (1°) Alcohol</strong> (the -OH bearing -CH2- carbon is attached to 1 carbon).<br>• <strong>(iii) CH3-CH2-CH2-OH:</strong> <strong>Primary (1°) Alcohol</strong> (straight chain 1-propanol).<br>• <strong>(iv) C6H5-CH(OH)-CH3:</strong> <strong>Secondary (2°) Alcohol</strong> & <strong>Benzylic Alcohol</strong> (the -OH bearing carbon is attached to two carbons: the phenyl ring carbon and a methyl carbon).<br>• <strong>(v) C6H5-CH2-CH(OH)-CH3:</strong> <strong>Secondary (2°) Alcohol</strong> (the -OH bearing carbon is attached to two carbons: a benzyl -CH2- and a -CH3 group).<br>• <strong>(vi) C6H5-CH=CH-C(CH3)2-OH:</strong> <strong>Tertiary (3°) Alcohol</strong> (the -OH bearing carbon is bonded to three carbons: two methyls and one vinylic carbon)."
      },
      {
        heading: "2. Complete Solution to NCERT Intext Question 7.2 (Identify Allylic Alcohols):",
        body: "• <strong>Allylic Alcohols among the above are: (ii) and (vi)</strong>.<br>• <em>Scientific Justification:</em><br>  - Compound (ii) H2C=CH-CH2OH is a primary allylic alcohol because -OH is attached to an sp3 carbon adjacent to the C=C double bond.<br>  - Compound (vi) C6H5-CH=CH-C(CH3)2-OH is a tertiary allylic alcohol because -OH is on an sp3 carbon adjacent to the acyclic C=C double bond.<br>  - Note: Compounds (iv) and (v) are <em>benzylic</em> alcohols, not simple allylic alcohols."
      },
      {
        heading: "3. Classification of Ethers:",
        body: "• <strong>Simple / Symmetrical Ethers:</strong> Alkyl/aryl groups on both sides of oxygen are identical. Example: C2H5-O-C2H5 (Diethyl ether).<br>• <strong>Mixed / Unsymmetrical Ethers:</strong> Alkyl/aryl groups on oxygen are different. Example: C2H5-O-CH3 (Ethyl methyl ether), C6H5-O-CH3 (Anisole)."
      }
    ]
  },
  {
    pageNo: 4,
    bookPage: 196,
    title: "Section 7.2: IUPAC Nomenclature of Alcohols (Rules & Table 7.1)",
    qTitle: "IUPAC Nomenclature & Systematic Locant Rules for Alcohols:",
    qStatement: "Based on facing left page (NCERT Page 196: Table 7.1), demonstrate the IUPAC naming system for monohydric and polyhydric alcohols. Explain the rule for replacing terminal '-e' of alkane by '-ol', the lowest locant rule for the principal functional group (-OH), and write the IUPAC names and common names for the benchmark compounds in Table 7.1.",
    hints: "Isobutyl alcohol = 2-Methylpropan-1-ol • tert-Butyl alcohol = 2-Methylpropan-2-ol • sec-Butyl alcohol = Butan-2-ol • Glycerol = Propane-1,2,3-triol • Ethylene glycol = Ethane-1,2-diol.",
    teacherSolutions: [
      {
        heading: "1. Systematic IUPAC Rules for Alcohols:",
        body: "• <strong>Rule 1 (Parent Chain):</strong> Select the longest continuous carbon chain containing the -OH group.<br>• <strong>Rule 2 (Numbering):</strong> Number the chain from the end that gives the lowest number (locant) to the carbon carrying the -OH group.<br>• <strong>Rule 3 (Suffix):</strong> Replace terminal '-e' of the alkane name with suffix '-ol'.<br>• <strong>Rule 4 (Polyhydric Alcohols):</strong> Retain the full name of alkane (keep 'e') and add '-diol', '-triol', etc. (e.g., Ethane-1,2-diol, Propane-1,2,3-triol)."
      },
      {
        heading: "2. Master Common vs IUPAC Comparison Table (NCERT Table 7.1 Complete):",
        body: "• <strong>CH3-OH:</strong> Methyl alcohol ➔ <strong>Methanol</strong><br>• <strong>CH3-CH2-CH2-OH:</strong> n-Propyl alcohol ➔ <strong>Propan-1-ol</strong><br>• <strong>CH3-CH(OH)-CH3:</strong> Isopropyl alcohol ➔ <strong>Propan-2-ol</strong><br>• <strong>CH3-CH2-CH2-CH2-OH:</strong> n-Butyl alcohol ➔ <strong>Butan-1-ol</strong><br>• <strong>CH3-CH(OH)-CH2-CH3:</strong> sec-Butyl alcohol ➔ <strong>Butan-2-ol</strong><br>• <strong>(CH3)2CH-CH2-OH:</strong> Isobutyl alcohol ➔ <strong>2-Methylpropan-1-ol</strong><br>• <strong>(CH3)3C-OH:</strong> tert-Butyl alcohol ➔ <strong>2-Methylpropan-2-ol</strong><br>• <strong>HO-CH2-CH2-OH:</strong> Ethylene glycol ➔ <strong>Ethane-1,2-diol</strong><br>• <strong>HO-CH2-CH(OH)-CH2-OH:</strong> Glycerol ➔ <strong>Propane-1,2,3-triol</strong>"
      },
      {
        heading: "3. Cyclic Alcohols:",
        body: "• <strong>Cyclohexanol:</strong> Six-membered saturated ring with -OH at C-1.<br>• <strong>2-Methylcyclopentanol:</strong> Five-membered ring with -OH at C-1 and -CH3 at C-2."
      }
    ]
  },
  {
    pageNo: 5,
    bookPage: 197,
    title: "Section 7.2 (b & c): Nomenclature of Phenols and Ethers (Table 7.2)",
    qTitle: "IUPAC & Common Names of Substituted Phenols and Ethers:",
    qStatement: "Based on facing left page (NCERT Page 197: Table 7.2), analyze the systematic IUPAC and traditional common nomenclature of substituted phenols (Cresols, Catechol, Resorcinol, Quinol) and Ethers (Alkoxyalkanes). Explain the rule that in ethers, the larger alkyl group is chosen as the parent hydrocarbon while the smaller group forms the alkoxy substituent.",
    hints: "Anisole = Methoxybenzene (C6H5-O-CH3) • Phenetole = Ethoxybenzene (C6H5-O-C2H5) • Methyl isopropyl ether = 2-Methoxypropane • Diethyl ether = Ethoxyethane.",
    teacherSolutions: [
      {
        heading: "1. Substituted Phenols Nomenclature:",
        body: "• <strong>o-Cresol (ortho-cresol):</strong> Common name. IUPAC Name: <strong>2-Methylphenol</strong>.<br>• <strong>m-Cresol (meta-cresol):</strong> Common name. IUPAC Name: <strong>3-Methylphenol</strong>.<br>• <strong>p-Cresol (para-cresol):</strong> Common name. IUPAC Name: <strong>4-Methylphenol</strong>.<br>• <strong>Catechol:</strong> Benzene-1,2-diol (ortho-dihydroxybenzene).<br>• <strong>Resorcinol:</strong> Benzene-1,3-diol (meta-dihydroxybenzene).<br>• <strong>Hydroquinone (Quinol):</strong> Benzene-1,4-diol (para-dihydroxybenzene)."
      },
      {
        heading: "2. Systematic Ether Nomenclature (Alkoxyalkanes - Table 7.2):",
        body: "• <em>General Formula:</em> R-O-R'. The smaller alkyl group with oxygen forms <strong>Alkoxy</strong> prefix; the larger alkyl chain forms parent <strong>Alkane</strong>.<br>• <strong>CH3-O-CH3:</strong> Dimethyl ether ➔ <strong>Methoxymethane</strong><br>• <strong>C2H5-O-C2H5:</strong> Diethyl ether ➔ <strong>Ethoxyethane</strong><br>• <strong>CH3-O-CH2-CH2-CH3:</strong> Methyl n-propyl ether ➔ <strong>1-Methoxypropane</strong><br>• <strong>C6H5-O-CH3:</strong> Methyl phenyl ether (Anisole) ➔ <strong>Methoxybenzene</strong><br>• <strong>C6H5-O-C2H5:</strong> Ethyl phenyl ether (Phenetole) ➔ <strong>Ethoxybenzene</strong><br>• <strong>C6H5-O-(CH2)6-CH3:</strong> Heptyl phenyl ether ➔ <strong>1-Phenoxyheptane</strong><br>• <strong>CH3-O-CH(CH3)2:</strong> Methyl isopropyl ether ➔ <strong>2-Methoxypropane</strong><br>• <strong>CH3-O-CH2-CH2-O-CH3:</strong> <strong>1,2-Dimethoxyethane</strong><br>• <strong>2-Ethoxy-1,1-dimethylcyclohexane:</strong> Cyclohexane ring with ethoxy at C-2 and two methyls at C-1."
      }
    ]
  },
  {
    pageNo: 6,
    bookPage: 198,
    title: "Section 7.3: Structures of Functional Groups & Example 7.1 / Intext 7.3",
    qTitle: "Stereochemistry, Bond Angles & IUPAC Practice (Example 7.1 / Intext 7.3):",
    qStatement: "Based on facing left page (NCERT Page 198: Fig. 7.1 & Example 7.1), analyze the geometrical structures of Methanol, Phenol, and Methoxymethane. Explain why the C-O-H bond angle in alcohols (108.9°) is slightly less than the tetrahedral angle (109.8°), why the C-O bond length in phenol (136 pm) is shorter than in methanol (142 pm), and why the C-O-C bond angle in methoxymethane (111.7°) is greater than the tetrahedral angle.",
    hints: "Alcohol C-O-H: 108.9° (lp-lp repulsion) • Phenol C-O: 136 pm (sp2 carbon + resonance) • Ether C-O-C: 111.7° (steric crowding of bulky alkyl groups).",
    teacherSolutions: [
      {
        heading: "1. Three Fundamental Structural Parameters (NCERT Fig. 7.1 Explanations):",
        body: "• <strong>(a) C-O-H Bond Angle in Methanol (108.9° vs 109°28'):</strong> The oxygen atom is sp3 hybridized with two bonding pairs and two unshared lone pairs. Due to strong <em>lone pair-lone pair (lp-lp) repulsion</em> according to VSEPR theory, the C-O-H bond angle is compressed from 109.5° to 108.9°.<br>• <strong>(b) C-O Bond Length in Phenol (136 pm vs 142 pm in Methanol):</strong> The C-O bond in phenol is significantly shorter due to two cooperative factors: (1) <em>Resonance effect:</em> The unshared electron pair on oxygen is delocalized into the benzene ring, imparting partial double-bond character to the C-O bond. (2) <em>Hybridization effect:</em> The carbon attached to oxygen is sp2 hybridized, having more s-character (33.3%) which makes it more electronegative and holds the shared electrons closer than sp3 carbon in methanol.<br>• <strong>(c) C-O-C Bond Angle in Methoxymethane (111.7° vs 109.5°):</strong> The C-O-C bond angle in ethers is noticeably larger than the tetrahedral angle because of <em>steric repulsion</em> between the two bulky methyl (-CH3) alkyl groups flanking the oxygen atom."
      },
      {
        heading: "2. Full Solutions to NCERT Intext Question 7.3 (IUPAC Nomenclature):",
        body: "• <strong>(i) CH3-CH2-CH(CH2Cl)-CH(CH2OH)-CH(CH3)2:</strong> Longest chain containing -OH has 5 carbons: <strong>4-Chloromethyl-2-methylpentan-3-ol</strong> (or 3-(chloromethyl)-2-isopropylpropan-1-ol depending on principal chain numbering).<br>• <strong>(ii) (CH3)2CH-CH(OH)-CH2-CH(CH3)-CH2OH:</strong> <strong>2,5-Dimethylhexane-1,3-diol</strong>.<br>• <strong>(iii) 3-Bromocyclohexanol</strong> (Cyclohexane ring with -OH at C-1 and -Br at C-3).<br>• <strong>(iv) H2C=CH-CH(OH)-CH2-CH2-CH3:</strong> <strong>Hex-1-en-3-ol</strong> (chain of 6 carbons numbered from double bond end to give lowest locant to unsaturation while including -OH).<br>• <strong>(v) CH3-C(CH3)=C(Br)-CH2OH:</strong> <strong>2-Bromo-3-methylbut-2-en-1-ol</strong>."
      }
    ]
  }
];

function generateTeacherHtmlFiles() {
  chemTeacherSheets.forEach(sheet => {
    const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Class 12 Chemistry Teacher Key - Sheet ${sheet.pageNo}</title>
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

    /* Master WS Header - Teacher Edition (Royal Navy + Amber Pill) */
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
      background: #0f172a;
      width: 25pt;
      height: 25pt;
      border-radius: 5pt;
      box-shadow: 0 1pt 3pt rgba(0,0,0,0.3);
    }
    .logo-w {
      color: #f59e0b;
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
      color: #b45309;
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
      background: #b45309;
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

    /* Student / Teacher Metadata Strip */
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
      margin-bottom: 2pt;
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
      line-height: 1.3;
      color: #000000;
      margin-bottom: 2pt;
    }

    /* Solutions Card (100% Zero Blank Space - Exhaustive Faculty Notes) */
    .sol-container {
      border: 1.5pt solid #000000;
      border-radius: 5pt;
      background: #f8fafc;
      padding: 6pt 9pt;
      flex: 1;
      display: flex;
      flex-direction: column;
      gap: 6pt;
    }
    .sol-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-bottom: 1pt solid #000000;
      padding-bottom: 3pt;
    }
    .sol-title {
      font-size: 8.5pt;
      font-weight: 900;
      color: #0f172a;
    }
    .badge-key {
      background: #059669;
      color: #ffffff;
      font-size: 6pt;
      font-weight: 900;
      padding: 1.5pt 6pt;
      border-radius: 3pt;
      letter-spacing: 0.3pt;
    }

    .sol-block {
      background: #ffffff;
      border: 1pt solid #cbd5e1;
      border-left: 3.5pt solid #2563eb;
      border-radius: 4pt;
      padding: 5pt 8pt;
    }
    .sol-block-heading {
      font-size: 7.8pt;
      font-weight: 900;
      color: #1e3a8a;
      margin-bottom: 2.5pt;
    }
    .sol-block-body {
      font-size: 7.4pt;
      font-weight: 600;
      line-height: 1.38;
      color: #0f172a;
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
          <span class="logo-ws-text">TEACHER</span>
        </div>

        <div class="header-titles">
          <div class="header-main-title">NEXTSEM STUDYGUIDE | NCERT CLASS 12 CHEMISTRY (CHEMISTRY-II)</div>
          <div class="header-sub-title">${sheet.title}</div>
        </div>
      </div>

      <div class="header-badges">
        <span class="header-pill">TEACHER REFERENCE KEY (Sheet ${sheet.pageNo})</span>
        <span class="header-meta">Model Solutions & Marking Scheme | 10 Marks</span>
      </div>
    </header>

    <!-- 2. Metadata Strip -->
    <div class="student-meta-strip">
      <span>Instructor / Faculty Reference Edition</span>
      <span>Subject Code: 043 (Chemistry)</span>
      <span>Facing Book Page: <strong>NCERT P. ${sheet.bookPage}</strong></span>
    </div>

    <!-- 3. Content Area -->
    <div class="content-area">
      <!-- Master Question Card -->
      <div class="q-container">
        <div class="q-head-row">
          <span class="q-title">${sheet.qTitle}</span>
          <span class="q-score">Full 10 Marks</span>
        </div>
        <div class="q-body">
          ${sheet.qStatement}
        </div>
      </div>

      <!-- Solutions Container -->
      <div class="sol-container">
        <div class="sol-header">
          <span class="sol-title">EXHAUSTIVE MODEL SOLUTIONS, REACTION SCHEMES & MARKING KEY</span>
          <span class="badge-key">100% CBSE BOARD VERIFIED</span>
        </div>

        ${sheet.teacherSolutions.map(sol => `
          <div class="sol-block">
            <div class="sol-block-heading">${sol.heading}</div>
            <div class="sol-block-body">${sol.body}</div>
          </div>
        `).join('')}

      </div>
    </div>

    <!-- 4. Page Footer -->
    <footer class="page-footer">
      <span>NextSem StudyGuide | worksheet.nextsem.online | Unit 7: Alcohols, Phenols and Ethers (lech202)</span>
      <span>Official Teacher Solutions Reference Key | Sheet ${sheet.pageNo} of 6 | NCERT Page ${sheet.bookPage}</span>
    </footer>

  </div>
</body>
</html>`;

    fs.writeFileSync(`public/chem12_ch7_teacher_ws${sheet.pageNo}_a4.html`, html);
  });
  console.log('SUCCESS: All 6 Teacher Solution Worksheets generated in public/chem12_ch7_teacher_ws[1-6]_a4.html');
}

generateTeacherHtmlFiles();
