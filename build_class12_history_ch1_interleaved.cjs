const fs = require('fs');
const path = require('path');
const { PDFDocument, rgb, StandardFonts } = require('pdf-lib');

function cleanString(str) {
  if (!str) return '';
  return str.replace(/[^\x20-\x7E\r\n\t]/g, '');
}

async function buildHistoryWorkbook() {
  console.log('Building Class 12 History Ch-1 (Section 3 & 4) In-Situ Interleaved Workbook...');

  const schemaPath = path.join(__dirname, 'src', 'data', 'class12_history_ch1_part4_workbook.json');
  const schema = JSON.parse(fs.readFileSync(schemaPath, 'utf8'));

  const sourcePdfPath = path.join(__dirname, 'public', 'pdf', 'Class 12', '12th Themes in Indian History-III', 'lehs301.pdf');
  const sourcePdfBytes = fs.readFileSync(sourcePdfPath);
  const sourcePdfDoc = await PDFDocument.load(sourcePdfBytes);

  const interleavedDoc = await PDFDocument.create();
  const studentDoc = await PDFDocument.create();
  const teacherDoc = await PDFDocument.create();

  const fontRegular = await interleavedDoc.embedFont(StandardFonts.Helvetica);
  const fontBold = await interleavedDoc.embedFont(StandardFonts.HelveticaBold);
  const fontOblique = await interleavedDoc.embedFont(StandardFonts.HelveticaOblique);

  const studentFontRegular = await studentDoc.embedFont(StandardFonts.Helvetica);
  const studentFontBold = await studentDoc.embedFont(StandardFonts.HelveticaBold);
  const studentFontOblique = await studentDoc.embedFont(StandardFonts.HelveticaOblique);

  const teacherFontRegular = await teacherDoc.embedFont(StandardFonts.Helvetica);
  const teacherFontBold = await teacherDoc.embedFont(StandardFonts.HelveticaBold);
  const teacherFontOblique = await teacherDoc.embedFont(StandardFonts.HelveticaOblique);

  function drawWorksheetPage(doc, fonts, sheet, isTeacher) {
    const page = doc.addPage([595.28, 841.89]); // A4 portrait
    const { width, height } = page.getSize();
    const { fontReg, fontB, fontOb } = fonts;

    const brandDark = rgb(0, 0, 0); // 100% Solid Jet Black for Laser Sharpness // Professional Deep Navy/Slate
    const brandAccent = rgb(0.85, 0.47, 0.03); // Warm Ochre/Gold for History
    const borderGrey = rgb(0, 0, 0); // Solid Black Borders
    const lightBg = rgb(1, 1, 1);

    // Outer framing box
    page.drawRectangle({
      x: 20,
      y: 20,
      width: width - 40,
      height: height - 40,
      borderColor: borderGrey,
      borderWidth: 1.8,
      color: rgb(1, 1, 1),
    });

    // 1. Header Banner
    page.drawRectangle({
      x: 20,
      y: height - 75,
      width: width - 40,
      height: 55,
      color: lightBg,
      borderColor: borderGrey,
      borderWidth: 1.5,
    });

    // Brand Logo Pill
    page.drawRectangle({
      x: 28,
      y: height - 68,
      width: 24,
      height: 24,
      color: brandDark,
      borderRadius: 4,
    });
    page.drawText('NS', {
      x: 32,
      y: height - 60,
      size: 11,
      font: fontB,
      color: rgb(1, 1, 1),
    });

    page.drawText('NEXTSEM STUDYGUIDE', {
      x: 58,
      y: height - 50,
      size: 11,
      font: fontB,
      color: brandDark,
    });
    page.drawText('Built by Er. Manoj Kumar  CBSE Class 12 History In-Situ Suite', {
      x: 58,
      y: height - 62,
      size: 7.5,
      font: fontReg,
      color: rgb(0.35, 0.4, 0.45),
    });

    // Header Right Badge
    const badgeText = isTeacher
      ? cleanString(`TEACHER SOLUTIONS KEY  SHEET ${sheet.sheetNumber} OF ${schema.sheets.length}`)
      : cleanString(`STUDENT IN-SITU WORKBOOK  SHEET ${sheet.sheetNumber} OF ${schema.sheets.length}`);
    page.drawRectangle({
      x: width - 245,
      y: height - 52,
      width: 220,
      height: 18,
      color: isTeacher ? rgb(0.98, 0.92, 0.85) : rgb(0.9, 0.94, 0.98),
      borderColor: isTeacher ? brandAccent : brandDark,
      borderWidth: 1.5,
      borderRadius: 3,
    });
    page.drawText(badgeText, {
      x: width - 238,
      y: height - 45,
      size: 7.2,
      font: fontB,
      color: isTeacher ? rgb(0.6, 0.25, 0) : brandDark,
    });

    // Subject & Chapter Title Bar
    page.drawText(
      cleanString(`Themes in Indian History - Part III  Theme 10: Colonialism and the Countryside`),
      {
        x: 28,
        y: height - 90,
        size: 9.5,
        font: fontB,
        color: brandDark,
      }
    );

    // Meta details row (Student Name, Roll No, Date, Textbook Page)
    page.drawText(`Student Name: _______________________`, {
      x: 28,
      y: height - 105,
      size: 8,
      font: fontReg,
      color: rgb(0.2, 0.2, 0.2),
    });
    page.drawText(`Roll No: ________`, {
      x: 235,
      y: height - 105,
      size: 8,
      font: fontReg,
      color: rgb(0.2, 0.2, 0.2),
    });
    page.drawText(`Date: _________`, {
      x: 345,
      y: height - 105,
      size: 8,
      font: fontReg,
      color: rgb(0.2, 0.2, 0.2),
    });
    page.drawText(`Textbook Page: ${sheet.textbookPage}`, {
      x: 475,
      y: height - 105,
      size: 8,
      font: fontB,
      color: brandAccent,
    });

    // Section Anchor Bar
    page.drawRectangle({
      x: 25,
      y: height - 128,
      width: width - 50,
      height: 18,
      color: rgb(0.95, 0.96, 0.98),
      borderColor: rgb(0.8, 0.84, 0.88),
      borderWidth: 0.8,
    });
    page.drawText(cleanString(`Section: ${sheet.section}`), {
      x: 32,
      y: height - 122,
      size: 8,
      font: fontB,
      color: brandDark,
    });

    // Target Focus Strip
    page.drawRectangle({
      x: 25,
      y: height - 146,
      width: width - 50,
      height: 15,
      color: rgb(1, 0.98, 0.95),
      borderColor: rgb(0.92, 0.85, 0.78),
      borderWidth: 0.6,
    });
    page.drawText(cleanString(`Core Learning Target (P. ${sheet.textbookPage}): ${sheet.target}`), {
      x: 30,
      y: height - 141,
      size: 7.2,
      font: fontReg,
      color: rgb(0.45, 0.25, 0.05),
    });

    // 2. Render 3 Distinct Questions
    const questions = [sheet.q1, sheet.q2, sheet.q3];
    const qBoxHeights = [190, 215, 205];
    let curY = height - 156;

    for (let qIdx = 0; qIdx < questions.length; qIdx++) {
      const q = questions[qIdx];
      const boxH = qBoxHeights[qIdx];

      // Question container box
      page.drawRectangle({
        x: 25,
        y: curY - boxH,
        width: width - 50,
        height: boxH,
        borderColor: borderGrey,
        borderWidth: 1.5,
        color: rgb(1, 1, 1),
      });

      // Question Header Bar
      page.drawRectangle({
        x: 25,
        y: curY - 18,
        width: width - 50,
        height: 18,
        color: lightBg,
        borderColor: borderGrey,
        borderWidth: 0.8,
      });

      page.drawText(cleanString(q.title), {
        x: 32,
        y: curY - 13,
        size: 8,
        font: fontB,
        color: brandDark,
      });

      page.drawText(cleanString(`[${q.marks}]`), {
        x: width - 75,
        y: curY - 13,
        size: 7.8,
        font: fontB,
        color: brandAccent,
      });

      // Question Text (Wrap into lines)
      const qText = cleanString(q.question);
      const qLines = wrapText(qText, fontB, 8, width - 70);
      let lineY = curY - 30;
      for (const line of qLines) {
        page.drawText(line, {
          x: 32,
          y: lineY,
          size: 8,
          font: fontB,
          color: rgb(0.1, 0.1, 0.1),
        });
        lineY -= 11;
      }

      // Small Hint Box
      page.drawRectangle({
        x: 30,
        y: lineY - 13,
        width: 3,
        height: 14,
        color: brandAccent,
      });
      page.drawText(cleanString(`Hint: ${q.hint}`), {
        x: 36,
        y: lineY - 9,
        size: 7.2,
        font: fontOb,
        color: rgb(0.4, 0.45, 0.5),
      });

      lineY -= 22;

      // Workspace vs Teacher Solutions Key
      if (isTeacher) {
        // Teacher Solution Box
        page.drawRectangle({
          x: 30,
          y: curY - boxH + 8,
          width: width - 60,
          height: lineY - (curY - boxH + 4),
          color: rgb(0.98, 0.97, 0.94),
          borderColor: rgb(0.9, 0.8, 0.7),
          borderWidth: 0.8,
        });

        page.drawText('Official Solution & Model Answer:', {
          x: 36,
          y: lineY - 2,
          size: 7.5,
          font: fontB,
          color: rgb(0.6, 0.25, 0),
        });

        const solText = cleanString(q.solution);
        const solLines = wrapText(solText, fontReg, 7.5, width - 80);
        let solY = lineY - 14;
        for (const sLine of solLines) {
          if (solY > curY - boxH + 12) {
            page.drawText(sLine, {
              x: 36,
              y: solY,
              size: 7.5,
              font: fontReg,
              color: rgb(0.15, 0.15, 0.15),
            });
            solY -= 10;
          }
        }
      } else {
        // Student Working Ruled Lines
        page.drawText('Student Working Space (Key Points & Historical Evidence):', {
          x: 32,
          y: lineY - 2,
          size: 7,
          font: fontOb,
          color: rgb(0.55, 0.6, 0.65),
        });

        let ruleY = lineY - 15;
        while (ruleY > curY - boxH + 12) {
          page.drawLine({
            start: { x: 32, y: ruleY },
            end: { x: width - 32, y: ruleY },
            color: rgb(0.2, 0.2, 0.2), // Dark Crisp Ruled Lines
            thickness: 0.6,
          });
          ruleY -= 13;
        }
      }

      curY -= boxH + 8;
    }

    // 3. Footer Bar
    page.drawLine({
      start: { x: 25, y: 35 },
      end: { x: width - 25, y: 35 },
      color: borderGrey,
      thickness: 1.2,
    });

    page.drawText(
      cleanString(`NextSem Academy  Laser Print Edition  Class 12 History Theme 10`),
      {
        x: 28,
        y: 25,
        size: 7,
        font: fontReg,
        color: rgb(0.4, 0.45, 0.5),
      }
    );

    page.drawText(
      cleanString(`Sheet #${sheet.sheetNumber} (Textbook P. ${sheet.textbookPage})  Score: _____ / 10  Teacher Sign: ________`),
      {
        x: width - 280,
        y: 25,
        size: 7,
        font: fontB,
        color: brandDark,
      }
    );
  }

  function wrapText(text, font, size, maxWidth) {
    const paragraphs = text.split('\n');
    const result = [];
    for (const para of paragraphs) {
      const words = para.split(' ');
      let curLine = '';
      for (const word of words) {
        const testLine = curLine ? `${curLine} ${word}` : word;
        const testWidth = font.widthOfTextAtSize(testLine, size);
        if (testWidth <= maxWidth) {
          curLine = testLine;
        } else {
          if (curLine) result.push(curLine);
          curLine = word;
        }
      }
      if (curLine) result.push(curLine);
    }
    return result;
  }

  // Iterate over each sheet: Pair Textbook Page with Worksheet Sheet
  for (let i = 0; i < schema.sheets.length; i++) {
    const sheet = schema.sheets[i];

    // 1. Interleaved Doc: Add Left Textbook Page (from lehs301.pdf)
    const [embeddedPage] = await interleavedDoc.copyPages(sourcePdfDoc, [sheet.pdfPageIndex]);
    interleavedDoc.addPage(embeddedPage);

    // 2. Interleaved Doc: Add Right Student Worksheet Page
    drawWorksheetPage(
      interleavedDoc,
      { fontReg: fontRegular, fontB: fontBold, fontOb: fontOblique },
      sheet,
      false
    );

    // 3. Standalone Student Worksheet Doc
    drawWorksheetPage(
      studentDoc,
      { fontReg: studentFontRegular, fontB: studentFontBold, fontOb: studentFontOblique },
      sheet,
      false
    );

    // 4. Standalone Teacher Solutions Key Doc
    drawWorksheetPage(
      teacherDoc,
      { fontReg: teacherFontRegular, fontB: teacherFontBold, fontOb: teacherFontOblique },
      sheet,
      true
    );
  }

  console.log('Saving generated Class 12 History PDF files...');
  const outInterleaved = path.join(__dirname, 'public', 'class12_history_ch1_part4_workbook.pdf');
  const outWorksheet = path.join(__dirname, 'public', 'class12_history_ch1_part4_worksheet.pdf');
  const outTeacher = path.join(__dirname, 'public', 'class12_history_ch1_part4_teacher_reference.pdf');

  fs.writeFileSync(outInterleaved, await interleavedDoc.save());
  fs.writeFileSync(outWorksheet, await studentDoc.save());
  fs.writeFileSync(outTeacher, await teacherDoc.save());

  console.log('SUCCESS!');
  console.log(`  - 24-Page In-Situ Interleaved Master Workbook: ${outInterleaved}`);
  console.log(`  - 12-Page Student Worksheet: ${outWorksheet}`);
  console.log(`  - 12-Page Teacher Solutions Key: ${outTeacher}`);
}

buildHistoryWorkbook().catch(console.error);
