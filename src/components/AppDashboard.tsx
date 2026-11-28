import React, { useState } from 'react';
import { 
  ArrowRight, 
  FolderOpen, 
  CheckCircle2, 
  Search, 
  BookOpen, 
  ChevronDown, 
  Layers, 
  Sparkles, 
  ExternalLink, 
  Download, 
  BookMarked, 
  Compass,
  GraduationCap,
  Filter,
  X
} from 'lucide-react';
import type { ClassStageInfo, Subject } from '../data/ncertData';
import { SHARED_NCERT_DRIVE_FOLDER_URL } from '../utils/googleDriveHelper';
import { getSubjectCoverImage } from './SubjectList';
import { checkSubjectWorksheetAvailability } from '../utils/worksheetRegistry';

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
  const [activeStageFilter, setActiveStageFilter] = useState<'ALL' | 'FOUNDATIONAL' | 'PREPARATORY' | 'MIDDLE' | 'SECONDARY' | 'SENIOR'>('ALL');
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  // Sort classes 1 to 12 in proper ascending numerical order
  const sortedClasses = [...classesData].sort((a, b) => a.classNumber - b.classNumber);

  // Quick metadata for stage labels and badge styling
  const stageBadges: Record<number, { stage: string; group: string; color: string; bg: string; border: string }> = {
    1: { stage: 'Foundational', group: 'FOUNDATIONAL', color: '#10b981', bg: 'rgba(16, 185, 129, 0.12)', border: 'rgba(16, 185, 129, 0.25)' },
    2: { stage: 'Foundational', group: 'FOUNDATIONAL', color: '#10b981', bg: 'rgba(16, 185, 129, 0.12)', border: 'rgba(16, 185, 129, 0.25)' },
    3: { stage: 'Preparatory', group: 'PREPARATORY', color: '#0284c7', bg: 'rgba(2, 132, 199, 0.12)', border: 'rgba(2, 132, 199, 0.25)' },
    4: { stage: 'Preparatory', group: 'PREPARATORY', color: '#0284c7', bg: 'rgba(2, 132, 199, 0.12)', border: 'rgba(2, 132, 199, 0.25)' },
    5: { stage: 'Preparatory', group: 'PREPARATORY', color: '#0284c7', bg: 'rgba(2, 132, 199, 0.12)', border: 'rgba(2, 132, 199, 0.25)' },
    6: { stage: 'Middle', group: 'MIDDLE', color: '#8b5cf6', bg: 'rgba(139, 92, 246, 0.12)', border: 'rgba(139, 92, 246, 0.25)' },
    7: { stage: 'Middle', group: 'MIDDLE', color: '#8b5cf6', bg: 'rgba(139, 92, 246, 0.12)', border: 'rgba(139, 92, 246, 0.25)' },
    8: { stage: 'Middle', group: 'MIDDLE', color: '#8b5cf6', bg: 'rgba(139, 92, 246, 0.12)', border: 'rgba(139, 92, 246, 0.25)' },
    9: { stage: 'Secondary', group: 'SECONDARY', color: '#f59e0b', bg: 'rgba(245, 158, 11, 0.12)', border: 'rgba(245, 158, 11, 0.25)' },
    10: { stage: 'Secondary', group: 'SECONDARY', color: '#f59e0b', bg: 'rgba(245, 158, 11, 0.12)', border: 'rgba(245, 158, 11, 0.25)' },
    11: { stage: 'Sr. Secondary', group: 'SENIOR', color: '#ec4899', bg: 'rgba(236, 72, 153, 0.12)', border: 'rgba(236, 72, 153, 0.25)' },
    12: { stage: 'Sr. Secondary', group: 'SENIOR', color: '#ec4899', bg: 'rgba(236, 72, 153, 0.12)', border: 'rgba(236, 72, 153, 0.25)' }
  };

  const STAGE_NAVIGATION_ITEMS = [
    { key: 'ALL', label: 'All Classes', classesRange: '1 to 12', icon: '🏛️', color: '#6366f1', count: 12 },
    { key: 'FOUNDATIONAL', label: 'Foundational Stage', classesRange: 'Class 1–2 & Balvatika', icon: '🌱', color: '#10b981', count: 2 },
    { key: 'PREPARATORY', label: 'Preparatory Stage', classesRange: 'Class 3, 4, 5', icon: '🎒', color: '#0284c7', count: 3 },
    { key: 'MIDDLE', label: 'Middle Stage', classesRange: 'Class 6, 7, 8', icon: '🏫', color: '#8b5cf6', count: 3 },
    { key: 'SECONDARY', label: 'Secondary Stage', classesRange: 'Class 9 & 10 (Board)', icon: '📘', color: '#f59e0b', count: 2 },
    { key: 'SENIOR', label: 'Senior Secondary', classesRange: 'Class 11 & 12 (Board)', icon: '🎓', color: '#ec4899', count: 2 }
  ];

  // Filter classes based on search query and stage filter
  const filteredClasses = sortedClasses.filter(c => {
    if (activeStageFilter !== 'ALL') {
      const stg = stageBadges[c.classNumber]?.group;
      if (stg !== activeStageFilter) return false;
    }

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

  const activeStageItem = STAGE_NAVIGATION_ITEMS.find(item => item.key === activeStageFilter) || STAGE_NAVIGATION_ITEMS[0];

  return (
    <div style={{
      maxWidth: '1240px',
      margin: '0 auto',
      display: 'flex',
      flexDirection: 'column',
      gap: '1.25rem',
      padding: '0.25rem 0.5rem 2rem'
    }}>

      {/* 🚀 EXECUTIVE HERO BANNER */}
      <section style={{
        background: 'linear-gradient(135deg, rgba(79, 70, 229, 0.08) 0%, rgba(59, 130, 246, 0.05) 50%, rgba(16, 185, 129, 0.06) 100%)',
        border: '1px solid rgba(99, 102, 241, 0.25)',
        borderRadius: '24px',
        padding: '1.6rem 1.8rem',
        boxShadow: 'var(--shadow-card)',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Subtle Ambient Radial Lighting */}
        <div style={{
          position: 'absolute',
          top: '-60px',
          right: '-40px',
          width: '260px',
          height: '260px',
          background: 'radial-gradient(circle, rgba(99, 102, 241, 0.22) 0%, rgba(0,0,0,0) 70%)',
          pointerEvents: 'none',
          borderRadius: '50%'
        }} />

        <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {/* Top Announcement Tag */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px' }}>
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '4px 12px',
              borderRadius: '9999px',
              background: 'rgba(79, 70, 229, 0.12)',
              border: '1px solid rgba(79, 70, 229, 0.25)',
              color: 'var(--accent-primary, #6366f1)',
              fontSize: '0.74rem',
              fontWeight: 800,
              letterSpacing: '0.03em'
            }}>
              <Sparkles size={13} />
              <span>NEP 2020 &amp; NCF 2026-2027 OFFICIAL SYLLABUS EDITION</span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.78rem', color: 'var(--text-muted)' }}>
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#10b981', display: 'inline-block', boxShadow: '0 0 8px #10b981' }} />
              <span style={{ fontWeight: 700 }}>Direct Inbuilt PDF Reader &amp; Interleaved Workbooks Active</span>
            </div>
          </div>

          {/* Heading & Subtitle */}
          <div>
            <h1 style={{
              margin: '0 0 8px',
              fontSize: '2rem',
              fontWeight: 900,
              lineHeight: 1.25,
              letterSpacing: '-0.025em',
              color: 'var(--text-primary)'
            }}>
              Official NCERT Books, <span style={{
                background: 'linear-gradient(135deg, #4f46e5 0%, #06b6d4 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                display: 'inline-block'
              }}>In-Situ Workbooks</span> &amp; Solutions
            </h1>
            <p style={{
              margin: 0,
              fontSize: '0.94rem',
              color: 'var(--text-secondary)',
              lineHeight: 1.55,
              maxWidth: '850px'
            }}>
              Access rationalized NCERT textbooks (Classes 1–12), Chapter-wise In-Situ Interleaved Workbooks (1 Scanned Page + 1 Practice Sheet), Step-by-Step Exercise Solutions, and Competency-Based Assessments.
            </p>
          </div>

          {/* 🔍 COMPACT SEARCH BAR */}
          <div style={{
            position: 'relative',
            display: 'flex',
            alignItems: 'center',
            background: 'var(--bg-card)',
            border: '1.5px solid var(--border-color)',
            borderRadius: '16px',
            padding: '2px 14px',
            boxShadow: 'var(--shadow-sm)',
            transition: 'border-color 0.2s ease, box-shadow 0.2s ease',
            maxWidth: '100%'
          }}>
            <Search size={19} style={{ color: 'var(--accent-primary, #6366f1)', flexShrink: 0, marginRight: '10px' }} />
            <input
              type="text"
              value={quickSearch}
              onChange={(e) => setQuickSearch(e.target.value)}
              placeholder="Search by class or subject (e.g. Class 10 Maths, History, Poorvi, Santoor, Chemistry, Ganita)..."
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

          {/* Key Metric Feature Pills */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))',
            gap: '10px',
            paddingTop: '4px'
          }}>
            <div style={{
              background: 'var(--bg-card)',
              border: '1px solid var(--border-color)',
              borderRadius: '12px',
              padding: '10px 14px',
              display: 'flex',
              alignItems: 'center',
              gap: '10px'
            }}>
              <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: 'rgba(16, 185, 129, 0.12)', color: '#10b981', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <CheckCircle2 size={18} />
              </div>
              <div style={{ fontSize: '0.8rem', fontWeight: 800, color: 'var(--text-primary)', lineHeight: 1.25 }}>
                100% Free &amp; Open
                <div style={{ fontSize: '0.7rem', fontWeight: 500, color: 'var(--text-muted)' }}>No Paywall / Fast Access</div>
              </div>
            </div>

            <div style={{
              background: 'var(--bg-card)',
              border: '1px solid var(--border-color)',
              borderRadius: '12px',
              padding: '10px 14px',
              display: 'flex',
              alignItems: 'center',
              gap: '10px'
            }}>
              <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: 'rgba(79, 70, 229, 0.12)', color: '#6366f1', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <BookMarked size={18} />
              </div>
              <div style={{ fontSize: '0.8rem', fontWeight: 800, color: 'var(--text-primary)', lineHeight: 1.25 }}>
                In-Situ Workbooks
                <div style={{ fontSize: '0.7rem', fontWeight: 500, color: 'var(--text-muted)' }}>Textbook + Space Layout</div>
              </div>
            </div>

            <div style={{
              background: 'var(--bg-card)',
              border: '1px solid var(--border-color)',
              borderRadius: '12px',
              padding: '10px 14px',
              display: 'flex',
              alignItems: 'center',
              gap: '10px'
            }}>
              <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: 'rgba(245, 158, 11, 0.12)', color: '#f59e0b', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Compass size={18} />
              </div>
              <div style={{ fontSize: '0.8rem', fontWeight: 800, color: 'var(--text-primary)', lineHeight: 1.25 }}>
                CBSE &amp; State Boards
                <div style={{ fontSize: '0.7rem', fontWeight: 500, color: 'var(--text-muted)' }}>NEP 5+3+3+4 System</div>
              </div>
            </div>

            <div style={{
              background: 'var(--bg-card)',
              border: '1px solid var(--border-color)',
              borderRadius: '12px',
              padding: '10px 14px',
              display: 'flex',
              alignItems: 'center',
              gap: '10px'
            }}>
              <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: 'rgba(6, 182, 212, 0.12)', color: '#06b6d4', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <FolderOpen size={18} />
              </div>
              <div style={{ fontSize: '0.8rem', fontWeight: 800, color: 'var(--text-primary)', lineHeight: 1.25 }}>
                Cloud Drive Backup
                <div style={{ fontSize: '0.7rem', fontWeight: 500, color: 'var(--text-muted)' }}>Google Drive Integrated</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 📱 MOBILE QUICK STAGE TOGGLE TRIGGER (Shown on Mobile screens) */}
      <div className="mobile-stage-trigger-bar" style={{
        display: 'none',
        alignItems: 'center',
        justifyContent: 'space-between',
        background: 'var(--bg-card)',
        border: '1px solid var(--border-color)',
        borderRadius: '16px',
        padding: '10px 14px',
        boxShadow: 'var(--shadow-sm)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ fontSize: '1.2rem' }}>{activeStageItem.icon}</span>
          <div>
            <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)', fontWeight: 700, textTransform: 'uppercase' }}>
              Current Stage Filter
            </div>
            <div style={{ fontSize: '0.92rem', fontWeight: 900, color: 'var(--text-primary)' }}>
              {activeStageItem.label}
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setIsMobileSidebarOpen(true)}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            background: 'linear-gradient(135deg, #4f46e5 0%, #3b82f6 100%)',
            color: '#ffffff',
            border: 'none',
            borderRadius: '10px',
            padding: '7px 14px',
            fontSize: '0.78rem',
            fontWeight: 800,
            cursor: 'pointer',
            boxShadow: '0 4px 12px rgba(79, 70, 229, 0.3)'
          }}
        >
          <Filter size={14} />
          <span>Change Stage</span>
        </button>
      </div>

      {/* 📱 MOBILE SIDEBAR DRAWER OVERLAY */}
      {isMobileSidebarOpen && (
        <div 
          onClick={() => setIsMobileSidebarOpen(false)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 9999,
            background: 'rgba(0, 0, 0, 0.65)',
            backdropFilter: 'blur(6px)',
            WebkitBackdropFilter: 'blur(6px)',
            display: 'flex',
            justifyContent: 'flex-start',
            animation: 'fadeIn 0.2s ease-out'
          }}
        >
          <div 
            onClick={(e) => e.stopPropagation()}
            style={{
              width: '85%',
              maxWidth: '340px',
              height: '100%',
              background: 'var(--bg-card)',
              borderRight: '1px solid var(--border-color)',
              boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
              padding: '1.25rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '14px',
              overflowY: 'auto'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingBottom: '10px', borderBottom: '1px solid var(--border-color)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <GraduationCap size={20} style={{ color: '#4f46e5' }} />
                <span style={{ fontSize: '1rem', fontWeight: 900, color: 'var(--text-primary)' }}>NEP 2020 Stages</span>
              </div>
              <button
                type="button"
                onClick={() => setIsMobileSidebarOpen(false)}
                style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '8px',
                  background: 'var(--bg-hover)',
                  border: '1px solid var(--border-color)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--text-muted)',
                  cursor: 'pointer'
                }}
              >
                <X size={18} />
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {STAGE_NAVIGATION_ITEMS.map((item) => {
                const isActive = activeStageFilter === item.key;
                return (
                  <button
                    key={`mobile-stage-${item.key}`}
                    type="button"
                    onClick={() => {
                      setActiveStageFilter(item.key as any);
                      setIsMobileSidebarOpen(false);
                    }}
                    style={{
                      width: '100%',
                      textAlign: 'left',
                      padding: '12px 14px',
                      borderRadius: '14px',
                      border: isActive ? `1.5px solid ${item.color}` : '1px solid var(--border-color)',
                      background: isActive ? 'linear-gradient(135deg, rgba(79, 70, 229, 0.15) 0%, rgba(59, 130, 246, 0.1) 100%)' : 'var(--bg-hover)',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      transition: 'all 0.15s ease'
                    }}
                  >
                    <span style={{ fontSize: '1.3rem' }}>{item.icon}</span>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: '0.88rem', fontWeight: 800, color: isActive ? '#4f46e5' : 'var(--text-primary)' }}>
                        {item.label}
                      </div>
                      <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                        {item.classesRange}
                      </div>
                    </div>
                    <span style={{
                      fontSize: '0.72rem',
                      fontWeight: 800,
                      padding: '2px 8px',
                      borderRadius: '9999px',
                      background: isActive ? item.color : 'rgba(255, 255, 255, 0.08)',
                      color: isActive ? '#ffffff' : 'var(--text-muted)'
                    }}>
                      {item.count} Cls
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* 🌟 MAIN TWO-COLUMN WORKSPACE: LEFT SIDEBAR + CONTENT AREA */}
      <div className="nextsem-dashboard-workspace" style={{
        display: 'grid',
        gridTemplateColumns: '270px 1fr',
        gap: '1.25rem',
        alignItems: 'start'
      }}>

        {/* 🏛️ LEFT SIDEBAR (Desktop & Tablet) */}
        <aside className="nextsem-stage-leftsidebar" style={{
          position: 'sticky',
          top: 'calc(70px + env(safe-area-inset-top, 0px))',
          display: 'flex',
          flexDirection: 'column',
          gap: '14px',
          background: 'var(--bg-card)',
          border: '1px solid var(--border-color)',
          borderRadius: '24px',
          padding: '1.25rem',
          boxShadow: 'var(--shadow-card)'
        }}>
          {/* Sidebar Header */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingBottom: '10px', borderBottom: '1px solid var(--border-color)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <GraduationCap size={18} style={{ color: '#4f46e5' }} />
              <span style={{ fontSize: '0.92rem', fontWeight: 900, color: 'var(--text-primary)', letterSpacing: '-0.01em' }}>
                Academic Stages
              </span>
            </div>
            <span style={{
              fontSize: '0.68rem',
              fontWeight: 800,
              color: '#4f46e5',
              background: 'rgba(79, 70, 229, 0.1)',
              padding: '2px 8px',
              borderRadius: '6px'
            }}>
              NEP 5+3+3+4
            </span>
          </div>

          {/* Navigation Stage List */}
          <nav aria-label="Academic Stage Navigation" style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {STAGE_NAVIGATION_ITEMS.map((item) => {
              const isActive = activeStageFilter === item.key;
              return (
                <button
                  key={`desktop-stage-${item.key}`}
                  type="button"
                  onClick={() => setActiveStageFilter(item.key as any)}
                  style={{
                    width: '100%',
                    textAlign: 'left',
                    padding: '10px 12px',
                    borderRadius: '14px',
                    border: isActive ? `1.5px solid ${item.color}` : '1px solid var(--border-color)',
                    background: isActive ? 'linear-gradient(135deg, rgba(79, 70, 229, 0.15) 0%, rgba(59, 130, 246, 0.1) 100%)' : 'var(--bg-hover)',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    transition: 'all 0.18s ease',
                    boxShadow: isActive ? '0 4px 14px -3px rgba(79, 70, 229, 0.25)' : 'none'
                  }}
                  onMouseEnter={(e) => {
                    if (!isActive) {
                      e.currentTarget.style.borderColor = 'rgba(79, 70, 229, 0.4)';
                      e.currentTarget.style.transform = 'translateX(2px)';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!isActive) {
                      e.currentTarget.style.borderColor = 'var(--border-color)';
                      e.currentTarget.style.transform = 'translateX(0)';
                    }
                  }}
                >
                  <span style={{ fontSize: '1.25rem', flexShrink: 0 }}>{item.icon}</span>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{
                      fontSize: '0.84rem',
                      fontWeight: 800,
                      color: isActive ? '#4f46e5' : 'var(--text-primary)',
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis'
                    }}>
                      {item.label}
                    </div>
                    <div style={{
                      fontSize: '0.68rem',
                      color: 'var(--text-muted)',
                      marginTop: '2px',
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis'
                    }}>
                      {item.classesRange}
                    </div>
                  </div>
                  <span style={{
                    fontSize: '0.68rem',
                    fontWeight: 800,
                    padding: '2px 7px',
                    borderRadius: '9999px',
                    background: isActive ? item.color : 'rgba(255, 255, 255, 0.08)',
                    color: isActive ? '#ffffff' : 'var(--text-muted)',
                    flexShrink: 0
                  }}>
                    {item.count}
                  </span>
                </button>
              );
            })}
          </nav>

          {/* Quick Direct Class Jumps */}
          <div style={{ paddingTop: '10px', borderTop: '1px solid var(--border-color)', display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <span style={{ fontSize: '0.72rem', fontWeight: 800, color: 'var(--text-muted)', textTransform: 'uppercase' }}>
              Direct Class Jump
            </span>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              gap: '6px'
            }}>
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((num) => (
                <button
                  key={`direct-cls-jump-${num}`}
                  type="button"
                  onClick={() => {
                    if (onSelectClass) onSelectClass(num);
                  }}
                  style={{
                    padding: '6px 0',
                    borderRadius: '8px',
                    border: '1px solid var(--border-color)',
                    background: 'var(--bg-hover)',
                    color: 'var(--text-primary)',
                    fontSize: '0.76rem',
                    fontWeight: 800,
                    cursor: 'pointer',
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
                  C{num}
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* 📚 RIGHT CONTENT AREA: CLASS CARDS + FOUNDATIONAL HUB + TRUST BANNER */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', minWidth: 0 }}>
          
          {/* 📚 FRONT PAGE: ALL CLASSES (1 to 12) + ALL SUBJECTS INSIDE */}
          <section style={{
            background: 'var(--bg-card)',
            border: '1px solid var(--border-color)',
            borderRadius: '24px',
            padding: '1.5rem',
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
                  fontSize: '1.35rem',
                  fontWeight: 900,
                  color: 'var(--text-primary)',
                  margin: '0 0 3px',
                  letterSpacing: '-0.015em',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '9px'
                }}>
                  <BookOpen size={22} style={{ color: '#4f46e5' }} />
                  <span>NCERT Classes 1 to 12 Textbooks &amp; Curriculum</span>
                </h2>
                <div style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                  Showing <strong style={{ color: 'var(--text-primary)' }}>{activeStageItem.label}</strong> ({filteredClasses.length} Classes) • Click any subject to open instant PDF chapters
                </div>
              </div>

              <span style={{
                fontSize: '0.8rem',
                fontWeight: 800,
                color: '#4f46e5',
                background: 'rgba(79, 70, 229, 0.1)',
                padding: '5px 14px',
                borderRadius: '9999px',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px'
              }}>
                <Layers size={14} />
                <span>{filteredClasses.length} Classes Shown</span>
              </span>
            </div>

            {/* 📚 Direct Class Cards List with All Subjects rendered inside each */}
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '14px'
            }}>
              {filteredClasses.map((cls) => {
                const stage = stageBadges[cls.classNumber] || { stage: 'NCERT', color: '#4f46e5', bg: 'rgba(79, 70, 229, 0.1)', border: 'rgba(79, 70, 229, 0.25)' };
                const isCurrentlySelected = selectedClass === cls.classNumber;
                const isExpanded = expandedClassNum === cls.classNumber || quickSearch.trim().length > 0;
                const subjectsList = cls.subjects || [];

                return (
                  <div
                    key={`front-class-${cls.classNumber}`}
                    style={{
                      background: isCurrentlySelected ? 'rgba(79, 70, 229, 0.04)' : 'var(--bg-hover)',
                      border: isCurrentlySelected ? '2px solid #4f46e5' : '1px solid var(--border-color)',
                      borderRadius: '20px',
                      padding: '16px 18px',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '14px',
                      transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
                      boxShadow: isCurrentlySelected ? '0 6px 18px -3px rgba(79, 70, 229, 0.2)' : 'none'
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
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <div style={{
                          width: '42px',
                          height: '42px',
                          borderRadius: '14px',
                          background: stage.bg,
                          color: stage.color,
                          border: `1.5px solid ${stage.border}`,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontWeight: 900,
                          fontSize: '1.08rem',
                          flexShrink: 0
                        }}>
                          {cls.classNumber}
                        </div>

                        <div>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <h3 style={{
                              margin: 0,
                              fontSize: '1.12rem',
                              fontWeight: 900,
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
                              border: `1px solid ${stage.border}`,
                              padding: '2px 8px',
                              borderRadius: '6px',
                              letterSpacing: '0.04em'
                            }}>
                              {stage.stage}
                            </span>
                          </div>
                          <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '2px' }}>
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
                            background: 'var(--bg-card)',
                            border: '1px solid var(--border-color)',
                            borderRadius: '10px',
                            padding: '7px 14px',
                            fontSize: '0.78rem',
                            fontWeight: 800,
                            color: 'var(--text-primary)',
                            cursor: 'pointer',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '6px',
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
                            padding: '7px 10px',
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
                      paddingTop: '2px'
                    }}>
                      {subjectsList.map((subj) => {
                        const coverImg = getSubjectCoverImage(subj, cls.classNumber);
                        const wsStatus = checkSubjectWorksheetAvailability(subj, cls.classNumber);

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
                              border: wsStatus.available ? '1.5px solid rgba(16, 185, 129, 0.45)' : '1px solid var(--border-color)',
                              borderRadius: '14px',
                              padding: '10px 12px',
                              display: 'flex',
                              alignItems: 'center',
                              gap: '12px',
                              cursor: 'pointer',
                              textAlign: 'left',
                              transition: 'all 0.18s cubic-bezier(0.4, 0, 0.2, 1)',
                              position: 'relative'
                            }}
                            onMouseEnter={(e) => {
                              e.currentTarget.style.borderColor = '#4f46e5';
                              e.currentTarget.style.transform = 'translateY(-2px)';
                              e.currentTarget.style.boxShadow = '0 6px 16px -2px rgba(79, 70, 229, 0.2)';
                            }}
                            onMouseLeave={(e) => {
                              e.currentTarget.style.borderColor = wsStatus.available ? 'rgba(16, 185, 129, 0.45)' : 'var(--border-color)';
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
                                  width: '38px',
                                  height: '52px',
                                  objectFit: 'cover',
                                  borderRadius: '7px',
                                  boxShadow: '0 3px 8px rgba(0,0,0,0.18)',
                                  flexShrink: 0
                                }}
                              />
                            ) : (
                              <div style={{
                                width: '38px',
                                height: '52px',
                                borderRadius: '7px',
                                background: stage.bg,
                                color: stage.color,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                flexShrink: 0
                              }}>
                                <BookOpen size={19} />
                              </div>
                            )}

                            {/* Subject Details */}
                            <div style={{
                              display: 'flex',
                              flexDirection: 'column',
                              gap: '3px',
                              overflow: 'hidden',
                              flex: 1
                            }}>
                              <span style={{
                                fontSize: '0.86rem',
                                fontWeight: 800,
                                color: 'var(--text-primary)',
                                lineHeight: 1.25,
                                whiteSpace: 'nowrap',
                                overflow: 'hidden',
                                textOverflow: 'ellipsis'
                              }} title={subj.name}>
                                {subj.name}
                              </span>

                              <div style={{
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'space-between',
                                gap: '4px',
                                marginTop: '1px'
                              }}>
                                <span style={{
                                  fontSize: '0.72rem',
                                  color: 'var(--text-muted)'
                                }}>
                                  {subj.chapters?.length || subj.totalChapters || 0} Ch.
                                </span>

                                {/* Worksheet Availability Pill */}
                                <span style={{
                                  fontSize: '0.62rem',
                                  fontWeight: 800,
                                  padding: '2px 6px',
                                  borderRadius: '6px',
                                  whiteSpace: 'nowrap',
                                  display: 'inline-flex',
                                  alignItems: 'center',
                                  gap: '3px',
                                  background: wsStatus.available 
                                    ? 'linear-gradient(135deg, rgba(16, 185, 129, 0.18) 0%, rgba(5, 150, 105, 0.12) 100%)' 
                                    : 'rgba(148, 163, 184, 0.1)',
                                  color: wsStatus.available ? '#10b981' : 'var(--text-muted)',
                                  border: wsStatus.available ? '1px solid rgba(16, 185, 129, 0.4)' : '1px solid rgba(148, 163, 184, 0.2)'
                                }}>
                                  {wsStatus.available ? '✓ Worksheet' : '• Coming Soon'}
                                </span>
                              </div>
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

          {/* 🧸 FOUNDATIONAL / BUNIYAAD / BALVATIKA (NEP 2020 & MISSION BUNIYAAD) */}
          <section style={{
            background: 'linear-gradient(135deg, rgba(251, 146, 60, 0.08) 0%, rgba(244, 63, 94, 0.05) 45%, rgba(99, 102, 241, 0.06) 100%)',
            border: '1.5px solid rgba(251, 146, 60, 0.3)',
            borderRadius: '24px',
            padding: '1.5rem',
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
                  padding: '9px 18px',
                  fontSize: '0.84rem',
                  fontWeight: 800,
                  cursor: 'pointer',
                  boxShadow: '0 4px 14px rgba(234, 88, 12, 0.28)',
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
                  borderRadius: '18px',
                  padding: '16px',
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
                    width: '36px',
                    height: '36px',
                    borderRadius: '12px',
                    background: 'rgba(244, 63, 94, 0.12)',
                    color: '#e11d48',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '1.2rem'
                  }}>
                    🍼
                  </span>
                  <span style={{ fontSize: '0.7rem', fontWeight: 800, color: '#e11d48', background: 'rgba(244, 63, 94, 0.08)', padding: '2px 8px', borderRadius: '6px' }}>
                    उम्र 3–4 वर्ष
                  </span>
                </div>
                <div>
                  <div style={{ fontSize: '0.98rem', fontWeight: 900, color: 'var(--text-primary)' }}>
                    Balvatika 1 (Nursery)
                  </div>
                  <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)', marginTop: '2px', lineHeight: 1.4 }}>
                    Finger tracing strokes, scribble coloring, motor coordination &amp; playful listening
                  </div>
                </div>
                <div style={{ fontSize: '0.74rem', fontWeight: 800, color: '#e11d48', display: 'flex', alignItems: 'center', gap: '4px', marginTop: 'auto', paddingTop: '6px' }}>
                  <span>Explore Worksheets</span>
                  <ArrowRight size={13} />
                </div>
              </div>

              {/* Card 2: Balvatika 2 (LKG) */}
              <div
                onClick={() => onOpenKgHub ? onOpenKgHub('lkg') : onSelectCategory('kids-foundational-hub')}
                style={{
                  background: 'var(--bg-card)',
                  border: '1px solid rgba(245, 158, 11, 0.28)',
                  borderRadius: '18px',
                  padding: '16px',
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
                    width: '36px',
                    height: '36px',
                    borderRadius: '12px',
                    background: 'rgba(245, 158, 11, 0.12)',
                    color: '#d97706',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '1.2rem'
                  }}>
                    🎨
                  </span>
                  <span style={{ fontSize: '0.7rem', fontWeight: 800, color: '#d97706', background: 'rgba(245, 158, 11, 0.08)', padding: '2px 8px', borderRadius: '6px' }}>
                    उम्र 4–5 वर्ष
                  </span>
                </div>
                <div>
                  <div style={{ fontSize: '0.98rem', fontWeight: 900, color: 'var(--text-primary)' }}>
                    Balvatika 2 (LKG)
                  </div>
                  <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)', marginTop: '2px', lineHeight: 1.4 }}>
                    Alphabet phonics, Hindi Akshar gyan, counting numbers 1–10 &amp; pattern recognition
                  </div>
                </div>
                <div style={{ fontSize: '0.74rem', fontWeight: 800, color: '#d97706', display: 'flex', alignItems: 'center', gap: '4px', marginTop: 'auto', paddingTop: '6px' }}>
                  <span>Explore Worksheets</span>
                  <ArrowRight size={13} />
                </div>
              </div>

              {/* Card 3: Balvatika 3 (UKG) */}
              <div
                onClick={() => onOpenKgHub ? onOpenKgHub('ukg') : onSelectCategory('kids-foundational-hub')}
                style={{
                  background: 'var(--bg-card)',
                  border: '1px solid rgba(16, 185, 129, 0.28)',
                  borderRadius: '18px',
                  padding: '16px',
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
                    width: '36px',
                    height: '36px',
                    borderRadius: '12px',
                    background: 'rgba(16, 185, 129, 0.12)',
                    color: '#059669',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '1.2rem'
                  }}>
                    🚀
                  </span>
                  <span style={{ fontSize: '0.7rem', fontWeight: 800, color: '#059669', background: 'rgba(16, 185, 129, 0.08)', padding: '2px 8px', borderRadius: '6px' }}>
                    उम्र 5–6 वर्ष
                  </span>
                </div>
                <div>
                  <div style={{ fontSize: '0.98rem', fontWeight: 900, color: 'var(--text-primary)' }}>
                    Balvatika 3 (UKG)
                  </div>
                  <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)', marginTop: '2px', lineHeight: 1.4 }}>
                    Sight words, simple sentences, early math additions, and Class 1 school readiness
                  </div>
                </div>
                <div style={{ fontSize: '0.74rem', fontWeight: 800, color: '#059669', display: 'flex', alignItems: 'center', gap: '4px', marginTop: 'auto', paddingTop: '6px' }}>
                  <span>Explore Worksheets</span>
                  <ArrowRight size={13} />
                </div>
              </div>

              {/* Card 4: Jaadui Pitara */}
              <div
                onClick={() => onOpenKgHub ? onOpenKgHub('all') : onSelectCategory('kids-foundational-hub')}
                style={{
                  background: 'var(--bg-card)',
                  border: '1px solid rgba(139, 92, 246, 0.28)',
                  borderRadius: '18px',
                  padding: '16px',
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
                    width: '36px',
                    height: '36px',
                    borderRadius: '12px',
                    background: 'rgba(139, 92, 246, 0.12)',
                    color: '#7c3aed',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '1.2rem'
                  }}>
                    🎁
                  </span>
                  <span style={{ fontSize: '0.7rem', fontWeight: 800, color: '#7c3aed', background: 'rgba(139, 92, 246, 0.08)', padding: '2px 8px', borderRadius: '6px' }}>
                    NCERT Playbook
                  </span>
                </div>
                <div>
                  <div style={{ fontSize: '0.98rem', fontWeight: 900, color: 'var(--text-primary)' }}>
                    जादुई पिटारा (Jaadui Pitara)
                  </div>
                  <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)', marginTop: '2px', lineHeight: 1.4 }}>
                    Toy-based pedagogy, puppets, rhymes, story cards &amp; activity flashcards
                  </div>
                </div>
                <div style={{ fontSize: '0.74rem', fontWeight: 800, color: '#7c3aed', display: 'flex', alignItems: 'center', gap: '4px', marginTop: 'auto', paddingTop: '6px' }}>
                  <span>Open Activities</span>
                  <ArrowRight size={13} />
                </div>
              </div>
            </div>

            {/* 🌟 LEVEL-1 FOUNDATION BRIDGE COURSE WORKBOOK */}
            <div style={{
              marginTop: '6px',
              background: 'linear-gradient(135deg, rgba(30, 58, 138, 0.25) 0%, rgba(15, 23, 42, 0.45) 100%)',
              border: '1.5px solid rgba(59, 130, 246, 0.4)',
              borderRadius: '18px',
              padding: '16px 18px',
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
                  borderRadius: '14px',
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
                    fontSize: '1.08rem',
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
                    lineHeight: 1.45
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
                    borderRadius: '12px',
                    fontSize: '0.84rem',
                    fontWeight: 800,
                    textDecoration: 'none',
                    boxShadow: '0 4px 14px rgba(37, 99, 235, 0.35)',
                    transition: 'all 0.15s ease'
                  }}
                >
                  <ExternalLink size={14} />
                  <span>View &amp; Print 50-Page PDF</span>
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
                    borderRadius: '12px',
                    fontSize: '0.84rem',
                    fontWeight: 800,
                    textDecoration: 'none',
                    transition: 'all 0.15s ease'
                  }}
                >
                  <Download size={14} />
                  <span>Download PDF</span>
                </a>
              </div>
            </div>
          </section>

          {/* 🛡️ TRUST & GOOGLE DRIVE CLOUD ACCESS */}
          <section style={{
            background: 'var(--bg-card)',
            border: '1px solid var(--border-color)',
            borderRadius: '20px',
            padding: '1.2rem 1.6rem',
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
                padding: '10px',
                borderRadius: '14px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <CheckCircle2 size={20} />
              </div>
              <div>
                <div style={{ fontSize: '0.92rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                  100% Free Open Educational Access • StudyGuide NextSem
                </div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                  Official rationalized NCERT textbooks with Google Drive cloud backup &amp; In-Situ study material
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
                padding: '9px 18px',
                borderRadius: '9999px',
                fontSize: '0.84rem',
                fontWeight: 800,
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                textDecoration: 'none',
                transition: 'all 0.15s ease'
              }}
            >
              <FolderOpen size={16} />
              <span>Google Drive Cloud ↗</span>
            </a>
          </section>

        </div>
      </div>

    </div>
  );
};
