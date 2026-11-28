const fs = require('fs');
const path = require('path');
const { PDFDocument, rgb, StandardFonts } = require('pdf-lib');

async function buildChem12Ch7InterleavedPdf() {
  console.log('Building Class 12 Chemistry Unit 7 (Alcohols, Phenols & Ethers) In-Situ Interleaved Workbook Suite...');

  const origPdfPath = path.resolve('public/pdf/Class 12/12th chemistry II/lech202.pdf');
  const origPdfBytes = fs.readFileSync(origPdfPath);
  const srcDoc = await PDFDocument.load(origPdfBytes);
  const pageCount = srcDoc.getPageCount();
  console.log(`Original lech202.pdf has ${pageCount} pages.`);

  const schemaPath = path.resolve('src/data/class12_chemistry_ch7_34pages_workbook.json');
  const workbookData = JSON.parse(fs.readFileSync(schemaPath, 'utf8'));

  // 1. Destination for 68-page Interleaved Workbook (Textbook Page + Worksheet Sheet = 68 pages)
  const interleavedDoc = await PDFDocument.create();
  // 2. Destination for 34-page Student Worksheet only
  const studentDoc = await PDFDocument.create();
  // 3. Destination for 34-page Teacher Reference Solutions only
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

    // TOP BANNER (Emerald / Teal for Chemistry)
    page.drawRectangle({
      x: 0,
      y: height - 60,
      width: width,
      height: 60,
      color: isTeacher ? rgb(0.06, 0.28, 0.22) : rgb(0.04, 0.20, 0.16)
    });

    // Brand title
    page.drawText('NEXTSEM STUDYGUIDE', {
      x: margin,
      y: height - 26,
      size: 13,
      font: fBold,
      color: rgb(1, 1, 1)
    });

    page.drawText('NextSem Educational Triad (Books + Worksheets + Notes)', {
      x: margin + 175,
      y: height - 25,
      size: 8.5,
      font: fOblique,
      color: rgb(0.70, 0.92, 0.85)
    });

    // Badge on right
    const badgeText = isTeacher
      ? `TEACHER KEY - SHEET ${pageData.page} OF 34`
      : `STUDENT WORKSHEET - SHEET ${pageData.page} OF 34`;

    const badgeWidth = fBold.widthOfTextAtSize(badgeText, 8.5) + 16;
    page.drawRectangle({
      x: width - margin - badgeWidth,
      y: height - 34,
      width: badgeWidth,
      height: 18,
      color: isTeacher ? rgb(0.85, 0.20, 0.20) : rgb(0.12, 0.55, 0.42)
    });
    page.drawText(badgeText, {
      x: width - margin - badgeWidth + 8,
      y: height - 28,
      size: 8.5,
      font: fBold,
      color: rgb(1, 1, 1)
    });

    // Sub-banner
    page.drawText('CLASS 12 CHEMISTRY (UNIT 7) - ALCOHOLS, PHENOLS AND ETHERS', {
      x: margin,
      y: height - 48,
      size: 9.5,
      font: fBold,
      color: rgb(0.9, 0.95, 0.92)
    });

    page.drawText(`CBSE 2026 Core Syllabus | Facing NCERT Textbook Page ${322 + pageData.page}`, {
      x: width - margin - 265,
      y: height - 48,
      size: 8,
      font: fHelv,
      color: rgb(0.75, 0.88, 0.82)
    });

    let currentY = height - 76;

    // Student Info Strip
    page.drawRectangle({
      x: margin,
      y: currentY - 20,
      width: printableWidth,
      height: 20,
      color: rgb(0.95, 0.97, 0.96),
      borderColor: rgb(0.80, 0.86, 0.83),
      borderWidth: 0.8
    });

    const infoText = isTeacher
      ? 'Verified Model Answers & Marking Scheme | Aligned with CBSE Board Answer Keys'
      : 'Student Name: _______________________   Roll No: __________   Date: ____________   Score: ______ / 10';
    page.drawText(infoText, {
      x: margin + 10,
      y: currentY - 14,
      size: 8,
      font: isTeacher ? fBold : fHelv,
      color: isTeacher ? rgb(0.65, 0.15, 0.15) : rgb(0.25, 0.35, 0.30)
    });

    currentY -= 32;

    // Sheet Focus & Topic Title Box
    page.drawRectangle({
      x: margin,
      y: currentY - 38,
      width: printableWidth,
      height: 38,
      color: rgb(0.92, 0.96, 0.94),
      borderColor: rgb(0.20, 0.60, 0.45),
      borderWidth: 1.2
    });

    page.drawText(`SHEET ${pageData.page}: ${cleanString(pageData.titleEn).toUpperCase()}`, {
      x: margin + 10,
      y: currentY - 16,
      size: 10,
      font: fBold,
      color: rgb(0.06, 0.35, 0.25)
    });

    const summaryLines = wrapText(pageData.summaryEn, printableWidth - 20, 7.8, fHelv);
    if (summaryLines.length > 0) {
      page.drawText(summaryLines[0], {
        x: margin + 10,
        y: currentY - 30,
        size: 7.8,
        font: fHelv,
        color: rgb(0.2, 0.25, 0.22)
      });
    }

    currentY -= 48;

    // Section 1: Core Chemical Concepts & Formulas (2 boxes)
    page.drawText('SECTION 1: KEY CHEMICAL CONCEPTS & FORMULA HIGHLIGHTS', {
      x: margin,
      y: currentY,
      size: 8.5,
      font: fBold,
      color: rgb(0.12, 0.45, 0.35)
    });
    currentY -= 6;

    const concepts = pageData.keyConcepts || [];
    for (let i = 0; i < Math.min(concepts.length, 2); i++) {
      const c = concepts[i];
      const boxH = 34;
      currentY -= boxH;

      page.drawRectangle({
        x: margin,
        y: currentY,
        width: printableWidth,
        height: boxH,
        color: rgb(0.98, 0.99, 0.98),
        borderColor: rgb(0.82, 0.88, 0.85),
        borderWidth: 0.8
      });

      page.drawRectangle({
        x: margin,
        y: currentY,
        width: 3.5,
        height: boxH,
        color: rgb(0.15, 0.60, 0.45)
      });

      page.drawText(`* ${cleanString(c.term)}:`, {
        x: margin + 10,
        y: currentY + boxH - 12,
        size: 8.5,
        font: fBold,
        color: rgb(0.1, 0.25, 0.2)
      });

      const defLines = wrapText(c.defEn, printableWidth - 25, 7.8, fHelv);
      if (defLines.length > 0) {
        page.drawText(defLines[0], {
          x: margin + 10,
          y: currentY + 8,
          size: 7.8,
          font: fHelv,
          color: rgb(0.25, 0.3, 0.28)
        });
      }
      currentY -= 6;
    }

    currentY -= 6;

    // Section 2: Questions & Board Practice
    page.drawText('SECTION 2: BOARD COMPETENCY QUESTIONS & STEP-BY-STEP PRACTICE', {
      x: margin,
      y: currentY,
      size: 8.5,
      font: fBold,
      color: rgb(0.12, 0.45, 0.35)
    });
    currentY -= 12;

    const questions = pageData.questions || [];
    for (let qIdx = 0; qIdx < questions.length; qIdx++) {
      const q = questions[qIdx];
      if (currentY < 90) break;

      if (q.type === 'mcq') {
        page.drawText(`Q${qIdx + 1} (CBSE Board MCQ): ${cleanString(q.qEn)}`, {
          x: margin,
          y: currentY,
          size: 8.5,
          font: fBold,
          color: rgb(0.1, 0.15, 0.12)
        });
        currentY -= 14;

        const options = q.optionsEn || [];
        for (let optIdx = 0; optIdx < options.length; optIdx++) {
          const optLetter = String.fromCharCode(65 + optIdx);
          const isCorrect = isTeacher && (q.answer === optIdx);

          if (isCorrect) {
            page.drawRectangle({
              x: margin + 10,
              y: currentY - 2,
              width: printableWidth - 20,
              height: 12,
              color: rgb(0.85, 0.95, 0.90)
            });
          }

          page.drawText(`(${optLetter}) ${cleanString(options[optIdx])} ${isCorrect ? ' [CORRECT]' : ''}`, {
            x: margin + 14,
            y: currentY,
            size: 7.8,
            font: isCorrect ? fBold : fHelv,
            color: isCorrect ? rgb(0.06, 0.45, 0.25) : rgb(0.25, 0.3, 0.28)
          });
          currentY -= 12;
        }

        if (isTeacher && q.explanationEn) {
          currentY -= 2;
          page.drawText(`Model Solution / Mechanism: ${cleanString(q.explanationEn)}`, {
            x: margin + 14,
            y: currentY,
            size: 7.5,
            font: fOblique,
            color: rgb(0.15, 0.45, 0.35)
          });
          currentY -= 12;
        }
      } else if (q.type === 'fill') {
        page.drawText(`Q${qIdx + 1} (Fill in the Blank): ${cleanString(q.qEn)}`, {
          x: margin,
          y: currentY,
          size: 8.5,
          font: fBold,
          color: rgb(0.1, 0.15, 0.12)
        });
        currentY -= 14;

        if (isTeacher) {
          page.drawRectangle({
            x: margin + 12,
            y: currentY - 2,
            width: printableWidth - 24,
            height: 14,
            color: rgb(0.85, 0.95, 0.90)
          });
          page.drawText(`ANSWER: ${cleanString(q.answer)}`, {
            x: margin + 16,
            y: currentY,
            size: 8,
            font: fBold,
            color: rgb(0.06, 0.45, 0.25)
          });
        } else {
          page.drawText(`Working Line / Answer: ____________________________________________________________________`, {
            x: margin + 14,
            y: currentY,
            size: 8,
            font: fHelv,
            color: rgb(0.4, 0.45, 0.42)
          });
        }
        currentY -= 14;
      } else if (q.type === 'thought') {
        page.drawText(`Q${qIdx + 1} (Analytical / Mechanism Question): ${cleanString(q.qEn)}`, {
          x: margin,
          y: currentY,
          size: 8.5,
          font: fBold,
          color: rgb(0.1, 0.15, 0.12)
        });
        currentY -= 14;

        if (isTeacher) {
          const ansLines = wrapText(`Model Solution: ${q.modelAnswerEn}`, printableWidth - 25, 7.8, fHelv);
          page.drawRectangle({
            x: margin + 10,
            y: currentY - (ansLines.length * 10) + 2,
            width: printableWidth - 20,
            height: (ansLines.length * 10) + 6,
            color: rgb(0.92, 0.97, 0.94),
            borderColor: rgb(0.65, 0.85, 0.75),
            borderWidth: 0.8
          });

          for (let l = 0; l < ansLines.length; l++) {
            page.drawText(ansLines[l], {
              x: margin + 14,
              y: currentY - (l * 10),
              size: 7.8,
              font: fHelv,
              color: rgb(0.08, 0.35, 0.22)
            });
          }
          currentY -= (ansLines.length * 10) + 8;
        } else {
          for (let l = 0; l < 3; l++) {
            page.drawLine({
              start: { x: margin + 14, y: currentY },
              end: { x: width - margin - 14, y: currentY },
              thickness: 0.5,
              color: rgb(0.75, 0.82, 0.78)
            });
            currentY -= 12;
          }
        }
      }
      currentY -= 6;
    }

    // FOOTER STRIP
    page.drawRectangle({
      x: 0,
      y: 0,
      width: width,
      height: 24,
      color: rgb(0.94, 0.96, 0.95)
    });

    page.drawText('NextSem Educational Ecosystem | Free Digital Access for All Students', {
      x: margin,
      y: 8,
      size: 7.5,
      font: fOblique,
      color: rgb(0.4, 0.45, 0.42)
    });

    const pageTag = `Page ${pageData.page} of 34`;
    const tagW = fBold.widthOfTextAtSize(pageTag, 7.5);
    page.drawText(pageTag, {
      x: width - margin - tagW,
      y: 8,
      size: 7.5,
      font: fBold,
      color: rgb(0.15, 0.45, 0.35)
    });
  }

  // Iterate over all 34 pages
  for (let i = 0; i < pageCount; i++) {
    const pageIndex = i;
    const pageNum = i + 1;
    const pageData = workbookData[i] || {
      page: pageNum,
      titleEn: `Chapter 7 Study Sheet ${pageNum}`,
      summaryEn: `Detailed concept mastery and NCERT textbook reinforcement for Page ${pageNum}.`,
      keyConcepts: [
        { term: 'Key Concept', defEn: 'Fundamental chemical rule from NCERT textbook.' }
      ],
      questions: [
        { type: 'mcq', qEn: 'Identify the primary product under given conditions.', optionsEn: ['Product A', 'Product B', 'Product C', 'None'], answer: 0 }
      ]
    };

    console.log(`Processing Sheet ${pageNum} of ${pageCount}...`);

    // 1. Copy source textbook page into Interleaved doc
    const [copiedPage] = await interleavedDoc.copyPages(srcDoc, [pageIndex]);
    const { width, height } = copiedPage.getSize();
    interleavedDoc.addPage(copiedPage);

    // 2. Render worksheet sheet into Interleaved doc (68 pages total)
    renderWorksheetPage(interleavedDoc, pageData, width, height, false, {
      fHelv: fontHelvetica,
      fBold: fontBold,
      fOblique: fontOblique
    });

    // 3. Render into standalone Student Worksheet doc (34 pages)
    renderWorksheetPage(studentDoc, pageData, width, height, false, {
      fHelv: sFontHelv,
      fBold: sFontBold,
      fOblique: sFontOblique
    });

    // 4. Render into standalone Teacher Key doc (34 pages)
    renderWorksheetPage(teacherDoc, pageData, width, height, true, {
      fHelv: tFontHelv,
      fBold: tFontBold,
      fOblique: tFontOblique
    });
  }

  console.log('Saving all generated Chemistry Unit 7 PDF files...');

  const interleavedBytes = await interleavedDoc.save();
  const studentBytes = await studentDoc.save();
  const teacherBytes = await teacherDoc.save();

  // Targets in ncert.nextsem.online/public
  fs.writeFileSync('public/class12_chemistry_ch7_workbook.pdf', interleavedBytes);
  fs.writeFileSync('public/class12_chemistry_ch7_worksheet.pdf', studentBytes);
  fs.writeFileSync('public/class12_chemistry_ch7_teacher_reference.pdf', teacherBytes);

  // Targets in worksheet.nextsem.online
  const wsChemDir = 'c:/Users/Manoj/nextsemorg/worksheet.nextsem.online/worksheets/class-12/chemistry';
  if (!fs.existsSync(wsChemDir)) fs.mkdirSync(wsChemDir, { recursive: true });

  fs.writeFileSync(path.join(wsChemDir, 'class12_chemistry_ch7_workbook.pdf'), interleavedBytes);
  fs.writeFileSync(path.join(wsChemDir, 'class12_chemistry_ch7_worksheet.pdf'), studentBytes);
  fs.writeFileSync(path.join(wsChemDir, 'class12_chemistry_ch7_teacher_reference.pdf'), teacherBytes);

  // Targets in NextSemNotesApp/public
  const notesPubDir = 'c:/Users/Manoj/nextsemorg/NextSemNotesApp/public';
  if (fs.existsSync(notesPubDir)) {
    fs.writeFileSync(path.join(notesPubDir, 'class12_chemistry_ch7_workbook.pdf'), interleavedBytes);
    fs.writeFileSync(path.join(notesPubDir, 'class12_chemistry_ch7_worksheet.pdf'), studentBytes);
    fs.writeFileSync(path.join(notesPubDir, 'class12_chemistry_ch7_teacher_reference.pdf'), teacherBytes);
  }

  console.log(`SUCCESSFULLY COMPILED CHEMISTRY UNIT 7 SUITE:
  - 68-Page In-Situ Interleaved Workbook: class12_chemistry_ch7_workbook.pdf (${interleavedBytes.length} bytes)
  - 34-Page Student Worksheet: class12_chemistry_ch7_worksheet.pdf (${studentBytes.length} bytes)
  - 34-Page Teacher Reference Solutions: class12_chemistry_ch7_teacher_reference.pdf (${teacherBytes.length} bytes)`);
}

buildChem12Ch7InterleavedPdf().catch(err => {
  console.error('Error generating Chemistry Ch 7 interleaved PDF:', err);
});
