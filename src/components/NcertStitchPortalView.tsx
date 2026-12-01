import React, { useState, useMemo } from 'react';
import {
  BookOpen,
  Sparkles,
  ChevronRight
} from 'lucide-react';
import type { ClassStageInfo, Subject, Chapter } from '../data/ncertData';

interface NcertStitchPortalViewProps {
  classesData: ClassStageInfo[];
  initialClass?: number;
  onOpenPdfReader: (chapter: Chapter, subject: Subject, bookTitle: string) => void;
  onSelectSubjectBooks?: (classNum: number, subject: Subject) => void;
  onOpenWorksheetStudio?: () => void;
}

// Cute Mobile Palette for Classes
const CLASS_PALETTES: Record<number, { bg: string; border: string; text: string; glow: string; label: string }> = {
  1: { bg: 'linear-gradient(135deg, #10b981 0%, #059669 100%)', border: '#10b981', text: '#ffffff', glow: 'rgba(16, 185, 129, 0.4)', label: 'Class 1' },
  2: { bg: 'linear-gradient(135deg, #06b6d4 0%, #0891b2 100%)', border: '#06b6d4', text: '#ffffff', glow: 'rgba(6, 182, 212, 0.4)', label: 'Class 2' },
  3: { bg: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)', border: '#3b82f6', text: '#ffffff', glow: 'rgba(59, 130, 246, 0.4)', label: 'Class 3' },
  4: { bg: 'linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)', border: '#6366f1', text: '#ffffff', glow: 'rgba(99, 102, 241, 0.4)', label: 'Class 4' },
  5: { bg: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)', border: '#8b5cf6', text: '#ffffff', glow: 'rgba(139, 92, 246, 0.4)', label: 'Class 5' },
  6: { bg: 'linear-gradient(135deg, #ec4899 0%, #db2777 100%)', border: '#ec4899', text: '#ffffff', glow: 'rgba(236, 72, 153, 0.4)', label: 'Class 6' },
  7: { bg: 'linear-gradient(135deg, #f43f5e 0%, #e11d48 100%)', border: '#f43f5e', text: '#ffffff', glow: 'rgba(244, 63, 94, 0.4)', label: 'Class 7' },
  8: { bg: 'linear-gradient(135deg, #f97316 0%, #ea580c 100%)', border: '#f97316', text: '#ffffff', glow: 'rgba(249, 115, 22, 0.4)', label: 'Class 8' },
  9: { bg: 'linear-gradient(135deg, #eab308 0%, #ca8a04 100%)', border: '#eab308', text: '#ffffff', glow: 'rgba(234, 179, 8, 0.4)', label: 'Class 9' },
  10: { bg: 'linear-gradient(135deg, #00d084 0%, #059669 100%)', border: '#00d084', text: '#07141f', glow: 'rgba(0, 208, 132, 0.5)', label: 'Class 10' },
  11: { bg: 'linear-gradient(135deg, #0284c7 0%, #0369a1 100%)', border: '#0284c7', text: '#ffffff', glow: 'rgba(2, 132, 199, 0.4)', label: 'Class 11' },
  12: { bg: 'linear-gradient(135deg, #4f46e5 0%, #3b82f6 100%)', border: '#4f46e5', text: '#ffffff', glow: 'rgba(79, 70, 229, 0.4)', label: 'Class 12' },
};

