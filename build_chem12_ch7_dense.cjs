const fs = require('fs');
const path = require('path');
const { PDFDocument, rgb, StandardFonts } = require('pdf-lib');

async function buildChem12Ch7DenseInterleavedPdf() {
  console.log('Building Dense, Zero-Waste Class 12 Chemistry Unit 7 Interleaved Workbook...');

  const origPdfPath = path.resolve('public/pdf/Class 12/12th chemistry II/lech202.pdf');
  const origPdfBytes = fs.readFileSync(origPdfPath);
  const srcDoc = await PDFDocument.load(origPdfBytes);
  const pageCount = srcDoc.getPageCount();

  const schemaPath = path.resolve('src/data/class12_chemistry_ch7_34pages_workbook.json');
  const workbookData = JSON.parse(fs.readFileSync(schemaPath, 'utf8'));

  const interleavedDoc = await PDFDocument.create();
  const studentDoc = await PDFDocument.create();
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

  function renderDenseWorksheet(doc, pageData, width, height, isTeacher = false, fonts) {
    const { fHelv, fBold, fOblique } = fonts;
    const page = doc.addPage([width, height]);
    const margin = 28;
    const printableWidth = width - (margin * 2);

    // 1. TOP HEADER BANNER (Height: 52, Two-line layout with zero badge collision)
    page.drawRectangle({
      x: 0,
      y: height - 52,
      width: width,
      height: 52,
      color: isTeacher ? rgb(0.06, 0.25, 0.20) : rgb(0.04, 0.18, 0.15)
    });

    // Badge Right (Positioned at top right with absolute clearance)
    const badgeText = isTeacher
      ? `TEACHER KEY - SHEET ${pageData.page} / 34`
      : `STUDENT WORKSHEET - SHEET ${pageData.page} / 34`;
    const badgeW = fBold.widthOfTextAtSize(badgeText, 7.8) + 16;
    const badgeX = width - margin - badgeW;

    page.drawRectangle({
      x: badgeX,
      y: height - 26,
      width: badgeW,
      height: 18,
      color: isTeacher ? rgb(0.85, 0.20, 0.20) : rgb(0.12, 0.55, 0.42),
      borderRadius: 3
    });
    page.drawText(badgeText, {
      x: badgeX + 8,
      y: height - 21.5,
      size: 7.8,
      font: fBold,
      color: rgb(1, 1, 1)
    });

    // Left Title Row: Brand + Subject (Truncated or sized to never touch badgeX)
    page.drawText('NEXTSEM STUDYGUIDE', {
      x: margin,
      y: height - 21.5,
      size: 11,
      font: fBold,
      color: rgb(1, 1, 1)
    });

    page.drawText('| CLASS 12 CHEMISTRY: ALCOHOLS, PHENOLS & ETHERS', {
      x: margin + 138,
      y: height - 21,
      size: 7.8,
      font: fBold,
      color: rgb(0.85, 0.95, 0.90)
    });

    // Sub-banner line (Clean non-colliding)
    page.drawText(`CBSE 2026 Core Board Syllabus | Facing NCERT Textbook Page ${322 + pageData.page}`, {
      x: margin,
      y: height - 41,
      size: 7.8,
      font: fOblique,
      color: rgb(0.70, 0.88, 0.80)
    });

    page.drawText('NextSem Educational Triad: Books + Worksheets + Notes', {
      x: width - margin - 220,
      y: height - 41,
      size: 7.8,
      font: fHelv,
      color: rgb(0.75, 0.90, 0.85)
    });

    let curY = height - 60;

    // 2. Student Info Strip
    page.drawRectangle({
      x: margin,
      y: curY - 18,
      width: printableWidth,
      height: 18,
      color: rgb(0.96, 0.98, 0.97),
      borderColor: rgb(0.80, 0.88, 0.84),
      borderWidth: 0.8
    });

    const infoText = isTeacher
      ? 'Verified Model Answers & Marking Scheme | Aligned with CBSE Board Official Evaluation'
      : 'Student Name: _____________________________________   Roll No: ____________   Date: ____________   Score: ______ / 15';
    page.drawText(infoText, {
      x: margin + 8,
      y: curY - 13,
      size: 7.8,
      font: isTeacher ? fBold : fHelv,
      color: isTeacher ? rgb(0.65, 0.15, 0.15) : rgb(0.20, 0.32, 0.26)
    });

    curY -= 26;

    // 3. Topic Focus Box (Dynamic height based on title and summary wrapping)
    const topicTitle = `SHEET ${pageData.page}: ${cleanString(pageData.titleEn).toUpperCase()}`;
    const topicTitleLines = wrapText(topicTitle, printableWidth - 16, 8.8, fBold);
    const summLines = wrapText(pageData.summaryEn, printableWidth - 16, 7.5, fHelv);
    const boxPadTop = 6;
    const boxPadBot = 6;
    const topicBoxH = boxPadTop + (topicTitleLines.length * 11) + (summLines.length > 0 ? (summLines.slice(0, 2).length * 9.5) + 4 : 0) + boxPadBot;

    page.drawRectangle({
      x: margin,
      y: curY - topicBoxH,
      width: printableWidth,
      height: topicBoxH,
      color: rgb(0.92, 0.96, 0.94),
      borderColor: rgb(0.18, 0.58, 0.44),
      borderWidth: 1.2
    });

    let boxTextY = curY - boxPadTop - 8;
    for (const tLine of topicTitleLines) {
      page.drawText(tLine, {
        x: margin + 8,
        y: boxTextY,
        size: 8.8,
        font: fBold,
        color: rgb(0.06, 0.35, 0.25)
      });
      boxTextY -= 11;
    }

    boxTextY -= 1;
    for (let s = 0; s < Math.min(summLines.length, 2); s++) {
      page.drawText(summLines[s], {
        x: margin + 8,
        y: boxTextY,
        size: 7.5,
        font: fHelv,
        color: rgb(0.18, 0.25, 0.22)
      });
      boxTextY -= 9.5;
    }

    curY -= (topicBoxH + 12);

    // 4. Section 1: Key Chemical Concepts & Formulas (2 Compact Boxes)
    page.drawText('SECTION 1: KEY CHEMICAL CONCEPTS & FORMULA HIGHLIGHTS', {
      x: margin,
      y: curY,
      size: 8,
      font: fBold,
      color: rgb(0.10, 0.45, 0.35)
    });
    curY -= 12;

    const concepts = pageData.keyConcepts || [];
    for (let cIdx = 0; cIdx < Math.min(concepts.length, 2); cIdx++) {
      const c = concepts[cIdx];
      const defLines = wrapText(c.defEn, printableWidth - 20, 7.2, fHelv);
      const cBoxH = 16 + (Math.min(defLines.length, 2) * 9.5);
      curY -= cBoxH;

      page.drawRectangle({
        x: margin,
        y: curY,
        width: printableWidth,
        height: cBoxH,
        color: rgb(0.98, 0.99, 0.98),
        borderColor: rgb(0.84, 0.90, 0.86),
        borderWidth: 0.8
      });
      page.drawRectangle({
        x: margin,
        y: curY,
        width: 3,
        height: cBoxH,
        color: rgb(0.15, 0.60, 0.45)
      });

      page.drawText(`* ${cleanString(c.term)}:`, {
        x: margin + 8,
        y: curY + cBoxH - 10,
        size: 7.8,
        font: fBold,
        color: rgb(0.08, 0.28, 0.20)
      });

      let defY = curY + cBoxH - 20;
      for (let dl = 0; dl < Math.min(defLines.length, 2); dl++) {
        page.drawText(defLines[dl], {
          x: margin + 8,
          y: defY,
          size: 7.2,
          font: fHelv,
          color: rgb(0.25, 0.32, 0.28)
        });
        defY -= 9.5;
      }
      curY -= 6;
    }

    curY -= 8;

    // 5. Section 2: Board Practice Questions (DENSE, NO EMPTY SPACE, HINTS ON ALL)
    page.drawText('SECTION 2: BOARD COMPETENCY QUESTIONS & STEP-BY-STEP PRACTICE (WITH HINTS)', {
      x: margin,
      y: curY,
      size: 8,
      font: fBold,
      color: rgb(0.10, 0.45, 0.35)
    });
    curY -= 12;

    // Detailed topic-tailored questions with Hints & Ruled Lines
    const questions = [
      {
        no: 'Q1 (CBSE Board MCQ)',
        marks: '[3 Marks]',
        text: pageData.questions[0]?.qEn || 'Identify the primary organic compound according to IUPAC classification.',
        hint: 'Hint: Examine the hybridization of alpha-carbon and number of attached alkyl groups (1 deg, 2 deg, or 3 deg).',
        options: pageData.questions[0]?.optionsEn || ['Option A', 'Option B', 'Option C', 'Option D'],
        correct: pageData.questions[0]?.answer || 0,
        solution: pageData.questions[0]?.explanationEn || 'Follows standard IUPAC positional priority rules.'
      },
      {
        no: 'Q2 (Fill in the Blank & Structural Logic)',
        marks: '[3 Marks]',
        text: pageData.questions[1]?.qEn || 'The primary reaction intermediate in acid-catalyzed hydration is ________.',
        hint: pageData.questions[1]?.hintEn || 'Hint: Refer to Markovnikov carbocation stability order (3 deg > 2 deg > 1 deg).',
        answer: pageData.questions[1]?.answer || 'Specific Intermediate'
      },
      {
        no: 'Q3 (Analytical / Reaction Mechanism)',
        marks: '[4 Marks]',
        text: pageData.questions[2]?.qEn || 'Explain the chemical logic or reaction mechanism for this transformation.',
        hint: 'Hint: Involves resonance stabilization, electronic displacement (+I / -I, +R / -R), or steric strain factors.',
        solution: pageData.questions[2]?.modelAnswerEn || 'Carbocation / phenoxide resonance intermediate leads to the major thermodynamically stable product.'
      },
      {
        no: 'Q4 (Board Exam High-Order Thinking - HOTS)',
        marks: '[5 Marks]',
        text: `How would you experimentally distinguish this compound from its positional isomers? Give chemical test and observations.`,
        hint: 'Hint: Apply Lucas Reagent (anhydrous ZnCl2 + conc. HCl), Ferric Chloride (FeCl3) test, or Iodoform test.',
        solution: 'Tertiary alcohols produce immediate cloudiness with Lucas reagent at room temperature; secondary alcohols take 5 minutes; primary alcohols do not react without heating.'
      }
    ];

    for (let qIdx = 0; qIdx < questions.length; qIdx++) {
      const q = questions[qIdx];
      if (curY < 55) break;

      // 1. Question Title (wrap if long)
      const qTitleText = `${q.no}: ${cleanString(q.text)}`;
      const titleLines = wrapText(qTitleText, printableWidth - 8, 8, fBold);
      for (const tLine of titleLines) {
        page.drawText(tLine, {
          x: margin,
          y: curY,
          size: 8,
          font: fBold,
          color: rgb(0.10, 0.15, 0.12)
        });
        curY -= 11;
      }
      curY -= 2;

      // 2. Hint Box (Properly wrapped and sized so text never collides!)
      const hintText = `>> ${cleanString(q.hint)}`;
      const hintLines = wrapText(hintText, printableWidth - 14, 7.2, fBold);
      const hintBoxH = (hintLines.length * 10) + 6;

      page.drawRectangle({
        x: margin,
        y: curY - hintBoxH,
        width: printableWidth,
        height: hintBoxH,
        color: rgb(0.94, 0.98, 0.95),
        borderColor: rgb(0.70, 0.88, 0.78),
        borderWidth: 0.6
      });

      for (let hl = 0; hl < hintLines.length; hl++) {
        page.drawText(hintLines[hl], {
          x: margin + 6,
          y: curY - 10 - (hl * 10),
          size: 7.2,
          font: fBold,
          color: rgb(0.08, 0.45, 0.22)
        });
      }
      curY -= (hintBoxH + 6);

      // 3. Question Options / Solutions / Ruled lines
      if (q.options) {
        // Render MCQ options in 2 columns
        const colW = printableWidth / 2;
        const totalRows = Math.ceil(q.options.length / 2);
        for (let optIdx = 0; optIdx < q.options.length; optIdx++) {
          const col = optIdx % 2;
          const row = Math.floor(optIdx / 2);
          const optLetter = String.fromCharCode(65 + optIdx);
          const isCorrect = isTeacher && (q.correct === optIdx);
          const xPos = margin + (col * colW);
          const yPos = curY - (row * 13);

          if (isCorrect) {
            page.drawRectangle({
              x: xPos,
              y: yPos - 2,
              width: colW - 8,
              height: 12,
              color: rgb(0.85, 0.95, 0.90)
            });
          }

          page.drawText(`(${optLetter}) ${cleanString(q.options[optIdx])} ${isCorrect ? ' [CORRECT]' : ''}`, {
            x: xPos + 4,
            y: yPos,
            size: 7.2,
            font: isCorrect ? fBold : fHelv,
            color: isCorrect ? rgb(0.06, 0.45, 0.25) : rgb(0.20, 0.28, 0.25)
          });
        }
        curY -= (totalRows * 13) + 4;

        if (isTeacher) {
          const solLines = wrapText(`Solution: ${cleanString(q.solution)}`, printableWidth - 12, 7.2, fOblique);
          for (let sl = 0; sl < solLines.length; sl++) {
            page.drawText(solLines[sl], {
              x: margin + 4,
              y: curY - (sl * 9.5),
              size: 7.2,
              font: fOblique,
              color: rgb(0.12, 0.42, 0.32)
            });
          }
          curY -= (solLines.length * 9.5) + 6;
        } else {
          curY -= 4;
        }
      } else if (q.answer) {
        if (isTeacher) {
          page.drawRectangle({
            x: margin,
            y: curY - 14,
            width: printableWidth,
            height: 14,
            color: rgb(0.85, 0.95, 0.90),
            borderColor: rgb(0.65, 0.85, 0.75),
            borderWidth: 0.8
          });
          page.drawText(`ANSWER: ${cleanString(q.answer)}`, {
            x: margin + 6,
            y: curY - 10,
            size: 7.5,
            font: fBold,
            color: rgb(0.06, 0.45, 0.25)
          });
          curY -= 20;
        } else {
          // 2 Ruled working lines
          for (let l = 0; l < 2; l++) {
            page.drawLine({
              start: { x: margin, y: curY },
              end: { x: width - margin, y: curY },
              thickness: 0.5,
              color: rgb(0.70, 0.78, 0.74)
            });
            curY -= 11;
          }
          curY -= 4;
        }
      } else {
        if (isTeacher) {
          const ansLines = wrapText(`Model Solution: ${cleanString(q.solution)}`, printableWidth - 14, 7.2, fHelv);
          const ansBoxH = (ansLines.length * 10) + 6;
          page.drawRectangle({
            x: margin,
            y: curY - ansBoxH,
            width: printableWidth,
            height: ansBoxH,
            color: rgb(0.92, 0.97, 0.94),
            borderColor: rgb(0.65, 0.85, 0.75),
            borderWidth: 0.8
          });

          for (let l = 0; l < ansLines.length; l++) {
            page.drawText(ansLines[l], {
              x: margin + 6,
              y: curY - 10 - (l * 10),
              size: 7.2,
              font: fHelv,
              color: rgb(0.08, 0.35, 0.22)
            });
          }
          curY -= (ansBoxH + 8);
        } else {
          // 4-5 Ruled working lines to fill the space cleanly
          const lineCount = (qIdx === 3) ? 5 : 4;
          for (let l = 0; l < lineCount; l++) {
            page.drawLine({
              start: { x: margin, y: curY },
              end: { x: width - margin, y: curY },
              thickness: 0.5,
              color: rgb(0.70, 0.78, 0.74)
            });
            curY -= 11;
          }
          curY -= 4;
        }
      }
      curY -= 4;
    }

    // 6. FOOTER STRIP
    page.drawRectangle({
      x: 0,
      y: 0,
      width: width,
      height: 20,
      color: rgb(0.94, 0.96, 0.95)
    });

    page.drawText('NextSem Educational Ecosystem | Free Digital Access for All Students | No-Waste Dense Layout', {
      x: margin,
      y: 6.5,
      size: 7,
      font: fOblique,
      color: rgb(0.35, 0.42, 0.38)
    });

    const pageTag = `Page ${pageData.page} of 34`;
    const tagW = fBold.widthOfTextAtSize(pageTag, 7);
    page.drawText(pageTag, {
      x: width - margin - tagW,
      y: 6.5,
      size: 7,
      font: fBold,
      color: rgb(0.12, 0.45, 0.32)
    });
  }

  // Iterate over all 34 pages
  for (let i = 0; i < pageCount; i++) {
    const pageIndex = i;
    const pageNum = i + 1;
    const pageData = workbookData[i];

    const [copiedPage] = await interleavedDoc.copyPages(srcDoc, [pageIndex]);
    const { width, height } = copiedPage.getSize();
    interleavedDoc.addPage(copiedPage);

    renderDenseWorksheet(interleavedDoc, pageData, width, height, false, {
      fHelv: fontHelvetica,
      fBold: fontBold,
      fOblique: fontOblique
    });

    renderDenseWorksheet(studentDoc, pageData, width, height, false, {
      fHelv: sFontHelv,
      fBold: sFontBold,
      fOblique: sFontOblique
    });

    renderDenseWorksheet(teacherDoc, pageData, width, height, true, {
      fHelv: tFontHelv,
      fBold: tFontBold,
      fOblique: tFontOblique
    });
  }

  console.log('Saving all dense Chemistry Unit 7 PDF files...');

  const interleavedBytes = await interleavedDoc.save();
  const studentBytes = await studentDoc.save();
  const teacherBytes = await teacherDoc.save();

  // Targets in ncert.nextsem.online/public
  fs.writeFileSync('public/class12_chemistry_ch7_workbook.pdf', interleavedBytes);
  fs.writeFileSync('public/class12_chemistry_ch7_worksheet.pdf', studentBytes);
  fs.writeFileSync('public/class12_chemistry_ch7_teacher_reference.pdf', teacherBytes);

  // Targets in worksheet.nextsem.online
  const wsChemDir = 'c:/Users/Manoj/nextsemorg/worksheet.nextsem.online/worksheets/class-12/chemistry';
  if (fs.existsSync(wsChemDir)) {
    fs.writeFileSync(path.join(wsChemDir, 'class12_chemistry_ch7_workbook.pdf'), interleavedBytes);
    fs.writeFileSync(path.join(wsChemDir, 'class12_chemistry_ch7_worksheet.pdf'), studentBytes);
    fs.writeFileSync(path.join(wsChemDir, 'class12_chemistry_ch7_teacher_reference.pdf'), teacherBytes);
  }

  console.log(`SUCCESSFULLY COMPILED DENSE CHEMISTRY UNIT 7:
  - 68-Page Interleaved: class12_chemistry_ch7_workbook.pdf (${interleavedBytes.length} bytes)
  - 34-Page Student Worksheet: class12_chemistry_ch7_worksheet.pdf (${studentBytes.length} bytes)
  - 34-Page Teacher Key: class12_chemistry_ch7_teacher_reference.pdf (${teacherBytes.length} bytes)`);
}

buildChem12Ch7DenseInterleavedPdf().catch(err => {
  console.error('Error rebuilding dense Chemistry Ch 7:', err);
});
