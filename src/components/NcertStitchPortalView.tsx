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

function getOfficialNcertCoverUrl(classNum: number, subjectName: string): string | null {
  const s = subjectName.toLowerCase();
  const byClass: Record<number, Array<[RegExp, string]>> = {
    1: [[/english|mridang/, 'aemr1'], [/math|joyful/, 'aejm1'], [/hindi|sarangi/, 'ahsr1'], [/urdu|shahnai/, 'aush1']],
    2: [[/english|mridang/, 'bemr1'], [/math|joyful/, 'bejm1'], [/hindi|sarangi/, 'bhsr1'], [/urdu|shahnai/, 'bush1']],
    3: [[/english|santoor/, 'cesa1'], [/math|mela/, 'cemm1'], [/hindi|veena/, 'chve1'], [/world|wondrous|evs/, 'ceev1'], [/art/, 'ceap1'], [/physical/, 'ceky1'], [/urdu/, 'curi1']],
    4: [[/english|santoor/, 'desa1'], [/math|mela/, 'demm1'], [/hindi|veena/, 'dhve1'], [/world|wondrous|evs/, 'deev1'], [/art/, 'deap1'], [/physical/, 'deky1'], [/urdu/, 'duri1']],
    5: [[/english|santoor/, 'eesa1'], [/math|mela/, 'eemm1'], [/hindi|veena/, 'ehve1'], [/world|wondrous|looking|evs/, 'eeev1'], [/art/, 'eeap1'], [/physical/, 'eeky1'], [/urdu/, 'euri1']],
    6: [[/english|poorvi/, 'fepr1'], [/math|ganita/, 'fegp1'], [/hindi|malhar/, 'fhml1'], [/science|curiosity/, 'fecu1'], [/social|exploring/, 'fees1'], [/sanskrit/, 'fsdk1'], [/art/, 'feap1'], [/physical/, 'feky1'], [/vocation/, 'fevs1'], [/urdu/, 'furi1']],
    7: [[/english|poorvi/, 'gepr1'], [/math|ganita/, 'gegp1'], [/hindi|malhar/, 'ghml1'], [/science|vigyan|curiosity/, 'gecu1'], [/social/, 'gees1'], [/sanskrit/, 'gsdk1'], [/art/, 'geap1'], [/physical/, 'geky1'], [/vocation/, 'gevs1'], [/urdu/, 'gukh1']],
    8: [[/english|honeydew/, 'hehd1'], [/math|ganita/, 'hegp1'], [/hindi|vasant/, 'hhvs1'], [/science|vigyan/, 'hesc1'], [/social/, 'hees1'], [/sanskrit/, 'hsrk1'], [/art/, 'heap1'], [/physical/, 'heky1'], [/vocation/, 'hevs1'], [/urdu/, 'huap1']],
    9: [[/english/, 'iebe1'], [/math/, 'iemh1'], [/hindi/, 'ihks1'], [/science/, 'iesc1'], [/social/, 'iess1'], [/sanskrit/, 'issm1'], [/physical/, 'iehp1']],
    10: [[/english/, 'jeff1'], [/math/, 'jemh1'], [/hindi/, 'jhks1'], [/vigyan/, 'jhsc1'], [/science/, 'jesc1'], [/social/, 'jess1'], [/sanskrit/, 'jssm1'], [/physical/, 'jehp1']],
    11: [[/account/, 'keac1'], [/history/, 'kehs1'], [/econom/, 'keec1'], [/math/, 'kemh1'], [/physic/, 'keph1'], [/chemist/, 'kech1'], [/bio(?!tech)/, 'kebo1'], [/business/, 'kebs1'], [/computer/, 'kecs1'], [/english/, 'kehb1'], [/politic/, 'keps1'], [/geograph/, 'kegy1'], [/sanskrit/, 'kssk1'], [/hindi/, 'khar1'], [/psycholog/, 'kepy1'], [/sociolog/, 'kesy1'], [/home/, 'kehs1'], [/informatic/, 'keip1'], [/physical/, 'kehp1'], [/biotech/, 'kebt1'], [/fine art/, 'kefa1']],
    12: [[/account/, 'leac1'], [/history.*hindi|भारतीय/, 'lhhs1'], [/history/, 'lehs1'], [/econom/, 'leec1'], [/math/, 'lemh1'], [/physic/, 'leph1'], [/chemist/, 'lech1'], [/bio(?!tech)/, 'lebo1'], [/business/, 'lebs1'], [/computer/, 'lecs1'], [/english/, 'lefl1'], [/politic/, 'leps1'], [/geograph/, 'legy1'], [/sanskrit/, 'lssk1'], [/hindi/, 'lhar1'], [/psycholog/, 'lepy1'], [/sociolog/, 'lesy1'], [/home/, 'lehs1'], [/informatic/, 'leip1'], [/biotech/, 'lebt1'], [/fine art/, 'lefa1']]
  };
  const rules = byClass[classNum] || [];
  const hit = rules.find(([rx]) => rx.test(s));
  return hit ? `https://ncert.nic.in/textbook/pdf/${hit[1]}cc.jpg` : null;
}

