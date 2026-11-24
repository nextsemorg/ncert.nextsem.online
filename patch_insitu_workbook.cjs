const fs = require('fs');
let html = fs.readFileSync('C:/Users/Manoj/nextsemorg/ncert.nextsem.online/public/class7-sst-part2-ch2-india-and-her-neighbours-insitu-workbook.html', 'utf8');

// 1. Update CSS: 40% PDF, 60% Workbook, plus collapse states and animation
const oldCssSplit = `    /* Left Pane: PDF Viewer */
    .pdf-pane {
      flex: 1;
      height: 100%;
      background: #1e293b;
      display: flex;
      flex-direction: column;
      border-right: 2px solid var(--border-color);
      position: relative;
    }

    .pdf-pane iframe {
      width: 100%;
      height: 100%;
      border: none;
      background: #1e293b;
    }

    .pdf-bar {
      height: 40px;
      background: var(--bg-surface);
      border-bottom: 1px solid var(--border-color);
      padding: 0 12px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-size: 0.82rem;
      font-weight: 700;
    }

    .pdf-page-jumpers {
      display: flex;
      align-items: center;
      gap: 6px;
    }

    /* Right Pane: Interactive Workbook */
    .workbook-pane {
      width: 520px;
      flex-shrink: 0;
      height: 100%;
      background: var(--bg-primary);
      display: flex;
      flex-direction: column;
      overflow: hidden;
    }`;

const newCssSplit = `    /* Left Pane: PDF Viewer (40% width default, collapsible to 0) */
    .pdf-pane {
      width: 40%;
      height: 100%;
      background: #1e293b;
      display: flex;
      flex-direction: column;
      border-right: 2px solid var(--border-color);
      position: relative;
      transition: width 0.35s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.25s ease;
      flex-shrink: 0;
    }

    .pdf-pane.collapsed {
      width: 0 !important;
      min-width: 0 !important;
      overflow: hidden !important;
      border-right: none !important;
      opacity: 0;
      pointer-events: none;
    }

    .pdf-pane iframe {
      width: 100%;
      height: 100%;
      border: none;
      background: #1e293b;
    }

    .pdf-bar {
      height: 44px;
      background: var(--bg-surface);
      border-bottom: 1px solid var(--border-color);
      padding: 0 12px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-size: 0.82rem;
      font-weight: 700;
      position: relative;
    }

    .pdf-page-jumpers {
      display: flex;
      align-items: center;
      gap: 6px;
    }

    /* Big PDF Toggle Button */
    .btn-toggle-pdf {
      background: linear-gradient(135deg, #0284c7 0%, #0369a1 100%);
      color: #ffffff;
      border: 1.5px solid #38bdf8;
      border-radius: 12px;
      padding: 6px 14px;
      font-size: 0.82rem;
      font-weight: 800;
      display: inline-flex;
      align-items: center;
      gap: 7px;
      cursor: pointer;
      box-shadow: 0 4px 14px rgba(2, 132, 199, 0.35);
      transition: all 0.2s cubic-bezier(0.34, 1.56, 0.64, 1);
      position: relative;
    }

    .btn-toggle-pdf:hover {
      transform: scale(1.05);
      box-shadow: 0 6px 18px rgba(2, 132, 199, 0.5);
    }

    .btn-toggle-pdf:active {
      transform: scale(0.96);
    }

    /* Floating Restore Button when PDF is Hidden */
    .btn-restore-pdf {
      position: fixed;
      left: 16px;
      bottom: 24px;
      background: linear-gradient(135deg, #0284c7 0%, #0369a1 100%);
      color: #ffffff;
      border: 2px solid #38bdf8;
      border-radius: 9999px;
      padding: 10px 20px;
      font-size: 0.86rem;
      font-weight: 900;
      display: none;
      align-items: center;
      gap: 8px;
      cursor: pointer;
      box-shadow: 0 8px 24px rgba(2, 132, 199, 0.6);
      z-index: 999;
      animation: floatPulse 2s infinite ease-in-out;
    }

    .btn-restore-pdf.show {
      display: inline-flex;
    }

    @keyframes floatPulse {
      0%, 100% { transform: translateY(0) scale(1); }
      50% { transform: translateY(-4px) scale(1.03); }
    }

    /* Animated Onboarding Tooltip for First-Time Visitors */
    .animated-onboarding-tooltip {
      position: absolute;
      top: 50px;
      left: 12px;
      background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%);
      border: 2px solid #38bdf8;
      border-radius: 14px;
      padding: 10px 14px;
      box-shadow: 0 12px 30px rgba(0, 0, 0, 0.5), 0 0 20px rgba(56, 189, 248, 0.3);
      color: #ffffff;
      font-size: 0.82rem;
      font-weight: 700;
      z-index: 500;
      display: flex;
      align-items: center;
      gap: 10px;
      animation: bounceCoachmark 1.2s infinite alternate ease-in-out;
      pointer-events: auto;
      max-width: 330px;
    }

    .animated-onboarding-tooltip::before {
      content: '';
      position: absolute;
      top: -9px;
      left: 28px;
      border-left: 9px solid transparent;
      border-right: 9px solid transparent;
      border-bottom: 9px solid #38bdf8;
    }

    @keyframes bounceCoachmark {
      0% { transform: translateY(0); }
      100% { transform: translateY(-6px); }
    }

    /* Right Pane: Interactive Workbook (60% width default, expands to 100% when PDF is hidden) */
    .workbook-pane {
      width: 60%;
      flex: 1;
      height: 100%;
      background: var(--bg-primary);
      display: flex;
      flex-direction: column;
      overflow: hidden;
      transition: width 0.35s cubic-bezier(0.4, 0, 0.2, 1);
    }

    .workbook-pane.full-width {
      width: 100% !important;
    }`;

