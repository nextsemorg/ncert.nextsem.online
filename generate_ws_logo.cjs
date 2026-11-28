const fs = require('fs');
const sharp = require('sharp');

// WS (Worksheet) Logo Badge
// Dark navy rounded squircle, neon green border, Neon Green 'W' + White 'S'
const svgWsBadge = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 176 144" width="176" height="144">
  <defs>
    <filter id="wsshadow" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="0" dy="4" stdDeviation="5" flood-color="#000000" flood-opacity="0.35"/>
    </filter>
  </defs>
  <rect x="6" y="6" width="164" height="132" rx="36" ry="36" fill="#07141f" stroke="#10b981" stroke-width="4" filter="url(#wsshadow)"/>
  <g font-family="'Arial Rounded MT Bold', 'Nunito', 'Segoe UI', system-ui, sans-serif" font-weight="900" font-size="88" text-anchor="middle" dominant-baseline="central">
    <text x="56" y="72" fill="#00d084">W</text>
    <text x="120" y="72" fill="#ffffff">S</text>
  </g>
</svg>`;

// Vertical with 'WORKSHEET' text below it
const svgWsWithText = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 230" width="200" height="230">
  <defs>
    <filter id="wsshadow2" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="0" dy="4" stdDeviation="5" flood-color="#000000" flood-opacity="0.35"/>
    </filter>
  </defs>
  <rect x="14" y="10" width="172" height="136" rx="36" ry="36" fill="#07141f" stroke="#10b981" stroke-width="3.5" filter="url(#wsshadow2)"/>
  <g font-family="'Arial Rounded MT Bold', 'Nunito', 'Segoe UI', system-ui, sans-serif" font-weight="900" font-size="88" text-anchor="middle" dominant-baseline="central">
    <text x="64" y="78" fill="#00d084">W</text>
    <text x="134" y="78" fill="#ffffff">S</text>
  </g>
  <text x="100" y="196" font-family="'Segoe UI', -apple-system, Roboto, sans-serif" font-weight="900" font-size="26" fill="#0f172a" text-anchor="middle" letter-spacing="4">WORKSHEET</text>
</svg>`;

const svgWsSquareFavicon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128" width="128" height="128">
  <rect x="4" y="4" width="120" height="120" rx="30" ry="30" fill="#07141f" stroke="#10b981" stroke-width="4"/>
  <g font-family="'Arial Rounded MT Bold', 'Nunito', 'Segoe UI', system-ui, sans-serif" font-weight="900" font-size="66" text-anchor="middle" dominant-baseline="central">
    <text x="42" y="65" fill="#00d084">W</text>
    <text x="88" y="65" fill="#ffffff">S</text>
  </g>
</svg>`;

async function buildWsLogos() {
  const wsPublic = '../worksheet.nextsem.online/public';
  if (fs.existsSync(wsPublic)) {
    fs.writeFileSync(`${wsPublic}/ws-badge.svg`, svgWsBadge);
    fs.writeFileSync(`${wsPublic}/ws-logo.svg`, svgWsWithText);
    fs.writeFileSync(`${wsPublic}/favicon.svg`, svgWsSquareFavicon);

    const badgeBuf = Buffer.from(svgWsBadge);
    const textBuf = Buffer.from(svgWsWithText);
    const favBuf = Buffer.from(svgWsSquareFavicon);

    await sharp(badgeBuf).png().toFile(`${wsPublic}/ws-badge.png`);
    await sharp(textBuf).png().toFile(`${wsPublic}/ws-logo.png`);
    await sharp(textBuf).png().toFile(`${wsPublic}/app-logo.png`);
    await sharp(favBuf).resize(16, 16).png().toFile(`${wsPublic}/favicon-16x16.png`);
    await sharp(favBuf).resize(32, 32).png().toFile(`${wsPublic}/favicon-32x32.png`);
    await sharp(favBuf).resize(48, 48).png().toFile(`${wsPublic}/favicon.png`);
    await sharp(favBuf).resize(180, 180).png().toFile(`${wsPublic}/apple-touch-icon.png`);
    await sharp(favBuf).resize(512, 512).png().toFile(`${wsPublic}/app-icon-512.png`);
  }

  // Also save in ncert.nextsem.online public so worksheets can embed it
  fs.writeFileSync('public/ws-badge.svg', svgWsBadge);
  fs.writeFileSync('public/ws-logo.svg', svgWsWithText);
  await sharp(Buffer.from(svgWsWithText)).png().toFile('public/ws-logo.png');
  await sharp(Buffer.from(svgWsBadge)).png().toFile('public/ws-badge.png');

  console.log('SUCCESS: WS (Worksheet) branded badge and icons generated for worksheet.nextsem.online & worksheets!');
}

buildWsLogos();
