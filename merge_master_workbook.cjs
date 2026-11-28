const fs = require('fs');
const { PDFDocument, rgb } = require('pdf-lib');

async function buildMasterWorkbook() {
  console.log('Building 4-Page Master Workbook Suite:');
  console.log('Page 1: Full Front Theme Cover (Page 0)');
  console.log('Page 2: Live Content Tracker & Progress Index');
  console.log('Page 3: Facing Left Page (Full A4 NCERT Textbook Page 2)');
  console.log('Page 4: Facing Right Page (Full A4 Worksheet for Page 2)');

  const textbookBytes = fs.readFileSync('public/pdf/Class 11/11th itihas/khhs101.pdf');
  const trackerBytes = fs.readFileSync('public/test_tracker.pdf');
  const wsBytes = fs.readFileSync('public/test_single_a4_worksheet.pdf');

  const textDoc = await PDFDocument.load(textbookBytes);
  const trackerDoc = await PDFDocument.load(trackerBytes);
  const wsDoc = await PDFDocument.load(wsBytes);

  const masterDoc = await PDFDocument.create();

  // --- PAGE 1: Full Front Cover Page (khhs101.pdf Page 0) ---
  const [coverPage] = await masterDoc.copyPages(textDoc, [0]);
  masterDoc.addPage(coverPage);

  // --- PAGE 2: Dynamic Content Tracker & Progress Index ---
  const [trackerPage] = await masterDoc.copyPages(trackerDoc, [0]);
  masterDoc.addPage(trackerPage);

  // --- PAGE 3: Facing Left Page (NCERT Page 2 Full A4 Portrait) ---
  // A4 size: 595.28 x 841.89
  const page3 = masterDoc.addPage([595.28, 841.89]);
  const [tCopy] = await masterDoc.copyPages(textDoc, [1]);
  const embeddedText = await masterDoc.embedPage(tCopy);

  // khhs101 Page 1 size is 630 x 841.9.
  // We embed it with clean margins on full A4:
  const textOrigW = 630;
  const textOrigH = 841.9;
  const availW = 595.28 - 24; // 571.28
  const availH = 841.89 - 24; // 817.89
  const scale = Math.min(availW / textOrigW, availH / textOrigH);
  const drawW = textOrigW * scale;
  const drawH = textOrigH * scale;

  const posX = (595.28 - drawW) / 2;
  const posY = (841.89 - drawH) / 2;

  page3.drawPage(embeddedText, {
    x: posX,
    y: posY,
    width: drawW,
    height: drawH
  });

  // --- PAGE 4: Facing Right Page (Worksheet 1 Full A4 Portrait) ---
  const [wsPage] = await masterDoc.copyPages(wsDoc, [0]);
  masterDoc.addPage(wsPage);

  const finalPdfBytes = await masterDoc.save();
  const targetPath = 'public/class11_history_ch1_150words_descriptive_worksheet.pdf';
  fs.writeFileSync(targetPath, finalPdfBytes);
  fs.copyFileSync(targetPath, '../worksheet.nextsem.online/worksheets/class-11/history/class11_history_ch1_150words_descriptive_worksheet.pdf');

  console.log('SUCCESS: Master 4-Page Workbook Suite compiled successfully:', finalPdfBytes.length, 'bytes');
}

buildMasterWorkbook();
