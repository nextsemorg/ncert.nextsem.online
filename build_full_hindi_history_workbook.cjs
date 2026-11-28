global.regeneratorRuntime = require('regenerator-runtime');
const fs = require('fs');
const path = require('path');
const fontkit = require('@pdf-lib/fontkit');
const { PDFDocument, rgb } = require('pdf-lib');

async function buildFullHindiWorkbook() {
  console.log('Building 62-Page 100% Pure Hindi Class 12 History Ch-1 In-Situ Interleaved Master Workbook...');

  const schemaPath = path.join(__dirname, 'src', 'data', 'class12_history_ch1_full_31pages_hindi.json');
  const schema = JSON.parse(fs.readFileSync(schemaPath, 'utf8'));

  // Use the Hindi Medium NCERT Textbook: lhhs301.pdf
  const sourcePdfPath = path.join(__dirname, 'public', 'pdf', 'Class 12', '12th Bharatiya Itihas ke kuchh Vishay-III', 'lhhs301.pdf');
  const sourcePdfBytes = fs.readFileSync(sourcePdfPath);
  const sourcePdfDoc = await PDFDocument.load(sourcePdfBytes);
  console.log('Source Hindi Textbook has pages:', sourcePdfDoc.getPageCount());

  const fontBytes = fs.readFileSync(path.join(__dirname, 'public', 'fonts', 'NotoSansDevanagari-Regular.ttf'));

  const interleavedDoc = await PDFDocument.create();
  interleavedDoc.registerFontkit(fontkit);
  const interleavedFont = await interleavedDoc.embedFont(fontBytes);

  const studentDoc = await PDFDocument.create();
  studentDoc.registerFontkit(fontkit);
  const studentFont = await studentDoc.embedFont(fontBytes);

  const teacherDoc = await PDFDocument.create();
  teacherDoc.registerFontkit(fontkit);
  const teacherFont = await teacherDoc.embedFont(fontBytes);

  function wrapText(text, font, size, maxWidth) {
    if (!text) return [];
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

  function drawHindiWorksheetPage(doc, font, sheet, isTeacher) {
    const page = doc.addPage([595.28, 841.89]); // A4 portrait
    const { width, height } = page.getSize();

    const brandDark = rgb(0.12, 0.16, 0.24); // Deep Navy
    const brandAccent = rgb(0.85, 0.47, 0.03); // Warm Ochre
    const borderGrey = rgb(0.75, 0.78, 0.82);
    const lightBg = rgb(0.97, 0.98, 0.99);

    // Outer framing box
    page.drawRectangle({
      x: 20,
      y: 20,
      width: width - 40,
      height: height - 40,
      borderColor: borderGrey,
      borderWidth: 1.2,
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
      borderWidth: 1,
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
      font: font,
      color: rgb(1, 1, 1),
    });

    page.drawText('नेक्स्टसेम स्टडीगाइड — NEXTSEM STUDYGUIDE', {
      x: 58,
      y: height - 50,
      size: 10,
      font: font,
      color: brandDark,
    });
    page.drawText('निर्माता: इंजी. मनोज कुमार | सीबीएसई कक्षा 12 इतिहास इन-सिटू कार्यपुस्तिका', {
      x: 58,
      y: height - 63,
      size: 7.5,
      font: font,
      color: rgb(0.35, 0.4, 0.45),
    });

    // Header Right Badge
    const badgeText = isTeacher
      ? `शिक्षक समाधान कुंजी | पत्रक ${sheet.sheetNumber} / ${schema.sheets.length}`
      : `विद्यार्थी इन-सिटू कार्यपुस्तिका | पत्रक ${sheet.sheetNumber} / ${schema.sheets.length}`;
    page.drawRectangle({
      x: width - 265,
      y: height - 52,
      width: 240,
      height: 18,
      color: isTeacher ? rgb(0.98, 0.92, 0.85) : rgb(0.9, 0.94, 0.98),
      borderColor: isTeacher ? brandAccent : brandDark,
      borderWidth: 1,
      borderRadius: 3,
    });
    page.drawText(badgeText, {
      x: width - 258,
      y: height - 44,
      size: 7.2,
      font: font,
      color: isTeacher ? rgb(0.6, 0.25, 0) : brandDark,
    });

    // Subject & Chapter Title Bar
    page.drawText(
      `भारतीय इतिहास के कुछ विषय - भाग 3 | विषय 10: उपनिवेशवाद और देहात`,
      {
        x: 28,
        y: height - 90,
        size: 9.5,
        font: font,
        color: brandDark,
      }
    );

    // Meta details row
    page.drawText(`विद्यार्थी का नाम: _______________________`, {
      x: 28,
      y: height - 105,
      size: 8,
      font: font,
      color: rgb(0.2, 0.2, 0.2),
    });
    page.drawText(`अनुक्रमांक: ________`, {
      x: 235,
      y: height - 105,
      size: 8,
      font: font,
      color: rgb(0.2, 0.2, 0.2),
    });
    page.drawText(`दिनांक: _________`, {
      x: 345,
      y: height - 105,
      size: 8,
      font: font,
      color: rgb(0.2, 0.2, 0.2),
    });
    page.drawText(`पाठ्यपुस्तक पृष्ठ: ${sheet.textbookPage}`, {
      x: 470,
      y: height - 105,
      size: 8,
      font: font,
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
    page.drawText(`खंड / उप-विषय: ${sheet.section}`, {
      x: 32,
      y: height - 121,
      size: 8,
      font: font,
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
    page.drawText(`मुख्य अधिगम लक्ष्य (पृष्ठ ${sheet.textbookPage}): ${sheet.target}`, {
      x: 30,
      y: height - 140,
      size: 7.2,
      font: font,
      color: rgb(0.45, 0.25, 0.05),
    });

    // 2. Render 3 Distinct Hindi Questions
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
        borderWidth: 1,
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

      page.drawText(q.title, {
        x: 32,
        y: curY - 12,
        size: 8,
        font: font,
        color: brandDark,
      });

      page.drawText(`[${q.marks}]`, {
        x: width - 75,
        y: curY - 12,
        size: 7.8,
        font: font,
        color: brandAccent,
      });

      // Question Text Lines
      const qLines = wrapText(q.question, font, 8, width - 70);
      let lineY = curY - 30;
      for (const line of qLines) {
        page.drawText(line, {
          x: 32,
          y: lineY,
          size: 8,
          font: font,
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
      page.drawText(`संकेत: ${q.hint}`, {
        x: 36,
        y: lineY - 9,
        size: 7.2,
        font: font,
        color: rgb(0.4, 0.45, 0.5),
      });

      lineY -= 22;

      // Workspace vs Teacher Solutions Key
      if (isTeacher) {
        page.drawRectangle({
          x: 30,
          y: curY - boxH + 8,
          width: width - 60,
          height: lineY - (curY - boxH + 4),
          color: rgb(0.98, 0.97, 0.94),
          borderColor: rgb(0.9, 0.8, 0.7),
          borderWidth: 0.8,
        });

        page.drawText('आधिकारिक मॉडल उत्तर एवं मुख्य बिंदु:', {
          x: 36,
          y: lineY - 2,
          size: 7.5,
          font: font,
          color: rgb(0.6, 0.25, 0),
        });

        const solLines = wrapText(q.solution, font, 7.5, width - 80);
        let solY = lineY - 14;
        for (const sLine of solLines) {
          if (solY > curY - boxH + 12) {
            page.drawText(sLine, {
              x: 36,
              y: solY,
              size: 7.5,
              font: font,
              color: rgb(0.15, 0.15, 0.15),
            });
            solY -= 10;
          }
        }
      } else {
        page.drawText('विद्यार्थी कार्य-क्षेत्र (मुख्य बिंदु एवं ऐतिहासिक प्रमाण):', {
          x: 32,
          y: lineY - 2,
          size: 7,
          font: font,
          color: rgb(0.55, 0.6, 0.65),
        });

        let ruleY = lineY - 15;
        while (ruleY > curY - boxH + 12) {
          page.drawLine({
            start: { x: 32, y: ruleY },
            end: { x: width - 32, y: ruleY },
            color: rgb(0.88, 0.9, 0.92),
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
      thickness: 0.8,
    });

    page.drawText(
      `नेक्स्टसेम अकादमी | लेज़र प्रिंट संस्करण | कक्षा 12 इतिहास विषय 10`,
      {
        x: 28,
        y: 25,
        size: 7,
        font: font,
        color: rgb(0.4, 0.45, 0.5),
      }
    );

    page.drawText(
      `पत्रक #${sheet.sheetNumber} (पाठ्यपुस्तक पृष्ठ ${sheet.textbookPage}) | प्राप्तांक: _____ / 10 | हस्ताक्षर: ________`,
      {
        x: width - 290,
        y: 25,
        size: 7,
        font: font,
        color: brandDark,
      }
    );
  }

  // Iterate over each sheet: Interleaving Left Hindi Textbook Page + Right Hindi Worksheet
  for (let i = 0; i < schema.sheets.length; i++) {
    const sheet = schema.sheets[i];

    // 1. Interleaved Doc: Add Left Hindi Textbook Page (from lhhs301.pdf)
    const [embeddedPage] = await interleavedDoc.copyPages(sourcePdfDoc, [sheet.pdfPageIndex]);
    interleavedDoc.addPage(embeddedPage);

    // 2. Interleaved Doc: Add Right Pure Hindi Student Worksheet Page
    drawHindiWorksheetPage(interleavedDoc, interleavedFont, sheet, false);

    // 3. Standalone Student Hindi Worksheet Doc
    drawHindiWorksheetPage(studentDoc, studentFont, sheet, false);

    // 4. Standalone Teacher Solutions Key Hindi Doc
    drawHindiWorksheetPage(teacherDoc, teacherFont, sheet, true);
  }

  console.log('Saving generated Complete 62-Page Pure Hindi PDF files...');
  const outInterleaved = path.join(__dirname, 'public', 'class12_history_ch1_part4_workbook.pdf');
  const outWorksheet = path.join(__dirname, 'public', 'class12_history_ch1_part4_worksheet.pdf');
  const outTeacher = path.join(__dirname, 'public', 'class12_history_ch1_part4_teacher_reference.pdf');

  fs.writeFileSync(outInterleaved, await interleavedDoc.save());
  fs.writeFileSync(outWorksheet, await studentDoc.save());
  fs.writeFileSync(outTeacher, await teacherDoc.save());

  console.log('SUCCESS! Complete Full Chapter Pure Hindi In-Situ PDFs built:');
  console.log(`  - 62-Page Master In-Situ Interleaved Workbook: ${outInterleaved}`);
  console.log(`  - 31-Page Student Worksheet: ${outWorksheet}`);
  console.log(`  - 31-Page Teacher Reference Key: ${outTeacher}`);
}

buildFullHindiWorkbook().catch(console.error);
