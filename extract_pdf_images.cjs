const fs = require('fs');
const path = require('path');
const { PDFParse } = require('pdf-parse');

async function saveImages() {
  const pdfPath = 'C:/Users/Manoj/Downloads/errors and rectification questions.pdf';
  const data = fs.readFileSync(pdfPath);
  const parser = new PDFParse({ data });
  const outDir = 'C:/Users/Manoj/.gemini/antigravity/brain/7120dddf-deb7-44c9-9219-4c0ab29ff87c/extracted_q_images';
  if (!fs.existsSync(outDir)) {
    fs.mkdirSync(outDir, { recursive: true });
  }

  const imgs = await parser.getImage();
  console.log('Total pages in imgs:', imgs.pages.length);

  for (let i = 0; i < imgs.pages.length; i++) {
    const pageObj = imgs.pages[i];
    if (pageObj.images && pageObj.images.length > 0) {
      for (let j = 0; j < pageObj.images.length; j++) {
        const img = pageObj.images[j];
        // img has data, width, height, kind, etc.
        console.log(`Page ${i + 1} Image ${j + 1}: width=${img.width}, height=${img.height}, kind=${img.kind}`);
        if (img.data) {
          const buf = Buffer.from(img.data);
          // Check magic bytes to determine format (JPEG starts with FF D8 FF)
          let ext = 'jpg';
          if (buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47) {
            ext = 'png';
          }
          const outFilePath = path.join(outDir, `page_${i + 1}.${ext}`);
          fs.writeFileSync(outFilePath, buf);
          console.log(`Saved: ${outFilePath} (${buf.length} bytes)`);
        }
      }
    }
  }
}

saveImages().catch(console.error);
