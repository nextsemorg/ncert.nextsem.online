const fs = require('fs');

let code = fs.readFileSync('c:/Users/Manoj/nextsemorg/ncert.nextsem.online/src/components/BookChaptersView.tsx', 'utf8');

const defTarget = "const isTSGrewal11Ch17 =";
const defReplacement = "const isHistory12Ch9 = ch.id === 'c12-hist-ch9' || ch.id.includes('lehs301') || (ch.officialBookCode === 'lehs3' && ch.chapterNumber === 9) || ch.title.toLowerCase().includes('colonialism and the countryside') || ch.title.includes('उपनिवेशवाद और देहात');\n          const isTSGrewal11Ch17 =";

if (!code.includes(defTarget)) throw new Error('defTarget not found');
code = code.replace(defTarget, defReplacement);

const cardTarget = ") : isTSGrewal11Ch17 ? (";
const cardReplacement = `) : isHistory12Ch9 ? (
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
                </div>
              ) : isTSGrewal11Ch17 ? (`;

if (!code.includes(cardTarget)) throw new Error('cardTarget not found');
code = code.replace(cardTarget, cardReplacement);

fs.writeFileSync('c:/Users/Manoj/nextsemorg/ncert.nextsem.online/src/components/BookChaptersView.tsx', code, 'utf8');
console.log('Successfully injected isHistory12Ch9 into BookChaptersView.tsx');