export const NcertStitchPortalView: React.FC<NcertStitchPortalViewProps> = ({
  classesData,
  initialClass = 0,
  onSelectSubjectBooks,
}) => {
  const [selectedClassNum, setSelectedClassNum] = useState<number>(initialClass);

  // Available classes in ascending order (Class 1 to 12)
  const availableClasses = useMemo(() => {
    return [...classesData].sort((a, b) => a.classNumber - b.classNumber);
  }, [classesData]);

  // Current selected class object
  const currentClassData = useMemo(() => {
    if (!selectedClassNum) return null;
    return availableClasses.find(c => c.classNumber === selectedClassNum) || null;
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
            {selectedClassNum > 0 ? `Class ${selectedClassNum} Selected` : 'Select a Class'}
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
            {selectedClassNum > 0 ? `STEP 2 • CHOOSE SUBJECT (CLASS ${selectedClassNum})` : 'STEP 2 • SELECT A CLASS ABOVE FIRST'}
          </span>
          <span style={{ fontSize: '11px', color: '#94a3b8', fontWeight: 700 }}>
            {selectedClassNum > 0 ? `${displayedSubjects.length} Subjects Available` : 'Classes 1 to 12'}
          </span>
        </div>

        {selectedClassNum === 0 && (
          <div style={{
            padding: '22px 16px',
            borderRadius: '18px',
            background: 'rgba(255, 255, 255, 0.03)',
            border: '1.5px dashed rgba(255, 255, 255, 0.14)',
            textAlign: 'center',
            color: '#94a3b8',
            fontSize: '13px',
            fontWeight: 700
          }}>
            👆 Tap any Grade (1 to 12) above to view its NCERT Subjects &amp; Books.
          </div>
        )}

        {/* Big Cute Subject Cards - One Tap Opens Chapters List Directly */}
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '10px'
        }}>
          {displayedSubjects.map((sub) => {
            const hasAnyPdf = (sub.chapters || []).some((ch) =>
              Boolean(ch.officialPdfUrl || ch.googleDriveFileId || ch.googleDriveUrl)
            );
            return (
              <div
                key={sub.id}
                onClick={() => {
                  if (hasAnyPdf) onSelectSubjectBooks?.(selectedClassNum, sub);
                }}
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
                  cursor: hasAnyPdf ? 'pointer' : 'not-allowed',
                  opacity: hasAnyPdf ? 1 : 0.45,
                  filter: hasAnyPdf ? 'none' : 'grayscale(1)',
                  boxShadow: '0 4px 16px rgba(0, 0, 0, 0.3)',
                  transition: 'all 0.18s ease'
                }}
                onMouseEnter={(e) => {
                  if (!hasAnyPdf) return;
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
                    width: '44px',
                    height: '56px',
                    borderRadius: '10px',
                    overflow: 'hidden',
                    backgroundColor: '#1f293d',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    flexShrink: 0,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    {(sub.coverImageUrl || getOfficialNcertCoverUrl(selectedClassNum, sub.name)) ? (
                      <img
                        src={sub.coverImageUrl || getOfficialNcertCoverUrl(selectedClassNum, sub.name) || ''}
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
                      {hasAnyPdf
                        ? `${sub.chapters.length} Chapters • NCERT Textbook PDFs & Solutions`
                        : 'PDF Coming Soon • Not yet uploaded'}
                    </div>
                  </div>
                </div>

                {/* Cute Forward Pill Button */}
                {hasAnyPdf ? (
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
                ) : (
                  <div style={{
                    padding: '7px 12px',
                    borderRadius: '12px',
                    background: 'rgba(148, 163, 184, 0.08)',
                    border: '1px solid rgba(148, 163, 184, 0.2)',
                    color: '#94a3b8',
                    fontSize: '11px',
                    fontWeight: 800,
                    flexShrink: 0
                  }}>
                    Coming Soon
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
