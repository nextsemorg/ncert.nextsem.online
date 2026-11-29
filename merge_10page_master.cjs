const fs = require('fs');
const { PDFDocument } = require('pdf-lib');

async function build10PageMasterSuite() {
  console.log('Compiling 10-Page Master Workbook Suite:');
  console.log('Page 1: Full Front Theme Cover');
  console.log('Page 2: Live Dynamic Content Tracker (Topics 1, 2, 3, 4 Completed)');
  console.log('Page 3: Facing Left Page 1 (NCERT Page 2: प्रारंभिक समाज)');
  console.log('Page 4: Facing Right Page 1 (Worksheet 1: 150 words)');
  console.log('Page 5: Facing Left Page 2 (NCERT Page 3: मेसोपोटामिया और उसका भूगोल)');
  console.log('Page 6: Facing Right Page 2 (Worksheet 2: 150 words)');
  console.log('Page 7: Facing Left Page 3 (NCERT Page 4: शहरीकरण का महत्व एवं श्रम विभाजन)');
  console.log('Page 8: Facing Right Page 3 (Worksheet 3: 150 words)');
  console.log('Page 9: Facing Left Page 4 (NCERT Page 5: शहरों में माल की आवाजाही)');
  console.log('Page 10: Facing Right Page 4 (Worksheet 4: 150 words)');

  const textbookBytes = fs.readFileSync('public/pdf/Class 11/11th itihas/khhs101.pdf');
  const trackerBytes = fs.readFileSync('public/test_tracker.pdf');
  const ws1Bytes = fs.readFileSync('public/test_single_a4_worksheet.pdf');
  const ws2Bytes = fs.readFileSync('public/test_ws2.pdf');
  const ws3Bytes = fs.readFileSync('public/test_ws3.pdf');
  const ws4Bytes = fs.readFileSync('public/test_ws4.pdf');

  const textDoc = await PDFDocument.load(textbookBytes);
  const trackerDoc = await PDFDocument.load(trackerBytes);
  const ws1Doc = await PDFDocument.load(ws1Bytes);
  const ws2Doc = await PDFDocument.load(ws2Bytes);
  const ws3Doc = await PDFDocument.load(ws3Bytes);
  const ws4Doc = await PDFDocument.load(ws4Bytes);

  const masterDoc = await PDFDocument.create();

  async function addTextbookPage(pageIdx) {
    const page = masterDoc.addPage([595.28, 841.89]);
    const [tCopy] = await masterDoc.copyPages(textDoc, [pageIdx]);
    const embedded = await masterDoc.embedPage(tCopy);

    const origW = tCopy.getWidth();
    const origH = tCopy.getHeight();
    const availW = 595.28 - 24;
    const availH = 841.89 - 24;
    const scale = Math.min(availW / origW, availH / origH);
    const drawW = origW * scale;
    const drawH = origH * scale;

    const posX = (595.28 - drawW) / 2;
    const posY = (841.89 - drawH) / 2;

    page.drawPage(embedded, {
      x: posX,
      y: posY,
      width: drawW,
      height: drawH
    });
  }

  // --- PAGE 1: Front Theme Cover (Page 0) ---
  const [coverPage] = await masterDoc.copyPages(textDoc, [0]);
  masterDoc.addPage(coverPage);

  // --- PAGE 2: Live Content Tracker ---
  const [trackerPage] = await masterDoc.copyPages(trackerDoc, [0]);
  masterDoc.addPage(trackerPage);

  // --- PAGE 3: Left Page (NCERT Page 2) ---
  await addTextbookPage(1);

  // --- PAGE 4: Right Page (Worksheet 1) ---
  const [ws1Page] = await masterDoc.copyPages(ws1Doc, [0]);
  masterDoc.addPage(ws1Page);

  // --- PAGE 5: Left Page (NCERT Page 3) ---
  await addTextbookPage(2);

  // --- PAGE 6: Right Page (Worksheet 2) ---
  const [ws2Page] = await masterDoc.copyPages(ws2Doc, [0]);
  masterDoc.addPage(ws2Page);

  // --- PAGE 7: Left Page (NCERT Page 4) ---
  await addTextbookPage(3);

  // --- PAGE 8: Right Page (Worksheet 3) ---
  const [ws3Page] = await masterDoc.copyPages(ws3Doc, [0]);
  masterDoc.addPage(ws3Page);

  // --- PAGE 9: Left Page (NCERT Page 5) ---
  await addTextbookPage(4);

  // --- PAGE 10: Right Page (Worksheet 4) ---
  const [ws4Page] = await masterDoc.copyPages(ws4Doc, [0]);
  masterDoc.addPage(ws4Page);

  const finalPdfBytes = await masterDoc.save();

  // Save in ncert.nextsem.online public
  const targetPath1 = 'public/class11_history_ch1_150words_descriptive_worksheet.pdf';
  fs.writeFileSync(targetPath1, finalPdfBytes);

  // Sync to worksheet.nextsem.online public & worksheets dir
  const wsDest1 = '../worksheet.nextsem.online/public/class11_history_ch1_150words_descriptive_worksheet.pdf';
  const wsDest2 = '../worksheet.nextsem.online/worksheets/class-11/history/class11_history_ch1_150words_descriptive_worksheet.pdf';
  fs.writeFileSync(wsDest1, finalPdfBytes);
  if (fs.existsSync('../worksheet.nextsem.online/worksheets/class-11/history')) {
    fs.writeFileSync(wsDest2, finalPdfBytes);
  }

  console.log('SUCCESS: Master 10-Page Suite compiled and synced:', finalPdfBytes.length, 'bytes');
}

build10PageMasterSuite();
