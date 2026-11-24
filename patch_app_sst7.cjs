const fs = require('fs');
let app = fs.readFileSync('C:/Users/Manoj/nextsemorg/ncert.nextsem.online/src/App.tsx', 'utf8');

const target = "if (selectedSubject.id === 'c9-social-science') {";
const sst7Filter = `if (selectedSubject.id === 'c7-social-science') {
                  if (selectedBookPartId === 'part-1') return ch.officialBookCode === 'gees1' || ch.chapterNumber <= 2;
                  if (selectedBookPartId === 'part-2') return ch.officialBookCode === 'gees2' || ch.id.includes('part2');
                }
                `;

if (!app.includes("selectedSubject.id === 'c7-social-science'")) {
  app = app.replace(target, sst7Filter + target);
  fs.writeFileSync('C:/Users/Manoj/nextsemorg/ncert.nextsem.online/src/App.tsx', app, 'utf8');
  console.log('App.tsx updated to filter c7-social-science part-1 and part-2 accurately!');
} else {
  console.log('c7-social-science filter already in App.tsx');
}
