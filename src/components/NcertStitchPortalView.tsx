import React, { useState, useMemo } from 'react';
import {
  BookOpen,
  Search,
  Download,
  FileCheck2,
  Key,
  ArrowRight,
  Maximize2,
  X
} from 'lucide-react';
import type { ClassStageInfo, Subject, Chapter } from '../data/ncertData';
import { getChapterDirectDrivePdfUrl } from '../utils/googleDriveHelper';
import { getChapterWorksheetOrPaperUrl } from './BookChaptersView';

interface NcertStitchPortalViewProps {
  classesData: ClassStageInfo[];
  initialClass?: number;
  onOpenPdfReader: (chapter: Chapter, subject: Subject, bookTitle: string) => void;
  onSelectSubjectBooks?: (classNum: number, subject: Subject) => void;
  onOpenWorksheetStudio?: () => void;
}

interface StreamSubjectInfo {
  id: string;
  stream: string;
  title: string;
  chaptersCount: number;
  booksCount: number;
  accentColor: string;
  badgeBg: string;
  badgeText: string;
  iconImg: string;
  iconGlow: string;
  rawSubject?: Subject;
  classNum: number;
}

export const NcertStitchPortalView: React.FC<NcertStitchPortalViewProps> = ({
  classesData,
  initialClass = 10,
  onOpenPdfReader,
  onSelectSubjectBooks,
}) => {
  const [selectedClassNum, setSelectedClassNum] = useState<number>(initialClass);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeChapterForModal, setActiveChapterForModal] = useState<{
    chapter: Chapter;
    subject: Subject;
    bookTitle: string;
  } | null>(null);

  // Available classes in ascending order
  const availableClasses = useMemo(() => {
    return [...classesData].sort((a, b) => a.classNumber - b.classNumber);
  }, [classesData]);

  // Current selected class object
  const currentClassData = useMemo(() => {
    return availableClasses.find(c => c.classNumber === selectedClassNum) || availableClasses[0];
  }, [availableClasses, selectedClassNum]);

  // Stream Icons Mapping
  const getSubjectVisualData = (sub: Subject, classNum: number): StreamSubjectInfo => {
    const sName = sub.name.toLowerCase();
    const sId = sub.id.toLowerCase();

    let stream = 'General';
    let iconImg = 'https://lh3.googleusercontent.com/aida-public/AB6AXuBZEew3sbx7PvAQtZgTDXpxYT5zmuQO-y9o9hewETgmXh4VT5XYngJVgk9GszCcpCfuq2zNWqXSrYx0KCAjZrhGXtK3gnl5kXcftLGgNj4h3sOiqnmgzx1avvICZvmTlZWPdm4YGjv3opUlDnTuvd906-0bCwBOY0lAh8K2rMxU1NUlGvnwJ5DjSEeINQzYpjt3BsJT2LCwu1ERgEvlZWxcSr0R7OVg4JEAtCUXPc0';
    let accentColor = '#4edea3';
    let badgeBg = 'rgba(16, 185, 129, 0.15)';
    let badgeText = '#4edea3';
    let iconGlow = '0 0 24px rgba(78, 222, 163, 0.35)';

    if (sName.includes('chem') || sId.includes('chem')) {
      stream = 'Science';
      iconImg = 'https://lh3.googleusercontent.com/aida-public/AB6AXuBNjehIztGWfWzWZSof5xeakfFy08dXMUC9W9b_2R3uX5IWx2adwDYSiMEm3zBadEbW90xiDEdgNqrCQL2rI_evnz2pjBiV7rBD2sbzUg9EqEzQOg49AzvHWYAEz2-PGrzOvLlXOby6d2QFgE2XzI8hrfKYil61i3yvvsuoCY6zHVqzquIn_SHvgT9cywLDpMB2kxQ4idlKGonAK0emSyq2c9BzAAhjjzie0m9cVyc';
      accentColor = '#7bd0ff';
      badgeBg = 'rgba(123, 208, 255, 0.15)';
      badgeText = '#7bd0ff';
      iconGlow = '0 0 24px rgba(123, 208, 255, 0.35)';
    } else if (sName.includes('acc') || sId.includes('acc') || sName.includes('commerce')) {
      stream = 'Commerce';
      iconImg = 'https://lh3.googleusercontent.com/aida-public/AB6AXuCSUBybjs433lf_yG9YSNR62Ju1n5JftJCmM_daTalFIi5ALz-XufZyAQ5gqf51gMCk8OuHYbDcPQCmmZTvFSqZs19m9xQHXrYWkVYQW-fnGJdJ0KiA8HpybP9-ovSVEbMXTVaiuMJx-IjWXNRhBFlR6jHgW7mHoyUkk9oBtZSGQBWImX37c4pommrcYjAaWB7j8jqVFfeyJqUqdGMIJw69MFcYn07ENAC6WbZil80';
      accentColor = '#10b981';
      badgeBg = 'rgba(16, 185, 129, 0.15)';
      badgeText = '#10b981';
      iconGlow = '0 0 24px rgba(16, 185, 129, 0.35)';
    } else if (sName.includes('hist') || sId.includes('hist') || sName.includes('human') || sName.includes('pol') || sName.includes('geog')) {
      stream = 'Humanities';
      iconImg = 'https://lh3.googleusercontent.com/aida-public/AB6AXuD-HTrn_MVEuRfPwFiV_KlIDyVYNCChwxDPkt7rvwl8nFqo7898l6SOvjKrKEMvvDjwCUje2j6E9HlHE8GpPxWJjvdGV4uGGIQLelUNmDl47OX0vLiyMk4BJk4sfGu5BuodYcJ7FdQgIoMssuAzvL16itl0VgmYiyZM_ZfRhed8fNr5l7mk1OrZyORwtn8HQWnBoNmZ6wVBFllShxA-6vM33las6RTvB3vO7WbFVwI';
      accentColor = '#f59e0b';
      badgeBg = 'rgba(245, 158, 11, 0.15)';
      badgeText = '#f59e0b';
      iconGlow = '0 0 24px rgba(245, 158, 11, 0.35)';
    } else if (sName.includes('math') || sId.includes('math') || sName.includes('ganit')) {
      stream = 'Mathematics';
      iconImg = 'https://lh3.googleusercontent.com/aida-public/AB6AXuChSm-O4J4MzXg9pUKk0-giE8wAmDf0FID_ciaTDXU6__S4-QSZToXEDE7l6rPfDJJfU9kgr7CXYbn-rfdO1dO3djt_bJuHNBfLytJxKGxlswz7rAGDij1QauJVW4WPLTj85Vt1GxbMKSIvKqGKXYccSEkaMJ_GFV4C_kcrye1ms0c_KcsMVe2X9INEuIU9G5s6skvm7NzzgfVhxe5uAKwaTei6ss24pl9yquHdDA8';
      accentColor = '#c487ff';
      badgeBg = 'rgba(196, 135, 255, 0.15)';
      badgeText = '#c487ff';
      iconGlow = '0 0 24px rgba(196, 135, 255, 0.35)';
    } else if (sName.includes('comput') || sId.includes('cs') || sName.includes('informatic')) {
      stream = 'Computer Science';
      iconImg = 'https://lh3.googleusercontent.com/aida-public/AB6AXuAD6fJOmDQ2d1BtdYA1H9EF3sWb65zi4mWu6gt-zqaOz14IQz_Lclu6iGO_qBaIxovq-m-S3vvRRiZdmzny7EXq1wFH4pBvAnlGUVx5pyC3787biyvypPAnUXqCMhT1ottammB6-CVbcyQBK5uyrAtNkpMQrT2llcVaXQgOe9-D2VyObL5RV4RHIPneiehLVFbBwirF5fcnMPwXm4PRjAoqw7yBRcxPKz-v7bdSTFE';
      accentColor = '#00a6e0';
      badgeBg = 'rgba(0, 166, 224, 0.15)';
      badgeText = '#00a6e0';
      iconGlow = '0 0 24px rgba(0, 166, 224, 0.35)';
    }

    return {
      id: sub.id,
      stream,
      title: sub.name,
      chaptersCount: sub.chapters?.length || 12,
      booksCount: 1,
      accentColor,
      badgeBg,
      badgeText,
      iconImg,
      iconGlow,
      rawSubject: sub,
      classNum
    };
  };

  // Active Focus Spotlight Book & Chapter
  const spotlightChapter = useMemo(() => {
    if (!currentClassData) return null;
    const prioritySubj = currentClassData.subjects.find(s => 
      s.name.toLowerCase().includes('math') || 
      s.name.toLowerCase().includes('chem') || 
      s.name.toLowerCase().includes('acc') || 
      s.name.toLowerCase().includes('sci')
    ) || currentClassData.subjects[0];

    if (!prioritySubj || !prioritySubj.chapters || prioritySubj.chapters.length === 0) return null;
    const chapter = prioritySubj.chapters[0];
    return {
      chapter,
      subject: prioritySubj,
      bookTitle: `${prioritySubj.name} (Class ${selectedClassNum})`
    };
  }, [currentClassData, selectedClassNum]);

  // Filtered Subjects based on search query
  const filteredSubjects = useMemo(() => {
    if (!currentClassData) return [];
    if (!searchQuery.trim()) return currentClassData.subjects;
    const q = searchQuery.toLowerCase().trim();
    return currentClassData.subjects.filter(s => 
      s.name.toLowerCase().includes(q) || 
      s.chapters?.some(ch => ch.title.toLowerCase().includes(q))
    );
  }, [currentClassData, searchQuery]);

  return (
    <div style={{
      width: '100%',
      minHeight: '100vh',
      backgroundColor: '#0f131c',
      color: '#dfe2ef',
      fontFamily: "'Plus Jakarta Sans', system-ui, -apple-system, sans-serif",
      paddingBottom: '80px',
      boxSizing: 'border-box'
    }}>
      
      {/* 1. TOP HEADER BRAND BAR */}
      <div style={{
        position: 'sticky',
        top: 0,
        zIndex: 50,
        backgroundColor: 'rgba(15, 19, 28, 0.92)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
        boxShadow: '0 4px 20px rgba(0, 0, 0, 0.5)'
      }}>
        <div style={{
          maxWidth: '1100px',
          margin: '0 auto',
          padding: '12px 20px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '12px',
          flexWrap: 'wrap'
        }}>
          {/* Logo Mark */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{
              background: '#07141f',
              border: '2px solid #00d084',
              borderRadius: '14px',
              padding: '6px 14px',
              boxShadow: '0 0 16px rgba(0, 208, 132, 0.3)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              lineHeight: 1
            }}>
              <div style={{ fontSize: '18px', fontWeight: 900, letterSpacing: '-0.5px' }}>
                <span style={{ color: '#00d084' }}>N</span>
                <span style={{ color: '#ffffff' }}>CERT</span>
              </div>
              <span style={{ fontSize: '8px', fontWeight: 800, color: '#94a3b8', letterSpacing: '2px', marginTop: '3px' }}>
                BY NEXTSEM
              </span>
            </div>

            <div className="portal-header-title" style={{ display: 'flex', flexDirection: 'column' }}>
              <span style={{ fontSize: '14px', fontWeight: 900, color: '#ffffff' }}>Textbook &amp; Worksheet Portal</span>
              <span style={{ fontSize: '11px', color: '#7bd0ff', fontWeight: 600 }}>NEP 2026-27 Official Triad</span>
            </div>
          </div>

          {/* Search & Status Controls */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              background: 'rgba(16, 185, 129, 0.12)',
              border: '1px solid rgba(16, 185, 129, 0.25)',
              padding: '5px 12px',
              borderRadius: '999px',
              fontSize: '11px',
              fontWeight: 800,
              color: '#10b981'
            }}>
              <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#10b981', display: 'inline-block', boxShadow: '0 0 8px #10b981' }}></span>
              <span>ONLINE SYNC</span>
            </div>

            <div style={{ position: 'relative' }}>
              <input
                type="text"
                placeholder="Search chapters..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{
                  height: '38px',
                  width: '180px',
                  paddingLeft: '34px',
                  paddingRight: '12px',
                  backgroundColor: '#181b25',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  borderRadius: '12px',
                  color: '#ffffff',
                  fontSize: '12px',
                  outline: 'none',
                  boxSizing: 'border-box'
                }}
              />
              <Search size={14} style={{ position: 'absolute', left: '12px', top: '12px', color: '#94a3b8', pointerEvents: 'none' }} />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  style={{ position: 'absolute', right: '10px', top: '11px', background: 'none', border: 'none', color: '#94a3b8', cursor: 'pointer' }}
                >
                  <X size={14} />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* 2. MAIN SPACIOUS CONTAINER */}
      <div style={{
        maxWidth: '1100px',
        margin: '0 auto',
        padding: '24px 20px',
        display: 'flex',
        flexDirection: 'column',
        gap: '24px',
        boxSizing: 'border-box'
      }}>

        {/* Class Cohorts Carousel */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{ fontSize: '11px', fontWeight: 800, color: '#7bd0ff', letterSpacing: '1.5px', textTransform: 'uppercase' }}>
              TARGET COHORT
            </span>
            <span style={{ fontSize: '12px', color: '#94a3b8', fontWeight: 600 }}>
              Class {selectedClassNum} Active
            </span>
          </div>

          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            overflowX: 'auto',
            paddingBottom: '4px',
            scrollbarWidth: 'none'
          }}>
            {availableClasses.map((cls) => {
              const active = selectedClassNum === cls.classNumber;
              return (
                <button
                  key={cls.classNumber}
                  onClick={() => setSelectedClassNum(cls.classNumber)}
                  type="button"
                  style={{
                    flexShrink: 0,
                    padding: '10px 22px',
                    borderRadius: '999px',
                    border: active ? '1.5px solid #00d084' : '1px solid rgba(255, 255, 255, 0.08)',
                    backgroundColor: active ? '#00d084' : '#181b25',
                    color: active ? '#07141f' : '#cbd5e1',
                    fontWeight: 800,
                    fontSize: '13px',
                    cursor: 'pointer',
                    boxShadow: active ? '0 0 20px rgba(0, 208, 132, 0.4)' : 'none',
                    transition: 'all 0.2s ease',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px'
                  }}
                >
                  {active && <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#07141f' }}></span>}
                  <span>Class {cls.classNumber}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 3. HERO CENTERPIECE: ACTIVE TEXTBOOK SESSION */}
        {spotlightChapter && (
          <div style={{
            position: 'relative',
            overflow: 'hidden',
            borderRadius: '24px',
            backgroundColor: 'rgba(18, 25, 41, 0.95)',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            padding: '24px',
            boxShadow: '0 16px 40px rgba(0, 0, 0, 0.6)'
          }}>
            {/* Ambient Background Glows */}
            <div style={{
              position: 'absolute',
              top: '-60px',
              right: '-60px',
              width: '200px',
              height: '200px',
              borderRadius: '50%',
              backgroundColor: 'rgba(0, 208, 132, 0.15)',
              filter: 'blur(60px)',
              pointerEvents: 'none'
            }}></div>
            <div style={{
              position: 'absolute',
              bottom: '-60px',
              left: '-60px',
              width: '200px',
              height: '200px',
              borderRadius: '50%',
              backgroundColor: 'rgba(123, 208, 255, 0.12)',
              filter: 'blur(60px)',
              pointerEvents: 'none'
            }}></div>

            <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px' }}>
                <span style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '4px 14px',
                  borderRadius: '999px',
                  backgroundColor: 'rgba(0, 208, 132, 0.12)',
                  border: '1px solid rgba(0, 208, 132, 0.25)',
                  color: '#00d084',
                  fontSize: '11px',
                  fontWeight: 800,
                  letterSpacing: '1px',
                  textTransform: 'uppercase'
                }}>
                  <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#00d084' }}></span>
                  Active Focus • Class {selectedClassNum} {spotlightChapter.subject.name}
                </span>

                <span style={{ fontSize: '12px', color: '#94a3b8', fontWeight: 600 }}>
                  {spotlightChapter.subject.chapters.length} Units Available
                </span>
              </div>

              <h2 style={{
                fontSize: '24px',
                fontWeight: 900,
                color: '#ffffff',
                margin: 0,
                lineHeight: 1.25,
                letterSpacing: '-0.5px'
              }}>
                Ch {spotlightChapter.chapter.chapterNumber}: {spotlightChapter.chapter.title}
              </h2>

              {/* 3 Prominent 1-Tap Touch Action Buttons */}
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                gap: '12px',
                marginTop: '4px'
              }}>
                {/* 1: Read Textbook in Inbuilt PDF Reader */}
                <button
                  type="button"
                  onClick={() => onOpenPdfReader(spotlightChapter.chapter, spotlightChapter.subject, spotlightChapter.bookTitle)}
                  style={{
                    height: '52px',
                    borderRadius: '16px',
                    background: 'linear-gradient(135deg, #00d084 0%, #10b981 100%)',
                    color: '#07141f',
                    border: 'none',
                    fontWeight: 900,
                    fontSize: '14px',
                    padding: '0 18px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    boxShadow: '0 8px 24px rgba(0, 208, 132, 0.35)',
                    cursor: 'pointer',
                    transition: 'transform 0.15s ease'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <BookOpen size={20} />
                    <span>Read Textbook</span>
                  </div>
                  <span style={{
                    fontSize: '10px',
                    fontWeight: 900,
                    textTransform: 'uppercase',
                    backgroundColor: 'rgba(7, 20, 31, 0.2)',
                    padding: '3px 8px',
                    borderRadius: '999px'
                  }}>
                    Drive PDF
                  </span>
                </button>

                {/* 2: Facing Worksheet */}
                <button
                  type="button"
                  onClick={() => setActiveChapterForModal(spotlightChapter)}
                  style={{
                    height: '52px',
                    borderRadius: '16px',
                    background: 'linear-gradient(135deg, #00a6e0 0%, #c487ff 100%)',
                    color: '#07141f',
                    border: 'none',
                    fontWeight: 900,
                    fontSize: '14px',
                    padding: '0 18px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    boxShadow: '0 8px 24px rgba(196, 135, 255, 0.3)',
                    cursor: 'pointer',
                    transition: 'transform 0.15s ease'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <FileCheck2 size={20} />
                    <span>Facing Worksheet</span>
                  </div>
                  <span style={{
                    fontSize: '10px',
                    fontWeight: 900,
                    textTransform: 'uppercase',
                    backgroundColor: 'rgba(7, 20, 31, 0.2)',
                    padding: '3px 8px',
                    borderRadius: '999px'
                  }}>
                    150w Sheet
                  </span>
                </button>

                {/* 3: Solutions & Keys */}
                <button
                  type="button"
                  onClick={() => setActiveChapterForModal(spotlightChapter)}
                  style={{
                    height: '52px',
                    borderRadius: '16px',
                    background: 'linear-gradient(135deg, #f59e0b 0%, #fbbf24 100%)',
                    color: '#07141f',
                    border: 'none',
                    fontWeight: 900,
                    fontSize: '14px',
                    padding: '0 18px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    boxShadow: '0 8px 24px rgba(245, 158, 11, 0.3)',
                    cursor: 'pointer',
                    transition: 'transform 0.15s ease'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <Key size={20} />
                    <span>Solutions &amp; Keys</span>
                  </div>
                  <span style={{
                    fontSize: '10px',
                    fontWeight: 900,
                    textTransform: 'uppercase',
                    backgroundColor: 'rgba(7, 20, 31, 0.2)',
                    padding: '3px 8px',
                    borderRadius: '999px'
                  }}>
                    Verified
                  </span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* 4. CORE SUBJECTS BENTO GRID (64px 3D Icons, 20px Clean Gaps) */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{ fontSize: '11px', fontWeight: 800, color: '#7bd0ff', letterSpacing: '1.5px', textTransform: 'uppercase' }}>
              CORE SUBJECTS ARCHIVE
            </span>
            <span style={{ fontSize: '12px', color: '#94a3b8', fontWeight: 600 }}>
              Class {selectedClassNum} • {filteredSubjects.length} Streams
            </span>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gap: '20px'
          }}>
            {filteredSubjects.map((sub) => {
              const visual = getSubjectVisualData(sub, selectedClassNum);
              return (
                <div
                  key={sub.id}
                  onClick={() => onSelectSubjectBooks?.(selectedClassNum, sub)}
                  style={{
                    borderRadius: '24px',
                    backgroundColor: 'rgba(18, 25, 41, 0.95)',
                    border: '1px solid rgba(255, 255, 255, 0.08)',
                    padding: '22px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '16px',
                    boxShadow: '0 8px 24px rgba(0, 0, 0, 0.4)',
                    cursor: 'pointer',
                    transition: 'transform 0.15s ease, border-color 0.15s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(0, 208, 132, 0.4)';
                    e.currentTarget.style.transform = 'translateY(-2px)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.08)';
                    e.currentTarget.style.transform = 'translateY(0)';
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '12px' }}>
                    {/* 64x64 3D Custom Squircle Icon */}
                    <div style={{
                      width: '64px',
                      height: '64px',
                      borderRadius: '18px',
                      overflow: 'hidden',
                      flexShrink: 0,
                      boxShadow: visual.iconGlow
                    }}>
                      <img
                        src={visual.iconImg}
                        alt={sub.name}
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        loading="lazy"
                      />
                    </div>

                    <span style={{
                      padding: '4px 10px',
                      borderRadius: '999px',
                      fontSize: '11px',
                      fontWeight: 800,
                      backgroundColor: visual.badgeBg,
                      color: visual.badgeText
                    }}>
                      {sub.chapters?.length || 0} Chs
                    </span>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', minWidth: 0 }}>
                    <span style={{ fontSize: '11px', fontWeight: 800, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '1px' }}>
                      {visual.stream}
                    </span>
                    <h3 style={{
                      fontSize: '18px',
                      fontWeight: 900,
                      color: '#ffffff',
                      margin: 0,
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis'
                    }}>
                      {sub.name}
                    </h3>
                  </div>

                  <div style={{
                    paddingTop: '12px',
                    borderTop: '1px solid rgba(255, 255, 255, 0.06)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    fontSize: '12px',
                    fontWeight: 700
                  }}>
                    <span style={{ color: '#94a3b8', fontSize: '11px' }}>Drive PDFs + Worksheets</span>
                    <span style={{ color: '#7bd0ff', display: 'flex', alignItems: 'center', gap: '4px' }}>
                      Open <ArrowRight size={14} />
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>

      {/* 5. CHAPTER DEEP DIVE MODAL (Google Drive PDF Stream + Facing 150w Worksheet Stack) */}
      {activeChapterForModal && (
        <div style={{
          position: 'fixed',
          inset: 0,
          zIndex: 100,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: 'rgba(0, 0, 0, 0.85)',
          backdropFilter: 'blur(10px)',
          WebkitBackdropFilter: 'blur(10px)',
          padding: '16px'
        }}>
          <div style={{
            width: '100%',
            maxWidth: '900px',
            maxHeight: '92vh',
            backgroundColor: '#0c1424',
            border: '1px solid #1e3458',
            borderRadius: '24px',
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
            boxShadow: '0 24px 60px rgba(0, 0, 0, 0.8)'
          }}>
            
            {/* Modal Header */}
            <div style={{
              padding: '16px 20px',
              borderBottom: '1px solid #182844',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              backgroundColor: '#080e1a'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', minWidth: 0 }}>
                <div style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '12px',
                  backgroundColor: 'rgba(0, 208, 132, 0.12)',
                  border: '1px solid rgba(0, 208, 132, 0.3)',
                  color: '#00d084',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }}>
                  <BookOpen size={20} />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', minWidth: 0, lineHeight: 1.2 }}>
                  <span style={{ fontSize: '11px', fontWeight: 800, color: '#00d084', textTransform: 'uppercase', letterSpacing: '1px' }}>
                    Class {selectedClassNum} • {activeChapterForModal.subject.name}
                  </span>
                  <h3 style={{ fontSize: '16px', fontWeight: 900, color: '#ffffff', margin: 0, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    Ch {activeChapterForModal.chapter.chapterNumber}: {activeChapterForModal.chapter.title}
                  </h3>
                </div>
              </div>

              <button
                onClick={() => setActiveChapterForModal(null)}
                style={{
                  padding: '8px',
                  borderRadius: '10px',
                  backgroundColor: 'transparent',
                  border: 'none',
                  color: '#94a3b8',
                  cursor: 'pointer'
                }}
              >
                <X size={20} />
              </button>
            </div>

            {/* Modal Scrollable Body */}
            <div style={{
              flex: 1,
              overflowY: 'auto',
              padding: '20px',
              display: 'flex',
              flexDirection: 'column',
              gap: '20px'
            }}>

              {/* 1. Google Drive PDF Stream Card */}
              <div style={{
                borderRadius: '20px',
                backgroundColor: '#121929',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                padding: '18px',
                display: 'flex',
                flexDirection: 'column',
                gap: '14px'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#00d084', display: 'inline-block', boxShadow: '0 0 8px #00d084' }}></span>
                    <span style={{ fontWeight: 800, fontSize: '14px', color: '#ffffff' }}>
                      Official NCERT Google Drive PDF Stream
                    </span>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <button
                      type="button"
                      onClick={() => onOpenPdfReader(activeChapterForModal.chapter, activeChapterForModal.subject, activeChapterForModal.bookTitle)}
                      style={{
                        padding: '6px 14px',
                        borderRadius: '10px',
                        backgroundColor: '#00d084',
                        color: '#07141f',
                        fontWeight: 900,
                        fontSize: '12px',
                        border: 'none',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px'
                      }}
                    >
                      <Maximize2 size={13} />
                      <span>Full Reader</span>
                    </button>
                    <a
                      href={getChapterDirectDrivePdfUrl(activeChapterForModal.chapter, undefined)}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        padding: '6px 14px',
                        borderRadius: '10px',
                        backgroundColor: '#1c2438',
                        color: '#7bd0ff',
                        fontWeight: 800,
                        fontSize: '12px',
                        textDecoration: 'none',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px'
                      }}
                    >
                      <Download size={13} />
                      <span>Download</span>
                    </a>
                  </div>
                </div>

                {/* Embedded PDF Drive Preview */}
                <div style={{
                  width: '100%',
                  height: '340px',
                  borderRadius: '14px',
                  backgroundColor: '#0a0e17',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  overflow: 'hidden'
                }}>
                  <iframe
                    src={getChapterDirectDrivePdfUrl(activeChapterForModal.chapter, undefined)}
                    title={activeChapterForModal.chapter.title}
                    style={{ width: '100%', height: '100%', border: 'none' }}
                    loading="lazy"
                  />
                </div>
              </div>

              {/* 2. Facing 150-Word Student Practice Worksheet Container */}
              <div style={{
                borderRadius: '20px',
                backgroundColor: '#121929',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                padding: '18px',
                display: 'flex',
                flexDirection: 'column',
                gap: '14px'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#c487ff', display: 'inline-block' }}></span>
                    <span style={{ fontWeight: 800, fontSize: '14px', color: '#ffffff' }}>
                      Facing 150-Word Worksheet (Right-Facing Page)
                    </span>
                  </div>
                  <span style={{
                    padding: '3px 10px',
                    borderRadius: '999px',
                    backgroundColor: 'rgba(196, 135, 255, 0.15)',
                    color: '#c487ff',
                    fontSize: '11px',
                    fontWeight: 800
                  }}>
                    10 Marks • 150 Words
                  </span>
                </div>

                {/* Key Concept Hints Strip (Green Accent) */}
                <div style={{
                  borderRadius: '12px',
                  backgroundColor: 'rgba(0, 208, 132, 0.1)',
                  border: '1px solid rgba(0, 208, 132, 0.25)',
                  padding: '12px 14px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '4px'
                }}>
                  <span style={{ fontSize: '11px', fontWeight: 800, color: '#00d084', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                    💡 मुख्य बिंदु (Key Concept Hints)
                  </span>
                  <p style={{ fontSize: '13px', color: '#e2e8f0', margin: 0, lineHeight: 1.5 }}>
                    Fundamental concepts, core identities, definitions, and formulas directly linked to this chapter.
                  </p>
                </div>

                {/* Starter Sentence Strip (Amber Accent) */}
                <div style={{
                  borderRadius: '12px',
                  backgroundColor: 'rgba(245, 158, 11, 0.1)',
                  border: '1px solid rgba(245, 158, 11, 0.25)',
                  padding: '12px 14px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '4px'
                }}>
                  <span style={{ fontSize: '11px', fontWeight: 800, color: '#f59e0b', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                    ✍️ उत्तर की शुरुआत (Pre-filled Starter Sentence)
                  </span>
                  <p style={{ fontSize: '13px', color: '#e2e8f0', margin: 0, lineHeight: 1.5, fontFamily: 'monospace' }}>
                    "According to NCERT principles, the core solution begins with..."
                  </p>
                </div>

                {/* Ruled Writing Lines Preview */}
                <div style={{
                  borderRadius: '14px',
                  backgroundColor: '#090d16',
                  padding: '14px',
                  border: '1px solid rgba(255, 255, 255, 0.06)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '10px'
                }}>
                  <span style={{ fontSize: '11px', fontWeight: 700, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '1px' }}>
                    Ruled Writing Lines (100% Zero Blank Space)
                  </span>
                  {[1, 2, 3, 4, 5, 6].map((line) => (
                    <div key={line} style={{ width: '100%', borderBottom: '1px solid rgba(148, 163, 184, 0.25)', height: '16px' }}></div>
                  ))}
                </div>

                {/* Full A4 Printable Workbook Button */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <a
                    href={getChapterWorksheetOrPaperUrl(activeChapterForModal.chapter, activeChapterForModal.bookTitle) || "https://ncert.nextsem.online/class11_accountancy_ch17_workbook.pdf"}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      height: '46px',
                      borderRadius: '14px',
                      background: 'linear-gradient(135deg, #00d084 0%, #10b981 100%)',
                      color: '#07141f',
                      fontWeight: 900,
                      fontSize: '13px',
                      textDecoration: 'none',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '8px',
                      boxShadow: '0 6px 20px rgba(0, 208, 132, 0.3)',
                      cursor: 'pointer'
                    }}
                  >
                    <FileCheck2 size={16} />
                    <span>Open Student Interleaved Workbook (Without Hints)</span>
                  </a>

                  {/* Teacher Solved Key Button */}
                  <a
                    href={
                      (activeChapterForModal.bookTitle.toUpperCase().includes('VIGYAN') || activeChapterForModal.chapter.id.includes('jhsc'))
                        ? "/worksheets/class-10/teacher-keys/class10_vigyan_ch01_teacher_key.pdf"
                        : "/worksheets/class-10/teacher-keys/class10_science_ch01_teacher_key.pdf"
                    }
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      height: '44px',
                      borderRadius: '14px',
                      background: 'linear-gradient(135deg, #f59e0b 0%, #fbbf24 100%)',
                      color: '#07141f',
                      fontWeight: 900,
                      fontSize: '13px',
                      textDecoration: 'none',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '8px',
                      boxShadow: '0 6px 20px rgba(245, 158, 11, 0.3)',
                      cursor: 'pointer'
                    }}
                  >
                    <Key size={16} />
                    <span>🔑 Teacher Solved Key (Pass: nextsem2026)</span>
                  </a>
                </div>
              </div>

            </div>
          </div>
        </div>
      )}

    </div>
  );
};
