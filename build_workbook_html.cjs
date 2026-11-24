const fs = require('fs');

const pages = JSON.parse(fs.readFileSync('src/data/class7_sst_part2_ch1_workbook_data.json', 'utf8'));

const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=5.0">
  <title>Class 7 SST Part 2 Ch 1: The Story of Indian Farming — Complete 28-Page Interactive Workbook (Bilingual)</title>
  <meta name="description" content="NCERT Class 7 Social Science Exploring Society Part 2 Chapter 1: The Story of Indian Farming (भारतीय कृषि की कहानी) — Complete 28-Page Interactive Bilingual Workbook with page-by-page concept summaries, MCQs, fill in the blanks, and A5 printable study sheets.">
  <link rel="icon" href="data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>🌾</text></svg>">
  
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800;900&family=Noto+Sans+Devanagari:wght@400;500;600;700;800&family=JetBrains+Mono:wght@500;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200" />

  <style>
    :root {
      --bg-primary: #07130e;
      --bg-surface: #0e1e18;
      --bg-card: #142820;
      --bg-card-hover: #1b352b;
      --border-color: rgba(52, 211, 153, 0.18);
      --border-glow: rgba(16, 185, 129, 0.4);
      --text-main: #f0fdf4;
      --text-muted: #a7f3d0;
      --text-dim: #6ee7b7;
      --accent-green: #10b981;
      --accent-emerald: #059669;
      --accent-glow: #34d399;
      --accent-gold: #f59e0b;
      --accent-cyan: #06b6d4;
      --accent-red: #ef4444;
      --shadow-sm: 0 4px 12px rgba(0,0,0,0.3);
      --shadow-md: 0 10px 25px rgba(0,0,0,0.45);
      --shadow-glow: 0 0 25px rgba(16, 185, 129, 0.25);
      --radius-sm: 8px;
      --radius-md: 14px;
      --radius-lg: 20px;
    }

    [data-theme="light"] {
      --bg-primary: #f0fdf4;
      --bg-surface: #ffffff;
      --bg-card: #e8f5e9;
      --bg-card-hover: #dcfce7;
      --border-color: rgba(5, 150, 105, 0.2);
      --border-glow: rgba(5, 150, 105, 0.4);
      --text-main: #064e3b;
      --text-muted: #047857;
      --text-dim: #059669;
      --shadow-sm: 0 2px 8px rgba(6,78,59,0.08);
      --shadow-md: 0 8px 20px rgba(6,78,59,0.12);
      --shadow-glow: 0 0 20px rgba(5, 150, 105, 0.15);
    }

    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
      -webkit-tap-highlight-color: transparent;
    }

    body {
      font-family: 'Plus Jakarta Sans', 'Noto Sans Devanagari', -apple-system, sans-serif;
      background-color: var(--bg-primary);
      color: var(--text-main);
      line-height: 1.6;
      min-height: 100vh;
      display: flex;
      flex-direction: column;
      overflow-x: hidden;
    }

    /* Top Sticky Header */
    .top-navbar {
      position: sticky;
      top: 0;
      z-index: 100;
      background: rgba(7, 19, 14, 0.88);
      backdrop-filter: blur(14px);
      -webkit-backdrop-filter: blur(14px);
      border-bottom: 1px solid var(--border-color);
      padding: 10px 16px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
    }

    [data-theme="light"] .top-navbar {
      background: rgba(255, 255, 255, 0.92);
    }

    .brand-section {
      display: flex;
      align-items: center;
      gap: 12px;
      text-decoration: none;
    }

    .brand-logo {
      width: 40px;
      height: 40px;
      border-radius: 12px;
      background: linear-gradient(135deg, #10b981 0%, #059669 100%);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 22px;
      box-shadow: 0 4px 14px rgba(16, 185, 129, 0.4);
    }

    .brand-title {
      font-size: 1.05rem;
      font-weight: 800;
      color: var(--text-main);
      line-height: 1.2;
    }

    .brand-subtitle {
      font-size: 0.72rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: var(--accent-glow);
    }

    .header-actions {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .btn-header {
      background: var(--bg-card);
      border: 1px solid var(--border-color);
      color: var(--text-main);
      padding: 6px 12px;
      border-radius: 9999px;
      font-size: 0.82rem;
      font-weight: 700;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      cursor: pointer;
      transition: all 0.2s ease;
      text-decoration: none;
    }

    .btn-header:hover {
      background: var(--bg-card-hover);
      border-color: var(--accent-glow);
      transform: translateY(-1px);
    }

    /* Hero Banner */
    .hero-banner {
      background: linear-gradient(180deg, rgba(16, 185, 129, 0.12) 0%, rgba(7, 19, 14, 0) 100%);
      padding: 32px 16px 20px;
      text-align: center;
      position: relative;
    }

    .badge-pill {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 5px 14px;
      background: rgba(16, 185, 129, 0.15);
      border: 1px solid rgba(52, 211, 153, 0.35);
      border-radius: 9999px;
      font-size: 0.78rem;
      font-weight: 800;
      color: var(--accent-glow);
      margin-bottom: 12px;
      text-transform: uppercase;
      letter-spacing: 0.06em;
    }

    .hero-title {
      font-size: 1.85rem;
      font-weight: 900;
      line-height: 1.25;
      margin-bottom: 8px;
      background: linear-gradient(135deg, #ffffff 30%, #a7f3d0 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }

    [data-theme="light"] .hero-title {
      background: linear-gradient(135deg, #064e3b 30%, #059669 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }

    .hero-subtitle {
      font-size: 1.05rem;
      font-weight: 600;
      color: var(--text-dim);
      margin-bottom: 16px;
    }

    .hero-stats {
      display: flex;
      align-items: center;
      justify-content: center;
      flex-wrap: wrap;
      gap: 16px;
      margin-top: 14px;
    }

    .stat-chip {
      background: var(--bg-card);
      border: 1px solid var(--border-color);
      border-radius: 12px;
      padding: 8px 16px;
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 0.85rem;
      font-weight: 700;
    }

    /* Page Navigation Bar */
    .page-nav-wrapper {
      position: sticky;
      top: 61px;
      z-index: 90;
      background: var(--bg-surface);
      border-bottom: 1px solid var(--border-color);
      padding: 10px 16px;
      box-shadow: 0 4px 15px rgba(0,0,0,0.25);
    }

    .page-nav-scroll {
      display: flex;
      align-items: center;
      gap: 6px;
      overflow-x: auto;
      scroll-behavior: smooth;
      padding-bottom: 4px;
      scrollbar-width: thin;
      scrollbar-color: var(--accent-green) transparent;
    }

    .page-nav-scroll::-webkit-scrollbar {
      height: 4px;
    }
    .page-nav-scroll::-webkit-scrollbar-thumb {
      background: var(--accent-green);
      border-radius: 4px;
    }

    .page-pill-btn {
      padding: 6px 12px;
      background: var(--bg-card);
      border: 1px solid var(--border-color);
      border-radius: 9999px;
      font-size: 0.8rem;
      font-weight: 700;
      color: var(--text-muted);
      cursor: pointer;
      white-space: nowrap;
      transition: all 0.2s ease;
      display: flex;
      align-items: center;
      gap: 4px;
    }

    .page-pill-btn:hover {
      background: var(--bg-card-hover);
      color: var(--text-main);
      border-color: var(--accent-glow);
    }

    .page-pill-btn.active {
      background: linear-gradient(135deg, #10b981 0%, #059669 100%);
      color: #ffffff;
      border-color: #34d399;
      box-shadow: 0 2px 10px rgba(16, 185, 129, 0.4);
    }

    /* Main Container */
    .workbook-container {
      max-width: 960px;
      width: 100%;
      margin: 20px auto;
      padding: 0 16px 60px;
      display: flex;
      flex-direction: column;
      gap: 24px;
    }

    /* Page Workbook Card */
    .page-card {
      background: var(--bg-surface);
      border: 1.5px solid var(--border-color);
      border-radius: var(--radius-lg);
      padding: 24px;
      box-shadow: var(--shadow-sm);
      transition: all 0.25s ease;
      position: relative;
      scroll-margin-top: 140px;
    }

    .page-card:hover {
      border-color: var(--border-glow);
      box-shadow: var(--shadow-glow);
    }

    .page-card-header {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 16px;
      margin-bottom: 16px;
      padding-bottom: 14px;
      border-bottom: 1px solid var(--border-color);
    }

    .page-number-tag {
      background: linear-gradient(135deg, #10b981 0%, #059669 100%);
      color: #ffffff;
      font-weight: 900;
      font-size: 0.85rem;
      padding: 4px 12px;
      border-radius: 8px;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      box-shadow: 0 2px 8px rgba(16, 185, 129, 0.35);
      flex-shrink: 0;
    }

    .page-titles {
      flex: 1;
    }

    .page-h2-en {
      font-size: 1.3rem;
      font-weight: 800;
      color: var(--text-main);
      line-height: 1.3;
      margin-bottom: 4px;
    }

    .page-h3-hi {
      font-size: 1.05rem;
      font-weight: 600;
      color: var(--accent-glow);
      line-height: 1.3;
    }

    .page-theme-badge {
      font-size: 0.72rem;
      font-weight: 800;
      padding: 3px 10px;
      border-radius: 9999px;
      background: rgba(245, 158, 11, 0.15);
      border: 1px solid rgba(245, 158, 11, 0.35);
      color: var(--accent-gold);
      white-space: nowrap;
    }

    /* Summary Box */
    .summary-box {
      background: var(--bg-card);
      border-left: 4px solid var(--accent-green);
      border-radius: 4px var(--radius-sm) var(--radius-sm) 4px;
      padding: 14px 16px;
      margin-bottom: 18px;
    }

    .summary-en {
      font-size: 0.94rem;
      color: var(--text-main);
      margin-bottom: 8px;
      font-weight: 500;
    }

    .summary-hi {
      font-size: 0.9rem;
      color: var(--text-muted);
      line-height: 1.5;
    }

    /* Key Concepts */
    .concepts-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
      gap: 12px;
      margin-bottom: 22px;
    }

    .concept-item {
      background: rgba(16, 185, 129, 0.05);
      border: 1px solid var(--border-color);
      border-radius: var(--radius-sm);
      padding: 12px 14px;
    }

    .concept-term {
      font-size: 0.88rem;
      font-weight: 800;
      color: var(--accent-glow);
      margin-bottom: 4px;
      display: flex;
      align-items: center;
      gap: 6px;
    }

    .concept-def-en {
      font-size: 0.84rem;
      color: var(--text-main);
      margin-bottom: 4px;
    }

    .concept-def-hi {
      font-size: 0.8rem;
      color: var(--text-dim);
    }

    /* Questions Container */
    .questions-wrapper {
      display: flex;
      flex-direction: column;
      gap: 16px;
    }

    .q-card {
      background: var(--bg-card);
      border: 1px solid var(--border-color);
      border-radius: var(--radius-md);
      padding: 16px;
      transition: all 0.2s ease;
    }

    .q-header {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-bottom: 10px;
    }

    .q-type-badge {
      font-size: 0.7rem;
      font-weight: 800;
      padding: 2px 8px;
      border-radius: 9999px;
      text-transform: uppercase;
      letter-spacing: 0.04em;
    }

    .badge-mcq { background: rgba(56, 189, 248, 0.2); color: #38bdf8; border: 1px solid rgba(56, 189, 248, 0.4); }
    .badge-fill { background: rgba(245, 158, 11, 0.2); color: #f59e0b; border: 1px solid rgba(245, 158, 11, 0.4); }
    .badge-thought { background: rgba(168, 85, 247, 0.2); color: #c084fc; border: 1px solid rgba(168, 85, 247, 0.4); }

    .q-text-en {
      font-size: 0.95rem;
      font-weight: 700;
      color: var(--text-main);
      margin-bottom: 4px;
    }

    .q-text-hi {
      font-size: 0.9rem;
      font-weight: 500;
      color: var(--text-dim);
      margin-bottom: 12px;
    }

    /* MCQ Options */
    .mcq-options-grid {
      display: grid;
      grid-template-columns: 1fr;
      gap: 8px;
    }

    @media (min-width: 600px) {
      .mcq-options-grid {
        grid-template-columns: 1fr 1fr;
      }
    }

    .opt-btn {
      background: var(--bg-surface);
      border: 1.5px solid var(--border-color);
      border-radius: var(--radius-sm);
      padding: 10px 14px;
      text-align: left;
      cursor: pointer;
      color: var(--text-main);
      font-size: 0.88rem;
      display: flex;
      flex-direction: column;
      gap: 2px;
      transition: all 0.2s ease;
    }

    .opt-btn:hover {
      background: var(--bg-card-hover);
      border-color: var(--accent-glow);
    }

    .opt-btn.correct {
      background: rgba(16, 185, 129, 0.2) !important;
      border-color: #10b981 !important;
      color: #34d399 !important;
    }

    .opt-btn.wrong {
      background: rgba(239, 68, 68, 0.2) !important;
      border-color: #ef4444 !important;
      color: #fca5a5 !important;
    }

    .explanation-box {
      margin-top: 10px;
      padding: 10px 14px;
      border-radius: var(--radius-sm);
      background: rgba(16, 185, 129, 0.12);
      border: 1px solid rgba(52, 211, 153, 0.3);
      font-size: 0.84rem;
      display: none;
    }

    .explanation-box.show {
      display: block;
      animation: fadeIn 0.3s ease;
    }

    /* Fill in Blanks */
    .fill-input-group {
      display: flex;
      gap: 8px;
      margin-top: 8px;
      flex-wrap: wrap;
    }

    .fill-input {
      flex: 1;
      min-width: 220px;
      background: var(--bg-surface);
      border: 1.5px solid var(--border-color);
      border-radius: var(--radius-sm);
      padding: 10px 14px;
      color: var(--text-main);
      font-size: 0.9rem;
      outline: none;
      font-family: inherit;
    }

    .fill-input:focus {
      border-color: var(--accent-glow);
      box-shadow: 0 0 10px rgba(52, 211, 153, 0.2);
    }

    .btn-action {
      background: var(--accent-green);
      color: #ffffff;
      border: none;
      border-radius: var(--radius-sm);
      padding: 10px 18px;
      font-weight: 700;
      font-size: 0.85rem;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      transition: all 0.2s ease;
    }

    .btn-action:hover {
      background: var(--accent-emerald);
      transform: translateY(-1px);
    }

    .answer-feedback {
      margin-top: 8px;
      font-size: 0.86rem;
      font-weight: 700;
      display: none;
    }

    .answer-feedback.show {
      display: block;
    }

    /* Thought questions */
    .thought-answer-toggle {
      background: transparent;
      border: 1px dashed var(--border-color);
      color: var(--accent-glow);
      padding: 8px 14px;
      border-radius: var(--radius-sm);
      font-size: 0.82rem;
      font-weight: 700;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      transition: all 0.2s ease;
    }

    .thought-answer-toggle:hover {
      background: var(--bg-surface);
      border-color: var(--accent-glow);
    }

    .thought-model-answer {
      margin-top: 10px;
      padding: 12px 14px;
      background: var(--bg-surface);
      border: 1px solid var(--border-color);
      border-radius: var(--radius-sm);
      font-size: 0.86rem;
      display: none;
    }

    .thought-model-answer.show {
      display: block;
    }

    /* Floating Quick Bar */
    .floating-bar {
      position: fixed;
      bottom: 20px;
      right: 20px;
      z-index: 100;
      display: flex;
      flex-direction: column;
      gap: 10px;
    }

    .btn-float {
      width: 48px;
      height: 48px;
      border-radius: 50%;
      background: linear-gradient(135deg, #10b981 0%, #059669 100%);
      color: #ffffff;
      border: none;
      box-shadow: 0 4px 18px rgba(0,0,0,0.5);
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all 0.25s ease;
    }

    .btn-float:hover {
      transform: scale(1.1);
      box-shadow: 0 6px 22px rgba(16, 185, 129, 0.5);
    }

    /* Print Styles */
    @media print {
      body {
        background: #ffffff !important;
        color: #000000 !important;
      }
      .top-navbar, .page-nav-wrapper, .floating-bar, .header-actions, .fill-input-group button, .thought-answer-toggle {
        display: none !important;
      }
      .page-card {
        page-break-after: always;
        border: 1px solid #ccc !important;
        box-shadow: none !important;
        background: #ffffff !important;
      }
      .explanation-box, .thought-model-answer {
        display: block !important;
      }
    }

    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(-4px); }
      to { opacity: 1; transform: translateY(0); }
    }
  </style>
</head>
<body data-theme="dark">

  <!-- Top Sticky Header -->
  <header class="top-navbar">
    <a href="/?class=7" class="brand-section">
      <div class="brand-logo">🌾</div>
      <div>
        <div class="brand-title">StudyGuide Workbook</div>
        <div class="brand-subtitle">NCERT Class 7 SST • Part 2</div>
      </div>
    </a>

    <div class="header-actions">
      <button class="btn-header" onclick="toggleTheme()" title="Toggle Dark/Light Mode">
        <span class="material-symbols-outlined" style="font-size:18px;">dark_mode</span>
        <span id="theme-btn-text">Light Mode</span>
      </button>
      <button class="btn-header" onclick="window.print()" title="Print / Save PDF">
        <span class="material-symbols-outlined" style="font-size:18px;">print</span>
        <span>Print A5 / PDF</span>
      </button>
      <a href="/public/pdf/Class 07/7th SST part-2/gees201.pdf" class="btn-header" target="_blank" style="background: rgba(16,185,129,0.2); border-color:#10b981;">
        <span class="material-symbols-outlined" style="font-size:18px;">menu_book</span>
        <span>Open Original PDF</span>
      </a>
    </div>
  </header>

  <!-- Hero Section -->
  <section class="hero-banner">
    <div class="badge-pill">
      <span class="material-symbols-outlined" style="font-size:16px;">verified</span>
      NEP 2026 Rationalized Curriculum
    </div>
    <h1 class="hero-title">1 – The Story of Indian Farming (भारतीय कृषि की कहानी)</h1>
    <p class="hero-subtitle">Comprehensive 28-Page Step-by-Step Interactive & Printable Student Workbook</p>
    
    <div class="hero-stats">
      <div class="stat-chip">
        <span class="material-symbols-outlined" style="color:var(--accent-glow);">pages</span>
        <span>28 Full Pages Covered</span>
      </div>
      <div class="stat-chip">
        <span class="material-symbols-outlined" style="color:#38bdf8;">translate</span>
        <span>Bilingual (English &amp; हिन्दी)</span>
      </div>
      <div class="stat-chip">
        <span class="material-symbols-outlined" style="color:#f59e0b;">quiz</span>
        <span>84+ Practice Questions</span>
      </div>
      <div class="stat-chip">
        <span class="material-symbols-outlined" style="color:#c084fc;">science</span>
        <span>Ancient Wisdom to Modern Tech</span>
      </div>
    </div>
  </section>

  <!-- Page Navigation Slider -->
  <div class="page-nav-wrapper">
    <div class="page-nav-scroll" id="page-nav-pills">
      <!-- Generated via JS -->
    </div>
  </div>

  <!-- Workbook Content Container -->
  <main class="workbook-container" id="workbook-container">
    <!-- Generated Page Cards -->
  </main>

  <!-- Floating Action Buttons -->
  <div class="floating-bar">
    <button class="btn-float" onclick="window.scrollTo({top: 0, behavior: 'smooth'})" title="Scroll to Top">
      <span class="material-symbols-outlined">arrow_upward</span>
    </button>
  </div>

  <script>
    const workbookData = ${JSON.stringify(pages)};

    function renderNavPills() {
      const navContainer = document.getElementById('page-nav-pills');
      navContainer.innerHTML = '';
      workbookData.forEach((p, idx) => {
        const btn = document.createElement('button');
        btn.className = 'page-pill-btn' + (idx === 0 ? ' active' : '');
        btn.id = 'pill-page-' + p.page;
        btn.innerHTML = '<span style="font-size:0.75rem; opacity:0.8;">P' + p.page + '</span> ' + p.titleEn.split(' ')[0];
        btn.onclick = () => {
          document.querySelectorAll('.page-pill-btn').forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          const target = document.getElementById('page-' + p.page);
          if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
          }
        };
        navContainer.appendChild(btn);
      });
    }

    function renderPages() {
      const container = document.getElementById('workbook-container');
      container.innerHTML = '';

      workbookData.forEach(p => {
        const card = document.createElement('section');
        card.className = 'page-card';
        card.id = 'page-' + p.page;

        // Header
        let html = \`
          <div class="page-card-header">
            <div class="page-number-tag">
              <span class="material-symbols-outlined" style="font-size:16px;">bookmark</span>
              Page \${p.page} of 28
            </div>
            <div class="page-titles">
              <h2 class="page-h2-en">\${p.titleEn}</h2>
              <h3 class="page-h3-hi">\${p.titleHi}</h3>
            </div>
            <div class="page-theme-badge">\${p.theme}</div>
          </div>

          <div class="summary-box">
            <p class="summary-en">\${p.summaryEn}</p>
            <p class="summary-hi">\${p.summaryHi}</p>
          </div>
        \`;

        // Key Concepts
        if (p.keyConcepts && p.keyConcepts.length > 0) {
          html += '<div class="concepts-grid">';
          p.keyConcepts.forEach(c => {
            html += \`
              <div class="concept-item">
                <div class="concept-term">
                  <span class="material-symbols-outlined" style="font-size:16px;">lightbulb</span>
                  \${c.term}
                </div>
                <div class="concept-def-en">\${c.defEn}</div>
                <div class="concept-def-hi">\${c.defHi}</div>
              </div>
            \`;
          });
          html += '</div>';
        }

        // Questions
        html += '<div class="questions-wrapper">';
        p.questions.forEach((q, qIdx) => {
          if (q.type === 'mcq') {
            html += \`
              <div class="q-card" id="\${q.id}">
                <div class="q-header">
                  <span class="q-type-badge badge-mcq">Question \${qIdx + 1} • MCQ</span>
                </div>
                <div class="q-text-en">\${q.qEn}</div>
                <div class="q-text-hi">\${q.qHi}</div>
                <div class="mcq-options-grid">
            \`;
            q.optionsEn.forEach((optEn, optIdx) => {
              const optHi = q.optionsHi[optIdx] || '';
              html += \`
                <button class="opt-btn" onclick="checkMcq('\${q.id}', \${optIdx}, \${q.answer})">
                  <strong>\${String.fromCharCode(65 + optIdx)}. \${optEn}</strong>
                  <span style="font-size:0.8rem; opacity:0.85;">\${optHi}</span>
                </button>
              \`;
            });
            html += \`
                </div>
                <div class="explanation-box" id="exp-\${q.id}">
                  <strong>Correct Answer:</strong> Option \${String.fromCharCode(65 + q.answer)}<br>
                  <div>\${q.explanationEn}</div>
                  <div style="margin-top:4px; opacity:0.9;">\${q.explanationHi}</div>
                </div>
              </div>
            \`;
          } else if (q.type === 'fill') {
            html += \`
              <div class="q-card" id="\${q.id}">
                <div class="q-header">
                  <span class="q-type-badge badge-fill">Question \${qIdx + 1} • Fill in the Blank</span>
                </div>
                <div class="q-text-en">\${q.qEn}</div>
                <div class="q-text-hi">\${q.qHi}</div>
                <div class="fill-input-group">
                  <input type="text" class="fill-input" id="input-\${q.id}" placeholder="Type your answer here / यहाँ उत्तर लिखें...">
                  <button class="btn-action" onclick="checkFill('\${q.id}', '\${q.answer.replace(/'/g, "\\\\'")}')">
                    <span class="material-symbols-outlined" style="font-size:16px;">check_circle</span>
                    Check Answer
                  </button>
                </div>
                <div class="answer-feedback" id="feed-\${q.id}"></div>
              </div>
            \`;
          } else if (q.type === 'thought') {
            html += \`
              <div class="q-card" id="\${q.id}">
                <div class="q-header">
                  <span class="q-type-badge badge-thought">Question \${qIdx + 1} • Analytical Thought</span>
                </div>
                <div class="q-text-en">\${q.qEn}</div>
                <div class="q-text-hi">\${q.qHi}</div>
                <button class="thought-answer-toggle" onclick="toggleThought('\${q.id}')">
                  <span class="material-symbols-outlined" style="font-size:16px;">visibility</span>
                  <span>View Conceptual Model Answer (मॉडल उत्तर देखें)</span>
                </button>
                <div class="thought-model-answer" id="thought-\${q.id}">
                  <div style="font-weight:700; color:var(--accent-glow); margin-bottom:4px;">Model Answer:</div>
                  <div style="margin-bottom:6px;">\${q.modelAnswerEn}</div>
                  <div style="opacity:0.9;">\${q.modelAnswerHi}</div>
                </div>
              </div>
            \`;
          }
        });
        html += '</div>';

        card.innerHTML = html;
        container.appendChild(card);
      });
    }

    function checkMcq(qid, chosen, correct) {
      const card = document.getElementById(qid);
      const buttons = card.querySelectorAll('.opt-btn');
      buttons.forEach((btn, idx) => {
        btn.disabled = true;
        if (idx === correct) {
          btn.classList.add('correct');
        } else if (idx === chosen) {
          btn.classList.add('wrong');
        }
      });
      const exp = document.getElementById('exp-' + qid);
      if (exp) exp.classList.add('show');
    }

    function checkFill(qid, rawAnswer) {
      const input = document.getElementById('input-' + qid);
      const feed = document.getElementById('feed-' + qid);
      const val = (input.value || '').trim().toLowerCase();
      
      const parts = rawAnswer.toLowerCase().split(/[/,]/).map(s => s.trim());
      const isMatch = parts.some(p => val.includes(p) || p.includes(val) && val.length > 2);

      feed.className = 'answer-feedback show';
      if (isMatch && val.length > 0) {
        feed.style.color = '#34d399';
        feed.innerHTML = '🎉 Excellent! Correct Answer: <strong>' + rawAnswer + '</strong>';
      } else {
        feed.style.color = '#f87171';
        feed.innerHTML = '💡 Official Answer: <strong>' + rawAnswer + '</strong>';
      }
    }

    function toggleThought(qid) {
      const el = document.getElementById('thought-' + qid);
      if (el) {
        el.classList.toggle('show');
      }
    }

    function toggleTheme() {
      const current = document.body.getAttribute('data-theme') || 'dark';
      const next = current === 'dark' ? 'light' : 'dark';
      document.body.setAttribute('data-theme', next);
      localStorage.setItem('studyguide_theme', next);
      document.getElementById('theme-btn-text').innerText = next === 'dark' ? 'Light Mode' : 'Dark Mode';
    }

    window.addEventListener('DOMContentLoaded', () => {
      const savedTheme = localStorage.getItem('studyguide_theme');
      if (savedTheme) {
        document.body.setAttribute('data-theme', savedTheme);
        document.getElementById('theme-btn-text').innerText = savedTheme === 'dark' ? 'Light Mode' : 'Dark Mode';
      }
      renderNavPills();
      renderPages();

      // Intersection Observer for nav active state
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const pageNum = entry.target.id.replace('page-', '');
            document.querySelectorAll('.page-pill-btn').forEach(b => b.classList.remove('active'));
            const activePill = document.getElementById('pill-page-' + pageNum);
            if (activePill) {
              activePill.classList.add('active');
              activePill.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
            }
          }
        });
      }, { threshold: 0.3 });

      document.querySelectorAll('.page-card').forEach(card => observer.observe(card));
    });
  </script>
</body>
</html>
`;

fs.writeFileSync('public/class7-sst-part2-ch1-the-story-of-indian-farming-workbook.html', html);
console.log('Successfully written public/class7-sst-part2-ch1-the-story-of-indian-farming-workbook.html! Size:', html.length);
