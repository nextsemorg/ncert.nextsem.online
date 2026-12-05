import type { Subject, Chapter } from '../data/ncertData';

/**
 * Converts a string into a clean, URL-friendly slug
 */
export function slugify(text: string): string {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')        // Replace spaces with -
    .replace(/[^\w\-]+/g, '')    // Remove all non-word chars
    .replace(/\-\-+/g, '-')      // Replace multiple - with single -
    .replace(/^-+/, '')          // Trim - from start of text
    .replace(/-+$/, '');         // Trim - from end of text
}

/**
 * Returns clean semantic slug for a subject (e.g. 'maths', 'science', 'vigyan')
 */
export function getSubjectSlug(subject: Subject): string {
  const idLower = subject.id.toLowerCase();
  const nameLower = subject.name.toLowerCase();

  if (nameLower.includes('vigyan') || idLower.includes('vigyan') || idLower.includes('jhsc')) return 'vigyan';
  if (nameLower.includes('science') || idLower.includes('science') || idLower.includes('jesc')) return 'science';
  if (nameLower.includes('math') || idLower.includes('math')) return 'maths';
  if (nameLower.includes('account') || idLower.includes('acc')) return 'accountancy';
  if (nameLower.includes('economic') || idLower.includes('eco')) return 'economics';
  if (idLower.includes('history-hindi') || (nameLower.includes('history') && nameLower.includes('hindi'))) return 'history-hindi';
  if (nameLower.includes('history') || idLower.includes('hist')) return 'history';
  if (nameLower.includes('geography') || idLower.includes('geo')) return 'geography';
  if (nameLower.includes('political') || idLower.includes('pol')) return 'political-science';
  if (nameLower.includes('chemistry') || idLower.includes('chem')) return 'chemistry';
  if (nameLower.includes('physics') || idLower.includes('phy')) return 'physics';
  if (nameLower.includes('biology') || idLower.includes('bio')) return 'biology';
  if (nameLower.includes('english') || idLower.includes('eng')) return 'english';
  if (nameLower.includes('hindi') || idLower.includes('hin')) return 'hindi';
  if (nameLower.includes('sanskrit') || idLower.includes('sans')) return 'sanskrit';
  if (nameLower.includes('social') || idLower.includes('sst')) return 'social-science';

  // Fallback: strip leading class code like 'c10-' or 'c11-'
  const cleanId = idLower.replace(/^c\d+-/, '');
  return slugify(cleanId || subject.name);
}

const MULTI_PART_BOOK_PREFIXES = [
  'lehs', 'lhhs', 'lemh', 'leph', 'lech', 'lefl', 'levt', 'lekl',
  'kehs', 'khhs', 'kemh', 'keph', 'kech', 'keac', 'kest', 'keec',
  'jemh', 'iess', 'iemh', 'gegp', 'gees'
];

const MULTI_PART_SUBJECT_IDS = new Set([
  'c12-history', 'c12-history-hindi', 'c12-maths', 'c12-physics', 'c12-chemistry', 'c12-english',
  'c11-accountancy', 'c11-economics', 'c11-economics-stats',
  'c9-social-science', 'c9-maths', 'c7-social-science', 'c7-maths'
]);

/**
 * Detects part slug ('part1', 'part2', 'part3', 'part4') if the subject or chapter belongs to a multi-part book.
 */
export function getPartSlug(subject?: Subject | null, chapter?: Chapter | null, bookPartId?: string | null): string | null {
  const chTitle = (chapter?.title || '').toLowerCase();
  const bookCode = (chapter?.officialBookCode || '').toLowerCase();
  const subId = (subject?.id || '').toLowerCase();
  const subName = (subject?.name || '').toLowerCase();

  // Explicit multi-part book codes (e.g. lehs1/2/3, lhhs1/2/3, leph1/2, lech1/2, keac1/2, iess1/2/3/4)
  if (/^(lehs3|lhhs3|lekl1|iess3)/.test(bookCode)) return 'part3';
  if (/^(iess4)/.test(bookCode)) return 'part4';
  if (/^(lehs2|lhhs2|lemh2|leph2|lech2|levt1|keac2|keec1|iemh2|gegp2|gees2|iess2)/.test(bookCode)) return 'part2';
  if (/^(lehs1|lhhs1|lemh1|leph1|lech1|lefl1|keac1|kest1|iemh1|gegp1|gees1|iess1)/.test(bookCode)) return 'part1';

  // Explicit chapter/subject part labels
  if (chTitle.includes('part iii') || chTitle.includes('part 3') || chTitle.includes('part-3') || subId.includes('part3') || subName.includes('part iii') || subName.includes('part 3') || subName.includes('भाग 3')) {
    return 'part3';
  }
  if (chTitle.includes('part iv') || chTitle.includes('part 4') || chTitle.includes('part-4') || subId.includes('part4') || subName.includes('part iv') || subName.includes('part 4')) {
    return 'part4';
  }
  if (chTitle.includes('part ii') || chTitle.includes('part 2') || chTitle.includes('part-2') || subId.includes('part2') || subId.includes('part-2') || subName.includes('part ii') || subName.includes('part 2') || subName.includes('भाग 2')) {
    return 'part2';
  }
  if (chTitle.includes('part i') || chTitle.includes('part 1') || chTitle.includes('part-1') || subId.includes('part1') || subId.includes('part-1') || subName.includes('part i') || subName.includes('part 1') || subName.includes('भाग 1')) {
    return 'part1';
  }

  // When viewing a book part in BOOK_CHAPTERS, use bookPartId if the subject is multi-part
  const isMultiPartSubject =
    MULTI_PART_SUBJECT_IDS.has(subId) ||
    (subject?.chapters || []).some(c => MULTI_PART_BOOK_PREFIXES.some(p => (c.officialBookCode || '').toLowerCase().startsWith(p)));

  if (isMultiPartSubject && bookPartId) {
    const m = bookPartId.match(/^part-?(\d+)$/i);
    if (m) return `part${m[1]}`;
  }

  return null;
}

/**
 * Returns clean permanent slug for a chapter (e.g. 'chapter-1', 'chapter-2')
 */
export function getChapterSlug(chapter: Chapter): string {
  return `chapter-${chapter.chapterNumber}`;
}

/**
 * Builds permanent clean URL for class, subject, part, or chapter
 * e.g. /class12/history/part1/chapter-1
 */
export function buildPermanentUrl(classNum: number, subject?: Subject | null, chapter?: Chapter | null, bookPartId?: string | null): string {
  if (!classNum) return '/';
  const classPart = `/class${classNum}`;
  if (!subject) return classPart;

  const subjectSlug = getSubjectSlug(subject);
  const partSlug = getPartSlug(subject, chapter, bookPartId);

  if (!chapter) {
    return partSlug ? `${classPart}/${subjectSlug}/${partSlug}` : `${classPart}/${subjectSlug}`;
  }

  const chapterSlug = getChapterSlug(chapter);
  return partSlug
    ? `${classPart}/${subjectSlug}/${partSlug}/${chapterSlug}`
    : `${classPart}/${subjectSlug}/${chapterSlug}`;
}
