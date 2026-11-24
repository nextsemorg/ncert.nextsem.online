const { PDFDocument, rgb, StandardFonts } = require('pdf-lib');
const fs = require('fs');

async function buildInterleavedPdf() {
  console.log('Loading original gees202.pdf...');
  const origPdfBytes = fs.readFileSync('public/pdf/Class 07/7th SST part-2/gees202.pdf');
  const srcDoc = await PDFDocument.load(origPdfBytes);
  const pageCount = srcDoc.getPageCount();
  console.log('Original PDF page count:', pageCount); // 32

  const workbookData = JSON.parse(fs.readFileSync('src/data/class7_sst_part2_ch2_32pages_workbook.json', 'utf8'));

  const destDoc = await PDFDocument.create();
  const fontHelvetica = await destDoc.embedFont(StandardFonts.Helvetica);
  const fontBold = await destDoc.embedFont(StandardFonts.HelveticaBold);
  const fontOblique = await destDoc.embedFont(StandardFonts.HelveticaOblique);

  // Helper function to wrap text
  function wrapText(text, maxWidth, fontSize, font) {
    const words = text.split(' ');
    const lines = [];
    let currentLine = '';

    for (const word of words) {
      const testLine = currentLine ? currentLine + ' ' + word : word;
      const testWidth = font.widthOfTextAtSize(testLine, fontSize);
      if (testWidth > maxWidth) {
        if (currentLine) lines.push(currentLine);
        currentLine = word;
      } else {
        currentLine = testLine;
      }
    }
    if (currentLine) lines.push(currentLine);
    return lines;
  }

  // Iterate through all 32 pages
  for (let i = 0; i < pageCount; i++) {
    // 1. Copy the original textbook page
    const [copiedPage] = await destDoc.copyPages(srcDoc, [i]);
    destDoc.addPage(copiedPage);

    const { width, height } = copiedPage.getSize();
    const qData = workbookData[i] || {
      page: i + 1,
      tbPage: i + 29,
      topic: "Page Concept Review",
      summary: "Review of key points covered on the preceding textbook page.",
      mcq: { q: "Sample question?", options: ["A", "B", "C", "D"], ans: "A", exp: "Explanation" },
      fill: { q: "Sample fill in the blank ______________.", ans: "Answer", hint: "Hint" },
      descriptive: { q: "Explain the main concept discussed on this page.", ans: "Model answer explaining core points." }
    };

    // 2. Insert new dedicated WORKBOOK & PRACTICE page right after it!
    const wbPage = destDoc.addPage([width, height]);

    // Background gradient / header bar
    wbPage.drawRectangle({
      x: 0,
      y: height - 64,
      width: width,
      height: 64,
      color: rgb(0.04, 0.22, 0.38) // Deep ocean blue
    });

    // Top Header Titles
    wbPage.drawText('STUDYGUIDE WORKBOOK SHEET', {
      x: 36,
      y: height - 28,
      size: 14,
      font: fontBold,
      color: rgb(1, 1, 1)
    });

    wbPage.drawText(`Class 7 SST Part 2 • Ch 2: India & Her Neighbours • Practice Sheet for Page ${qData.tbPage} (PDF Page ${i + 1})`, {
      x: 36,
      y: height - 48,
      size: 9.5,
      font: fontHelvetica,
      color: rgb(0.72, 0.88, 1)
    });

    wbPage.drawText(`WORKSHEET #${i + 1}`, {
      x: width - 120,
      y: height - 36,
      size: 11,
      font: fontBold,
      color: rgb(0.3, 0.85, 1)
    });

    let currentY = height - 85;

    // Sub-header Banner: Topic Name
    wbPage.drawRectangle({
      x: 36,
      y: currentY - 26,
      width: width - 72,
      height: 26,
      color: rgb(0.92, 0.96, 1)
    });
    wbPage.drawText(`TOPIC: ${qData.topic.toUpperCase()}`, {
      x: 44,
      y: currentY - 18,
      size: 10,
      font: fontBold,
      color: rgb(0.02, 0.3, 0.55)
    });
    currentY -= 36;

    // Brief Summary Box
    wbPage.drawText('Core Concepts on Previous Page:', {
      x: 36,
      y: currentY,
      size: 9.5,
      font: fontBold,
      color: rgb(0.2, 0.2, 0.2)
    });
    currentY -= 14;

    const summaryLines = wrapText(qData.summary, width - 72, 8.5, fontHelvetica);
    for (const sLine of summaryLines.slice(0, 3)) {
      wbPage.drawText(sLine, {
        x: 36,
        y: currentY,
        size: 8.5,
        font: fontHelvetica,
        color: rgb(0.3, 0.3, 0.3)
      });
      currentY -= 12;
    }
    currentY -= 8;

    // Section 1: Multiple Choice Question (MCQ)
    wbPage.drawRectangle({
      x: 36,
      y: currentY - 18,
      width: width - 72,
      height: 18,
      color: rgb(0.85, 0.93, 0.98)
    });
    wbPage.drawText('SECTION A: MULTIPLE CHOICE QUESTION (Tick the Correct Option)', {
      x: 42,
      y: currentY - 13,
      size: 8.5,
      font: fontBold,
      color: rgb(0.05, 0.35, 0.6)
    });
    currentY -= 28;

    const mcqLines = wrapText(`Q1. ${qData.mcq.q}`, width - 72, 9, fontBold);
    for (const mLine of mcqLines) {
      wbPage.drawText(mLine, {
        x: 36,
        y: currentY,
        size: 9,
        font: fontBold,
        color: rgb(0.1, 0.1, 0.1)
      });
      currentY -= 13;
    }
    currentY -= 4;

    // Options grid (2x2)
    for (let optIdx = 0; optIdx < qData.mcq.options.length; optIdx++) {
      const optText = qData.mcq.options[optIdx];
      const optX = optIdx % 2 === 0 ? 46 : width / 2 + 10;
      if (optIdx % 2 === 0 && optIdx > 0) currentY -= 16;

      // Draw small checkbox
      wbPage.drawRectangle({
        x: optX,
        y: currentY - 2,
        width: 10,
        height: 10,
        borderColor: rgb(0.4, 0.4, 0.4),
        borderWidth: 1
      });

      const optTrimmed = optText.length > 38 ? optText.substring(0, 36) + '...' : optText;
      wbPage.drawText(optTrimmed, {
        x: optX + 16,
        y: currentY,
        size: 8,
        font: fontHelvetica,
        color: rgb(0.15, 0.15, 0.15)
      });
    }
    currentY -= 24;

    // Section 2: Fill in the Blank
    wbPage.drawRectangle({
      x: 36,
      y: currentY - 18,
      width: width - 72,
      height: 18,
      color: rgb(0.98, 0.94, 0.86)
    });
    wbPage.drawText('SECTION B: FILL IN THE BLANK (Active Recall)', {
      x: 42,
      y: currentY - 13,
      size: 8.5,
      font: fontBold,
      color: rgb(0.6, 0.35, 0.05)
    });
    currentY -= 28;

    const fillLines = wrapText(`Q2. ${qData.fill.q}`, width - 72, 9, fontHelvetica);
    for (const fLine of fillLines) {
      wbPage.drawText(fLine, {
        x: 36,
        y: currentY,
        size: 9,
        font: fontHelvetica,
        color: rgb(0.1, 0.1, 0.1)
      });
      currentY -= 13;
    }
    currentY -= 2;

    wbPage.drawText(`[Hint: ${qData.fill.hint}]`, {
      x: 36,
      y: currentY,
      size: 7.5,
      font: fontOblique,
      color: rgb(0.45, 0.45, 0.45)
    });
    currentY -= 18;

    // Answer writing line for student
    wbPage.drawText('Your Answer: ____________________________________________________', {
      x: 36,
      y: currentY,
      size: 8.5,
      font: fontBold,
      color: rgb(0.25, 0.25, 0.25)
    });
    currentY -= 24;

    // Section 3: Descriptive / Analytical Question
    wbPage.drawRectangle({
      x: 36,
      y: currentY - 18,
      width: width - 72,
      height: 18,
      color: rgb(0.9, 0.96, 0.9)
    });
    wbPage.drawText('SECTION C: DESCRIPTIVE & CRITICAL THINKING QUESTION', {
      x: 42,
      y: currentY - 13,
      size: 8.5,
      font: fontBold,
      color: rgb(0.1, 0.45, 0.2)
    });
    currentY -= 28;

    const descLines = wrapText(`Q3. ${qData.descriptive.q}`, width - 72, 9, fontBold);
    for (const dLine of descLines) {
      wbPage.drawText(dLine, {
        x: 36,
        y: currentY,
        size: 9,
        font: fontBold,
        color: rgb(0.1, 0.1, 0.1)
      });
      currentY -= 13;
    }
    currentY -= 6;

    // Ruled lines for writing student descriptive response
    wbPage.drawText('Student Response Space (Write your answer in 2-4 sentences):', {
      x: 36,
      y: currentY,
      size: 8,
      font: fontOblique,
      color: rgb(0.4, 0.4, 0.4)
    });
    currentY -= 16;

    for (let lineCount = 0; lineCount < 4; lineCount++) {
      wbPage.drawLine({
        start: { x: 36, y: currentY },
        end: { x: width - 36, y: currentY },
        thickness: 0.5,
        color: rgb(0.7, 0.75, 0.8)
      });
      currentY -= 18;
    }
    currentY -= 4;

    // Bottom Teacher / Self Evaluation & Answer Key Box
    wbPage.drawRectangle({
      x: 36,
      y: 44,
      width: width - 72,
      height: 60,
      color: rgb(0.96, 0.97, 0.98),
      borderColor: rgb(0.8, 0.85, 0.9),
      borderWidth: 1
    });

    wbPage.drawText('TEACHER / SELF EVALUATION & MODEL KEY:', {
      x: 44,
      y: 92,
      size: 7.5,
      font: fontBold,
      color: rgb(0.2, 0.35, 0.5)
    });

    wbPage.drawText(`• Q1 Correct Option: ${qData.mcq.ans.substring(0, 50)}`, {
      x: 44,
      y: 80,
      size: 7,
      font: fontHelvetica,
      color: rgb(0.2, 0.2, 0.2)
    });

    wbPage.drawText(`• Q2 Official Fill Answer: ${qData.fill.ans}`, {
      x: 44,
      y: 69,
      size: 7,
      font: fontHelvetica,
      color: rgb(0.2, 0.2, 0.2)
    });

    const modelExcerpt = qData.descriptive.ans.length > 105 ? qData.descriptive.ans.substring(0, 102) + '...' : qData.descriptive.ans;
    wbPage.drawText(`• Q3 Key Insight: ${modelExcerpt}`, {
      x: 44,
      y: 58,
      size: 6.8,
      font: fontHelvetica,
      color: rgb(0.25, 0.25, 0.25)
    });

    // Score / Grading Box at bottom right
    wbPage.drawRectangle({
      x: width - 130,
      y: 50,
      width: 84,
      height: 48,
      borderColor: rgb(0.6, 0.7, 0.8),
      borderWidth: 1,
      color: rgb(1, 1, 1)
    });
    wbPage.drawText('GRADE / SCORE', {
      x: width - 124,
      y: 86,
      size: 6.5,
      font: fontBold,
      color: rgb(0.3, 0.4, 0.5)
    });
    wbPage.drawText('___ / 10', {
      x: width - 110,
      y: 64,
      size: 11,
      font: fontBold,
      color: rgb(0.1, 0.4, 0.7)
    });

    // Footer
    wbPage.drawText('NCERT StudyGuide by Nextsem • Aligned with NEP 2026 Curriculum • Page-by-Page In-Situ Workbook Edition', {
      x: 36,
      y: 26,
      size: 7,
      font: fontHelvetica,
      color: rgb(0.5, 0.5, 0.5)
    });
    wbPage.drawText(`Page ${ (i + 1) * 2 } of ${ pageCount * 2 }`, {
      x: width - 90,
      y: 26,
      size: 7,
      font: fontBold,
      color: rgb(0.3, 0.3, 0.3)
    });
  }

  console.log('Saving merged 64-page document...');
  const mergedPdfBytes = await destDoc.save();

  // Save as worksheet_ch-2.pdf and copy for all standard paths
  fs.writeFileSync('public/pdf/Class 07/7th SST part-2/worksheet_ch-2.pdf', mergedPdfBytes);
  fs.writeFileSync('public/worksheet_ch-2.pdf', mergedPdfBytes);
  fs.writeFileSync('public/gees202-workbook-interleaved.pdf', mergedPdfBytes);

  console.log('✅ Successfully created public/worksheet_ch-2.pdf! Total pages:', destDoc.getPageCount());
  console.log('File size:', (mergedPdfBytes.length / (1024 * 1024)).toFixed(2), 'MB');
}

buildInterleavedPdf().catch(console.error);
