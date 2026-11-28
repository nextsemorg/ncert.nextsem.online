const fs = require('fs');

let code = fs.readFileSync('c:/Users/Manoj/nextsemorg/ncert.nextsem.online/src/components/BookChaptersView.tsx', 'utf8');

const defTarget = "const isCuriosity7Ch10 =";
const defReplacement = "const isTSGrewal11Ch17 = ch.id === 'c11-acc-ch17-tsg' || ch.title.toLowerCase().includes('rectification') || (ch.chapterNumber === 17 && (titleUpper.includes('ACCOUNT') || titleUpper.includes('GREWAL')));\n          const isCuriosity7Ch10 =";

if (!code.includes(defTarget)) throw new Error('defTarget not found');
code = code.replace(defTarget, defReplacement);

const cardTarget = ") : isCuriosity7Ch10 ? (";
const cardReplacement = `) : isTSGrewal11Ch17 ? (
                <div style={{ marginTop: '10px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {/* Primary 72-page Interleaved Workbook Button */}
                  <a
                    href="/class11_accountancy_ch17_workbook.pdf"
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
                    <span>📐 TS Grewal Ch 17: 72-Page In-Situ Interleaved Workbook (Text + Space)</span>
                  </a>

                  {/* Student Worksheet & Teacher Reference Buttons */}
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                    <a
                      href="/class11_accountancy_ch17_worksheet.pdf"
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
                      <span>📝 Student Worksheet (36p)</span>
                    </a>

                    <a
                      href="/class11_accountancy_ch17_teacher_reference.pdf"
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
                </div>
              ) : isCuriosity7Ch10 ? (`;

if (!code.includes(cardTarget)) throw new Error('cardTarget not found');
code = code.replace(cardTarget, cardReplacement);

fs.writeFileSync('c:/Users/Manoj/nextsemorg/ncert.nextsem.online/src/components/BookChaptersView.tsx', code, 'utf8');
console.log('Successfully injected TS Grewal 11 Ch 17 action deck into BookChaptersView.tsx');
