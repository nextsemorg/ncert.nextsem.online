const fs = require('fs');
const path = require('path');

const publicDir = path.join(__dirname, '../public');
const files = fs.readdirSync(publicDir).filter(f => f.endsWith('.html') && !f.startsWith('404'));
const baseUrl = 'https://ncert.nextsem.online';

const urls = [
  { loc: `${baseUrl}/`, changefreq: 'daily', priority: '1.0' },
  { loc: `${baseUrl}/kids-kg`, changefreq: 'weekly', priority: '0.9' },
  { loc: `${baseUrl}/bilingual-pdf-merger`, changefreq: 'weekly', priority: '0.8' },
  { loc: `${baseUrl}/ts-grewal-class11`, changefreq: 'weekly', priority: '0.8' }
];

files.forEach(f => {
  const slug = f === 'index.html' ? '' : f.replace(/\.html$/, '');
  if (!slug) return;
  const url = `${baseUrl}/${slug}`;
  if (!urls.some(u => u.loc === url)) {
    urls.push({ loc: url, changefreq: 'weekly', priority: '0.8' });
  }
});

const xmlHeader = '<?xml version="1.0" encoding="UTF-8"?>';
const xmlBody = urls.map(u => 
  `  <url>\n    <loc>${u.loc}</loc>\n    <changefreq>${u.changefreq}</changefreq>\n    <priority>${u.priority}</priority>\n  </url>`
).join('\n');

const fullXml = `${xmlHeader}\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${xmlBody}\n</urlset>\n`;

fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), fullXml, 'utf8');

// Also create robots.txt
const robotsTxt = `User-agent: *\nAllow: /\n\nSitemap: ${baseUrl}/sitemap.xml\n`;
fs.writeFileSync(path.join(publicDir, 'robots.txt'), robotsTxt, 'utf8');

console.log(`Generated sitemap.xml with ${urls.length} URLs and robots.txt`);
