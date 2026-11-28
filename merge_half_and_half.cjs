const fs = require('fs');
const { PDFDocument, rgb } = require('pdf-lib');

async function buildSameSheetHalfAndHalf() {
  console.log('Building Chapter 1 Suite: Page 0 is Front Cover (Full Page, No Worksheet) + Pages 2+ are 50/50 Split...');
  
  const textbookBytes = fs.readFileSync('public/pdf/Class 11/11th itihas/khhs101.pdf');
  const bottomWsBytes = fs.readFileSync('public/test_bottom_half.pdf');
  
  const textDoc = await PDFDocument.load(textbookBytes);
  const wsDoc = await PDFDocument.load(bottomWsBytes);
  
  const masterDoc = await PDFDocument.create();
  
  // 1. PAGE 1: Dedicated Front Cover (Full Textbook Cover / Intro Page - NO WORKSHEET)
  const [coverCopy] = await masterDoc.copyPages(textDoc, [0]);
  const coverPage = masterDoc.addPage([595.28, 841.89]);
  const embeddedCover = await masterDoc.embedPage(coverCopy);
  
  // Draw full cover cleanly with border
  coverPage.drawPage(embeddedCover, {
    x: 0,
    y: 0,
    width: 595.28,
    height: 841.89
  });
  
  // 2. PAGES 2 to 5: Content Pages (Actual Chapter text with 50/50 Split)
  // Textbook content starts at page index 2 (NCERT text on Mesopotamia)
  const contentIndices = [2, 3, 4, 5];
  
  for (let i = 0; i < contentIndices.length; i++) {
    const textIdx = contentIndices[i];
    const wsIdx = i; // sheets 1 to 4
    
    const page = masterDoc.addPage([595.28, 841.89]);
    
    // --- TOP HALF: Original NCERT Textbook (Upper Half Cropped) ---
    const [tCopy] = await masterDoc.copyPages(textDoc, [textIdx]);
    const { width: origW, height: origH } = tCopy.getSize();
    
    // Crop media box to upper half of textbook page (from mid-Y to top)
    const midY = origH / 2;
    tCopy.setMediaBox(0, midY, origW, origH - midY);
    
    const embeddedTop = await masterDoc.embedPage(tCopy);
    
    // Frame for top half
    page.drawRectangle({
      x: 18,
      y: 430,
      width: 559.28,
      height: 395,
      color: rgb(0.99, 0.99, 0.99),
      borderColor: rgb(0, 0, 0),
      borderWidth: 1.5
    });
    
    // Embed cropped textbook inside top box
    page.drawPage(embeddedTop, {
      x: 22,
      y: 434,
      width: 551.28,
      height: 387
    });
    
    // --- BOTTOM HALF: Crisp Worksheet with 150-Word Space, Hints & Starter Sentence ---
    const [wsCopy] = await masterDoc.copyPages(wsDoc, [wsIdx]);
    const embeddedBottom = await masterDoc.embedPage(wsCopy);
    
    page.drawPage(embeddedBottom, {
      x: 0,
      y: 10,
      width: 595.28,
      height: 420.95
    });
  }
  
  const finalPdfBytes = await masterDoc.save();
  const targetPath = 'public/class11_history_ch1_150words_descriptive_worksheet.pdf';
  fs.writeFileSync(targetPath, finalPdfBytes);
  console.log('SUCCESS: Written Chapter 1 Suite (Front Page + 4 Split Sheets):', finalPdfBytes.length, 'bytes');
}

buildSameSheetHalfAndHalf();
