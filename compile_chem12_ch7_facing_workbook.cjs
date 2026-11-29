const fs = require('fs');
const path = require('path');
const { PDFDocument } = require('pdf-lib');

async function compileChem12Workbook() {
  console.log('Compiling Class 12 Chemistry Unit 7 Facing Workbook...');

  const srcTextbookPath = 'public/pdf/Class 12/12th chemistry II/lech202.pdf';
  const srcDoc = await PDFDocument.load(fs.readFileSync(srcTextbookPath));
  console.log('NCERT lech202.pdf loaded with page count:', srcDoc.getPageCount());

  const masterDoc = await PDFDocument.create();

  // For the first 6 pages:
  // Pair 1: Book Page 1 (index 0, NCERT p.193) + Worksheet 1
  // Pair 2: Book Page 2 (index 1, NCERT p.194) + Worksheet 2
  // Pair 3: Book Page 3 (index 2, NCERT p.195) + Worksheet 3
  // Pair 4: Book Page 4 (index 3, NCERT p.196) + Worksheet 4
  // Pair 5: Book Page 5 (index 4, NCERT p.197) + Worksheet 5
  // Pair 6: Book Page 6 (index 5, NCERT p.198) + Worksheet 6

  for (let i = 1; i <= 6; i++) {
    const bookIdx = i - 1;
    console.log(`Adding Pair ${i}: Book Index ${bookIdx} + Worksheet ${i}`);

    // Left Page: NCERT Book embedded cleanly on A4
    const leftPage = masterDoc.addPage([595.28, 841.89]);
    const [tCopy] = await masterDoc.copyPages(srcDoc, [bookIdx]);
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
      height: drawH
    });

    // Right Page: High-contrast Guided Worksheet
    const wsPdfPath = `public/chem12_ch7_ws${i}_a4.pdf`;
    const wsDoc = await PDFDocument.load(fs.readFileSync(wsPdfPath));
    const [wsPage] = await masterDoc.copyPages(wsDoc, [0]);
    masterDoc.addPage(wsPage);
  }

  const outBytes = await masterDoc.save();

  // 1. Save in public/ of ncert.nextsem.online
  const outPublic = 'public/class12_chemistry_ch7_workbook.pdf';
  fs.writeFileSync(outPublic, outBytes);

  // 2. Also copy to dist/ if dist exists
  if (fs.existsSync('dist')) {
    fs.writeFileSync('dist/class12_chemistry_ch7_workbook.pdf', outBytes);
  }

  // 3. Sync to worksheet.nextsem.online path
  const targetDir = 'C:/Users/Manoj/nextsemorg/worksheet.nextsem.online/worksheets/class-12/chemistry';
  if (!fs.existsSync(targetDir)) {
    fs.mkdirSync(targetDir, { recursive: true });
  }
  fs.writeFileSync(path.join(targetDir, 'class12_chemistry_ch7_workbook.pdf'), outBytes);
  console.log('Successfully synced to:', path.join(targetDir, 'class12_chemistry_ch7_workbook.pdf'));

  console.log(`SUCCESS: Facing Workbook Compiled! Total Pages: ${masterDoc.getPageCount()}`);
}

compileChem12Workbook().catch(console.error);