export const NcertStitchPortalView: React.FC<NcertStitchPortalViewProps> = ({
  classesData,
  initialClass = 10,
  onSelectSubjectBooks,
}) => {
  const [selectedClassNum, setSelectedClassNum] = useState<number>(initialClass);

  // Available classes in ascending order (Class 1 to 12)
  const availableClasses = useMemo(() => {
    return [...classesData].sort((a, b) => a.classNumber - b.classNumber);
  }, [classesData]);

  // Current selected class object
  const currentClassData = useMemo(() => {
    return availableClasses.find(c => c.classNumber === selectedClassNum) || availableClasses[0];
  }, [availableClasses, selectedClassNum]);

  // Displayed subjects for current class
  const displayedSubjects = useMemo(() => {
    if (!currentClassData) return [];
    return currentClassData.subjects;
  }, [currentClassData]);

  return (
    <div style={{
      width: '100%',
      maxWidth: '680px',
      margin: '0 auto',
      padding: '12px 14px 40px',
      boxSizing: 'border-box',
      display: 'flex',
      flexDirection: 'column',
      gap: '20px'
    }}>
      {/* 1. CUTE COMPACT HEADER */}
      <div style={{
        textAlign: 'center',
        padding: '10px 0 4px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '6px'
      }}>
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '6px',
          background: 'rgba(0, 208, 132, 0.12)',
          border: '1px solid rgba(0, 208, 132, 0.3)',
          padding: '4px 14px',
          borderRadius: '999px',
          color: '#00d084',
          fontSize: '11px',
          fontWeight: 800,
          letterSpacing: '0.5px'
        }}>
          <Sparkles size={13} />
          <span>NCERT STUDYGUIDE & WORKSHEETS</span>
        </div>
        <h1 style={{
          fontSize: '1.45rem',
          fontWeight: 900,
          color: '#ffffff',
          margin: 0,
          letterSpacing: '-0.02em'
        }}>
          Select Your Class &amp; Subject
        </h1>
        <p style={{
          fontSize: '0.82rem',
          color: '#94a3b8',
          margin: 0,
          fontWeight: 600
        }}>
          Instant direct access to Chapters, In-Situ Workbooks &amp; Solutions
        </p>
      </div>

      {/* 2. CUTE BIG BUTTONS: SELECT CLASS (1 to 12) */}
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '10px',
        background: 'rgba(18, 25, 41, 0.85)',
        border: '1px solid rgba(255, 255, 255, 0.08)',
        borderRadius: '20px',
        padding: '16px'
      }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}>
          <span style={{ fontSize: '11px', fontWeight: 900, color: '#7bd0ff', letterSpacing: '1px', textTransform: 'uppercase' }}>
            STEP 1 • CHOOSE CLASS
          </span>
          <span style={{
            fontSize: '11px',
            fontWeight: 800,
            background: '#00d084',
            color: '#07141f',
            padding: '2px 10px',
            borderRadius: '999px'
          }}>
            Class {selectedClassNum} Selected
          </span>
        </div>

        {/* 12 Cute Big Touch-Friendly Buttons */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: '8px',
          width: '100%'
        }}>
          {availableClasses.map((cls) => {
            const num = cls.classNumber;
            const active = selectedClassNum === num;
            const pal = CLASS_PALETTES[num] || CLASS_PALETTES[10];

            return (
              <button
                key={num}
                type="button"
                onClick={() => setSelectedClassNum(num)}
                style={{
                  height: '56px',
                  borderRadius: '16px',
                  border: active ? `2px solid ${pal.border}` : '1.5px solid rgba(255, 255, 255, 0.08)',
                  background: active ? pal.bg : 'rgba(255, 255, 255, 0.03)',
                  color: active ? pal.text : '#cbd5e1',
                  fontWeight: 900,
                  fontSize: '14px',
                  cursor: 'pointer',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: active ? `0 6px 20px ${pal.glow}` : 'none',
                  transition: 'all 0.18s cubic-bezier(0.34, 1.56, 0.64, 1)',
                  transform: active ? 'scale(1.04)' : 'scale(1)'
                }}
              >
                <span style={{ fontSize: '10px', opacity: active ? 0.9 : 0.6, fontWeight: 700, lineHeight: 1 }}>
                  Grade
                </span>
                <span style={{ fontSize: '15px', fontWeight: 900, marginTop: '2px' }}>
                  {num}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 3. STEP 2: SELECT SUBJECT (DIRECT ONE-TAP ACCESS TO CHAPTER LIST) */}
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '12px'
      }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 4px'
        }}>
          <span style={{ fontSize: '11px', fontWeight: 900, color: '#00d084', letterSpacing: '1px', textTransform: 'uppercase' }}>
            STEP 2 • CHOOSE SUBJECT (CLASS {selectedClassNum})
          </span>
          <span style={{ fontSize: '11px', color: '#94a3b8', fontWeight: 700 }}>
            {displayedSubjects.length} Subjects Available
          </span>
        </div>

        {/* Big Cute Subject Cards - One Tap Opens Chapters List Directly */}
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '10px'
        }}>
          {displayedSubjects.map((sub) => {
            return (
              <div
                key={sub.id}
                onClick={() => onSelectSubjectBooks?.(selectedClassNum, sub)}
                style={{
                  minHeight: '74px',
                  borderRadius: '18px',
                  background: 'rgba(18, 25, 41, 0.95)',
                  border: '1.5px solid rgba(255, 255, 255, 0.08)',
                  padding: '14px 16px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '14px',
                  cursor: 'pointer',
                  boxShadow: '0 4px 16px rgba(0, 0, 0, 0.3)',
                  transition: 'all 0.18s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = '#00d084';
                  e.currentTarget.style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.08)';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '14px', flex: 1, minWidth: 0 }}>
                  {/* Cute Square Cover Thumbnail */}
                  <div style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: '12px',
                    overflow: 'hidden',
                    backgroundColor: '#1f293d',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    flexShrink: 0,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    {sub.coverImageUrl ? (
                      <img
                        src={sub.coverImageUrl}
                        alt={sub.name}
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        onError={(e) => {
                          e.currentTarget.style.display = 'none';
                        }}
                      />
                    ) : (
                      <BookOpen size={22} style={{ color: '#00d084' }} />
                    )}
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '3px', minWidth: 0 }}>
                    <div style={{
                      fontSize: '15px',
                      fontWeight: 900,
                      color: '#ffffff',
                      letterSpacing: '-0.01em',
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis'
                    }}>
                      {sub.name}
                    </div>
                    <div style={{
                      fontSize: '11px',
                      color: '#94a3b8',
                      fontWeight: 600,
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      maxWidth: '320px'
                    }}>
                      {sub.chapters.length} Chapters • In-Situ Workbooks &amp; Solutions
                    </div>
                  </div>
                </div>

                {/* Cute Forward Pill Button */}
                <div style={{
                  padding: '8px 14px',
                  borderRadius: '12px',
                  background: 'rgba(0, 208, 132, 0.12)',
                  border: '1px solid rgba(0, 208, 132, 0.3)',
                  color: '#00d084',
                  fontSize: '12px',
                  fontWeight: 900,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                  flexShrink: 0
                }}>
                  <span>Chapters</span>
                  <ChevronRight size={15} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
