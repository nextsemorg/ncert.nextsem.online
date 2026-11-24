const fs = require('fs');

// 1. Add Part 2 Chapter 2 to class7Data.ts
let data = fs.readFileSync('C:/Users/Manoj/nextsemorg/ncert.nextsem.online/src/data/class7Data.ts', 'utf8');

const ch2Obj = `,
        {
          id: 'c7-soc-part2-ch2',
          chapterNumber: 4,
          title: 'Part 2 - Ch 2: India and Her Neighbours (भारत और उसके पड़ोसी)',
          nepHighlights: 'India and her land neighbours (Pakistan, China, Nepal, Bhutan, Bangladesh, Myanmar, Afghanistan) & maritime neighbours (Sri Lanka, Maldives). Historic Silk Routes, cultural exchanges (Buddhism, trade), Indian Ocean strategic choke-points, shared river systems, SAARC, BIMSTEC and regional cooperation.',
          summaryTextbook: 'New NCERT 2026-27 Exploring Society Grade 7 Part 2 Chapter 2 (gees202): Deep exploration of India and her neighbours sharing inextricably linked destinies. Traces ancient connectivity via the Silk Road, Nalanda scholars (Xuanzang), and Indian Ocean spice routes. Detailed breakdown of land and maritime borders, shared river basins, diplomatic cooperation, and modern economic integration.',
          officialBookCode: 'gees2',
          officialPdfUrl: 'https://ncert.nic.in/textbook/pdf/gees202.pdf',
          coverImageUrl: '/book-covers/class7-social-science-part2-gees2.jpg',
          exerciseSolutions: [
            {
              id: 'c7-soc-p2-ch2-q1',
              questionNo: 'NCERT Textbook Q1',
              questionText: 'Why are the destinies of India and her neighbours inextricably tied together?',
              difficulty: 'Medium',
              type: 'Exercise',
              givenData: 'Geographical and cultural interconnectedness in South Asia',
              stepByStepSolution: [
                '1. Shared Geography: India shares mountain barriers, perennial river basins (Indus, Ganga, Brahmaputra), and oceanic waters with its neighbouring countries.',
                '2. Historical and Cultural Ties: Millennia of shared traditions, languages, spiritual exchanges (Buddhism, Hinduism, Sufism), and historic trade routes.',
                '3. Economic & Ecological Interdependence: Regional peace, monsoon weather systems, trade transit, and disaster management require mutual cooperation.'
              ],
              finalAnswer: 'Due to millennia of shared geography, river basins, cultures, trade routes, and ecology, regional peace and shared growth are deeply interdependent.',
              keyTakeaway: 'Physical proximity and historical civilizational links make peace, security, and trade mutually interdependent in the neighbourhood.'
            }
          ],
          competencyQuestions: [],
          quiz: []
        }`;

if (!data.includes('c7-soc-part2-ch2')) {
  const p1Idx = data.indexOf("id: 'c7-soc-part2-ch1',");
  const nextSubIdx = data.indexOf("id: 'c7-sanskrit'", p1Idx);
  const closingBracketIdx = data.lastIndexOf(']', nextSubIdx);
  data = data.substring(0, closingBracketIdx) + ch2Obj + '\n      ' + data.substring(closingBracketIdx);
  fs.writeFileSync('C:/Users/Manoj/nextsemorg/ncert.nextsem.online/src/data/class7Data.ts', data, 'utf8');
  console.log('Added Part 2 Ch 2 to class7Data.ts!');
}

// 2. Map in BookChaptersView.tsx
let bcView = fs.readFileSync('C:/Users/Manoj/nextsemorg/ncert.nextsem.online/src/components/BookChaptersView.tsx', 'utf8');

// Define isExploring7Part2Ch2
if (!bcView.includes('isExploring7Part2Ch2 =')) {
  bcView = bcView.replace(
    "const isExploring7Part2Ch1 = ch.id === 'c7-soc-part2-ch1' || ch.id.includes('gees201') || (ch.officialBookCode === 'gees2' && ch.chapterNumber === 1) || ch.title.toLowerCase().includes('farming') || ch.title.includes('कृषि');",
    `const isExploring7Part2Ch1 = ch.id === 'c7-soc-part2-ch1' || ch.id.includes('gees201') || (ch.officialBookCode === 'gees2' && ch.chapterNumber === 1) || ch.title.toLowerCase().includes('farming') || ch.title.includes('कृषि');
          const isExploring7Part2Ch2 = ch.id === 'c7-soc-part2-ch2' || ch.id.includes('gees202') || (ch.officialBookCode === 'gees2' && ch.chapterNumber === 2) || ch.title.toLowerCase().includes('neighbour') || ch.title.toLowerCase().includes('neighbor') || ch.title.includes('पड़ोसी');`
  );
}

