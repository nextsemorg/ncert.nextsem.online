const fs = require('fs');

let dash = fs.readFileSync('C:/Users/Manoj/nextsemorg/ncert.nextsem.online/src/components/AppDashboard.tsx', 'utf8');

// 1. Update AppDashboardProps
const propsTarget = `interface AppDashboardProps {
  selectedClass?: number;
  classesData?: ClassStageInfo[];
  onSelectClass?: (classNum: number) => void;
  onSelectCategory: (categoryKey: string) => void;
  onSelectSubject?: (classNum: number, subject: Subject) => void;
}`;

const propsReplacement = `interface AppDashboardProps {
  selectedClass?: number;
  classesData?: ClassStageInfo[];
  onSelectClass?: (classNum: number) => void;
  onSelectCategory: (categoryKey: string) => void;
  onSelectSubject?: (classNum: number, subject: Subject) => void;
  onOpenKgHub?: (level?: string) => void;
}`;

dash = dash.replace(propsTarget.replace(/\r?\n/g, '\r\n'), propsReplacement.replace(/\r?\n/g, '\r\n'));

// 2. Destructure onOpenKgHub
const destructureTarget = `export const AppDashboard: React.FC<AppDashboardProps> = ({
  selectedClass = 10,
  classesData = [],
  onSelectClass,
  onSelectCategory,
  onSelectSubject
}) => {`;

const destructureReplacement = `export const AppDashboard: React.FC<AppDashboardProps> = ({
  selectedClass = 10,
  classesData = [],
  onSelectClass,
  onSelectCategory,
  onSelectSubject,
  onOpenKgHub
}) => {`;

dash = dash.replace(destructureTarget.replace(/\r?\n/g, '\r\n'), destructureReplacement.replace(/\r?\n/g, '\r\n'));

// 3. Icons
const importTarget = `import { 
  ArrowRight, 
  FolderOpen,
  CheckCircle2,
  Search,
  BookOpen,
  ChevronDown,
  Layers
} from 'lucide-react';`;

const importReplacement = `import { 
  ArrowRight, 
  FolderOpen,
  CheckCircle2,
  Search,
  BookOpen,
  ChevronDown,
  Layers,
  Sparkles
} from 'lucide-react';`;

dash = dash.replace(importTarget.replace(/\r?\n/g, '\r\n'), importReplacement.replace(/\r?\n/g, '\r\n'));

// 4. Section insertion
const sectionTarget = `      {/* 📚 FRONT PAGE: ALL CLASSES (1 to 12) + ALL SUBJECTS INSIDE (Per User Plan L14) */}`;

