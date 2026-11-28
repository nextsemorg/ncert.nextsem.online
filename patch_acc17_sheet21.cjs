const fs = require('fs');
const path = require('path');
const { PDFDocument } = require('pdf-lib');

async function updateWorkbookSheet21() {
  console.log('Updating Class 11 Accountancy Chapter 17 Workbook with New Guided Journal Sheet 21...');

  const workbookPath = path.resolve('public/class11_accountancy_ch17_workbook.pdf');
  const workbookBytes = fs.readFileSync(workbookPath);
  const doc = await PDFDocument.load(workbookBytes);

  console.log('Original Workbook Page Count:', doc.getPageCount());

  // In the 74-page suite:
  // Page 0: Cover
  // Page 1: Content Tracker
  // Page 2: Book Page 1
  // Page 3: Worksheet 1
  // ...
  // For Page 21:
  // Book Page 21 is at index: 2 + (21-1)*2 = 42
  // Worksheet 21 is at index: 2 + (21-1)*2 + 1 = 43

  const newWsBytes = fs.readFileSync('public/acc11_ch17_ws21_a4.pdf');
  const newWsDoc = await PDFDocument.load(newWsBytes);
  const [newWsPage] = await doc.copyPages(newWsDoc, [0]);

  // Remove the old worksheet 21 (at index 43)
  doc.removePage(43);
  // Insert the newly rendered high-contrast guided worksheet at index 43
  doc.insertPage(43, newWsPage);

  console.log('Updated Workbook Page Count:', doc.getPageCount());

  const outBytes = await doc.save();
  fs.writeFileSync(workbookPath, outBytes);

  // Sync to worksheet.nextsem.online
  const targetPath = 'C:/Users/Manoj/nextsemorg/worksheet.nextsem.online/worksheets/class-11/accountancy/class11_accountancy_ch17_workbook.pdf';
  if (fs.existsSync(path.dirname(targetPath))) {
    fs.writeFileSync(targetPath, outBytes);
    console.log('Successfully synced to:', targetPath);
  }

  // Also sync standalone worksheet file
  const standaloneWsPath = 'C:/Users/Manoj/nextsemorg/worksheet.nextsem.online/worksheets/class-11/accountancy/class11_accountancy_ch17_worksheet.pdf';
  if (fs.existsSync(standaloneWsPath)) {
    const stdDoc = await PDFDocument.load(fs.readFileSync(standaloneWsPath));
    if (stdDoc.getPageCount() >= 21) {
      const [copiedWs] = await stdDoc.copyPages(newWsDoc, [0]);
      stdDoc.removePage(20); // 0-indexed: page 21 is index 20
      stdDoc.insertPage(20, copiedWs);
      fs.writeFileSync(standaloneWsPath, await stdDoc.save());
      fs.writeFileSync('public/class11_accountancy_ch17_worksheet.pdf', await stdDoc.save());
      console.log('Successfully updated standalone worksheet at index 20!');
    }
  }

  console.log('SUCCESS: Class 11 Accountancy Ch 17 Workbook successfully updated!');
}

updateWorkbookSheet21().catch(console.error);
