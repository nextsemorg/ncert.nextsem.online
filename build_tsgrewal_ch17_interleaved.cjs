const fs = require('fs');
const path = require('path');
const { PDFDocument, rgb, StandardFonts } = require('pdf-lib');

async function buildTSGrewalCh17InterleavedPdf() {
  console.log('Building TS Grewal Class 11 Accountancy Chapter 17 In-Situ Interleaved Workbook PDF...');

  const origPdfPath = path.resolve('public/pdf/Class 11/11th Financial Accounting-I/TS Grewal 2026 edition/ch-17 Rectification of errors.pdf');
  const origPdfBytes = fs.readFileSync(origPdfPath);
  const srcDoc = await PDFDocument.load(origPdfBytes);
  const pageCount = srcDoc.getPageCount();
  console.log(`Original TS Grewal PDF has ${pageCount} pages.`);

  const schemaPath = path.resolve('src/data/ts_grewal_ch17_36pages_workbook.json');
  const workbookData = JSON.parse(fs.readFileSync(schemaPath, 'utf8'));

  // 1. Destination for 72-page Interleaved Workbook (Textbook Page + Worksheet Sheet = 72 pages)
  const interleavedDoc = await PDFDocument.create();
  // 2. Destination for 36-page Student Worksheet only
  const studentDoc = await PDFDocument.create();
  // 3. Destination for 36-page Teacher Reference Solutions only
  const teacherDoc = await PDFDocument.create();

  const fontHelvetica = await interleavedDoc.embedFont(StandardFonts.Helvetica);
  const fontBold = await interleavedDoc.embedFont(StandardFonts.HelveticaBold);
  const fontOblique = await interleavedDoc.embedFont(StandardFonts.HelveticaOblique);

  const sFontHelv = await studentDoc.embedFont(StandardFonts.Helvetica);
  const sFontBold = await studentDoc.embedFont(StandardFonts.HelveticaBold);
  const sFontOblique = await studentDoc.embedFont(StandardFonts.HelveticaOblique);

  const tFontHelv = await teacherDoc.embedFont(StandardFonts.Helvetica);
  const tFontBold = await teacherDoc.embedFont(StandardFonts.HelveticaBold);
  const tFontOblique = await teacherDoc.embedFont(StandardFonts.HelveticaOblique);

  function cleanString(str) {
    if (!str) return '';
    return String(str)
      .replace(/[^\x20-\x7E\r\n\t]/g, '')
      .replace(/[\r\n\t]+/g, ' ')
      .trim();
  }

  function wrapText(rawText, maxWidth, fontSize, font) {
    if (!rawText) return [];
    const text = cleanString(rawText);
    const words = text.split(' ');
    const lines = [];
    let currentLine = '';

    for (const word of words) {
      if (!word) continue;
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

  function renderWorksheetPage(doc, pageData, width, height, isTeacher = false, fonts) {
    const { fHelv, fBold, fOblique } = fonts;
    const page = doc.addPage([width, height]);
    const margin = 36;
    const printableWidth = width - (margin * 2);

    // TOP BANNER (Royal Navy / Indigo for Accountancy)
    page.drawRectangle({
      x: 0,
      y: height - 60,
      width: width,
      height: 60,
      color: isTeacher ? rgb(0.12, 0.22, 0.35) : rgb(0.08, 0.16, 0.28)
    });

    // Brand title
    page.drawText('NEXTSEM STUDYGUIDE', {
      x: margin,
      y: height - 26,
      size: 13,
      font: fBold,
      color: rgb(1, 1, 1)
    });

    page.drawText('Built with NextSem Learning Triad (Books + Worksheets + Notes)', {
      x: margin + 175,
      y: height - 25,
      size: 8.5,
      font: fOblique,
      color: rgb(0.75, 0.85, 0.95)
    });

    // Badge on right
    const badgeText = isTeacher
      ? `TEACHER REFERENCE (SOLUTIONS) - SHEET ${pageData.page} OF 36`
      : `STUDENT IN-SITU WORKBOOK - SHEET ${pageData.page} OF 36`;
    const badgeWidth = fBold.widthOfTextAtSize(badgeText, 8.5);
    page.drawRectangle({
      x: width - margin - badgeWidth - 14,
      y: height - 32,
      width: badgeWidth + 14,
      height: 18,
      color: isTeacher ? rgb(0.75, 0.45, 0.1) : rgb(0.15, 0.45, 0.8)
    });
    page.drawText(badgeText, {
      x: width - margin - badgeWidth - 7,
      y: height - 26,
      size: 8.5,
      font: fBold,
      color: rgb(1, 1, 1)
    });

    // Chapter subtitle
    page.drawText('T.S. Grewal Financial Accounting (Class 11) - Ch 17: Rectification of Errors', {
      x: margin,
      y: height - 48,
      size: 9.5,
      font: fBold,
      color: rgb(0.9, 0.94, 0.98)
    });

    // Meta Box
    page.drawRectangle({
      x: margin,
      y: height - 90,
      width: printableWidth,
      height: 24,
      color: rgb(0.96, 0.97, 0.99),
      borderColor: rgb(0.8, 0.85, 0.9),
      borderWidth: 1
    });

    page.drawText('Student Name: ___________________________', {
      x: margin + 10,
      y: height - 81,
      size: 8.5,
      font: fHelv,
      color: rgb(0.2, 0.25, 0.3)
    });
    page.drawText('Roll No: ________', {
      x: margin + 220,
      y: height - 81,
      size: 8.5,
      font: fHelv,
      color: rgb(0.2, 0.25, 0.3)
    });
    page.drawText('Date: ________', {
      x: margin + 320,
      y: height - 81,
      size: 8.5,
      font: fHelv,
      color: rgb(0.2, 0.25, 0.3)
    });
    page.drawText(`Book Page: ${pageData.page}`, {
      x: margin + 410,
      y: height - 81,
      size: 8.5,
      font: fBold,
      color: rgb(0.1, 0.35, 0.7)
    });

    // Section Topic Bar
    page.drawRectangle({
      x: margin,
      y: height - 120,
      width: printableWidth,
      height: 24,
      color: rgb(0.92, 0.95, 0.98),
      borderColor: rgb(0.7, 0.8, 0.9),
      borderWidth: 1
    });
    page.drawText(cleanString(`Section: ${pageData.topic}`), {
      x: margin + 10,
      y: height - 111,
      size: 9,
      font: fBold,
      color: rgb(0.08, 0.25, 0.5)
    });

    // Summary Line
    const sumLines = wrapText(`Target Focus (Book Page ${pageData.page}): ${pageData.summary}`, printableWidth - 20, 8.5, fOblique);
    let curY = height - 138;
    for (const sLine of sumLines) {
      page.drawText(cleanString(sLine), {
        x: margin + 10,
        y: curY,
        size: 8.5,
        font: fOblique,
        color: rgb(0.3, 0.35, 0.45)
      });
      curY -= 12;
    }

    curY -= 4;

    // Render 3 Questions per page
    pageData.questions.forEach((q) => {
      const cardStartY = curY;
      const qTextLines = wrapText(q.q, printableWidth - 24, 9.5, fHelv);
      const hintLines = wrapText(`Small Hint: ${q.hint}`, printableWidth - 24, 8, fOblique);

      let cardHeight = 28 + (qTextLines.length * 13) + (hintLines.length * 11);

      if (isTeacher) {
        const solLines = wrapText(q.solution, printableWidth - 28, 8.5, fHelv);
        cardHeight += 20 + (solLines.length * 11) + 12;
      } else {
        const linesCount = q.spaceLines || 5;
        cardHeight += 18 + (linesCount * 14) + 10;
      }

      page.drawRectangle({
        x: margin,
        y: cardStartY - cardHeight,
        width: printableWidth,
        height: cardHeight,
        color: rgb(1, 1, 1),
        borderColor: rgb(0.82, 0.85, 0.88),
        borderWidth: 1
      });

      // Question Header Bar
      page.drawRectangle({
        x: margin,
        y: cardStartY - 20,
        width: printableWidth,
        height: 20,
        color: rgb(0.96, 0.97, 0.99)
      });

      page.drawText(cleanString(q.qNo), {
        x: margin + 8,
        y: cardStartY - 14,
        size: 9,
        font: fBold,
        color: rgb(0.1, 0.35, 0.65)
      });

      page.drawText(`[${q.marks} Marks]`, {
        x: width - margin - 55,
        y: cardStartY - 14,
        size: 8.5,
        font: fBold,
        color: rgb(0.4, 0.45, 0.5)
      });

      // Question Body
      let textY = cardStartY - 33;
      for (const line of qTextLines) {
        page.drawText(cleanString(line), {
          x: margin + 10,
          y: textY,
          size: 9.5,
          font: fHelv,
          color: rgb(0.1, 0.15, 0.2)
        });
        textY -= 13;
      }

      // Hint
      textY -= 2;
      for (const hLine of hintLines) {
        page.drawText(cleanString(hLine), {
          x: margin + 10,
          y: textY,
          size: 8,
          font: fOblique,
          color: rgb(0.35, 0.4, 0.45)
        });
        textY -= 11;
      }

      // Teacher Solution vs Student Working Space
      if (isTeacher) {
        textY -= 4;
        page.drawRectangle({
          x: margin + 8,
          y: cardStartY - cardHeight + 8,
          width: printableWidth - 16,
          height: (cardStartY - cardHeight + 8) > textY ? 20 : textY - (cardStartY - cardHeight + 8),
          color: rgb(0.95, 0.97, 1.0),
          borderColor: rgb(0.5, 0.65, 0.85),
          borderWidth: 1
        });

        page.drawText('Model Rectification Entry & Ledger Working:', {
          x: margin + 14,
          y: textY - 10,
          size: 8.5,
          font: fBold,
          color: rgb(0.1, 0.35, 0.7)
        });

        textY -= 22;
        const solLines = wrapText(q.solution, printableWidth - 32, 8.5, fHelv);
        for (const sLine of solLines) {
          page.drawText(cleanString(sLine), {
            x: margin + 14,
            y: textY,
            size: 8.5,
            font: fHelv,
            color: rgb(0.1, 0.2, 0.3)
          });
          textY -= 11;
        }
      } else {
        textY -= 4;
        page.drawText('Working Space (Pass Journal Rectification Entry with Narration):', {
          x: margin + 10,
          y: textY,
          size: 7.5,
          font: fOblique,
          color: rgb(0.5, 0.55, 0.6)
        });
        textY -= 12;

        const linesCount = q.spaceLines || 5;
        for (let l = 0; l < linesCount; l++) {
          page.drawLine({
            start: { x: margin + 10, y: textY },
            end: { x: width - margin - 10, y: textY },
            thickness: 0.5,
            color: rgb(0.85, 0.87, 0.9)
          });
          textY -= 14;
        }
      }

      curY = cardStartY - cardHeight - 8;
    });

    // FOOTER BAR
    page.drawRectangle({
      x: 0,
      y: 0,
      width: width,
      height: 22,
      color: rgb(0.96, 0.97, 0.99),
      borderColor: rgb(0.85, 0.88, 0.9),
      borderWidth: 0.5
    });

    page.drawText('NextSem StudyGuide - In-Situ Interleaved Workbook Series - Accountancy Edition', {
      x: margin,
      y: 7,
      size: 7.5,
      font: fHelv,
      color: rgb(0.4, 0.45, 0.5)
    });

    page.drawText(`Worksheet #${pageData.page} (Book P. ${pageData.page}) | Score: _____ / 10 | Sign: ________`, {
      x: width - margin - 260,
      y: 7,
      size: 7.5,
      font: fBold,
      color: rgb(0.2, 0.25, 0.3)
    });
  }

  if (fs.existsSync('public/test_acc17_cover.pdf') && fs.existsSync('public/test_acc17_tracker.pdf')) {
    const coverDoc = await PDFDocument.load(fs.readFileSync('public/test_acc17_cover.pdf'));
    const trackerDoc = await PDFDocument.load(fs.readFileSync('public/test_acc17_tracker.pdf'));
    const [covP] = await interleavedDoc.copyPages(coverDoc, [0]);
    interleavedDoc.addPage(covP);
    const [trP] = await interleavedDoc.copyPages(trackerDoc, [0]);
    interleavedDoc.addPage(trP);
    console.log('Prepended Page 1 Cover and Page 2 Tracker successfully!');
  }

  // Iterate over all 36 pages
  for (let i = 0; i < pageCount; i++) {
    const pageData = workbookData[i];

    // 1. Copy original textbook page
    const [copiedPage] = await interleavedDoc.copyPages(srcDoc, [i]);
    interleavedDoc.addPage(copiedPage);
    const { width, height } = copiedPage.getSize();

    // 2. Insert corresponding Student Worksheet right next to it (1:1 interleaved)
    renderWorksheetPage(interleavedDoc, pageData, width, height, false, {
      fHelv: fontHelvetica,
      fBold: fontBold,
      fOblique: fontOblique
    });

    // 3. Render into standalone Student Worksheet doc (36 pages)
    renderWorksheetPage(studentDoc, pageData, width, height, false, {
      fHelv: sFontHelv,
      fBold: sFontBold,
      fOblique: sFontOblique
    });

    // 4. Render into standalone Teacher Key doc (36 pages)
    renderWorksheetPage(teacherDoc, pageData, width, height, true, {
      fHelv: tFontHelv,
      fBold: tFontBold,
      fOblique: tFontOblique
    });
  }

  console.log('Saving generated TS Grewal Ch 17 PDF files...');

  const interleavedBytes = await interleavedDoc.save();
  const studentBytes = await studentDoc.save();
  const teacherBytes = await teacherDoc.save();

  // Targets in ncert.nextsem.online/public
  fs.writeFileSync('public/class11_accountancy_ch17_workbook.pdf', interleavedBytes);
  fs.writeFileSync('public/class11_accountancy_ch17_worksheet.pdf', studentBytes);
  fs.writeFileSync('public/class11_accountancy_ch17_teacher_reference.pdf', teacherBytes);

  // Targets in worksheet.nextsem.online
  const wsAccDir = 'c:/Users/Manoj/nextsemorg/worksheet.nextsem.online/worksheets/class-11/accountancy';
  if (!fs.existsSync(wsAccDir)) fs.mkdirSync(wsAccDir, { recursive: true });

  fs.writeFileSync(path.join(wsAccDir, 'class11_accountancy_ch17_workbook.pdf'), interleavedBytes);
  fs.writeFileSync(path.join(wsAccDir, 'class11_accountancy_ch17_worksheet.pdf'), studentBytes);
  fs.writeFileSync(path.join(wsAccDir, 'class11_accountancy_ch17_teacher_reference.pdf'), teacherBytes);

  // Targets in NextSemNotesApp/public
  const notesPubDir = 'c:/Users/Manoj/nextsemorg/NextSemNotesApp/public';
  fs.writeFileSync(path.join(notesPubDir, 'class11_accountancy_ch17_workbook.pdf'), interleavedBytes);
  fs.writeFileSync(path.join(notesPubDir, 'class11_accountancy_ch17_worksheet.pdf'), studentBytes);
  fs.writeFileSync(path.join(notesPubDir, 'class11_accountancy_ch17_teacher_reference.pdf'), teacherBytes);

  console.log(`SUCCESS!
  - 72-Page In-Situ Interleaved Workbook: class11_accountancy_ch17_workbook.pdf (${interleavedBytes.length} bytes)
  - 36-Page Student Worksheet: class11_accountancy_ch17_worksheet.pdf (${studentBytes.length} bytes)
  - 36-Page Teacher Solutions Key: class11_accountancy_ch17_teacher_reference.pdf (${teacherBytes.length} bytes)`);
}

buildTSGrewalCh17InterleavedPdf().catch(err => {
  console.error('Error generating TS Grewal Ch 17 interleaved PDF:', err);
});
