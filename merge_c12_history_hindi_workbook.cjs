const fs = require('fs');
const path = require('path');
const { PDFDocument } = require('pdf-lib');

async function mergeC12HindiHistoryWorkbook() {
  console.log('Merging 26-Page Class 12 History Part 4 Hindi Facing Workbook Suite:');
  console.log('Page 1: Front Theme Cover');
  console.log('Page 2: Live Content Tracker & Progress Index');
  console.log('Pages 3-26: Interleaved 12 pairs of Left Hindi Textbook Page (lhhs301.pdf) + Right High-Contrast Laser Worksheet (1 Question/Page)');

  const hindiTextbookPath = 'public/pdf/Class 12/12th Bharatiya Itihas ke kuchh Vishay-III/lhhs301.pdf';
  const hindiTextDoc = await PDFDocument.load(fs.readFileSync(hindiTextbookPath));
  console.log('Loaded Hindi Textbook lhhs301.pdf with page count:', hindiTextDoc.getPageCount());

  const coverDoc = await PDFDocument.load(fs.readFileSync('public/c12_hist_cover.pdf'));
  const trackerDoc = await PDFDocument.load(fs.readFileSync('public/c12_hist_tracker.pdf'));

  const masterDoc = await PDFDocument.create();

  // Page 1: Cover
  const [coverPage] = await masterDoc.copyPages(coverDoc, [0]);
  masterDoc.addPage(coverPage);

  // Page 2: Content Tracker
  const [trackerPage] = await masterDoc.copyPages(trackerDoc, [0]);
  masterDoc.addPage(trackerPage);

  // 12 pairs of Left Hindi Textbook + Right Worksheet
  // In lhhs301.pdf (Theme 10 Hindi), pages 246 to 257 correspond to indices 19 to 30:
  // Sheet 1: pageIndex 19 (Book p.246)
  // Sheet 2: pageIndex 20 (Book p.247)
  // ...
  // Sheet 12: pageIndex 30 (Book p.257)
  for (let i = 1; i <= 12; i++) {
    const textbookPageIndex = 18 + i; // i=1 -> 19, i=12 -> 30
    console.log(`Adding Pair ${i}: Left Textbook Page (index ${textbookPageIndex}) + Right Worksheet ${i}`);

    // Left Page: A4 Portrait embedded cleanly
    const leftPage = masterDoc.addPage([595.28, 841.89]);
    const [tCopy] = await masterDoc.copyPages(hindiTextDoc, [textbookPageIndex]);
    const embeddedT = await masterDoc.embedPage(tCopy);

    const origW = tCopy.getWidth();
    const origH = tCopy.getHeight();
    const availW = 595.28 - 24;
    const availH = 841.89 - 24;
    const scale = Math.min(availW / origW, availH / origH);
    const drawW = origW * scale;
    const drawH = origH * scale;
    const posX = (595.28 - drawW) / 2;
    const posY = (841.89 - drawH) / 2;

    leftPage.drawPage(embeddedT, {
      x: posX,
      y: posY,
      width: drawW,
      height: drawH,
    });

    // Right Page: High-Contrast Worksheet PDF
    const wsPdfPath = `public/c12_hist_ws${i}.pdf`;
    const wsDoc = await PDFDocument.load(fs.readFileSync(wsPdfPath));
    const [wsPage] = await masterDoc.copyPages(wsDoc, [0]);
    masterDoc.addPage(wsPage);
  }

  const outWorkbookPath = 'public/class12_history_ch1_part4_workbook.pdf';
  const outBytes = await masterDoc.save();
  fs.writeFileSync(outWorkbookPath, outBytes);

  // Also copy to worksheet.nextsem.online public dir if available
  const targetDir = path.resolve(__dirname, '..', 'worksheet.nextsem.online', 'public');
  if (fs.existsSync(targetDir)) {
    fs.copyFileSync(outWorkbookPath, path.join(targetDir, 'class12_history_ch1_part4_workbook.pdf'));
    console.log('Synced to worksheet.nextsem.online/public');
  }

  console.log(`SUCCESS: 26-Page Pure Hindi Master Workbook saved to ${outWorkbookPath}! Total pages:`, masterDoc.getPageCount());
}

mergeC12HindiHistoryWorkbook().catch(console.error);
