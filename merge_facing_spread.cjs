const fs = require('fs');
const { PDFDocument, rgb } = require('pdf-lib');

async function buildFacingWorkbook() {
  console.log('Building A4 Facing Spread (Book Left + Worksheet Right) with NS Header...');

  const templateBytes = fs.readFileSync('public/test_facing_template.pdf');
  const textbookBytes = fs.readFileSync('public/pdf/Class 11/11th itihas/khhs101.pdf');

  const tmplDoc = await PDFDocument.load(templateBytes);
  const textDoc = await PDFDocument.load(textbookBytes);

  const masterDoc = await PDFDocument.create();

  // --- PAGE 1: Full Front Theme Cover (khhs101.pdf page 0) ---
  const [coverPage] = await masterDoc.copyPages(textDoc, [0]);
  masterDoc.addPage(coverPage);

  // --- PAGE 2: Facing Spread A4 Landscape (841.89 x 595.28) ---
  const [spreadPage] = await masterDoc.copyPages(tmplDoc, [0]);
  masterDoc.addPage(spreadPage);

  // Embed the exact un-cut Page 2 of NCERT Textbook (index 1 in khhs101.pdf)
  // Page 2 in khhs101 has size 630 x 841.9
  const [copiedTextPage] = await masterDoc.copyPages(textDoc, [1]);
  const embeddedTextPage = await masterDoc.embedPage(copiedTextPage);

  // Placement in the Left Column:
  // The spread page is 841.89pt wide, 595.28pt high.
  // Left column content box:
  // x: 18, y: 28, width: 396, height: 498
  // Proportional fit:
  const textOrigW = 630;
  const textOrigH = 841.9;
  const boxW = 394;
  const boxH = 496;
  const scale = Math.min(boxW / textOrigW, boxH / textOrigH); // ~0.589
  const drawW = textOrigW * scale;
  const drawH = textOrigH * scale;

  const drawX = 18 + (boxW - drawW) / 2;
  const drawY = 28 + (boxH - drawH) / 2;

  spreadPage.drawPage(embeddedTextPage, {
    x: drawX,
    y: drawY,
    width: drawW,
    height: drawH
  });

  const finalPdfBytes = await masterDoc.save();
  const targetPath = 'public/class11_history_ch1_150words_descriptive_worksheet.pdf';
  fs.writeFileSync(targetPath, finalPdfBytes);
  fs.copyFileSync(targetPath, '../worksheet.nextsem.online/worksheets/class-11/history/class11_history_ch1_150words_descriptive_worksheet.pdf');

  console.log('SUCCESS: Written Facing Spread PDF (Book Left + Worksheet Right):', finalPdfBytes.length, 'bytes');
}

buildFacingWorkbook();
