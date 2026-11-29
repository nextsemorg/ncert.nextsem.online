const fs = require('fs');
const path = require('path');
const { PDFDocument } = require('pdf-lib');

async function compileChemTeacherPdf() {
  console.log('Compiling 6-Page Class 12 Chemistry Teacher Reference Solutions PDF...');

  const masterDoc = await PDFDocument.create();

  for (let i = 1; i <= 6; i++) {
    const wsPdfPath = `public/chem12_ch7_teacher_ws${i}_a4.pdf`;
    const wsDoc = await PDFDocument.load(fs.readFileSync(wsPdfPath));
    const [page] = await masterDoc.copyPages(wsDoc, [0]);
    masterDoc.addPage(page);
    console.log(`Appended Teacher Sheet ${i}`);
  }

  const outBytes = await masterDoc.save();

  // 1. Save in public/
  const outPublic = 'public/class12_chemistry_ch7_teacher_reference.pdf';
  fs.writeFileSync(outPublic, outBytes);

  // 2. Save in dist/ if dist exists
  if (fs.existsSync('dist')) {
    fs.writeFileSync('dist/class12_chemistry_ch7_teacher_reference.pdf', outBytes);
  }

  // 3. Sync to worksheet.nextsem.online
  const targetDir = 'C:/Users/Manoj/nextsemorg/worksheet.nextsem.online/worksheets/class-12/chemistry';
  if (!fs.existsSync(targetDir)) {
    fs.mkdirSync(targetDir, { recursive: true });
  }
  const targetPath = path.join(targetDir, 'class12_chemistry_ch7_teacher_reference.pdf');
  fs.writeFileSync(targetPath, outBytes);
  console.log('Successfully synced to:', targetPath);

  console.log(`SUCCESS: Teacher Reference PDF Compiled! Total Pages: ${masterDoc.getPageCount()}`);
}

compileChemTeacherPdf().catch(console.error);
