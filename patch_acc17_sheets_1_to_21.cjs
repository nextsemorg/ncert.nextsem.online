const fs = require('fs');
const path = require('path');
const { PDFDocument } = require('pdf-lib');

async function updateWorkbookSheets1To21() {
  console.log('Updating Class 11 Accountancy Chapter 17 Workbook with Guided Worksheets 1 to 21...');

  const workbookPath = path.resolve('public/class11_accountancy_ch17_workbook.pdf');
  const doc = await PDFDocument.load(fs.readFileSync(workbookPath));

  console.log('Original Workbook Page Count:', doc.getPageCount());

  // In the 74-page suite:
  // Page 0: Cover
  // Page 1: Content Tracker
  // For each page k (1 to 21):
  // Book Page k is at index: 2 + (k-1)*2 = 2k
  // Worksheet k is at index: 2 + (k-1)*2 + 1 = 2k + 1

  for (let k = 1; k <= 21; k++) {
    const wsPdfPath = `public/acc11_ch17_ws${k}_a4.pdf`;
    if (!fs.existsSync(wsPdfPath)) {
      console.warn(`Missing PDF: ${wsPdfPath}`);
      continue;
    }
    const wsBytes = fs.readFileSync(wsPdfPath);
    const wsDoc = await PDFDocument.load(wsBytes);
    const [newWsPage] = await doc.copyPages(wsDoc, [0]);

    const targetIndex = 2 * k + 1;
    // Replace page at targetIndex
    doc.removePage(targetIndex);
    doc.insertPage(targetIndex, newWsPage);
    console.log(`Replaced Worksheet ${k} at index ${targetIndex}`);
  }

  console.log('Final Workbook Page Count:', doc.getPageCount());

  const outBytes = await doc.save();
  fs.writeFileSync(workbookPath, outBytes);

  // Sync to worksheet.nextsem.online
  const targetPath = 'C:/Users/Manoj/nextsemorg/worksheet.nextsem.online/worksheets/class-11/accountancy/class11_accountancy_ch17_workbook.pdf';
  if (fs.existsSync(path.dirname(targetPath))) {
    fs.writeFileSync(targetPath, outBytes);
    console.log('Successfully synced workbook to:', targetPath);
  }

  // Also update standalone worksheet PDF (class11_accountancy_ch17_worksheet.pdf)
  const standaloneWsPath = 'C:/Users/Manoj/nextsemorg/worksheet.nextsem.online/worksheets/class-11/accountancy/class11_accountancy_ch17_worksheet.pdf';
  if (fs.existsSync(standaloneWsPath)) {
    const stdDoc = await PDFDocument.load(fs.readFileSync(standaloneWsPath));
    for (let k = 1; k <= 21; k++) {
      const wsPdfPath = `public/acc11_ch17_ws${k}_a4.pdf`;
      if (fs.existsSync(wsPdfPath)) {
        const wsDoc = await PDFDocument.load(fs.readFileSync(wsPdfPath));
        const [copied] = await stdDoc.copyPages(wsDoc, [0]);
        const stdIndex = k - 1; // 0-indexed
        stdDoc.removePage(stdIndex);
        stdDoc.insertPage(stdIndex, copied);
      }
    }
    const stdBytes = await stdDoc.save();
    fs.writeFileSync(standaloneWsPath, stdBytes);
    fs.writeFileSync('public/class11_accountancy_ch17_worksheet.pdf', stdBytes);
    console.log('Successfully updated standalone worksheet (Sheets 1 to 21)!');
  }

  console.log('SUCCESS: All 21 Worksheets merged and synced!');
}

updateWorkbookSheets1To21().catch(console.error);
