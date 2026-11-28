const fs = require('fs');
const sharp = require('sharp');

// Logo with 'NCERT' inside the squircle badge
// Squircle with dark background, neon green border, and bold 'NCERT' inside
const svgNcertBadge = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 144" width="240" height="144">
  <defs>
    <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="0" dy="4" stdDeviation="5" flood-color="#000000" flood-opacity="0.35"/>
    </filter>
  </defs>
  <!-- Background Squircle / Rounded Rect -->
  <rect x="6" y="6" width="228" height="132" rx="36" ry="36" fill="#07141f" stroke="#10b981" stroke-width="4" filter="url(#shadow)"/>
  <!-- NCERT Bold Monogram/Text inside badge -->
  <g font-family="'Arial Rounded MT Bold', 'Nunito', 'Segoe UI', system-ui, sans-serif" font-weight="900" font-size="52" text-anchor="middle" dominant-baseline="central" letter-spacing="3">
    <text x="120" y="72" fill="#ffffff">
      <tspan fill="#00d084">NC</tspan><tspan fill="#ffffff">ERT</tspan>
    </text>
  </g>
</svg>`;

// Vertical / stacked version with Nextsem below
const svgNcertWithNextsem = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 210" width="240" height="210">
  <defs>
    <filter id="shadow2" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="0" dy="4" stdDeviation="5" flood-color="#000000" flood-opacity="0.35"/>
    </filter>
  </defs>
  <rect x="6" y="6" width="228" height="132" rx="36" ry="36" fill="#07141f" stroke="#10b981" stroke-width="4" filter="url(#shadow2)"/>
  <g font-family="'Arial Rounded MT Bold', 'Nunito', 'Segoe UI', system-ui, sans-serif" font-weight="900" font-size="52" text-anchor="middle" dominant-baseline="central" letter-spacing="3">
    <text x="120" y="72">
      <tspan fill="#00d084">NC</tspan><tspan fill="#ffffff">ERT</tspan>
    </text>
  </g>
  <text x="120" y="180" font-family="'Segoe UI', -apple-system, Roboto, sans-serif" font-weight="900" font-size="24" fill="#0f172a" text-anchor="middle" letter-spacing="4">BY NEXTSEM</text>
</svg>`;

const svgNcertDarkWithNextsem = svgNcertWithNextsem.replace('fill="#0f172a"', 'fill="#f8fafc"');

// Square Favicon version for browser tab
const svgSquareFavicon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128" width="128" height="128">
  <rect x="4" y="4" width="120" height="120" rx="30" ry="30" fill="#07141f" stroke="#10b981" stroke-width="4"/>
  <g font-family="'Arial Rounded MT Bold', 'Nunito', 'Segoe UI', system-ui, sans-serif" font-weight="900" font-size="34" text-anchor="middle" dominant-baseline="central" letter-spacing="1">
    <text x="64" y="65">
      <tspan fill="#00d084">NC</tspan><tspan fill="#ffffff">ERT</tspan>
    </text>
  </g>
</svg>`;

async function updateAll() {
  fs.writeFileSync('public/ncert-badge.svg', svgNcertBadge);
  fs.writeFileSync('public/ncert-by-nextsem-logo.svg', svgNcertWithNextsem);
  fs.writeFileSync('public/favicon.svg', svgSquareFavicon);

  const badgeBuf = Buffer.from(svgNcertBadge);
  const favBuf = Buffer.from(svgSquareFavicon);
  const logoBuf = Buffer.from(svgNcertWithNextsem);
  const darkLogoBuf = Buffer.from(svgNcertDarkWithNextsem);

  // Logos for ncert.nextsem.online
  await sharp(badgeBuf).png().toFile('public/app-logo.png');
  await sharp(badgeBuf).png().toFile('public/app-logo-ncert.png');
  await sharp(logoBuf).png().toFile('public/ncert-logo-light.png');
  await sharp(darkLogoBuf).png().toFile('public/ncert-logo-dark.png');
  await sharp(logoBuf).png().toFile('public/ns-ncert-logo.png');
  await sharp(darkLogoBuf).png().toFile('public/ns-ncert-logo-dark.png');

  // Favicons
  await sharp(favBuf).resize(16, 16).png().toFile('public/favicon-16x16.png');
  await sharp(favBuf).resize(32, 32).png().toFile('public/favicon-32x32.png');
  await sharp(favBuf).resize(48, 48).png().toFile('public/favicon.png');
  await sharp(favBuf).resize(180, 180).png().toFile('public/apple-touch-icon.png');
  await sharp(favBuf).resize(192, 192).png().toFile('public/app-icon-192.png');
  await sharp(favBuf).resize(512, 512).png().toFile('public/app-icon-512.png');

  // Sync to worksheet.nextsem.online
  const wsPublic = '../worksheet.nextsem.online/public';
  if (fs.existsSync(wsPublic)) {
    fs.writeFileSync(`${wsPublic}/favicon.svg`, svgSquareFavicon);
    await sharp(favBuf).resize(16, 16).png().toFile(`${wsPublic}/favicon-16x16.png`);
    await sharp(favBuf).resize(32, 32).png().toFile(`${wsPublic}/favicon-32x32.png`);
    await sharp(favBuf).resize(48, 48).png().toFile(`${wsPublic}/favicon.png`);
    await sharp(favBuf).resize(512, 512).png().toFile(`${wsPublic}/app-icon-512.png`);
    await sharp(logoBuf).png().toFile(`${wsPublic}/ns-ncert-logo.png`);
  }

  console.log('SUCCESS: Generated NCERT branded badge logos and updated browser favicons across ncert & worksheet portals!');
}

updateAll();
