const fs = require('fs');
const path = require('path');
const { PDFDocument, rgb, StandardFonts } = require('pdf-lib');

async function buildInterleavedPdf() {
  console.log('Building Class 7 Science Chapter 10 Interleaved In-Situ Workbook PDF...');

  const origPdfPath = path.resolve('public/pdf/Class 07/7th Curiosity/gecu110.pdf');
  const origPdfBytes = fs.readFileSync(origPdfPath);
  const srcDoc = await PDFDocument.load(origPdfBytes);
  const pageCount = srcDoc.getPageCount();
  console.log(`Original PDF has ${pageCount} pages.`);

  const schemaPath = path.resolve('src/data/class7_science_ch10_16pages_workbook.json');
  const workbookData = JSON.parse(fs.readFileSync(schemaPath, 'utf8'));

  // 1. Destination for Interleaved Workbook (Textbook Page + Worksheet Sheet = 32 pages)
  const interleavedDoc = await PDFDocument.create();
  // 2. Destination for Student Worksheet only (16 pages)
  const studentDoc = await PDFDocument.create();
  // 3. Destination for Teacher Reference Solutions only (16 pages)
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

    // TOP BANNER (Deep Forest Emerald)
    page.drawRectangle({
      x: 0,
      y: height - 60,
      width: width,
      height: 60,
      color: isTeacher ? rgb(0.12, 0.28, 0.22) : rgb(0.06, 0.24, 0.18)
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
      color: rgb(0.7, 0.9, 0.8)
    });

    // Badge on right
    const badgeText = isTeacher
      ? `TEACHER REFERENCE (SOLUTIONS) - SHEET ${pageData.page} OF 16`
      : `STUDENT IN-SITU WORKBOOK - SHEET ${pageData.page} OF 16`;
    const badgeWidth = fBold.widthOfTextAtSize(badgeText, 8.5);
    page.drawRectangle({
      x: width - margin - badgeWidth - 14,
      y: height - 32,
      width: badgeWidth + 14,
      height: 18,
      color: isTeacher ? rgb(0.75, 0.45, 0.1) : rgb(0.1, 0.55, 0.35)
    });
    page.drawText(badgeText, {
      x: width - margin - badgeWidth - 7,
      y: height - 26,
      size: 8.5,
      font: fBold,
      color: rgb(1, 1, 1)
    });

    // Chapter subtitle
    page.drawText(`NCERT Class 7 Science (Curiosity) - Chapter 10: Life Processes in Plants`, {
      x: margin,
      y: height - 48,
      size: 9.5,
      font: fBold,
      color: rgb(0.9, 0.98, 0.92)
    });

    // Meta Box
    page.drawRectangle({
      x: margin,
      y: height - 90,
      width: printableWidth,
      height: 24,
      color: rgb(0.96, 0.98, 0.96),
      borderColor: rgb(0.8, 0.88, 0.82),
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
    page.drawText(`Textbook Page: ${pageData.tbPage}`, {
      x: margin + 410,
      y: height - 81,
      size: 8.5,
      font: fBold,
      color: rgb(0.05, 0.4, 0.25)
    });

    // Section Topic Bar
    page.drawRectangle({
      x: margin,
      y: height - 120,
      width: printableWidth,
      height: 24,
      color: rgb(0.92, 0.96, 0.93),
      borderColor: rgb(0.65, 0.82, 0.7),
      borderWidth: 1
    });
    page.drawText(cleanString(`Section: ${pageData.topic}`), {
      x: margin + 10,
      y: height - 111,
      size: 9,
      font: fBold,
      color: rgb(0.06, 0.35, 0.22)
    });

    // Summary Line
    const sumLines = wrapText(`Target Focus (Textbook Page ${pageData.tbPage}): ${pageData.summary}`, printableWidth - 20, 8.5, fOblique);
    let curY = height - 138;
    for (const sLine of sumLines) {
      page.drawText(cleanString(sLine), {
        x: margin + 10,
        y: curY,
        size: 8.5,
        font: fOblique,
        color: rgb(0.3, 0.4, 0.35)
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
        borderColor: rgb(0.82, 0.86, 0.84),
        borderWidth: 1
      });

      // Question Header Bar
      page.drawRectangle({
        x: margin,
        y: cardStartY - 20,
        width: printableWidth,
        height: 20,
        color: rgb(0.96, 0.98, 0.97)
      });

      page.drawText(cleanString(q.qNo), {
        x: margin + 8,
        y: cardStartY - 14,
        size: 9,
        font: fBold,
        color: rgb(0.1, 0.4, 0.25)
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
          color: rgb(0.35, 0.45, 0.4)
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
          color: rgb(0.94, 0.98, 0.95),
          borderColor: rgb(0.5, 0.8, 0.6),
          borderWidth: 1
        });

        page.drawText('Model Answer & Scientific Explanation:', {
          x: margin + 14,
          y: textY - 10,
          size: 8.5,
          font: fBold,
          color: rgb(0.08, 0.5, 0.25)
        });

        textY -= 22;
        const solLines = wrapText(q.solution, printableWidth - 32, 8.5, fHelv);
        for (const sLine of solLines) {
          page.drawText(cleanString(sLine), {
            x: margin + 14,
            y: textY,
            size: 8.5,
            font: fHelv,
            color: rgb(0.1, 0.25, 0.15)
          });
          textY -= 11;
        }
      } else {
        textY -= 4;
        page.drawText('Working Space (Write your answer with neat diagrams if required):', {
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
            color: rgb(0.85, 0.88, 0.86)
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
      color: rgb(0.95, 0.97, 0.96),
      borderColor: rgb(0.85, 0.88, 0.86),
      borderWidth: 0.5
    });

    page.drawText('NextSem StudyGuide - In-Situ Interleaved Workbook Series - Laser Print Edition', {
      x: margin,
      y: 7,
      size: 7.5,
      font: fHelv,
      color: rgb(0.4, 0.45, 0.5)
    });

    page.drawText(`Worksheet #${pageData.page} (Textbook P. ${pageData.tbPage}) | Score: _____ / 10 | Sign: ________`, {
      x: width - margin - 260,
      y: 7,
      size: 7.5,
      font: fBold,
      color: rgb(0.2, 0.25, 0.3)
    });
  }

  // Iterate over all 16 pages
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

    // 3. Render into standalone Student Worksheet doc (16 pages)
    renderWorksheetPage(studentDoc, pageData, width, height, false, {
      fHelv: sFontHelv,
      fBold: sFontBold,
      fOblique: sFontOblique
    });

    // 4. Render into standalone Teacher Key doc (16 pages)
    renderWorksheetPage(teacherDoc, pageData, width, height, true, {
      fHelv: tFontHelv,
      fBold: tFontBold,
      fOblique: tFontOblique
    });
  }

  console.log('Saving generated PDF files...');

  const interleavedBytes = await interleavedDoc.save();
  const studentBytes = await studentDoc.save();
  const teacherBytes = await teacherDoc.save();

  // Targets in ncert.nextsem.online/public
  fs.writeFileSync('public/class7_science_ch10_workbook.pdf', interleavedBytes);
  fs.writeFileSync('public/class7_science_ch10_worksheet.pdf', studentBytes);
  fs.writeFileSync('public/class7_science_ch10_teacher_reference.pdf', teacherBytes);

  // Targets in worksheet.nextsem.online
  const wsMathDir = 'c:/Users/Manoj/nextsemorg/worksheet.nextsem.online/worksheets/class-07/science';
  if (!fs.existsSync(wsMathDir)) fs.mkdirSync(wsMathDir, { recursive: true });

  fs.writeFileSync(path.join(wsMathDir, 'class7_science_ch10_workbook.pdf'), interleavedBytes);
  fs.writeFileSync(path.join(wsMathDir, 'class7_science_ch10_worksheet.pdf'), studentBytes);
  fs.writeFileSync(path.join(wsMathDir, 'class7_science_ch10_teacher_reference.pdf'), teacherBytes);

  // Also in NextSemNotesApp/public
  const notesPubDir = 'c:/Users/Manoj/nextsemorg/NextSemNotesApp/public';
  fs.writeFileSync(path.join(notesPubDir, 'class7_science_ch10_workbook.pdf'), interleavedBytes);
  fs.writeFileSync(path.join(notesPubDir, 'class7_science_ch10_worksheet.pdf'), studentBytes);
  fs.writeFileSync(path.join(notesPubDir, 'class7_science_ch10_teacher_reference.pdf'), teacherBytes);

  console.log(`SUCCESS!
  - 32-Page In-Situ Interleaved Workbook: class7_science_ch10_workbook.pdf (${interleavedBytes.length} bytes)
  - 16-Page Student Worksheet: class7_science_ch10_worksheet.pdf (${studentBytes.length} bytes)
  - 16-Page Teacher Solutions Key: class7_science_ch10_teacher_reference.pdf (${teacherBytes.length} bytes)`);
}

buildInterleavedPdf().catch(err => {
  console.error('Error generating interleaved PDF:', err);
});
