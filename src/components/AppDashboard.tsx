import React, { useState } from 'react';
import { 
  ArrowRight, 
  FolderOpen,
  CheckCircle2,
  Search,
  BookOpen,
  ChevronDown,
  Layers,
  Sparkles
} from 'lucide-react';
import type { ClassStageInfo, Subject } from '../data/ncertData';
import { SHARED_NCERT_DRIVE_FOLDER_URL } from '../utils/googleDriveHelper';
import { getSubjectCoverImage } from './SubjectList';

interface AppDashboardProps {
  selectedClass?: number;
  classesData?: ClassStageInfo[];
  onSelectClass?: (classNum: number) => void;
  onSelectCategory: (categoryKey: string) => void;
  onSelectSubject?: (classNum: number, subject: Subject) => void;
  onOpenKgHub?: (level?: 'all' | 'nursery' | 'lkg' | 'ukg') => void;
}

export const AppDashboard: React.FC<AppDashboardProps> = ({ 
  selectedClass = 10,
  classesData = [],
  onSelectClass,
  onSelectCategory,
  onSelectSubject,
  onOpenKgHub
}) => {
  const [quickSearch, setQuickSearch] = useState('');
  const [expandedClassNum, setExpandedClassNum] = useState<number | null>(null);

  // Sort classes 1 to 12 in proper ascending numerical order
  const sortedClasses = [...classesData].sort((a, b) => a.classNumber - b.classNumber);

  // Quick metadata for stage labels and badge styling
  const stageBadges: Record<number, { stage: string; color: string; bg: string }> = {
    1: { stage: 'Foundational', color: '#10b981', bg: 'rgba(16, 185, 129, 0.12)' },
    2: { stage: 'Foundational', color: '#10b981', bg: 'rgba(16, 185, 129, 0.12)' },
    3: { stage: 'Preparatory', color: '#0284c7', bg: 'rgba(2, 132, 199, 0.12)' },
    4: { stage: 'Preparatory', color: '#0284c7', bg: 'rgba(2, 132, 199, 0.12)' },
    5: { stage: 'Preparatory', color: '#0284c7', bg: 'rgba(2, 132, 199, 0.12)' },
    6: { stage: 'Middle', color: '#8b5cf6', bg: 'rgba(139, 92, 246, 0.12)' },
    7: { stage: 'Middle', color: '#8b5cf6', bg: 'rgba(139, 92, 246, 0.12)' },
    8: { stage: 'Middle', color: '#8b5cf6', bg: 'rgba(139, 92, 246, 0.12)' },
    9: { stage: 'Secondary', color: '#f59e0b', bg: 'rgba(245, 158, 11, 0.12)' },
    10: { stage: 'Secondary', color: '#f59e0b', bg: 'rgba(245, 158, 11, 0.12)' },
    11: { stage: 'Sr. Secondary', color: '#ec4899', bg: 'rgba(236, 72, 153, 0.12)' },
    12: { stage: 'Sr. Secondary', color: '#ec4899', bg: 'rgba(236, 72, 153, 0.12)' }
  };

  // Filter classes based on search query (by class name or any subject name inside it)
  const filteredClasses = sortedClasses.filter(c => {
    if (!quickSearch.trim()) return true;
    const query = quickSearch.toLowerCase().trim();
    const classMatches = `class ${c.classNumber}`.includes(query) || 
      c.classNumber.toString() === query ||
      (stageBadges[c.classNumber]?.stage.toLowerCase().includes(query));
    
    const subjectMatches = c.subjects.some(s => 
      s.name.toLowerCase().includes(query) || s.description?.toLowerCase().includes(query)
    );

    return classMatches || subjectMatches;
  });

  return (
    <div style={{
      maxWidth: '1060px',
      margin: '0 auto',
      display: 'flex',
      flexDirection: 'column',
      gap: '1.25rem'
    }}>

      {/* 🔍 COMPACT SEARCH HERO */}
      <section style={{
        background: 'var(--bg-card)',
        border: '1px solid var(--border-color)',
        borderRadius: '20px',
        padding: '1.15rem 1.4rem',
        boxShadow: 'var(--shadow-sm)',
        display: 'flex',
        flexDirection: 'column',
        gap: '12px'
      }}>
        <div style={{
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          background: 'var(--bg-primary)',
          border: '1.5px solid var(--border-color)',
          borderRadius: '14px',
          padding: '0 14px',
          transition: 'border-color 0.2s ease, box-shadow 0.2s ease'
        }}>
          <Search size={18} style={{ color: 'var(--text-muted)', flexShrink: 0, marginRight: '10px' }} />
          <input
            type="text"
            value={quickSearch}
            onChange={(e) => setQuickSearch(e.target.value)}
            placeholder="Search any class or subject (e.g. Class 10, Mridang, Maths, Ganita, Science, History)..."
            style={{
              width: '100%',
              border: 'none',
              outline: 'none',
              background: 'transparent',
              padding: '12px 0',
              fontSize: '0.92rem',
              color: 'var(--text-primary)',
              fontFamily: 'inherit'
            }}
          />
          {quickSearch && (
            <button
              type="button"
              onClick={() => setQuickSearch('')}
              style={{
                border: 'none',
                background: 'rgba(79, 70, 229, 0.12)',
                color: '#4f46e5',
                borderRadius: '8px',
                padding: '4px 10px',
                cursor: 'pointer',
                fontSize: '0.8rem',
                fontWeight: 700,
                marginLeft: '8px'
              }}
            >
              Clear
            </button>
          )}
        </div>

        {/* Quick Micro Status Bar */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '8px',
          fontSize: '0.78rem',
          color: 'var(--text-muted)',
          padding: '0 4px'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#10b981', display: 'inline-block' }} />
            <span>NEP 2026 Rationalized Edition • All Classes 1 to 12 with Full Subjects</span>
          </div>
          <span>Direct 1-Click Subject & Chapter Access</span>
        </div>
      </section>

      {/* 🧸 FOUNDATIONAL / BUNIYAAD / BALVATIKA (NEP 2020 & MISSION BUNIYAAD) */}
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

        {/* 🌟 NEW: LEVEL-1 FOUNDATION BRIDGE COURSE WORKBOOK (50 PAGES / 25 A4 SHEETS) */}
        <div style={{
          marginTop: '14px',
          background: 'linear-gradient(135deg, rgba(30, 58, 138, 0.25) 0%, rgba(15, 23, 42, 0.45) 100%)',
          border: '1.5px solid rgba(59, 130, 246, 0.4)',
          borderRadius: '16px',
          padding: '16px',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '14px'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px', minWidth: '280px', flex: '1' }}>
            <div style={{
              width: '48px',
              height: '48px',
              borderRadius: '12px',
              background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
              color: '#ffffff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '1.6rem',
              boxShadow: '0 4px 14px rgba(37, 99, 235, 0.4)'
            }}>
              📖
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                <span style={{
                  fontSize: '0.7rem',
                  fontWeight: 900,
                  background: '#f59e0b',
                  color: '#000000',
                  padding: '2px 8px',
                  borderRadius: '6px',
                  letterSpacing: '0.5px'
                }}>
                  लेवल - 1 सेतु अभ्यासिका
                </span>
                <span style={{
                  fontSize: '0.7rem',
                  fontWeight: 700,
                  background: 'rgba(59, 130, 246, 0.2)',
                  color: '#93c5fd',
                  padding: '2px 8px',
                  borderRadius: '6px',
                  border: '1px solid rgba(59, 130, 246, 0.3)'
                }}>
                  A4 2-in-1 Print (25 Sheets • 50 Worksheets)
                </span>
                <span style={{
                  fontSize: '0.7rem',
                  fontWeight: 700,
                  background: 'rgba(16, 185, 129, 0.2)',
                  color: '#6ee7b7',
                  padding: '2px 8px',
                  borderRadius: '6px'
                }}>
                  Maths • English • Hindi
                </span>
              </div>
              <h3 style={{
                margin: '5px 0 2px',
                fontSize: '1.05rem',
                fontWeight: 900,
                color: 'var(--text-primary)',
                letterSpacing: '-0.01em'
              }}>
                Foundation Bridge Course Workbook (50-Page Printable PDF)
              </h3>
              <p style={{
                margin: 0,
                fontSize: '0.78rem',
                color: 'var(--text-muted)',
                lineHeight: 1.4
              }}>
                जिन बच्चों को बेसिक नहीं आता और वे अगली क्लास में चले गए हैं उनके लिए 25 दिनों का सम्पूर्ण अभ्यास: 1 घंटा कक्षा कार्य (CW) + 2 घंटे गृह कार्य (HW)।
              </p>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
            <a
              href="/worksheets/level1_bridge_workbook_50pages_2up_A4.pdf"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '7px',
                background: 'linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)',
                color: '#ffffff',
                padding: '9px 18px',
                borderRadius: '10px',
                fontSize: '0.82rem',
                fontWeight: 800,
                textDecoration: 'none',
                boxShadow: '0 4px 12px rgba(37, 99, 235, 0.35)',
                transition: 'all 0.15s ease'
              }}
            >
              <span>📄 View &amp; Print 50-Page PDF</span>
            </a>

            <a
              href="/worksheets/level1_bridge_workbook_50pages_2up_A4.pdf"
              download="Level1_Bridge_Course_Workbook_50Pages_NextSem.pdf"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '7px',
                background: 'rgba(255, 255, 255, 0.08)',
                color: 'var(--text-primary)',
                border: '1px solid rgba(255, 255, 255, 0.18)',
                padding: '9px 16px',
                borderRadius: '10px',
                fontSize: '0.82rem',
                fontWeight: 800,
                textDecoration: 'none',
                transition: 'all 0.15s ease'
              }}
            >
              <span>📥 Download PDF</span>
            </a>
          </div>
        </div>
      </section>

      {/* 📚 FRONT PAGE: ALL CLASSES (1 to 12) + ALL SUBJECTS INSIDE (Per User Plan L14) */}
      <section style={{
        background: 'var(--bg-card)',
        border: '1px solid var(--border-color)',
        borderRadius: '22px',
        padding: '1.4rem',
        boxShadow: 'var(--shadow-card)',
        display: 'flex',
        flexDirection: 'column',
        gap: '16px'
      }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '8px'
        }}>
          <div>
            <h2 style={{
              fontSize: '1.25rem',
              fontWeight: 800,
              color: 'var(--text-primary)',
              margin: '0 0 2px',
              letterSpacing: '-0.01em',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}>
              <BookOpen size={22} style={{ color: '#4f46e5' }} />
              <span>NCERT Classes 1 to 12 Textbooks & Subjects</span>
            </h2>
            <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
              Har class ke andar saare subjects available hain — click karte hi direct subject open hoga
            </div>
          </div>

          <span style={{
            fontSize: '0.78rem',
            fontWeight: 700,
            color: '#4f46e5',
            background: 'rgba(79, 70, 229, 0.1)',
            padding: '4px 12px',
            borderRadius: '9999px',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '5px'
          }}>
            <Layers size={13} />
            <span>{filteredClasses.length} Classes Loaded</span>
          </span>
        </div>

        {/* 📚 Direct Class Cards List with All Subjects rendered inside each */}
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '14px'
        }}>
          {filteredClasses.map((cls) => {
            const stage = stageBadges[cls.classNumber] || { stage: 'NCERT', color: '#4f46e5', bg: 'rgba(79, 70, 229, 0.1)' };
            const isCurrentlySelected = selectedClass === cls.classNumber;
            const isExpanded = expandedClassNum === cls.classNumber || quickSearch.trim().length > 0;
            const subjectsList = cls.subjects || [];

            return (
              <div
                key={`front-class-${cls.classNumber}`}
                style={{
                  background: isCurrentlySelected ? 'rgba(79, 70, 229, 0.04)' : 'var(--bg-hover)',
                  border: isCurrentlySelected ? '2px solid #4f46e5' : '1px solid var(--border-color)',
                  borderRadius: '18px',
                  padding: '14px 16px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '12px',
                  transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
                  boxShadow: isCurrentlySelected ? '0 4px 14px -3px rgba(79, 70, 229, 0.2)' : 'none'
                }}
              >
                {/* Class Header Row */}
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: '10px'
                }}>
                  {/* Left: Class Title & Stage Badge */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <div style={{
                      width: '38px',
                      height: '38px',
                      borderRadius: '12px',
                      background: stage.bg,
                      color: stage.color,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontWeight: 900,
                      fontSize: '1rem',
                      flexShrink: 0
                    }}>
                      {cls.classNumber}
                    </div>

                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <h3 style={{
                          margin: 0,
                          fontSize: '1.05rem',
                          fontWeight: 800,
                          color: 'var(--text-primary)'
                        }}>
                          Class {cls.classNumber}
                        </h3>
                        <span style={{
                          fontSize: '0.68rem',
                          fontWeight: 800,
                          textTransform: 'uppercase',
                          color: stage.color,
                          background: stage.bg,
                          padding: '2px 8px',
                          borderRadius: '6px',
                          letterSpacing: '0.04em'
                        }}>
                          {stage.stage}
                        </span>
                      </div>
                      <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                        {subjectsList.length} Subjects available • NEP 2026 Curriculum
                      </div>
                    </div>
                  </div>

                  {/* Right: Quick actions */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    {/* View all subjects page */}
                    <button
                      type="button"
                      onClick={() => {
                        if (onSelectClass) {
                          onSelectClass(cls.classNumber);
                        } else {
                          onSelectCategory('ncert-books');
                        }
                      }}
                      style={{
                        background: 'transparent',
                        border: '1px solid var(--border-color)',
                        borderRadius: '10px',
                        padding: '6px 12px',
                        fontSize: '0.76rem',
                        fontWeight: 700,
                        color: 'var(--text-primary)',
                        cursor: 'pointer',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '5px',
                        transition: 'all 0.15s ease'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.borderColor = '#4f46e5';
                        e.currentTarget.style.color = '#4f46e5';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.borderColor = 'var(--border-color)';
                        e.currentTarget.style.color = 'var(--text-primary)';
                      }}
                    >
                      <span>Class Page</span>
                      <ArrowRight size={13} />
                    </button>

                    {/* Expand/Collapse Toggle */}
                    <button
                      type="button"
                      onClick={() => setExpandedClassNum(isExpanded ? null : cls.classNumber)}
                      title={isExpanded ? 'Collapse Subjects' : 'Expand Subjects'}
                      style={{
                        background: isExpanded ? 'rgba(79, 70, 229, 0.1)' : 'var(--bg-primary)',
                        border: '1px solid var(--border-color)',
                        borderRadius: '10px',
                        padding: '6px 8px',
                        color: isExpanded ? '#4f46e5' : 'var(--text-muted)',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        transition: 'transform 0.2s ease'
                      }}
                    >
                      <ChevronDown 
                        size={16} 
                        style={{ 
                          transform: isExpanded ? 'rotate(180deg)' : 'rotate(0deg)',
                          transition: 'transform 0.2s ease'
                        }} 
                      />
                    </button>
                  </div>
                </div>

                {/* All Subjects Inside this Class (Direct Front-Page Display) */}
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
                  gap: '10px',
                  paddingTop: '4px'
                }}>
                  {subjectsList.map((subj) => {
                    const coverImg = getSubjectCoverImage(subj, cls.classNumber);

                    return (
                      <button
                        key={`${cls.classNumber}-${subj.id}`}
                        type="button"
                        onClick={() => {
                          if (onSelectSubject) {
                            onSelectSubject(cls.classNumber, subj);
                          } else if (onSelectClass) {
                            onSelectClass(cls.classNumber);
                          }
                        }}
                        style={{
                          background: 'var(--bg-card)',
                          border: '1px solid var(--border-color)',
                          borderRadius: '14px',
                          padding: '10px 12px',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '10px',
                          cursor: 'pointer',
                          textAlign: 'left',
                          transition: 'all 0.18s cubic-bezier(0.4, 0, 0.2, 1)',
                          position: 'relative'
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.borderColor = '#4f46e5';
                          e.currentTarget.style.transform = 'translateY(-2px)';
                          e.currentTarget.style.boxShadow = '0 4px 12px -2px rgba(79, 70, 229, 0.2)';
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.borderColor = 'var(--border-color)';
                          e.currentTarget.style.transform = 'translateY(0)';
                          e.currentTarget.style.boxShadow = 'none';
                        }}
                      >
                        {/* Book Cover Thumbnail or Icon */}
                        {coverImg ? (
                          <img
                            src={coverImg}
                            alt={subj.name}
                            loading="lazy"
                            style={{
                              width: '36px',
                              height: '48px',
                              objectFit: 'cover',
                              borderRadius: '6px',
                              boxShadow: '0 2px 6px rgba(0,0,0,0.15)',
                              flexShrink: 0
                            }}
                          />
                        ) : (
                          <div style={{
                            width: '36px',
                            height: '48px',
                            borderRadius: '6px',
                            background: stage.bg,
                            color: stage.color,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            flexShrink: 0
                          }}>
                            <BookOpen size={18} />
                          </div>
                        )}

                        {/* Subject Details */}
                        <div style={{
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '2px',
                          overflow: 'hidden',
                          flex: 1
                        }}>
                          <span style={{
                            fontSize: '0.84rem',
                            fontWeight: 800,
                            color: 'var(--text-primary)',
                            lineHeight: 1.25,
                            whiteSpace: 'nowrap',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis'
                          }} title={subj.name}>
                            {subj.name}
                          </span>

                          <span style={{
                            fontSize: '0.7rem',
                            color: 'var(--text-muted)',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '4px'
                          }}>
                            <span>{subj.chapters?.length || subj.totalChapters || 0} Ch.</span>
                            <span>•</span>
                            <span style={{ color: '#4f46e5', fontWeight: 700 }}>Open →</span>
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 🛡️ TRUST & GOOGLE DRIVE CLOUD ACCESS */}
      <section style={{
        background: 'var(--bg-card)',
        border: '1px solid var(--border-color)',
        borderRadius: '18px',
        padding: '1.15rem 1.4rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '14px',
        boxShadow: 'var(--shadow-sm)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{
            background: 'rgba(16, 185, 129, 0.12)',
            color: '#10b981',
            padding: '8px',
            borderRadius: '12px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <CheckCircle2 size={18} />
          </div>
          <div>
            <div style={{ fontSize: '0.88rem', fontWeight: 800, color: 'var(--text-primary)' }}>
              100% Free Open Educational Access
            </div>
            <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
              Official rationalized NCERT textbooks with Google Drive cloud backup
            </div>
          </div>
        </div>

        <a 
          href={SHARED_NCERT_DRIVE_FOLDER_URL}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            background: 'rgba(79, 70, 229, 0.1)',
            border: '1px solid rgba(79, 70, 229, 0.25)',
            color: '#4f46e5',
            padding: '8px 16px',
            borderRadius: '9999px',
            fontSize: '0.82rem',
            fontWeight: 800,
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            textDecoration: 'none'
          }}
        >
          <FolderOpen size={15} />
          <span>Google Drive Cloud ↗</span>
        </a>
      </section>

    </div>
  );
};
