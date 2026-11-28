const fs = require('fs');
const sharp = require('sharp');

// NS Logo with NCERT below it
const svgWithNcert = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 240" width="200" height="240">
  <defs>
    <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="0" dy="4" stdDeviation="5" flood-color="#000000" flood-opacity="0.35"/>
    </filter>
  </defs>
  <!-- Background Squircle / Rounded Rect -->
  <rect x="14" y="14" width="172" height="136" rx="36" ry="36" fill="#07141f" stroke="#10b981" stroke-width="3.5" filter="url(#shadow)"/>
  <!-- NS Monogram -->
  <g font-family="'Arial Rounded MT Bold', 'Nunito', 'Segoe UI', system-ui, sans-serif" font-weight="900" font-size="94" text-anchor="middle" dominant-baseline="central">
    <text x="66" y="82" fill="#00d084">N</text>
    <text x="132" y="82" fill="#ffffff">S</text>
  </g>
  <!-- NCERT Text Below -->
  <text x="100" y="202" font-family="'Segoe UI', -apple-system, Roboto, sans-serif" font-weight="900" font-size="34" fill="#0f172a" text-anchor="middle" letter-spacing="5">NCERT</text>
</svg>`;

const svgDarkWithNcert = svgWithNcert.replace('fill="#0f172a"', 'fill="#f8fafc"');

const svgBadgeOnly = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 176 144" width="176" height="144">
  <rect x="2" y="2" width="172" height="140" rx="36" ry="36" fill="#07141f" stroke="#10b981" stroke-width="3.5"/>
  <g font-family="'Arial Rounded MT Bold', 'Nunito', 'Segoe UI', system-ui, sans-serif" font-weight="900" font-size="94" text-anchor="middle" dominant-baseline="central">
    <text x="56" y="72" fill="#00d084">N</text>
    <text x="118" y="72" fill="#ffffff">S</text>
  </g>
</svg>`;

async function run() {
  fs.writeFileSync('public/ns-ncert-logo.svg', svgWithNcert);
  fs.writeFileSync('public/ns-ncert-logo-dark.svg', svgDarkWithNcert);
  fs.writeFileSync('public/ns-badge.svg', svgBadgeOnly);

  await sharp(Buffer.from(svgWithNcert)).png().toFile('public/ns-ncert-logo.png');
  await sharp(Buffer.from(svgDarkWithNcert)).png().toFile('public/ns-ncert-logo-dark.png');
  await sharp(Buffer.from(svgBadgeOnly)).png().toFile('public/ns-badge.png');
  
  await sharp(Buffer.from(svgWithNcert)).png().toFile('public/ncert-logo-light.png');
  await sharp(Buffer.from(svgDarkWithNcert)).png().toFile('public/ncert-logo-dark.png');
  await sharp(Buffer.from(svgBadgeOnly)).png().toFile('public/app-logo.png');
  await sharp(Buffer.from(svgBadgeOnly)).png().toFile('public/app-logo-ncert.png');
  
  // Also copy to worksheet.nextsem.online public if exists
  if (fs.existsSync('../worksheet.nextsem.online/public')) {
    await sharp(Buffer.from(svgWithNcert)).png().toFile('../worksheet.nextsem.online/public/ns-ncert-logo.png');
    await sharp(Buffer.from(svgBadgeOnly)).png().toFile('../worksheet.nextsem.online/public/app-logo.png');
  }

  console.log('SUCCESS: All NS logos written and converted to high-res PNGs!');
}

run();
