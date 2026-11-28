const fs = require('fs');

let content = fs.readFileSync('C:/Users/Manoj/nextsemorg/ncert.nextsem.online/src/components/BookChaptersView.tsx', 'utf8');

// 1. Add boolean flag isMaths9Ch13
const targetFlag = 'const isExploring7Part2Ch2 =';
const newFlag = 'const isMaths9Ch13 = ch.id === \'c9-m2-ch13\' || ch.id.includes(\'iemh205\') || (ch.officialBookCode === \'iemh2\' && ch.chapterNumber === 13) || (ch.officialPdfUrl?.includes(\'iemh205\')) || (titleUpper.includes(\'GANITA\') && ch.chapterNumber === 13) || ch.title.toLowerCase().includes(\'two variables\') || ch.title.includes(\'दो चर\');\n          const isExploring7Part2Ch2 =';

if (!content.includes('const isMaths9Ch13')) {
  content = content.replace(targetFlag, newFlag);
  console.log('Added isMaths9Ch13 flag!');
}

// 2. Add JSX block for isMaths9Ch13
const targetJsx = ') : isExploring7Part2Ch2 ? (';
const newJsx = `) : isMaths9Ch13 ? (
                <div style={{ marginTop: '10px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {/* Primary 76-page Interleaved Workbook Button */}
                  <a
                    href="/class9_maths_ch13_workbook.pdf"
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
                    <span>📐 Part 2 Ch 13: 76-Page In-Situ Interleaved Workbook (Text + Space)</span>
                  </a>

                  {/* Student Worksheet & Teacher Reference Buttons */}
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                    <a
                      href="/class9_maths_ch13_worksheet.pdf"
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
                      <span>📝 Student Worksheet (38p)</span>
                    </a>

                    <a
                      href="/class9_maths_ch13_teacher_reference.pdf"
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
              ) : isExploring7Part2Ch2 ? (`;

if (content.includes(targetJsx) && !content.includes('isMaths9Ch13 ?')) {
  content = content.replace(targetJsx, newJsx);
  console.log('Added isMaths9Ch13 JSX block!');
}

fs.writeFileSync('C:/Users/Manoj/nextsemorg/ncert.nextsem.online/src/components/BookChaptersView.tsx', content, 'utf8');
console.log('Saved BookChaptersView.tsx successfully!');
