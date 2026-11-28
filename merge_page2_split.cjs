const fs = require('fs');
const { PDFDocument, rgb } = require('pdf-lib');

async function buildPage2SplitSuite() {
  console.log('Splitting Page 2 (प्रारंभिक समाज) across 2 distinct pages with Top Half Textbook + Bottom Half Worksheet...');

  const textbookBytes = fs.readFileSync('public/pdf/Class 11/11th itihas/khhs101.pdf');
  const bottomWsBytes = fs.readFileSync('public/test_page2_bottom_half.pdf');

  const textDoc = await PDFDocument.load(textbookBytes);
  const wsDoc = await PDFDocument.load(bottomWsBytes);

  const masterDoc = await PDFDocument.create();

  // Page index 1 in khhs101.pdf is the page shown in user screenshot (Textbook Page 2: प्रारंभिक समाज)
  const textIdx = 1;

  // --- SHEET 1: Top Half of Textbook Page 2 (y: 420 to 841.9) + Worksheet Sheet 1 ---
  {
    const page1 = masterDoc.addPage([595.28, 841.89]);
    const [tCopy1] = await masterDoc.copyPages(textDoc, [textIdx]);
    const { width: origW, height: origH } = tCopy1.getSize();

    // Upper Half Crop (from midY to top)
    const midY = origH / 2;
    tCopy1.setMediaBox(0, midY, origW, origH - midY);

    const embeddedTop1 = await masterDoc.embedPage(tCopy1);

    // Frame
    page1.drawRectangle({
      x: 18,
      y: 430,
      width: 559.28,
      height: 395,
      color: rgb(0.99, 0.99, 0.99),
      borderColor: rgb(0, 0, 0),
      borderWidth: 1.5
    });

    page1.drawPage(embeddedTop1, {
      x: 22,
      y: 434,
      width: 551.28,
      height: 387
    });

    // Draw Bottom Half Worksheet (Index 0)
    const [wsCopy1] = await masterDoc.copyPages(wsDoc, [0]);
    const embeddedWs1 = await masterDoc.embedPage(wsCopy1);
    page1.drawPage(embeddedWs1, {
      x: 0,
      y: 10,
      width: 595.28,
      height: 420.95
    });
  }

  // --- SHEET 2: Lower Half of Textbook Page 2 (y: 0 to 420) + Worksheet Sheet 2 ---
  {
    const page2 = masterDoc.addPage([595.28, 841.89]);
    const [tCopy2] = await masterDoc.copyPages(textDoc, [textIdx]);
    const { width: origW, height: origH } = tCopy2.getSize();

    // Lower Half Crop (from bottom to midY)
    const midY = origH / 2;
    tCopy2.setMediaBox(0, 0, origW, midY);

    const embeddedTop2 = await masterDoc.embedPage(tCopy2);

    // Frame
    page2.drawRectangle({
      x: 18,
      y: 430,
      width: 559.28,
      height: 395,
      color: rgb(0.99, 0.99, 0.99),
      borderColor: rgb(0, 0, 0),
      borderWidth: 1.5
    });

    page2.drawPage(embeddedTop2, {
      x: 22,
      y: 434,
      width: 551.28,
      height: 387
    });

    // Draw Bottom Half Worksheet (Index 1)
    const [wsCopy2] = await masterDoc.copyPages(wsDoc, [1]);
    const embeddedWs2 = await masterDoc.embedPage(wsCopy2);
    page2.drawPage(embeddedWs2, {
      x: 0,
      y: 10,
      width: 595.28,
      height: 420.95
    });
  }

  const finalPdfBytes = await masterDoc.save();
  const targetPath = 'public/class11_history_ch1_150words_descriptive_worksheet.pdf';
  fs.writeFileSync(targetPath, finalPdfBytes);
  console.log('SUCCESS: Written Split 2-Page Suite for प्रारंभिक समाज:', finalPdfBytes.length, 'bytes');
}

buildPage2SplitSuite();
