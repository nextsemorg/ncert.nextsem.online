const fs = require('fs');
const path = require('path');

const schemaPath = path.resolve('src/data/ts_grewal_ch17_36pages_workbook.json');
const schema = JSON.parse(fs.readFileSync(schemaPath, 'utf8'));
const pagesList = Object.values(schema);

console.log('Generating Guided Worksheets 1 to 20 adhering to Rules 11-15...');

for (let i = 1; i <= 20; i++) {
  const pageData = pagesList[i - 1];
  const pageNo = i;
  const questions = pageData.questions || [];

  // Determine if it is a pure theoretical page (like Page 1, 2) or Numerical Journal page (Page 3 to 20)
  const isTheoretical = pageNo <= 2;

  let contentHtml = '';

  if (isTheoretical) {
    // High contrast Q&A format with 1 solved model answer + DIY answer spaces
    contentHtml = `
      <div class="q-container">
        <div class="q-head-row">
          <span class="q-title">${pageData.topic} [Foundational Concept Mastery]:</span>
          <span class="q-score">10 Marks | Time: 15 Mins</span>
        </div>
        <div class="q-body">
          ${pageData.summary} Study the <strong>Pre-filled Model Answer Q1</strong> below as your benchmark, then write complete answers for <strong>Q2 and Q3</strong> based on facing Page 17.${pageNo}:
        </div>
        <div class="hint-box">
          💡 <strong>Key Rules & Hints:</strong> ${questions.map(q => q.hint).filter(Boolean).join(' • ')}
        </div>
        <div class="starter-box">
          ✍️ <strong>Takeoff Guidance:</strong> For Q2, categorize by the 3 stages: Recording (Books of Original Entry), Posting (Ledgers), and Balancing (Trial Balance). For Q3, clearly state impact on Trial Balance agreement.
        </div>
      </div>

      <div class="theory-box">
        <!-- Q1 Model Solved -->
        <div class="theory-card row-solved">
          <div class="card-head">
            <span class="card-title">${questions[0].qNo} — [3 Marks]</span>
            <span class="badge-solved">MODEL ANSWER</span>
          </div>
          <div class="card-q">${questions[0].q}</div>
          <div class="card-sol">
            <strong>Model Solution:</strong><br>
            ${questions[0].solution.replace(/\n/g, '<br>')}
          </div>
        </div>

        <!-- Q2 Student DIY -->
        <div class="theory-card">
          <div class="card-head">
            <span class="card-title">${questions[1].qNo} — [3 Marks]</span>
            <span class="badge-diy">DO IT</span>
          </div>
          <div class="card-q">${questions[1].q}</div>
          <div class="diy-ruled-space">
            <div class="ruled-blank-line"></div>
            <div class="ruled-blank-line"></div>
            <div class="ruled-blank-line"></div>
            <div class="ruled-blank-line"></div>
          </div>
        </div>

        <!-- Q3 Student DIY -->
        <div class="theory-card">
          <div class="card-head">
            <span class="card-title">${questions[2].qNo} — [4 Marks]</span>
            <span class="badge-diy">DO IT</span>
          </div>
          <div class="card-q">${questions[2].q}</div>
          <div class="diy-ruled-space">
            <div class="ruled-blank-line"></div>
            <div class="ruled-blank-line"></div>
            <div class="ruled-blank-line"></div>
            <div class="ruled-blank-line"></div>
            <div class="ruled-blank-line"></div>
          </div>
        </div>
      </div>
    `;
  } else {
    // Numerical Rectification Journal Format (Pre-filled Model Entry + DIY Blank Rows)
    // Extract transactions
    const q1 = questions[0] || { qNo: 'Item 1', q: '', hint: '', solution: '' };
    const q2 = questions[1] || { qNo: 'Item 2', q: '', hint: '', solution: '' };
    const q3 = questions[2] || { qNo: 'Item 3', q: '', hint: '', solution: '' };

    // Format Q1 solution for the model row
    const solLines = q1.solution ? q1.solution.split('\n') : ['Rectification Entry'];
    const debitLine = solLines[0] || '';
    const creditLine = solLines[1] || '';
    const narrationLine = solLines.slice(2).join(' ') || '(Being rectification entry recorded)';

    contentHtml = `
      <div class="q-container">
        <div class="q-head-row">
          <span class="q-title">${pageData.topic} [Practical Journal Practice]:</span>
          <span class="q-score">10 Marks | Time: 15 Mins</span>
        </div>
        <div class="q-body">
          Based on facing left page (T.S. Grewal Page 17.${pageNo}), analyze and rectify the accounting errors. Observe the <strong>Pre-filled Model Rectification Entry (1)</strong>, then pass the required rectifying entries for <strong>(2) & (3)</strong> in proper journal format with narrations:
        </div>
        <ul class="sub-transactions">
          <li><strong>(1)</strong> ${q1.q.replace(/\n/g, ' ')}</li>
          <li><strong>(2)</strong> ${q2.q.replace(/\n/g, ' ')}</li>
          <li><strong>(3)</strong> ${q3.q.replace(/\n/g, ' ')}</li>
        </ul>
        <div class="hint-box">
          💡 <strong>Key Rules & Hints:</strong> ${[q1.hint, q2.hint, q3.hint].filter(Boolean).join(' • ')}
        </div>
        <div class="starter-box">
          ✍️ <strong>Guided Flow & Takeoff:</strong> Entry (1) is solved below as your benchmark takeoff. For Entry (2), reverse the incorrect account and debit/credit the rightful account. For Entry (3), verify whether Suspense Account is required.
        </div>
      </div>

      <div class="journal-box">
        <div class="journal-title">RECTIFYING JOURNAL ENTRIES (T.S. GREWAL FORMAT)</div>
        <table class="journal-table">
          <thead>
            <tr>
              <th style="width: 32pt;">Date</th>
              <th>Particulars (Account Titles & Narration)</th>
              <th style="width: 25pt;">L.F.</th>
              <th style="width: 58pt;">Debit (₹)</th>
              <th style="width: 58pt;">Credit (₹)</th>
            </tr>
          </thead>
          <tbody>
            <!-- Pre-filled Entry (1) -->
            <tr class="row-solved">
              <td style="text-align: center; font-weight: 800;">(1)<br><span class="badge-solved">MODEL</span></td>
              <td>
                <div class="entry-dr">${debitLine}</div>
                <div class="entry-cr">${creditLine}</div>
                <div class="entry-narration">${narrationLine}</div>
              </td>
              <td style="text-align: center;">—</td>
              <td style="text-align: right; font-weight: 800; vertical-align: top; padding-top: 4pt;">Applied</td>
              <td style="text-align: right; font-weight: 800; vertical-align: bottom; padding-bottom: 8pt;">Applied</td>
            </tr>

            <!-- Student Blank Entry (2) -->
            <tr>
              <td style="text-align: center; font-weight: 800;">(2)<br><span class="badge-diy">DO IT</span></td>
              <td>
                <div style="font-weight: 700; color: #000000; margin-bottom: 2pt;">[Rectifying Entry for: ${q2.qNo}]</div>
                <div class="ruled-blank-line"></div>
                <div class="ruled-blank-line"></div>
                <div class="ruled-blank-line"></div>
                <div class="ruled-blank-line"></div>
              </td>
              <td style="text-align: center;"></td>
              <td>
                <div class="ruled-blank-line"></div>
                <div class="ruled-blank-line"></div>
                <div class="ruled-blank-line"></div>
                <div class="ruled-blank-line"></div>
              </td>
              <td>
                <div class="ruled-blank-line"></div>
                <div class="ruled-blank-line"></div>
                <div class="ruled-blank-line"></div>
                <div class="ruled-blank-line"></div>
              </td>
            </tr>

            <!-- Student Blank Entry (3) -->
            <tr>
              <td style="text-align: center; font-weight: 800;">(3)<br><span class="badge-diy">DO IT</span></td>
              <td>
                <div style="font-weight: 700; color: #000000; margin-bottom: 2pt;">[Rectifying Entry for: ${q3.qNo}]</div>
                <div class="ruled-blank-line"></div>
                <div class="ruled-blank-line"></div>
                <div class="ruled-blank-line"></div>
                <div class="ruled-blank-line"></div>
              </td>
              <td style="text-align: center;"></td>
              <td>
                <div class="ruled-blank-line"></div>
                <div class="ruled-blank-line"></div>
                <div class="ruled-blank-line"></div>
                <div class="ruled-blank-line"></div>
              </td>
              <td>
                <div class="ruled-blank-line"></div>
                <div class="ruled-blank-line"></div>
                <div class="ruled-blank-line"></div>
                <div class="ruled-blank-line"></div>
              </td>
            </tr>

          </tbody>
        </table>
      </div>
    `;
  }

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Class 11 Accountancy - Sheet ${pageNo}</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap" rel="stylesheet">
  <style>
    @page {
      size: 595.28pt 841.89pt;
      margin: 12pt 16pt;
    }
    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }
    body {
      font-family: 'Inter', -apple-system, sans-serif;
      background: #ffffff;
      color: #000000;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
      width: 563.28pt;
      height: 817.89pt;
      margin: 0 auto;
    }

    .worksheet-page {
      width: 100%;
      height: 100%;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
    }

    /* Master WS Header */
    .master-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      border: 1.5pt solid #000000;
      border-radius: 6pt;
      padding: 4.5pt 10pt;
      background: #ffffff;
      margin-bottom: 5pt;
    }
    .header-left {
      display: flex;
      align-items: center;
      gap: 10pt;
    }
    .header-logo-container {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
    }
    .header-logo-badge {
      display: flex;
      align-items: center;
      justify-content: center;
      background: #07141f;
      width: 25pt;
      height: 25pt;
      border-radius: 5pt;
      box-shadow: 0 1pt 3pt rgba(0,0,0,0.3);
    }
    .logo-w {
      color: #00d084;
      font-size: 12.5pt;
      font-weight: 900;
      font-family: 'Inter', sans-serif;
      margin-right: -1pt;
    }
    .logo-s {
      color: #ffffff;
      font-size: 12.5pt;
      font-weight: 900;
      font-family: 'Inter', sans-serif;
    }
    .logo-ws-text {
      font-size: 6.5pt;
      font-weight: 800;
      letter-spacing: 0.8pt;
      color: #000000;
      margin-top: 1pt;
    }

    .header-titles {
      display: flex;
      flex-direction: column;
    }
    .header-main-title {
      font-size: 10pt;
      font-weight: 900;
      color: #000000;
      letter-spacing: 0.2pt;
    }
    .header-sub-title {
      font-size: 7.8pt;
      font-weight: 700;
      color: #000000;
      margin-top: 1pt;
    }

    .header-badges {
      display: flex;
      flex-direction: column;
      align-items: flex-end;
      gap: 2pt;
    }
    .header-pill {
      background: #000000;
      color: #ffffff;
      font-size: 7.5pt;
      font-weight: 800;
      padding: 2.5pt 8pt;
      border-radius: 12pt;
      letter-spacing: 0.3pt;
    }
    .header-meta {
      font-size: 7pt;
      font-weight: 800;
      color: #000000;
    }

    /* Student Metadata Strip */
    .student-meta-strip {
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 8pt;
      font-weight: 800;
      color: #000000;
      border-bottom: 1.5pt solid #000000;
      padding-bottom: 3.5pt;
      margin-bottom: 5pt;
    }
    .meta-field {
      display: inline-block;
      border-bottom: 1pt solid #000000;
      width: 110pt;
      margin-left: 4pt;
    }

    /* Content Area */
    .content-area {
      flex: 1;
      display: flex;
      flex-direction: column;
      gap: 5pt;
    }

    /* Question Container */
    .q-container {
      border: 1.5pt solid #000000;
      border-radius: 5pt;
      padding: 5pt 8pt;
      background: #ffffff;
    }
    .q-head-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 3pt;
      padding-bottom: 2.5pt;
      border-bottom: 1pt solid #000000;
    }
    .q-title {
      font-size: 8.8pt;
      font-weight: 900;
      color: #000000;
    }
    .q-score {
      font-size: 7.2pt;
      font-weight: 900;
      background: #000000;
      color: #ffffff;
      padding: 1.5pt 5pt;
      border-radius: 3pt;
    }
    .q-body {
      font-size: 8.2pt;
      font-weight: 700;
      line-height: 1.35;
      color: #000000;
      margin-bottom: 3pt;
    }
    .sub-transactions {
      font-size: 7.6pt;
      font-weight: 600;
      color: #000000;
      margin-left: 10pt;
      line-height: 1.3;
      margin-bottom: 3pt;
    }
    .sub-transactions li {
      margin-bottom: 1.5pt;
    }

    /* Hint Box */
    .hint-box {
      background: #f0fdf4;
      border-left: 3pt solid #10b981;
      border-top: 1pt solid #86efac;
      border-right: 1pt solid #86efac;
      border-bottom: 1pt solid #86efac;
      padding: 3pt 6pt;
      font-size: 7.2pt;
      font-weight: 700;
      line-height: 1.3;
      color: #000000;
      border-radius: 3pt;
      margin-bottom: 2.5pt;
    }

    /* Starter Box */
    .starter-box {
      background: #fffbeb;
      border-left: 3pt solid #f59e0b;
      border-top: 1pt solid #fde68a;
      border-right: 1pt solid #fde68a;
      border-bottom: 1pt solid #fde68a;
      padding: 3pt 6pt;
      font-size: 7.2pt;
      font-weight: 700;
      line-height: 1.3;
      color: #000000;
      border-radius: 3pt;
    }

    /* Theory Cards */
    .theory-box {
      display: flex;
      flex-direction: column;
      gap: 5pt;
      flex: 1;
    }
    .theory-card {
      border: 1.5pt solid #000000;
      border-radius: 4pt;
      padding: 5pt 7pt;
      background: #ffffff;
      flex: 1;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
    }
    .theory-card.row-solved {
      background: #f8fafc;
    }
    .card-head {
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-bottom: 0.75pt solid #000000;
      padding-bottom: 2pt;
      margin-bottom: 3pt;
    }
    .card-title {
      font-size: 8pt;
      font-weight: 900;
      color: #000000;
    }
    .card-q {
      font-size: 7.8pt;
      font-weight: 700;
      line-height: 1.3;
      color: #000000;
      margin-bottom: 3pt;
    }
    .card-sol {
      font-size: 7.5pt;
      font-weight: 600;
      line-height: 1.35;
      color: #0f172a;
      background: #eff6ff;
      border: 1pt solid #bfdbfe;
      border-radius: 3pt;
      padding: 4pt 6pt;
    }
    .diy-ruled-space {
      margin-top: 2pt;
    }

    /* Journal Entry Table */
    .journal-box {
      border: 1.5pt solid #000000;
      border-radius: 4pt;
      overflow: hidden;
      margin-top: 2pt;
      flex: 1;
      display: flex;
      flex-direction: column;
    }
    .journal-title {
      background: #000000;
      color: #ffffff;
      font-size: 7.8pt;
      font-weight: 900;
      text-align: center;
      padding: 2.5pt;
      letter-spacing: 0.5pt;
    }
    .journal-table {
      width: 100%;
      border-collapse: collapse;
      font-size: 7.5pt;
      color: #000000;
      flex: 1;
    }
    .journal-table th {
      background: #f1f5f9;
      border: 1pt solid #000000;
      padding: 2.5pt 4pt;
      font-weight: 900;
      text-align: center;
    }
    .journal-table td {
      border: 1pt solid #000000;
      padding: 2.5pt 4pt;
      vertical-align: middle;
    }

    .row-solved {
      background: #f8fafc;
    }
    .entry-dr {
      font-weight: 800;
    }
    .entry-cr {
      font-weight: 800;
      padding-left: 14pt;
    }
    .entry-narration {
      font-size: 6.8pt;
      font-style: italic;
      font-weight: 600;
      color: #1e293b;
      padding-left: 6pt;
    }
    .badge-solved {
      display: inline-block;
      background: #10b981;
      color: #ffffff;
      font-size: 5.8pt;
      font-weight: 900;
      padding: 0.5pt 3pt;
      border-radius: 2pt;
      margin-right: 2pt;
    }
    .badge-diy {
      display: inline-block;
      background: #f59e0b;
      color: #000000;
      font-size: 5.8pt;
      font-weight: 900;
      padding: 0.5pt 3pt;
      border-radius: 2pt;
      margin-right: 2pt;
    }

    .ruled-blank-line {
      border-bottom: 0.75pt dashed #94a3b8;
      height: 12pt;
      width: 100%;
    }

    /* Page Footer */
    .page-footer {
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-top: 1.5pt solid #000000;
      padding-top: 3pt;
      font-size: 7pt;
      font-weight: 800;
      color: #000000;
      margin-top: 4pt;
    }
  </style>
