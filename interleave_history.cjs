const fs = require('fs');
const { PDFDocument } = require('pdf-lib');

async function interleave() {
  const textbookBytes = fs.readFileSync('public/pdf/Class 12/12th Bharatiya Itihas ke kuchh Vishay-III/lhhs301.pdf');
  const wsBytes = fs.readFileSync('public/class12_history_ch1_part4_worksheet.pdf');

  const textDoc = await PDFDocument.load(textbookBytes);
  const wsDoc = await PDFDocument.load(wsBytes);
  const masterDoc = await PDFDocument.create();

  const count = Math.min(textDoc.getPageCount(), wsDoc.getPageCount());
  for (let i = 0; i < count; i++) {
    const [tPage] = await masterDoc.copyPages(textDoc, [i]);
    masterDoc.addPage(tPage);
    const [wPage] = await masterDoc.copyPages(wsDoc, [i]);
    masterDoc.addPage(wPage);
  }

  const outBytes = await masterDoc.save();
  fs.writeFileSync('public/class12_history_ch1_part4_workbook.pdf', outBytes);
  console.log('Successfully interleaved 62-page Master History Workbook:', outBytes.length, 'bytes');
}
interleave();
