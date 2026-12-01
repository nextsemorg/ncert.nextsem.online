const fs = require('fs');
const pdf = require('./node_modules/pdf-parse');

(async () => {
  const buf = fs.readFileSync('public/pdf/Class 05/Math Mela/eemm112.pdf');
  const res = await pdf(buf);
  fs.writeFileSync('C:/Users/Manoj/.gemini/antigravity/brain/7120dddf-deb7-44c9-9219-4c0ab29ff87c/class5_math_ch12_text.txt', res.text, 'utf8');
  console.log('SUCCESS: Extracted eemm112.pdf! Pages: ' + res.numpages + ', Chars: ' + res.text.length);
})();
