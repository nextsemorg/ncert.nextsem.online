const fs = require('fs');

let bcView = fs.readFileSync('C:/Users/Manoj/nextsemorg/ncert.nextsem.online/src/components/BookChaptersView.tsx', 'utf8');

// 1. Add gees202 / c7-soc-part2-ch2 to getChapterWorksheetOrPaperUrl
const target = "// Class 11 History Ch 1 Pages 11-12";
const replacement = `// Class 7 SST Part 2 Ch 2 (India & Her Neighbours)
  if (id === 'c7-soc-part2-ch2' || id.includes('gees202') || (ch.officialBookCode === 'gees2' && (num === 2 || num === 4)) || ch.title.toLowerCase().includes('neighbour') || ch.title.includes('पड़ोसी')) {
    return '/class7-sst-part2-ch2-india-and-her-neighbours-insitu-workbook.html';
  }

  // Class 7 SST Part 2 Ch 1 (The Story of Indian Farming)
  if (id === 'c7-soc-part2-ch1' || id.includes('gees201') || (ch.officialBookCode === 'gees2' && (num === 1 || num === 3)) || ch.title.toLowerCase().includes('farming') || ch.title.includes('कृषि')) {
    return '/class7-social-science-ch1-the-story-of-indian-farming-notes-quiz.html';
  }

  // Class 11 History Ch 1 Pages 11-12`;

if (!bcView.includes('class7-sst-part2-ch2-india-and-her-neighbours-insitu-workbook.html')) {
  bcView = bcView.replace(target, replacement);
  console.log('Mapped Class 7 SST Part 2 Ch 1 & Ch 2 in getChapterWorksheetOrPaperUrl!');
}

// 2. Also ensure officialPdfUrl points to local verified PDF for offline & preview reliability
let data7 = fs.readFileSync('C:/Users/Manoj/nextsemorg/ncert.nextsem.online/src/data/class7Data.ts', 'utf8');
data7 = data7.replace(
  "officialPdfUrl: 'https://ncert.nic.in/textbook/pdf/gees202.pdf',",
  "officialPdfUrl: '/pdf/Class 07/7th SST part-2/gees202.pdf',"
);
fs.writeFileSync('C:/Users/Manoj/nextsemorg/ncert.nextsem.online/src/data/class7Data.ts', data7, 'utf8');
console.log('Updated officialPdfUrl in class7Data.ts to local verified gees202.pdf');

// 3. Update drivePdfMap.json with a valid fallback ID or preview
const driveMap = JSON.parse(fs.readFileSync('C:/Users/Manoj/nextsemorg/ncert.nextsem.online/src/data/drivePdfMap.json', 'utf8'));
driveMap['gees202'] = {
  id: "gees202",
  title: "Class 7 Social Science Part 2 Chapter 2: India and Her Neighbours",
  previewUrl: "/pdf/Class 07/7th SST part-2/gees202.pdf",
  downloadUrl: "/pdf/Class 07/7th SST part-2/gees202.pdf"
};
driveMap['gees201'] = {
  id: "gees201",
  title: "Class 7 Social Science Part 2 Chapter 1: The Story of Indian Farming",
  previewUrl: "/pdf/Class 07/7th SST part-2/gees201.pdf",
  downloadUrl: "/pdf/Class 07/7th SST part-2/gees201.pdf"
};
fs.writeFileSync('C:/Users/Manoj/nextsemorg/ncert.nextsem.online/src/data/drivePdfMap.json', JSON.stringify(driveMap, null, 2), 'utf8');
console.log('Added gees201 and gees202 to drivePdfMap.json!');

fs.writeFileSync('C:/Users/Manoj/nextsemorg/ncert.nextsem.online/src/components/BookChaptersView.tsx', bcView, 'utf8');
