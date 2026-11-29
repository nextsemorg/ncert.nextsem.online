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
  initialClass = 12,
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

  // Stream Icons Mapping matching Stitch
  const getSubjectVisualData = (sub: Subject, classNum: number): StreamSubjectInfo => {
    const sName = sub.name.toLowerCase();
    const sId = sub.id.toLowerCase();

    let stream = 'General';
    let iconImg = 'https://lh3.googleusercontent.com/aida-public/AB6AXuBZEew3sbx7PvAQtZgTDXpxYT5zmuQO-y9o9hewETgmXh4VT5XYngJVgk9GszCcpCfuq2zNWqXSrYx0KCAjZrhGXtK3gnl5kXcftLGgNj4h3sOiqnmgzx1avvICZvmTlZWPdm4YGjv3opUlDnTuvd906-0bCwBOY0lAh8K2rMxU1NUlGvnwJ5DjSEeINQzYpjt3BsJT2LCwu1ERgEvlZWxcSr0R7OVg4JEAtCUXPc0';
    let accentColor = '#4edea3';
    let badgeBg = 'rgba(16, 185, 129, 0.12)';
    let badgeText = '#10b981';
    let iconGlow = '0 0 20px rgba(78, 222, 163, 0.35)';

    if (sName.includes('chem') || sId.includes('chem')) {
      stream = 'Science';
      iconImg = 'https://lh3.googleusercontent.com/aida-public/AB6AXuBNjehIztGWfWzWZSof5xeakfFy08dXMUC9W9b_2R3uX5IWx2adwDYSiMEm3zBadEbW90xiDEdgNqrCQL2rI_evnz2pjBiV7rBD2sbzUg9EqEzQOg49AzvHWYAEz2-PGrzOvLlXOby6d2QFgE2XzI8hrfKYil61i3yvvsuoCY6zHVqzquIn_SHvgT9cywLDpMB2kxQ4idlKGonAK0emSyq2c9BzAAhjjzie0m9cVyc';
      accentColor = '#7bd0ff';
      badgeBg = 'rgba(123, 208, 255, 0.12)';
      badgeText = '#7bd0ff';
      iconGlow = '0 0 20px rgba(123, 208, 255, 0.35)';
    } else if (sName.includes('acc') || sId.includes('acc') || sName.includes('commerce')) {
      stream = 'Commerce';
      iconImg = 'https://lh3.googleusercontent.com/aida-public/AB6AXuCSUBybjs433lf_yG9YSNR62Ju1n5JftJCmM_daTalFIi5ALz-XufZyAQ5gqf51gMCk8OuHYbDcPQCmmZTvFSqZs19m9xQHXrYWkVYQW-fnGJdJ0KiA8HpybP9-ovSVEbMXTVaiuMJx-IjWXNRhBFlR6jHgW7mHoyUkk9oBtZSGQBWImX37c4pommrcYjAaWB7j8jqVFfeyJqUqdGMIJw69MFcYn07ENAC6WbZil80';
      accentColor = '#10b981';
      badgeBg = 'rgba(16, 185, 129, 0.12)';
      badgeText = '#10b981';
      iconGlow = '0 0 20px rgba(16, 185, 129, 0.35)';
    } else if (sName.includes('hist') || sId.includes('hist') || sName.includes('human') || sName.includes('pol') || sName.includes('geog')) {
      stream = 'Humanities';
      iconImg = 'https://lh3.googleusercontent.com/aida-public/AB6AXuD-HTrn_MVEuRfPwFiV_KlIDyVYNCChwxDPkt7rvwl8nFqo7898l6SOvjKrKEMvvDjwCUje2j6E9HlHE8GpPxWJjvdGV4uGGIQLelUNmDl47OX0vLiyMk4BJk4sfGu5BuodYcJ7FdQgIoMssuAzvL16itl0VgmYiyZM_ZfRhed8fNr5l7mk1OrZyORwtn8HQWnBoNmZ6wVBFllShxA-6vM33las6RTvB3vO7WbFVwI';
      accentColor = '#f59e0b';
      badgeBg = 'rgba(245, 158, 11, 0.12)';
      badgeText = '#f59e0b';
      iconGlow = '0 0 20px rgba(245, 158, 11, 0.35)';
    } else if (sName.includes('math') || sId.includes('math') || sName.includes('ganit')) {
      stream = 'Mathematics';
      iconImg = 'https://lh3.googleusercontent.com/aida-public/AB6AXuChSm-O4J4MzXg9pUKk0-giE8wAmDf0FID_ciaTDXU6__S4-QSZToXEDE7l6rPfDJJfU9kgr7CXYbn-rfdO1dO3djt_bJuHNBfLytJxKGxlswz7rAGDij1QauJVW4WPLTj85Vt1GxbMKSIvKqGKXYccSEkaMJ_GFV4C_kcrye1ms0c_KcsMVe2X9INEuIU9G5s6skvm7NzzgfVhxe5uAKwaTei6ss24pl9yquHdDA8';
      accentColor = '#c487ff';
      badgeBg = 'rgba(196, 135, 255, 0.12)';
      badgeText = '#c487ff';
      iconGlow = '0 0 20px rgba(196, 135, 255, 0.35)';
    } else if (sName.includes('comput') || sId.includes('cs') || sName.includes('informatic')) {
      stream = 'Computer Science';
      iconImg = 'https://lh3.googleusercontent.com/aida-public/AB6AXuAD6fJOmDQ2d1BtdYA1H9EF3sWb65zi4mWu6gt-zqaOz14IQz_Lclu6iGO_qBaIxovq-m-S3vvRRiZdmzny7EXq1wFH4pBvAnlGUVx5pyC3787biyvypPAnUXqCMhT1ottammB6-CVbcyQBK5uyrAtNkpMQrT2llcVaXQgOe9-D2VyObL5RV4RHIPneiehLVFbBwirF5fcnMPwXm4PRjAoqw7yBRcxPKz-v7bdSTFE';
      accentColor = '#00a6e0';
      badgeBg = 'rgba(0, 166, 224, 0.12)';
      badgeText = '#00a6e0';
      iconGlow = '0 0 20px rgba(0, 166, 224, 0.35)';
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

  // Active Focus Spotlight Book & Chapter (Class 12 Chem or Active Class)
  const spotlightChapter = useMemo(() => {
    if (!currentClassData) return null;
    const prioritySubj = currentClassData.subjects.find(s => 
      s.name.toLowerCase().includes('chem') || 
      s.name.toLowerCase().includes('acc') || 
      s.name.toLowerCase().includes('math') || 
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

  return (
    <div className="flex-1 flex flex-col bg-[#0f131c] text-[#dfe2ef] font-sans pb-28 select-none">
      
      {/* 1. TOP APP BAR (Exact Stitch Google Spec) */}
      <header className="sticky top-0 w-full z-40 bg-[#0f131c]/85 backdrop-blur-xl border-b border-[#1c2234] shadow-[0_1px_12px_rgba(0,0,0,0.4)]">
        <div className="h-16 px-4 sm:px-6 max-w-5xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            {/* Merged Official Brand Squircle */}
            <div className="px-3 py-1 rounded-xl bg-[#07141f] border border-emerald-500/50 shadow-[0_0_12px_rgba(16,185,129,0.3)] flex flex-col justify-center shrink-0">
              <div className="font-extrabold text-sm sm:text-base leading-none tracking-tight">
                <span className="text-emerald-400">N</span>
                <span className="text-white">CERT</span>
              </div>
              <span className="text-[8px] font-mono font-bold text-slate-400 uppercase tracking-widest mt-0.5">
                BY NEXTSEM
              </span>
            </div>
            <div className="hidden sm:flex flex-col min-w-0 leading-tight">
              <span className="text-xs font-black text-white truncate">Textbook &amp; Worksheet Portal</span>
              <span className="text-[10px] text-slate-400 font-mono">NEP 2026-27 Official</span>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <div className="hidden md:flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
              <span className="text-[10px] font-mono font-bold text-emerald-400 uppercase tracking-wider">
                ONLINE SYNC
              </span>
            </div>

            <div className="relative">
              <input
                type="text"
                placeholder="Search chapters..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-36 sm:w-56 h-10 pl-9 pr-3 rounded-xl bg-[#181b25] border border-white/5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500/50 transition-all"
              />
              <Search size={14} className="absolute left-3 top-3 text-slate-400 pointer-events-none" />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-3 text-slate-400 hover:text-white"
                >
                  <X size={14} />
                </button>
              )}
            </div>

            <div className="w-8 h-8 rounded-full bg-emerald-500 text-slate-950 font-black text-xs flex items-center justify-center font-mono shadow-md shrink-0">
              NS
            </div>
          </div>
        </div>
      </header>

      {/* 2. MAIN SPACIOUS CONTAINER */}
      <main className="max-w-5xl mx-auto px-4 sm:px-6 pt-5 flex flex-col gap-6 w-full">

        {/* Class Cohorts Carousel */}
        <section className="flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono text-[#7bd0ff] tracking-widest uppercase font-bold">
              Target Cohort
            </span>
            <span className="text-xs text-slate-400 font-mono flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
              Class {selectedClassNum} Active
            </span>
          </div>

          <div className="flex items-center gap-2.5 overflow-x-auto py-1 scroll-smooth" style={{ scrollbarWidth: 'none' }}>
            {availableClasses.map((cls) => {
              const active = selectedClassNum === cls.classNumber;
              return (
                <button
                  key={cls.classNumber}
                  onClick={() => setSelectedClassNum(cls.classNumber)}
                  type="button"
                  className={`flex-shrink-0 px-5 py-2.5 rounded-full transition-all active:scale-95 cursor-pointer font-bold text-xs sm:text-sm flex items-center gap-2 ${
                    active
                      ? "bg-emerald-500 text-slate-950 shadow-[0_0_20px_rgba(78,222,163,0.45)] font-black"
                      : "bg-[#181b25] text-slate-300 hover:text-white hover:bg-[#202533] border border-white/5"
                  }`}
                >
                  {active && <span className="w-1.5 h-1.5 rounded-full bg-slate-950"></span>}
                  <span className="whitespace-nowrap">Class {cls.classNumber}</span>
                </button>
              );
            })}
          </div>
        </section>

        {/* 3. HERO CENTERPIECE: ACTIVE TEXTBOOK SESSION */}
        {spotlightChapter && (
          <section className="relative overflow-hidden rounded-3xl bg-[#121929]/90 backdrop-blur-xl p-5 sm:p-6 shadow-2xl border border-white/5">
            <div className="absolute -top-16 -right-16 w-48 h-48 rounded-full bg-emerald-500/15 blur-3xl pointer-events-none" />
            <div className="absolute -bottom-16 -left-16 w-48 h-48 rounded-full bg-[#7bd0ff]/10 blur-3xl pointer-events-none" />

            <div className="relative flex flex-col gap-4">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-mono text-[10px] font-bold uppercase tracking-wider">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                  Active Focus • Class {selectedClassNum} {spotlightChapter.subject.name}
                </span>
                <span className="text-[11px] font-mono text-slate-400">
                  {spotlightChapter.subject.chapters.length} Units Available
                </span>
              </div>

              <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight">
                Ch {spotlightChapter.chapter.chapterNumber}: {spotlightChapter.chapter.title}
              </h2>

              {/* 3 Prominent 1-Tap Touch Action Buttons */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                {/* 1: Read Textbook in Inbuilt PDF Reader */}
                <button
                  type="button"
                  onClick={() => onOpenPdfReader(spotlightChapter.chapter, spotlightChapter.subject, spotlightChapter.bookTitle)}
                  className="h-13 rounded-2xl bg-gradient-to-r from-emerald-500 to-[#00d084] text-slate-950 font-black px-4 flex items-center justify-between shadow-[0_0_20px_rgba(16,185,129,0.35)] active:scale-[0.98] transition-all cursor-pointer group"
                >
                  <div className="flex items-center gap-2.5">
                    <BookOpen size={20} className="group-hover:scale-110 transition-transform" />
                    <span className="text-xs sm:text-sm font-black">Read Textbook</span>
                  </div>
                  <span className="text-[9px] font-mono uppercase tracking-wider bg-slate-950/20 text-slate-950 font-black px-2 py-0.5 rounded-full">
                    Drive PDF
                  </span>
                </button>

                {/* 2: Facing Worksheet */}
                <button
                  type="button"
                  onClick={() => setActiveChapterForModal(spotlightChapter)}
                  className="h-13 rounded-2xl bg-gradient-to-r from-[#00a6e0] via-[#c487ff] to-[#ddb7ff] text-slate-950 font-black px-4 flex items-center justify-between shadow-[0_0_20px_rgba(196,135,255,0.25)] active:scale-[0.98] transition-all cursor-pointer group"
                >
                  <div className="flex items-center gap-2.5">
                    <FileCheck2 size={20} className="group-hover:scale-110 transition-transform" />
                    <span className="text-xs sm:text-sm font-black">Facing Worksheet</span>
                  </div>
                  <span className="text-[9px] font-mono uppercase tracking-wider bg-slate-950/20 text-slate-950 font-black px-2 py-0.5 rounded-full">
                    150w Sheet
                  </span>
                </button>

                {/* 3: Solutions & Keys */}
                <button
                  type="button"
                  onClick={() => setActiveChapterForModal(spotlightChapter)}
                  className="h-13 rounded-2xl bg-gradient-to-r from-[#f59e0b] to-[#fbbf24] text-slate-950 font-black px-4 flex items-center justify-between shadow-[0_0_20px_rgba(245,158,11,0.25)] active:scale-[0.98] transition-all cursor-pointer group"
                >
                  <div className="flex items-center gap-2.5">
                    <Key size={20} className="group-hover:scale-110 transition-transform" />
                    <span className="text-xs sm:text-sm font-black">Solutions &amp; Keys</span>
                  </div>
                  <span className="text-[9px] font-mono uppercase tracking-wider bg-slate-950/20 text-slate-950 font-black px-2 py-0.5 rounded-full">
                    Verified
                  </span>
                </button>
              </div>
            </div>
          </section>
        )}

        {/* 4. CORE SUBJECTS BENTO GRID (Huge 64px 3D Icons, 20px gaps) */}
        <section className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono text-[#7bd0ff] tracking-widest uppercase font-bold">
              Core Subjects
            </span>
            <span className="text-xs text-slate-400 font-mono">
              Class {selectedClassNum} • {currentClassData.subjects.length} Streams
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {currentClassData.subjects.map((sub) => {
              const visual = getSubjectVisualData(sub, selectedClassNum);
              return (
                <div
                  key={sub.id}
                  onClick={() => onSelectSubjectBooks?.(selectedClassNum, sub)}
                  className="rounded-3xl bg-[#121929]/90 border border-white/5 hover:border-white/10 p-5 flex flex-col gap-4 shadow-lg hover:bg-[#182136] transition-all active:scale-[0.98] cursor-pointer group"
                >
                  <div className="flex items-start justify-between gap-3">
                    {/* 64x64 3D Custom Squircle Icon */}
                    <div
                      className="w-16 h-16 rounded-2xl overflow-hidden flex-shrink-0 transition-transform group-hover:scale-105"
                      style={{ boxShadow: visual.iconGlow }}
                    >
                      <img
                        src={visual.iconImg}
                        alt={sub.name}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                    </div>

                    <span
                      className="px-2.5 py-1 rounded-full text-[10px] font-mono font-bold"
                      style={{ background: visual.badgeBg, color: visual.badgeText }}
                    >
                      {sub.chapters?.length || 0} Chs
                    </span>
                  </div>

                  <div className="flex flex-col gap-1 min-w-0">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
                      {visual.stream}
                    </span>
                    <h3 className="text-base font-black text-white group-hover:text-emerald-400 transition-colors truncate">
                      {sub.name}
                    </h3>
                  </div>

                  <div className="pt-2 border-t border-white/5 flex items-center justify-between text-xs font-mono">
                    <span className="text-slate-400 text-[11px]">Drive PDFs + Worksheets</span>
                    <span className="text-[#7bd0ff] group-hover:text-emerald-400 font-bold flex items-center gap-1 transition-colors">
                      Open <ArrowRight size={14} />
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

      </main>

      {/* 5. CHAPTER DEEP DIVE MODAL (Google Drive PDF Stream + Facing 150w Worksheet Stack) */}
      {activeChapterForModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-3 sm:p-5">
          <div className="w-full max-w-4xl max-h-[92vh] bg-[#0c1424] border border-[#1e3458] rounded-3xl flex flex-col overflow-hidden shadow-2xl">
            
            {/* Modal Header */}
            <div className="p-4 sm:p-5 border-b border-[#182844] flex items-center justify-between bg-[#080e1a]">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0">
                  <BookOpen size={20} />
                </div>
                <div className="flex flex-col min-w-0 leading-tight">
                  <span className="text-[10px] font-mono text-emerald-400 uppercase tracking-wider font-bold truncate">
                    Class {selectedClassNum} • {activeChapterForModal.subject.name}
                  </span>
                  <h3 className="text-sm sm:text-base font-black text-white truncate">
                    Ch {activeChapterForModal.chapter.chapterNumber}: {activeChapterForModal.chapter.title}
                  </h3>
                </div>
              </div>
              <button
                onClick={() => setActiveChapterForModal(null)}
                className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            {/* Modal Scrollable Body */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">

              {/* 1. Google Drive PDF Stream Card */}
              <div className="rounded-2xl bg-[#121929] border border-white/5 p-4 sm:p-5 flex flex-col gap-3.5 shadow-md">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                    <span className="font-bold text-xs sm:text-sm text-white">
                      Official NCERT Google Drive PDF Stream
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onOpenPdfReader(activeChapterForModal.chapter, activeChapterForModal.subject, activeChapterForModal.bookTitle)}
                      className="px-3 py-1.5 rounded-xl bg-emerald-500 text-slate-950 font-black text-xs flex items-center gap-1.5 cursor-pointer shadow-md"
                    >
                      <Maximize2 size={13} />
                      <span>Full Reader</span>
                    </button>
                    <a
                      href={getChapterDirectDrivePdfUrl(activeChapterForModal.chapter, undefined)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-1.5 rounded-xl bg-[#1c2438] text-[#7bd0ff] font-bold text-xs flex items-center gap-1.5 hover:bg-[#25304a] cursor-pointer"
                    >
                      <Download size={13} />
                      <span>Download</span>
                    </a>
                  </div>
                </div>

                {/* Embedded PDF Drive Preview */}
                <div className="w-full h-72 sm:h-96 rounded-xl bg-[#0a0e17] border border-white/5 overflow-hidden relative">
                  <iframe
                    src={getChapterDirectDrivePdfUrl(activeChapterForModal.chapter, undefined)}
                    title={activeChapterForModal.chapter.title}
                    className="w-full h-full border-0"
                    loading="lazy"
                  />
                </div>
              </div>

              {/* 2. Facing 150-Word Student Practice Worksheet Container */}
              <div className="rounded-2xl bg-[#121929] border border-white/5 p-4 sm:p-5 flex flex-col gap-4 shadow-md">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#c487ff]"></span>
                    <span className="font-bold text-xs sm:text-sm text-white">
                      Facing 150-Word Worksheet (Right-Facing Page)
                    </span>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#c487ff]/15 text-[#c487ff] text-[10px] font-mono font-bold">
                    10 Marks • 150 Words
                  </span>
                </div>

                {/* Key Concept Hints Strip (Green Accent) */}
                <div className="rounded-xl bg-emerald-500/10 border border-emerald-500/25 p-3.5 flex flex-col gap-1">
                  <span className="text-[10px] font-mono font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-1">
                    💡 मुख्य बिंदु (Key Concept Hints)
                  </span>
                  <p className="text-xs text-slate-200 leading-relaxed">
                    Carbocation stability dictates major product during acid-catalysed hydration: 3° &gt; 2° &gt; 1°. Markovnikov orientation ensures stability.
                  </p>
                </div>

                {/* Starter Sentence Strip (Amber Accent) */}
                <div className="rounded-xl bg-amber-500/10 border border-amber-500/25 p-3.5 flex flex-col gap-1">
                  <span className="text-[10px] font-mono font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1">
                    ✍️ उत्तर की शुरुआत (Pre-filled Starter Sentence)
                  </span>
                  <p className="text-xs text-slate-200 leading-relaxed font-mono">
                    "When propene reacts with water in the presence of dilute H₂SO₄, the protonation step forms a secondary carbocation which..."
                  </p>
                </div>

                {/* Ruled Writing Lines Preview */}
                <div className="rounded-xl bg-[#090d16] p-3.5 border border-white/5 space-y-2.5">
                  <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block">
                    Ruled Writing Lines (100% Zero Blank Space)
                  </span>
                  {[1, 2, 3, 4, 5, 6].map((line) => (
                    <div key={line} className="w-full border-b border-slate-700/60 h-4"></div>
                  ))}
                </div>

                {/* Full A4 Printable Workbook Button */}
                <a
                  href={getChapterWorksheetOrPaperUrl(activeChapterForModal.chapter, activeChapterForModal.bookTitle) || "https://ncert.nextsem.online/class12_chemistry_ch7_workbook.pdf"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-11 rounded-xl bg-gradient-to-r from-emerald-500 to-[#00d084] text-slate-950 font-black text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20 active:scale-[0.98] transition-all cursor-pointer"
                >
                  <FileCheck2 size={16} />
                  <span>Open Full Interleaved A4 Printable Workbook</span>
                </a>
              </div>

            </div>
          </div>
        </div>
      )}

    </div>
  );
};
