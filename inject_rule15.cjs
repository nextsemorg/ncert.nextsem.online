const fs = require('fs');

const rulePath = 'C:\\Users\\Manoj\\nextsemorg\\Box-blast-2D\\AGENTS.md';
let content = fs.readFileSync(rulePath, 'utf8');

const newRule = `
15. **Permanent High-Contrast Laser Print Calibration Rule (Zero Faint Print Standard)**:
    - **Problem**: Default gray tones (#64748b, #94a3b8, soft colored backgrounds) laser printers par light / faint / dhundhla print hoti hain.
    - **Strict Laser Contrast Standards**:
      - **All Body & Question Text**: Strictly 100% solid jet black (#000000 / rgb(0, 0, 0)), font-weight minimum 700 to 900.
      - **Ruled Writing Lines**: Solid crisp dark line (#1e293b / #000000 with 1pt stroke), never light washed out gray (#cbd5e1).
      - **Borders & Dividers**: Solid black (#000000), minimum 1.5pt to 2pt border width for sharp mechanical laser registration.
      - **Hint & Starter Boxes**: Light clean backgrounds with deep black bold text and high-contrast solid borders.
      - **Zero Faint Print**: Laser printer se print nikalne par har ek word, character aur line 100% crystal-clear, deep black aur laser-sharp dikhni chahiye.
`;

if (!content.includes('Permanent High-Contrast Laser Print Calibration Rule')) {
  content += newRule;
  fs.writeFileSync(rulePath, content, 'utf8');
  console.log('Successfully injected Rule 15 into AGENTS.md');
} else {
  console.log('Rule 15 already exists.');
}

const ideasPath = 'C:\\Users\\Manoj\\nextsemorg\\NextSem\\myideas-nextsem.md';
if (fs.existsSync(ideasPath)) {
  const entry = `\n\n## [${new Date().toISOString()}] /learn: High-Contrast Laser Print Standard (Zero Faint Print)\n- **Rule Injected**: All text solid #000000, 1.5pt solid borders, dark crisp ruled lines, high-contrast laser calibration across all workbooks.\n- **Status**: Completed & Injected into Memory\n`;
  fs.appendFileSync(ideasPath, entry);
}
