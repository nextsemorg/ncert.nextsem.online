const fs = require('fs');
const sharp = require('sharp');

// Create crisp square/rounded NS favicon SVG
const faviconSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128" width="128" height="128">
  <rect x="4" y="4" width="120" height="120" rx="30" ry="30" fill="#07141f" stroke="#10b981" stroke-width="4"/>
  <g font-family="'Arial Rounded MT Bold', 'Nunito', 'Segoe UI', system-ui, sans-serif" font-weight="900" font-size="70" text-anchor="middle" dominant-baseline="central">
    <text x="42" y="65" fill="#00d084">N</text>
    <text x="86" y="65" fill="#ffffff">S</text>
  </g>
</svg>`;

async function updateFavicons() {
  fs.writeFileSync('public/favicon.svg', faviconSvg);

  const buf = Buffer.from(faviconSvg);

  await sharp(buf).resize(16, 16).png().toFile('public/favicon-16x16.png');
  await sharp(buf).resize(32, 32).png().toFile('public/favicon-32x32.png');
  await sharp(buf).resize(48, 48).png().toFile('public/favicon.png');
  await sharp(buf).resize(180, 180).png().toFile('public/apple-touch-icon.png');
  await sharp(buf).resize(192, 192).png().toFile('public/app-icon-192.png');
  await sharp(buf).resize(512, 512).png().toFile('public/app-icon-512.png');

  // Also sync to dist if dist exists
  if (fs.existsSync('dist')) {
    fs.writeFileSync('dist/favicon.svg', faviconSvg);
    await sharp(buf).resize(16, 16).png().toFile('dist/favicon-16x16.png');
    await sharp(buf).resize(32, 32).png().toFile('dist/favicon-32x32.png');
    await sharp(buf).resize(48, 48).png().toFile('dist/favicon.png');
    await sharp(buf).resize(180, 180).png().toFile('dist/apple-touch-icon.png');
    await sharp(buf).resize(192, 192).png().toFile('dist/app-icon-192.png');
    await sharp(buf).resize(512, 512).png().toFile('dist/app-icon-512.png');
  }

  console.log('SUCCESS: Browser Favicons & Icons updated to NS badge in public & dist!');
}

updateFavicons();