</head>
<body>
  <div class="worksheet-page">
    
    <!-- Header -->
    <header class="master-header">
      <div class="header-left">
        <div class="header-logo-container">
          <div class="header-logo-badge">
            <span class="logo-w">W</span>
            <span class="logo-s">S</span>
          </div>
          <span class="logo-ws-text">WORKSHEET</span>
        </div>

        <div class="header-titles">
          <div class="header-main-title">NEXTSEM STUDYGUIDE | T.S. GREWAL ACCOUNTANCY (CLASS 11)</div>
          <div class="header-sub-title">Chapter 17: Rectification of Errors • Facing Page 17.${pageNo} (${pageData.topic})</div>
        </div>
      </div>

      <div class="header-badges">
        <span class="header-pill">RIGHT FACING PAGE (Sheet ${pageNo})</span>
        <span class="header-meta">Guided Journal Practice | Marks: 10</span>
      </div>
    </header>

    <!-- Student Metadata -->
    <div class="student-meta-strip">
      <span>Student Name: <span class="meta-field"></span></span>
      <span>Roll No: <span class="meta-field" style="width: 70pt;"></span></span>
      <span>Date: <span class="meta-field" style="width: 70pt;"></span></span>
      <span>Facing Book Page: <strong>17.${pageNo}</strong></span>
    </div>

    <!-- Content Area -->
    <div class="content-area">
      ${contentHtml}
    </div>

    <!-- Footer -->
    <footer class="page-footer">
      <span>NextSem StudyGuide | worksheet.nextsem.online | T.S. Grewal Chapter 17: Rectification of Errors</span>
      <span>Laser Print Standard A4 Worksheet | Facing Right Page (Book P. 17.${pageNo}) | Marks: [ &nbsp;&nbsp;&nbsp; / 10 ]</span>
    </footer>

  </div>
</body>
</html>`;

  fs.writeFileSync(`public/acc11_ch17_ws${pageNo}_a4.html`, html);
}

console.log('SUCCESS: All 20 Guided Journal Worksheets generated in public/acc11_ch17_ws[1-20]_a4.html!');
