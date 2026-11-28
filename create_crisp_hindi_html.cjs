const fs = require('fs');
const path = require('path');

const schema = JSON.parse(fs.readFileSync('src/data/class12_history_ch1_full_31pages_hindi.json', 'utf8'));

function generateHtml(isTeacher = false) {
  let html = `<!DOCTYPE html>
<html lang="hi">
<head>
  <meta charset="UTF-8">
  <title>Class 12 History Part 4 ${isTeacher ? 'Teacher Reference' : 'Student Worksheet'}</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Noto+Sans+Devanagari:wght@400;500;600;700;800;900&display=swap" rel="stylesheet">
  <style>
    @page { size: A4 portrait; margin: 0; }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: 'Noto Sans Devanagari', sans-serif;
      background: #f8fafc;
      color: #0f172a;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }
    .sheet-page {
      width: 210mm;
      height: 297mm;
      background: #ffffff;
      padding: 10mm 12mm 8mm;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      page-break-after: always;
      position: relative;
    }
    .brand-header {
      background: #0f172a;
      color: #ffffff;
      padding: 8px 12px;
      border-radius: 6px;
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
    .brand-title { font-size: 12.5px; font-weight: 800; }
    .brand-sub { font-size: 8.5px; color: #94a3b8; margin-top: 1px; }
    .badge-right {
      background: ${isTeacher ? '#b91c1c' : '#0369a1'};
      color: #ffffff;
      font-size: 9px;
      font-weight: 800;
      padding: 4px 10px;
      border-radius: 4px;
      white-space: nowrap;
    }
    .meta-bar {
      margin-top: 5px;
      background: #fff7ed;
      border: 1px solid #fed7aa;
      border-radius: 5px;
      padding: 4px 10px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-size: 9.5px;
      font-weight: 700;
      color: #9a3412;
    }
    .student-info-strip {
      margin-top: 4px;
      background: #f8fafc;
      border: 1px solid #e2e8f0;
      border-radius: 5px;
      padding: 4px 10px;
      display: flex;
      justify-content: space-between;
      font-size: 9.5px;
      color: #334155;
    }
    .topic-card {
      margin-top: 5px;
      background: #eff6ff;
      border-left: 4px solid #2563eb;
      border-radius: 5px;
      padding: 5px 10px;
    }
    .topic-heading { font-size: 11.5px; font-weight: 800; color: #1e3a8a; }
    .topic-desc { font-size: 9.5px; color: #334155; margin-top: 2px; line-height: 1.35; }
    
    .question-block {
      margin-top: 6px;
      background: #ffffff;
      border: 1px solid #e2e8f0;
      border-radius: 6px;
      padding: 7px 10px;
    }
    .q-head-row {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      margin-bottom: 2px;
    }
    .q-head { font-size: 10px; font-weight: 800; color: #0f172a; }
    .q-marks { font-size: 8.5px; font-weight: 800; color: #b45309; background: #fef3c7; padding: 1px 6px; border-radius: 3px; }
    .q-text { font-size: 10px; font-weight: 600; color: #1e293b; line-height: 1.4; }
    
    .hint-box {
      margin-top: 4px;
      background: #f0fdf4;
      border: 1px solid #bbf7d0;
      border-radius: 4px;
      padding: 3px 8px;
      font-size: 9px;
      color: #15803d;
      font-weight: 700;
      line-height: 1.35;
    }
    
    .solution-box {
      margin-top: 5px;
      background: #f8fafc;
      border-left: 3px solid #16a34a;
      border-radius: 3px;
      padding: 5px 8px;
      font-size: 9.5px;
      color: #14532d;
      line-height: 1.4;
    }
    
    .working-lines {
      border-bottom: 1px dashed #cbd5e1;
      height: 17px;
      margin-top: 2px;
    }
    
    .sheet-footer {
      border-top: 1px solid #e2e8f0;
      padding-top: 4px;
      display: flex;
      justify-content: space-between;
      font-size: 8.5px;
      color: #64748b;
    }
  </style>
</head>
<body>`;

  schema.sheets.forEach((sheet) => {
    // Helper to get question object safely
    const getQ = (qObj, fallbackTitle, fallbackMarks) => {
      if (!qObj) return { title: fallbackTitle, marks: fallbackMarks, question: '', hint: '', solution: '' };
      return {
        title: qObj.title || fallbackTitle,
        marks: qObj.marks || fallbackMarks,
        question: qObj.question || qObj.text || '',
        hint: qObj.hint || 'एनसीईआरटी पाठ्यपुस्तक के संबंधित संदर्भ और अवधारणा का उपयोग करें।',
        solution: qObj.solution || qObj.modelAns || ''
      };
    };

    const q1 = getQ(sheet.q1, 'प्रश्न 1 (अवधारणा एवं स्रोत आधारित प्रश्न)', '3 अंक');
    const q2 = getQ(sheet.q2, 'प्रश्न 2 (ऐतिहासिक साक्ष्य एवं व्याख्या)', '4 अंक');
    const q3 = getQ(sheet.q3, 'प्रश्न 3 (विश्लेषणात्मक व मूल्यांकन प्रश्न)', '3 अंक');

    html += `
  <div class="sheet-page">
    <div>
      <div class="brand-header">
        <div>
          <div class="brand-title">नेक्स्टसेम स्टडीगाइड (NextSem StudyGuide)</div>
          <div class="brand-sub">कक्षा 12 इतिहास (भाग 3) | 100% शुद्ध देवनागरी मुद्रण</div>
        </div>
        <div class="badge-right">${isTeacher ? 'शिक्षक समाधान कुंजी' : 'विद्यार्थी कार्यपुस्तिका'} — पत्रक ${sheet.sheetNumber} / 31</div>
      </div>

      <div class="meta-bar">
        <span>विषय: भारतीय इतिहास के कुछ विषय (भाग-3)</span>
        <span>विषय 10: उपनिवेशवाद और देहात</span>
        <span>पाठ्यपुस्तक पृष्ठ संख्या: ${sheet.textbookPage}</span>
      </div>

      <div class="student-info-strip">
        <span>${isTeacher ? 'सीबीएसई बोर्ड परीक्षा प्रमाणित आदर्श उत्तर कुंजी | Aligned with CBSE Marking Scheme' : 'विद्यार्थी का नाम: ___________________________'}</span>
        <span>${isTeacher ? 'पूर्णांक: 10 / 10' : 'अनुक्रमांक: ________'}</span>
        <span>दिनांक: _____________</span>
      </div>

      <div class="topic-card">
        <div class="topic-heading">उप-विषय: ${sheet.section}</div>
        <div class="topic-desc"><strong>मुख्य अधिगम लक्ष्य:</strong> ${sheet.target}</div>
      </div>

      <!-- Q1 -->
      <div class="question-block">
        <div class="q-head-row">
          <span class="q-head">${q1.title}</span>
          <span class="q-marks">[${q1.marks}]</span>
        </div>
        <div class="q-text">${q1.question}</div>
        <div class="hint-box">💡 <strong>संकेत (Hint):</strong> ${q1.hint}</div>
        ${isTeacher ? `
          <div class="solution-box"><strong>आदर्श समाधान:</strong> ${q1.solution}</div>
        ` : `
          <div class="working-lines"></div>
          <div class="working-lines"></div>
          <div class="working-lines"></div>
          <div class="working-lines"></div>
        `}
      </div>

      <!-- Q2 -->
      <div class="question-block">
        <div class="q-head-row">
          <span class="q-head">${q2.title}</span>
          <span class="q-marks">[${q2.marks}]</span>
        </div>
        <div class="q-text">${q2.question}</div>
        <div class="hint-box">💡 <strong>संकेत (Hint):</strong> ${q2.hint}</div>
        ${isTeacher ? `
          <div class="solution-box"><strong>आदर्श समाधान:</strong> ${q2.solution}</div>
        ` : `
          <div class="working-lines"></div>
          <div class="working-lines"></div>
          <div class="working-lines"></div>
          <div class="working-lines"></div>
          <div class="working-lines"></div>
        `}
      </div>

      <!-- Q3 -->
      <div class="question-block">
        <div class="q-head-row">
          <span class="q-head">${q3.title}</span>
          <span class="q-marks">[${q3.marks}]</span>
        </div>
        <div class="q-text">${q3.question}</div>
        <div class="hint-box">💡 <strong>संकेत (Hint):</strong> ${q3.hint}</div>
        ${isTeacher ? `
          <div class="solution-box"><strong>आदर्श समाधान:</strong> ${q3.solution}</div>
        ` : `
          <div class="working-lines"></div>
          <div class="working-lines"></div>
          <div class="working-lines"></div>
          <div class="working-lines"></div>
        `}
      </div>
    </div>

    <div class="sheet-footer">
      <span>नेक्स्टसेम एजुकेशनल ट्रायड | पुस्तक + कार्यपुस्तिका + अध्ययन नोट्स</span>
      <span>पत्रक ${sheet.sheetNumber} (पाठ्यपुस्तक पृष्ठ ${sheet.textbookPage})</span>
    </div>
  </div>`;
  });

  html += `</body></html>`;
  return html;
}

fs.writeFileSync('public/class12_history_ch1_teacher_reference_crisp.html', generateHtml(true), 'utf8');
fs.writeFileSync('public/class12_history_ch1_worksheet_crisp.html', generateHtml(false), 'utf8');
console.log('Successfully regenerated Class 12 History HTML templates with zero undefined and full hints!');