// Add button for isExploring7Part2Ch2 right after isExploring7Part2Ch1 block
const p1Block = `              ) : isExploring7Part2Ch1 ? (
                <div style={{ marginTop: '10px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <a
                    href="/class7-social-science-ch1-the-story-of-indian-farming-notes-quiz.html"
                    className="btn"
                    style={{
                      width: '100%',
                      background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.18) 0%, rgba(5, 150, 105, 0.12) 100%)',
                      border: '1.5px solid #10b981',
                      color: '#059669',
                      borderRadius: '10px',
                      padding: '10px 14px',
                      fontWeight: 800,
                      fontSize: '0.84rem',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '8px',
                      textDecoration: 'none',
                      boxShadow: '0 4px 14px rgba(16, 185, 129, 0.25)'
                    }}
                  >
                    <span>🌾 Part 2 Ch 1: Farming Notes &amp; 25 Bilingual MCQs (gees201)</span>
                  </a>
                  <button
                    onClick={() => {
                      if (onOpenPdfReader) onOpenPdfReader(ch);
                    }}
                    className="btn"
                    style={{
                      width: '100%',
                      background: 'rgba(16, 185, 129, 0.1)',
                      border: '1px solid rgba(16, 185, 129, 0.35)',
                      color: '#10b981',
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

const p2Block = `              ) : isExploring7Part2Ch2 ? (
                <div style={{ marginTop: '10px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <a
                    href="/class7-sst-part2-ch2-india-and-her-neighbours-insitu-workbook.html"
                    className="btn"
                    style={{
                      width: '100%',
                      background: 'linear-gradient(135deg, rgba(14, 165, 233, 0.18) 0%, rgba(2, 132, 199, 0.12) 100%)',
                      border: '1.5px solid #0284c7',
                      color: '#0284c7',
                      borderRadius: '10px',
                      padding: '10px 14px',
                      fontWeight: 800,
                      fontSize: '0.84rem',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '8px',
                      textDecoration: 'none',
                      boxShadow: '0 4px 14px rgba(2, 132, 199, 0.25)'
                    }}
                  >
                    <span>🌏 Part 2 Ch 2: India &amp; Her Neighbours 32-Page Interactive Workbook</span>
                  </a>
                  <button
                    onClick={() => {
                      if (onOpenPdfReader) onOpenPdfReader(ch);
                    }}
                    className="btn"
                    style={{
                      width: '100%',
                      background: 'rgba(2, 132, 199, 0.1)',
                      border: '1px solid rgba(2, 132, 199, 0.35)',
                      color: '#0284c7',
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

if (!bcView.includes('isExploring7Part2Ch2 ?')) {
  // Normalize \r\n to \n for replacement
  bcView = bcView.replace(/\r\n/g, '\n');
  const normalizedTarget = p1Block.replace(/\r\n/g, '\n');
  const normalizedReplacement = p1Block.replace(/\r\n/g, '\n') + '\n' + p2Block.replace(/\r\n/g, '\n');
  if (bcView.includes(normalizedTarget)) {
    bcView = bcView.replace(normalizedTarget, normalizedReplacement);
    bcView = bcView.replace(/\n/g, '\r\n');
    fs.writeFileSync('C:/Users/Manoj/nextsemorg/ncert.nextsem.online/src/components/BookChaptersView.tsx', bcView, 'utf8');
    console.log('Added isExploring7Part2Ch2 action cards to BookChaptersView.tsx!');
  } else {
    console.warn('p1Block pattern not found verbatim in BookChaptersView.tsx');
  }
}

// 3. Update getChapterWorksheetOrPaperUrl
let bcView2 = fs.readFileSync('C:/Users/Manoj/nextsemorg/ncert.nextsem.online/src/components/BookChaptersView.tsx', 'utf8');
if (!bcView2.includes('class7-sst-part2-ch2-india-and-her-neighbours')) {
  bcView2 = bcView2.replace(
    "// Class 11 History Ch 1 Pages 11-12",
    `// Class 7 SST Part 2 Chapter 2 (India and Her Neighbours)
  if (id === 'c7-soc-part2-ch2' || id.includes('gees202') || (ch.officialBookCode === 'gees2' && (num === 2 || num === 4))) {
    return '/class7-sst-part2-ch2-india-and-her-neighbours-insitu-workbook.html';
  }

  // Class 11 History Ch 1 Pages 11-12`
  );
  fs.writeFileSync('C:/Users/Manoj/nextsemorg/ncert.nextsem.online/src/components/BookChaptersView.tsx', bcView2, 'utf8');
  console.log('Updated getChapterWorksheetOrPaperUrl with Class 7 SST Part 2 Ch 2 link!');
}
