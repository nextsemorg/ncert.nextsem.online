const fs = require('fs');

// 1. AppDashboard.tsx
let dash = fs.readFileSync('C:/Users/Manoj/nextsemorg/ncert.nextsem.online/src/components/AppDashboard.tsx', 'utf8');
dash = dash.replace(/\r\n/g, '\n');

dash = dash.replace(
  "  Layers\n} from 'lucide-react';",
  "  Layers,\n  Sparkles\n} from 'lucide-react';"
);

dash = dash.replace(
  "  onSelectSubject?: (classNum: number, subject: Subject) => void;\n}",
  "  onSelectSubject?: (classNum: number, subject: Subject) => void;\n  onOpenKgHub?: (level?: 'all' | 'nursery' | 'lkg' | 'ukg') => void;\n}"
);

dash = dash.replace(
  "  onSelectCategory,\n  onSelectSubject\n}) => {",
  "  onSelectCategory,\n  onSelectSubject,\n  onOpenKgHub\n}) => {"
);

dash = dash.replace(/\n/g, '\r\n');
fs.writeFileSync('C:/Users/Manoj/nextsemorg/ncert.nextsem.online/src/components/AppDashboard.tsx', dash, 'utf8');

// 2. App.tsx
let app = fs.readFileSync('C:/Users/Manoj/nextsemorg/ncert.nextsem.online/src/App.tsx', 'utf8');
app = app.replace(/\r\n/g, '\n');

app = app.replace(
  "onOpenKgHub={(lvl?: string) => {\n                  setSelectedKgLevel(lvl || 'all');",
  "onOpenKgHub={(lvl) => {\n                  setSelectedKgLevel(lvl || 'all');"
);

app = app.replace(/\n/g, '\r\n');
fs.writeFileSync('C:/Users/Manoj/nextsemorg/ncert.nextsem.online/src/App.tsx', app, 'utf8');

console.log('Successfully patched files!');
