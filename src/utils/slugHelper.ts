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

/**
 * Returns clean semantic slug for a chapter (e.g. 'ch-1-real-numbers')
 */
export function getChapterSlug(chapter: Chapter): string {
  const titleClean = chapter.title.split('(')[0].trim();
  const titleSlug = slugify(titleClean);
  return `ch-${chapter.chapterNumber}${titleSlug ? `-${titleSlug}` : ''}`;
}

/**
 * Builds permanent clean URL for class, subject or chapter
 */
export function buildPermanentUrl(classNum: number, subject?: Subject | null, chapter?: Chapter | null): string {
  if (!classNum) return '/';
  const classPart = `/class${classNum}`;
  if (!subject) return classPart;

  const subjectSlug = getSubjectSlug(subject);
  if (!chapter) return `${classPart}/${subjectSlug}`;

  const chapterSlug = getChapterSlug(chapter);
  return `${classPart}/${subjectSlug}/${chapterSlug}`;
}