const foundationalSection = `      {/* 🧸 FOUNDATIONAL / BUNIYAAD / BALVATIKA (NEP 2020 & MISSION BUNIYAAD) */}
      <section style={{
        background: 'linear-gradient(135deg, rgba(251, 146, 60, 0.08) 0%, rgba(244, 63, 94, 0.05) 45%, rgba(99, 102, 241, 0.06) 100%)',
        border: '1.5px solid rgba(251, 146, 60, 0.3)',
        borderRadius: '22px',
        padding: '1.4rem',
        boxShadow: 'var(--shadow-card)',
        display: 'flex',
        flexDirection: 'column',
        gap: '16px',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Glow Accent */}
        <div style={{
          position: 'absolute',
          top: '-40px',
          right: '-40px',
          width: '180px',
          height: '180px',
          background: 'radial-gradient(circle, rgba(251, 146, 60, 0.18) 0%, rgba(0,0,0,0) 70%)',
          pointerEvents: 'none',
          borderRadius: '50%'
        }} />

        {/* Section Header */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '10px'
        }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
              <span style={{
                fontSize: '0.72rem',
                fontWeight: 900,
                color: '#ea580c',
                background: 'rgba(234, 88, 12, 0.12)',
                border: '1px solid rgba(234, 88, 12, 0.3)',
                padding: '2px 8px',
                borderRadius: '6px',
                letterSpacing: '0.04em',
                textTransform: 'uppercase'
              }}>
                NEP 2020 Foundational Stage • उम्र 3–8 वर्ष
              </span>
              <span style={{
                fontSize: '0.72rem',
                fontWeight: 800,
                color: '#059669',
                background: 'rgba(5, 150, 105, 0.1)',
                padding: '2px 8px',
                borderRadius: '6px'
              }}>
                Mission Buniyaad / NIPUN Bharat
              </span>
            </div>
            <h2 style={{
              fontSize: '1.3rem',
              fontWeight: 900,
              color: 'var(--text-primary)',
              margin: '0 0 4px',
              letterSpacing: '-0.01em',
              display: 'flex',
              alignItems: 'center',
              gap: '9px'
            }}>
              <span style={{ fontSize: '1.35rem' }}>🌱</span>
              <span>Fundamental / बुनियाद (Balvatika &amp; FLN Hub)</span>
            </h2>
            <div style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
              जादुई पिटारा (Jaadui Pitara), बालवाटिका 1-2-3 (Nursery, LKG, UKG) एवं Foundational Literacy &amp; Numeracy
            </div>
          </div>

          <button
            onClick={() => onOpenKgHub ? onOpenKgHub('all') : onSelectCategory('kids-foundational-hub')}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              background: 'linear-gradient(135deg, #f97316 0%, #ea580c 100%)',
              color: '#ffffff',
              border: 'none',
              borderRadius: '12px',
              padding: '8px 16px',
              fontSize: '0.82rem',
              fontWeight: 800,
              cursor: 'pointer',
              boxShadow: '0 4px 12px rgba(234, 88, 12, 0.25)',
              transition: 'transform 0.15s ease'
            }}
          >
            <Sparkles size={14} />
            <span>Open Buniyaad Hub</span>
            <ArrowRight size={14} />
          </button>
        </div>

        {/* 4 Interactive Feature Cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '12px'
        }}>
          {/* Card 1: Balvatika 1 (Nursery) */}
          <div
            onClick={() => onOpenKgHub ? onOpenKgHub('nursery') : onSelectCategory('kids-foundational-hub')}
            style={{
              background: 'var(--bg-card)',
              border: '1px solid rgba(244, 63, 94, 0.28)',
              borderRadius: '16px',
              padding: '14px',
              cursor: 'pointer',
              transition: 'all 0.2s ease',
              display: 'flex',
              flexDirection: 'column',
              gap: '8px'
            }}
            className="nextsem-dashboard-card"
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span style={{
                width: '32px',
                height: '32px',
                borderRadius: '10px',
                background: 'rgba(244, 63, 94, 0.12)',
                color: '#e11d48',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.1rem'
              }}>
                🍼
              </span>
              <span style={{ fontSize: '0.68rem', fontWeight: 800, color: '#e11d48', background: 'rgba(244, 63, 94, 0.08)', padding: '2px 7px', borderRadius: '5px' }}>
                उम्र 3–4 वर्ष
              </span>
            </div>
            <div>
              <div style={{ fontSize: '0.95rem', fontWeight: 900, color: 'var(--text-primary)' }}>
                Balvatika 1 (Nursery)
              </div>
              <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                Finger tracing strokes, scribble coloring, motor coordination &amp; playful listening
              </div>
            </div>
            <div style={{ fontSize: '0.72rem', fontWeight: 800, color: '#e11d48', display: 'flex', alignItems: 'center', gap: '4px', marginTop: 'auto' }}>
              <span>Explore Worksheets</span>
              <ArrowRight size={12} />
            </div>
          </div>

          {/* Card 2: Balvatika 2 (LKG) */}
          <div
            onClick={() => onOpenKgHub ? onOpenKgHub('lkg') : onSelectCategory('kids-foundational-hub')}
            style={{
              background: 'var(--bg-card)',
              border: '1px solid rgba(245, 158, 11, 0.28)',
              borderRadius: '16px',
              padding: '14px',
              cursor: 'pointer',
              transition: 'all 0.2s ease',
              display: 'flex',
              flexDirection: 'column',
              gap: '8px'
            }}
            className="nextsem-dashboard-card"
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span style={{
                width: '32px',
                height: '32px',
                borderRadius: '10px',
                background: 'rgba(245, 158, 11, 0.12)',
                color: '#d97706',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.1rem'
              }}>
                🎨
              </span>
              <span style={{ fontSize: '0.68rem', fontWeight: 800, color: '#d97706', background: 'rgba(245, 158, 11, 0.08)', padding: '2px 7px', borderRadius: '5px' }}>
                उम्र 4–5 वर्ष
              </span>
            </div>
            <div>
              <div style={{ fontSize: '0.95rem', fontWeight: 900, color: 'var(--text-primary)' }}>
                Balvatika 2 (LKG)
              </div>
              <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                Alphabet phonics, Hindi Akshar gyan, counting numbers 1–10 &amp; pattern recognition
              </div>
            </div>
            <div style={{ fontSize: '0.72rem', fontWeight: 800, color: '#d97706', display: 'flex', alignItems: 'center', gap: '4px', marginTop: 'auto' }}>
              <span>Explore Worksheets</span>
              <ArrowRight size={12} />
            </div>
          </div>

          {/* Card 3: Balvatika 3 (UKG) */}
          <div
            onClick={() => onOpenKgHub ? onOpenKgHub('ukg') : onSelectCategory('kids-foundational-hub')}
            style={{
              background: 'var(--bg-card)',
              border: '1px solid rgba(16, 185, 129, 0.28)',
              borderRadius: '16px',
              padding: '14px',
              cursor: 'pointer',
              transition: 'all 0.2s ease',
              display: 'flex',
              flexDirection: 'column',
              gap: '8px'
            }}
            className="nextsem-dashboard-card"
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span style={{
                width: '32px',
                height: '32px',
                borderRadius: '10px',
                background: 'rgba(16, 185, 129, 0.12)',
                color: '#059669',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.1rem'
              }}>
                🚀
              </span>
              <span style={{ fontSize: '0.68rem', fontWeight: 800, color: '#059669', background: 'rgba(16, 185, 129, 0.08)', padding: '2px 7px', borderRadius: '5px' }}>
                उम्र 5–6 वर्ष
              </span>
            </div>
            <div>
              <div style={{ fontSize: '0.95rem', fontWeight: 900, color: 'var(--text-primary)' }}>
                Balvatika 3 (UKG)
              </div>
              <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                Sight words, simple sentences, early math additions, and Class 1 school readiness
              </div>
            </div>
            <div style={{ fontSize: '0.72rem', fontWeight: 800, color: '#059669', display: 'flex', alignItems: 'center', gap: '4px', marginTop: 'auto' }}>
              <span>Explore Worksheets</span>
              <ArrowRight size={12} />
            </div>
          </div>

          {/* Card 4: Jaadui Pitara */}
          <div
            onClick={() => onOpenKgHub ? onOpenKgHub('all') : onSelectCategory('kids-foundational-hub')}
            style={{
              background: 'var(--bg-card)',
              border: '1px solid rgba(139, 92, 246, 0.28)',
              borderRadius: '16px',
              padding: '14px',
              cursor: 'pointer',
              transition: 'all 0.2s ease',
              display: 'flex',
              flexDirection: 'column',
              gap: '8px'
            }}
            className="nextsem-dashboard-card"
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span style={{
                width: '32px',
                height: '32px',
                borderRadius: '10px',
                background: 'rgba(139, 92, 246, 0.12)',
                color: '#7c3aed',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.1rem'
              }}>
                🎁
              </span>
              <span style={{ fontSize: '0.68rem', fontWeight: 800, color: '#7c3aed', background: 'rgba(139, 92, 246, 0.08)', padding: '2px 7px', borderRadius: '5px' }}>
                NCERT Playbook
              </span>
            </div>
            <div>
              <div style={{ fontSize: '0.95rem', fontWeight: 900, color: 'var(--text-primary)' }}>
                जादुई पिटारा (Jaadui Pitara)
              </div>
              <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                Toy-based pedagogy, puppets, rhymes, story cards &amp; activity flashcards
              </div>
            </div>
            <div style={{ fontSize: '0.72rem', fontWeight: 800, color: '#7c3aed', display: 'flex', alignItems: 'center', gap: '4px', marginTop: 'auto' }}>
              <span>Open Activities</span>
              <ArrowRight size={12} />
            </div>
          </div>
        </div>
      </section>

`;

const combinedReplacement = foundationalSection.replace(/\r?\n/g, '\r\n') + sectionTarget.replace(/\r?\n/g, '\r\n');
dash = dash.replace(sectionTarget.replace(/\r?\n/g, '\r\n'), combinedReplacement);

fs.writeFileSync('C:/Users/Manoj/nextsemorg/ncert.nextsem.online/src/components/AppDashboard.tsx', dash, 'utf8');
console.log('AppDashboard successfully patched!');