html = html.replace(oldCssSplit, newCssSplit);

// 2. Add PDF Hide / Show button in pdf-bar and animated onboarding coachmark
const oldPdfBarContent = `      <div class="pdf-bar">
        <div style="display:flex; align-items:center; gap:8px;">
          <span class="material-symbols-outlined" style="color:var(--accent-sky); font-size:18px;">picture_as_pdf</span>
          <span>NCERT Textbook PDF: 2 – India and Her Neighbours (gees202.pdf)</span>
        </div>`;

const newPdfBarContent = `      <div class="pdf-bar">
        <div style="display:flex; align-items:center; gap:8px;">
          <!-- BIG PDF HIDE BUTTON WITH ANIMATED COACHMARK -->
          <button id="btn-toggle-pdf" class="btn-toggle-pdf" onclick="togglePdfPane()" title="Hide PDF to give 100% screen to Workbook & Notes">
            <span class="material-symbols-outlined" style="font-size:18px;">visibility_off</span>
            <span>Hide PDF (60% ➔ 100% Focus)</span>
          </button>

          <!-- Animated First-time User Coachmark -->
          <div id="pdf-onboarding-tip" class="animated-onboarding-tooltip">
            <span style="font-size:20px;">👈</span>
            <div style="line-height:1.3;">
              <span style="color:#38bdf8;">Tip:</span> Workbook ko full screen karne ke liye yahan se <strong>PDF Hide</strong> karein!
            </div>
            <button onclick="dismissCoachmark(event)" style="background:rgba(255,255,255,0.15); border:none; color:#fff; border-radius:6px; padding:2px 8px; font-size:0.75rem; cursor:pointer;">✕</button>
          </div>

          <span class="material-symbols-outlined" style="color:var(--accent-sky); font-size:18px; margin-left:8px;">picture_as_pdf</span>
          <span style="font-size:0.78rem; opacity:0.9;">gees202.pdf (40% View)</span>
        </div>`;

html = html.replace(oldPdfBarContent, newPdfBarContent);

// 3. Add Floating Restore Button at the bottom of the body
const bodyEndTarget = '</body>';
const restoreBtnHtml = `  <!-- Floating Restore PDF Button (Visible when PDF is hidden) -->
  <button id="btn-restore-pdf" class="btn-restore-pdf" onclick="togglePdfPane()" title="Show PDF again in 40/60 Split Mode">
    <span class="material-symbols-outlined" style="font-size:20px;">picture_as_pdf</span>
    <span>Show PDF (40% / 60% Split)</span>
  </button>
</body>`;

html = html.replace(bodyEndTarget, restoreBtnHtml);

// 4. Add JS functions for togglePdfPane and onboarding tooltip
const scriptTarget = 'function toggleTheme() {';
const jsToggleFunctions = `function togglePdfPane() {
      const pdfPane = document.querySelector('.pdf-pane');
      const wbPane = document.querySelector('.workbook-pane');
      const restoreBtn = document.getElementById('btn-restore-pdf');
      const isHidden = pdfPane.classList.toggle('collapsed');
      wbPane.classList.toggle('full-width', isHidden);
      restoreBtn.classList.toggle('show', isHidden);
      localStorage.setItem('studyguide_pdf_hidden', isHidden ? 'true' : 'false');
      dismissCoachmark();
    }

    function dismissCoachmark(e) {
      if (e) e.stopPropagation();
      const tip = document.getElementById('pdf-onboarding-tip');
      if (tip) tip.style.display = 'none';
      localStorage.setItem('studyguide_pdf_tip_seen', 'true');
    }

    `;

html = html.replace(scriptTarget, jsToggleFunctions + scriptTarget);

// In DOMContentLoaded, handle onboarding tip and saved PDF collapse state
const domLoadedReplacement = `renderNav();
      renderCards();

      // Check onboarding coachmark
      const tipSeen = localStorage.getItem('studyguide_pdf_tip_seen');
      const tip = document.getElementById('pdf-onboarding-tip');
      if (tipSeen && tip) {
        tip.style.display = 'none';
      } else if (tip) {
        setTimeout(() => {
          if (tip) tip.style.display = 'none';
        }, 9000);
      }

      // Check saved PDF collapse state
      const pdfHidden = localStorage.getItem('studyguide_pdf_hidden') === 'true';
      if (pdfHidden) {
        togglePdfPane();
      }`;

html = html.replace(/renderNav\(\);\s*renderCards\(\);/, domLoadedReplacement);

fs.writeFileSync('C:/Users/Manoj/nextsemorg/ncert.nextsem.online/public/class7-sst-part2-ch2-india-and-her-neighbours-insitu-workbook.html', html, 'utf8');
console.log('Successfully updated HTML with 40/60 layout, big hide button and animated onboarding prompt!');
