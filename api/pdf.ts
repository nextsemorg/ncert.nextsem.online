/**
 * Streams a public Google Drive PDF (handling Drive's virus-scan confirm token if needed)
 * or an official NCERT PDF with permissive CORS headers for our in-app PDF.js reader.
 */
export default async function handler(req: any, res: any) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Range');
  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }

  const driveId = typeof req.query?.id === 'string' ? req.query.id.trim() : '';
  const rawUrl = typeof req.query?.url === 'string' ? req.query.url.trim() : '';

  let targetUrl = '';
  if (driveId && /^[A-Za-z0-9_-]{10,80}$/.test(driveId)) {
    targetUrl = `https://drive.usercontent.google.com/download?id=${driveId}&export=download&confirm=t`;
  } else if (rawUrl && /^https:\/\/ncert\.nic\.in\/textbook\/pdf\/[a-z0-9_-]+\.pdf$/i.test(rawUrl)) {
    targetUrl = rawUrl;
  } else {
    return res.status(400).json({ error: 'Provide valid Drive ?id= or NCERT ?url=' });
  }

  try {
    let upstream = await fetch(targetUrl, {
      redirect: 'follow',
      headers: { 'User-Agent': 'Mozilla/5.0 NextSemPdfReader/1.0' }
    });

    const ct = upstream.headers.get('content-type') || '';
    if (ct.includes('text/html') && driveId) {
      const html = await upstream.text();
      const confirmMatch = html.match(/confirm=([0-9A-Za-z_-]+)/);
      const uuidMatch = html.match(/name="uuid"\s+value="([^"]+)"/);
      if (confirmMatch || uuidMatch) {
        const confirm = confirmMatch ? confirmMatch[1] : 't';
        const uuid = uuidMatch ? `&uuid=${encodeURIComponent(uuidMatch[1])}` : '';
        upstream = await fetch(
          `https://drive.usercontent.google.com/download?id=${driveId}&export=download&confirm=${confirm}${uuid}`,
          { redirect: 'follow', headers: { 'User-Agent': 'Mozilla/5.0 NextSemPdfReader/1.0' } }
        );
      }
    }

    if (!upstream.ok) {
      return res.status(upstream.status).json({ error: `Upstream returned ${upstream.status}` });
    }

    const buf = Buffer.from(await upstream.arrayBuffer());
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', 'inline');
    res.setHeader('Cache-Control', 'public, max-age=86400, s-maxage=86400');
    return res.status(200).send(buf);
  } catch (err: any) {
    return res.status(500).json({ error: err?.message || 'PDF proxy error' });
  }
}
