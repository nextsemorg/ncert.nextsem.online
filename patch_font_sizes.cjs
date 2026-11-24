const fs = require('fs');
let html = fs.readFileSync('C:/Users/Manoj/nextsemorg/ncert.nextsem.online/public/class7-sst-part2-ch2-india-and-her-neighbours-insitu-workbook.html', 'utf8');

const iStart = html.indexOf('    .wb-title {');
const iEnd = html.indexOf('.thought-body.show { display: block; }');

if (iStart !== -1 && iEnd !== -1) {
  const replacement = `    .wb-title {
      font-size: 1.18rem;
      font-weight: 900;
      color: var(--text-main);
      letter-spacing: -0.01em;
    }

    .wb-subtitle {
      font-size: 0.88rem;
      font-weight: 600;
      color: var(--accent-sky);
      margin-top: 2px;
    }

    /* Section Navigation Scroller */
    .sections-nav-bar {
      padding: 10px 16px;
      background: var(--bg-card);
      border-bottom: 1.5px solid var(--border-color);
      display: flex;
      gap: 8px;
      overflow-x: auto;
      flex-shrink: 0;
      scrollbar-width: thin;
    }

    .sec-tab-btn {
      padding: 7px 16px;
      background: var(--bg-surface);
      border: 1.5px solid var(--border-color);
      border-radius: 9999px;
      font-size: 0.88rem;
      font-weight: 700;
      color: var(--text-muted);
      cursor: pointer;
      white-space: nowrap;
      transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
    }

    .sec-tab-btn:hover {
      color: var(--text-main);
      border-color: var(--accent-sky);
      transform: translateY(-1px);
    }

    .sec-tab-btn.active {
      background: linear-gradient(135deg, #0284c7 0%, #0369a1 100%);
      color: #ffffff;
      border-color: #38bdf8;
      box-shadow: 0 4px 14px rgba(2, 132, 199, 0.45);
      font-weight: 800;
    }

    /* Scrollable Workbook Content */
    .workbook-content-scroll {
      flex: 1;
      overflow-y: auto;
      padding: 22px;
      display: flex;
      flex-direction: column;
      gap: 22px;
      scroll-behavior: smooth;
    }

    /* Workbook Section Card */
    .wb-card {
      background: var(--bg-surface);
      border: 1.5px solid var(--border-color);
      border-radius: 18px;
      padding: 22px;
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
      display: flex;
      flex-direction: column;
      gap: 18px;
      scroll-margin-top: 14px;
      transition: all 0.25s ease;
    }

    .wb-card:hover {
      border-color: var(--border-glow);
      box-shadow: 0 8px 30px rgba(2, 132, 199, 0.15);
    }

    .wb-card-head {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 12px;
      border-bottom: 1px solid var(--border-color);
      padding-bottom: 12px;
    }

    .wb-card-title-en {
      font-size: 1.28rem;
      font-weight: 900;
      color: var(--text-main);
      line-height: 1.35;
      letter-spacing: -0.01em;
    }

    .wb-card-title-hi {
      font-size: 1.08rem;
      font-weight: 700;
      color: var(--accent-sky);
      line-height: 1.4;
      margin-top: 4px;
    }

    .wb-badge {
      background: rgba(56, 189, 248, 0.18);
      border: 1.5px solid rgba(56, 189, 248, 0.4);
      color: var(--accent-sky);
      font-size: 0.84rem;
      font-weight: 800;
      padding: 5px 12px;
      border-radius: 8px;
      white-space: nowrap;
    }

    .btn-sync-pdf {
      background: rgba(16, 185, 129, 0.16);
      border: 1.5px solid rgba(16, 185, 129, 0.4);
      color: #34d399;
      padding: 6px 14px;
      border-radius: 8px;
      font-size: 0.84rem;
      font-weight: 800;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 5px;
      margin-top: 8px;
      transition: all 0.2s ease;
    }

    .btn-sync-pdf:hover {
      background: rgba(16, 185, 129, 0.28);
      transform: scale(1.02);
    }

    .wb-summary-box {
      background: var(--bg-card);
      border-left: 4.5px solid var(--accent-sky);
      padding: 16px 18px;
      border-radius: 0 12px 12px 0;
      font-size: 1.02rem;
      line-height: 1.65;
    }

    .wb-summary-en {
      color: var(--text-main);
      margin-bottom: 6px;
      font-weight: 500;
    }

    .wb-summary-hi {
      color: var(--text-muted);
      font-size: 0.96rem;
      line-height: 1.55;
    }

    /* Question Item Inside Section */
    .q-box {
      background: var(--bg-card);
      border: 1.5px solid var(--border-color);
      border-radius: 14px;
      padding: 18px;
      display: flex;
      flex-direction: column;
      gap: 12px;
      box-shadow: 0 2px 10px rgba(0, 0, 0, 0.12);
    }

    .q-tag {
      font-size: 0.76rem;
      font-weight: 900;
      padding: 4px 10px;
      border-radius: 6px;
      align-self: flex-start;
      text-transform: uppercase;
      letter-spacing: 0.04em;
    }

    .tag-mcq { background: rgba(56, 189, 248, 0.22); color: #38bdf8; border: 1px solid rgba(56, 189, 248, 0.4); }
    .tag-fill { background: rgba(245, 158, 11, 0.22); color: #f59e0b; border: 1px solid rgba(245, 158, 11, 0.4); }
    .tag-thought { background: rgba(168, 85, 247, 0.22); color: #c084fc; border: 1px solid rgba(168, 85, 247, 0.4); }

    .q-label-en {
      font-size: 1.1rem;
      font-weight: 800;
      color: var(--text-main);
      line-height: 1.45;
    }

    .q-label-hi {
      font-size: 1.0rem;
      font-weight: 600;
      color: var(--text-dim);
      line-height: 1.45;
    }

    /* MCQ Grid */
    .mcq-grid {
      display: grid;
      grid-template-columns: 1fr;
      gap: 9px;
      margin-top: 6px;
    }

    .btn-mcq-opt {
      background: var(--bg-surface);
      border: 1.5px solid var(--border-color);
      border-radius: 10px;
      padding: 12px 16px;
      text-align: left;
      font-size: 1.0rem;
      color: var(--text-main);
      cursor: pointer;
      display: flex;
      flex-direction: column;
      gap: 4px;
      transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
      line-height: 1.4;
    }

    .btn-mcq-opt:hover {
      background: var(--bg-card-hover);
      border-color: var(--accent-sky);
      transform: translateX(4px);
    }

    .btn-mcq-opt.correct {
      background: rgba(16, 185, 129, 0.22) !important;
      border-color: #10b981 !important;
      color: #34d399 !important;
      box-shadow: 0 2px 12px rgba(16, 185, 129, 0.3);
    }

    .btn-mcq-opt.wrong {
      background: rgba(239, 68, 68, 0.22) !important;
      border-color: #ef4444 !important;
      color: #fca5a5 !important;
      box-shadow: 0 2px 12px rgba(239, 68, 68, 0.3);
    }

    .mcq-exp {
      margin-top: 10px;
      padding: 14px 16px;
      background: rgba(16, 185, 129, 0.14);
      border: 1.5px solid rgba(16, 185, 129, 0.4);
      border-radius: 10px;
      font-size: 0.96rem;
      line-height: 1.55;
      display: none;
    }

    .mcq-exp.show { display: block; }

    /* Fill in Blank */
    .fill-row {
      display: flex;
      gap: 10px;
      margin-top: 6px;
    }

    .fill-inp {
      flex: 1;
      background: var(--bg-surface);
      border: 1.5px solid var(--border-color);
      border-radius: 10px;
      padding: 11px 16px;
      color: var(--text-main);
      font-size: 1.0rem;
      outline: none;
      transition: border-color 0.2s ease;
    }

    .fill-inp:focus {
      border-color: var(--accent-sky);
      box-shadow: 0 0 0 3px rgba(56, 189, 248, 0.25);
    }

    .btn-check {
      background: linear-gradient(135deg, #0284c7 0%, #0369a1 100%);
      color: #ffffff;
      border: none;
      border-radius: 10px;
      padding: 11px 22px;
      font-size: 0.94rem;
      font-weight: 800;
      cursor: pointer;
      box-shadow: 0 2px 8px rgba(2, 132, 199, 0.35);
      transition: transform 0.15s ease;
    }

    .btn-check:hover {
      transform: scale(1.04);
    }

    .fill-feedback {
      font-size: 0.98rem;
      font-weight: 700;
      margin-top: 8px;
      line-height: 1.45;
      display: none;
    }

    .fill-feedback.show { display: block; }

    /* Thought Accordion */
    .btn-toggle-thought {
      background: rgba(168, 85, 247, 0.12);
      border: 1.5px solid rgba(168, 85, 247, 0.4);
      color: #c084fc;
      padding: 9px 16px;
      border-radius: 10px;
      font-size: 0.92rem;
      font-weight: 800;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      margin-top: 4px;
      transition: all 0.2s ease;
    }

    .btn-toggle-thought:hover {
      background: rgba(168, 85, 247, 0.22);
      border-color: #c084fc;
    }

    .thought-body {
      margin-top: 10px;
      padding: 16px 18px;
      background: var(--bg-surface);
      border: 1.5px solid var(--border-color);
      border-radius: 12px;
      font-size: 0.98rem;
      line-height: 1.65;
      display: none;
    }

`;

  html = html.substring(0, iStart) + replacement + html.substring(iEnd);
  fs.writeFileSync('C:/Users/Manoj/nextsemorg/ncert.nextsem.online/public/class7-sst-part2-ch2-india-and-her-neighbours-insitu-workbook.html', html, 'utf8');
  console.log('Successfully replaced typography & font sizes!');
} else {
  console.error('Could not locate indices:', iStart, iEnd);
}
