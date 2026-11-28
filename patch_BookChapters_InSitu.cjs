const fs = require('fs');

let code = fs.readFileSync('c:/Users/Manoj/nextsemorg/ncert.nextsem.online/src/components/BookChaptersView.tsx', 'utf8');

const targetStr = `) : isHistory12Ch9 ? (
                <div style={{ marginTop: '10px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {/* Primary Part 4 Notes Button */}
                  <a
                    href="/notes/class12/history/ch-1_part-4_deccan_riots_commission_notes_hindi.md"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn"
                    style={{
                      width: '100%',
                      background: 'linear-gradient(135deg, rgba(217, 119, 6, 0.2) 0%, rgba(180, 83, 9, 0.15) 100%)',
                      border: '1.5px solid #d97706',
                      color: '#fbbf24',
                      borderRadius: '10px',
                      padding: '10px 14px',
                      fontWeight: 800,
                      fontSize: '0.84rem',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '8px',
                      textDecoration: 'none',
                      boxShadow: '0 4px 14px rgba(217, 119, 6, 0.25)'
                    }}
                  >
                    <span>📜 Ch 1 Part-4: दक्कन दंगा आयोग (1878) — हिंदी नोट्स + रिक्त स्थान भरिए</span>
                  </a>

                  {/* Secondary Actions: PDF + Online Viewer */}
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                    <a
                      href="/pdf/Class 12/12th Themes in Indian History-III/lehs301.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn"
                      style={{
                        background: 'rgba(16, 185, 129, 0.12)',
                        border: '1.5px solid #10b981',
                        color: '#34d399',
                        borderRadius: '8px',
                        padding: '9px 10px',
                        fontWeight: 800,
                        fontSize: '0.8rem',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '6px',
                        textDecoration: 'none',
                        textAlign: 'center'
                      }}
                    >
                      <span>📥 Download NCERT PDF</span>
                    </a>

                    <button
                      onClick={() => {
                        if (onOpenPdfReader) onOpenPdfReader(ch);
                      }}
                      className="btn"
                      style={{
                        background: 'rgba(99, 102, 241, 0.12)',
                        border: '1.5px solid #6366f1',
                        color: '#818cf8',
                        borderRadius: '8px',
                        padding: '9px 10px',
                        fontWeight: 800,
                        fontSize: '0.8rem',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '6px',
                        cursor: 'pointer',
                        textAlign: 'center'
                      }}
                    >
                      <span>📖 Inbuilt PDF Viewer</span>
                    </button>
                  </div>
                </div>`;

const replacementStr = `) : isHistory12Ch9 ? (
                <div style={{ marginTop: '10px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {/* Primary 24-Page In-Situ Interleaved Workbook Button */}
                  <a
                    href="/class12_history_ch1_part4_workbook.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn"
                    style={{
                      width: '100%',
                      background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.2) 0%, rgba(79, 70, 229, 0.15) 100%)',
                      border: '1.5px solid #6366f1',
                      color: '#818cf8',
                      borderRadius: '10px',
                      padding: '10px 14px',
                      fontWeight: 800,
                      fontSize: '0.84rem',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '8px',
                      textDecoration: 'none',
                      boxShadow: '0 4px 14px rgba(99, 102, 241, 0.25)'
                    }}
                  >
                    <span>📐 Ch 1 Part 4: 24-Page In-Situ Interleaved Workbook (Text + Space)</span>
                  </a>

                  {/* Student Worksheet & Teacher Reference Buttons */}
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                    <a
                      href="/class12_history_ch1_part4_worksheet.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn"
                      style={{
                        background: 'rgba(16, 185, 129, 0.12)',
                        border: '1.5px solid #10b981',
                        color: '#34d399',
                        borderRadius: '8px',
                        padding: '9px 10px',
                        fontWeight: 800,
                        fontSize: '0.8rem',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '6px',
                        textDecoration: 'none',
                        textAlign: 'center'
                      }}
                    >
                      <span>📝 Student Worksheet (12p)</span>
                    </a>

                    <a
                      href="/class12_history_ch1_part4_teacher_reference.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn"
                      style={{
                        background: 'rgba(245, 158, 11, 0.12)',
                        border: '1.5px solid #f59e0b',
                        color: '#fbbf24',
                        borderRadius: '8px',
                        padding: '9px 10px',
                        fontWeight: 800,
                        fontSize: '0.8rem',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '6px',
                        textDecoration: 'none',
                        textAlign: 'center'
                      }}
                    >
                      <span>🔑 Teacher Key (Solutions)</span>
                    </a>
                  </div>

                  {/* Quick Hindi Notes & Fill in the Blanks */}
                  <a
                    href="/notes/class12/history/ch-1_part-4_deccan_riots_commission_notes_hindi.md"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn"
                    style={{
                      width: '100%',
                      background: 'rgba(217, 119, 6, 0.12)',
                      border: '1px solid rgba(217, 119, 6, 0.4)',
                      color: '#f59e0b',
                      borderRadius: '8px',
                      padding: '8px 12px',
                      fontWeight: 800,
                      fontSize: '0.8rem',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '6px',
                      textDecoration: 'none'
                    }}
                  >
                    <span>📜 Quick Hindi Notes + Fill in the Blanks</span>
                  </a>

                  {/* Inbuilt Chapter PDF Viewer */}
                  <button
                    onClick={() => {
                      if (onOpenPdfReader) onOpenPdfReader(ch);
                    }}
                    className="btn"
                    style={{
                      width: '100%',
                      background: 'rgba(99, 102, 241, 0.1)',
                      border: '1px solid rgba(99, 102, 241, 0.35)',
                      color: '#818cf8',
                      borderRadius: '8px',
                      padding: '8px 14px',
                      fontWeight: 800,
                      fontSize: '0.82rem',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '8px',
                      cursor: 'pointer'
                    }}
                  >
                    <span>📖 Open Inbuilt Chapter PDF Viewer</span>
                  </button>
                </div>`;

const normCode = code.replace(/\r\n/g, '\n');
const normTarget = targetStr.replace(/\r\n/g, '\n');

if (!normCode.includes(normTarget)) {
  console.error('Target not found!');
} else {
  const updated = normCode.replace(normTarget, replacementStr);
  fs.writeFileSync('c:/Users/Manoj/nextsemorg/ncert.nextsem.online/src/components/BookChaptersView.tsx', updated, 'utf8');
  console.log('Successfully updated BookChaptersView.tsx with full In-Situ deck for Class 12 History');
}
