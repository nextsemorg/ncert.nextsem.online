const fs = require('fs');

let code = fs.readFileSync('build_tsgrewal_ch17_interleaved.cjs', 'utf8');
const anchor = '// Iterate over all 36 pages';
const insertCode = `if (fs.existsSync('public/test_acc17_cover.pdf') && fs.existsSync('public/test_acc17_tracker.pdf')) {
    const coverDoc = await PDFDocument.load(fs.readFileSync('public/test_acc17_cover.pdf'));
    const trackerDoc = await PDFDocument.load(fs.readFileSync('public/test_acc17_tracker.pdf'));
    const [covP] = await interleavedDoc.copyPages(coverDoc, [0]);
    interleavedDoc.addPage(covP);
    const [trP] = await interleavedDoc.copyPages(trackerDoc, [0]);
    interleavedDoc.addPage(trP);
    console.log('Prepended Page 1 Cover and Page 2 Tracker successfully!');
  }

  `;

if (code.includes(anchor)) {
  code = code.replace(anchor, insertCode + anchor);
  fs.writeFileSync('build_tsgrewal_ch17_interleaved.cjs', code, 'utf8');
  console.log('SUCCESS: Injected Cover and Tracker to build_tsgrewal_ch17_interleaved.cjs');
} else {
  console.log('Anchor not found');
}
