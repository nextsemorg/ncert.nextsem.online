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
 * Detects part slug ('part1' or 'part2') if the subject or chapter belongs to a multi-part book.
 */
export function getPartSlug(subject?: Subject | null, chapter?: Chapter | null): string | null {
  const chTitle = (chapter?.title || '').toLowerCase();
  const bookCode = (chapter?.officialBookCode || '').toLowerCase();
  const subId = (subject?.id || '').toLowerCase();
  const subName = (subject?.name || '').toLowerCase();

  if (chTitle.includes('part ii') || chTitle.includes('part 2') || chTitle.includes('part-2') || /2$/.test(bookCode) && !bookCode.endsWith('1')) {
    // Only treat trailing 2 in bookCode if it's a part-2 code like gegp2, iemh2, leph2, etc.
    if (chTitle.includes('part ii') || chTitle.includes('part 2') || subId.includes('part2') || subName.includes('part ii') || subName.includes('part 2')) {
      return 'part2';
    }
  }
  if (subId.includes('part2') || subId.includes('part-2') || subName.includes('part ii') || subName.includes('part 2') || subName.includes('भाग 2')) {
    return 'part2';
  }
  if (chTitle.includes('part i') || chTitle.includes('part 1') || subId.includes('part1') || subName.includes('part i') || subName.includes('part 1') || subName.includes('भाग 1')) {
    return 'part1';
  }
  if (/^(gegp2|iemh2|leph2|lech2|keac2)/.test(bookCode)) return 'part2';
  if (/^(gegp1|iemh1|leph1|lech1|keac1)/.test(bookCode)) return 'part1';

  return null;
}

/**
 * Returns clean short permanent slug for a chapter (e.g. 'ch1', 'ch2')
 */
export function getChapterSlug(chapter: Chapter): string {
  return `ch${chapter.chapterNumber}`;
}

/**
 * Builds permanent clean URL for class, subject, part, or chapter
 * e.g. /class7/maths/part1/ch1
 */
export function buildPermanentUrl(classNum: number, subject?: Subject | null, chapter?: Chapter | null): string {
  if (!classNum) return '/';
  const classPart = `/class${classNum}`;
  if (!subject) return classPart;

  const subjectSlug = getSubjectSlug(subject);
  const partSlug = getPartSlug(subject, chapter);

  if (!chapter) {
    return partSlug ? `${classPart}/${subjectSlug}/${partSlug}` : `${classPart}/${subjectSlug}`;
  }

  const chapterSlug = getChapterSlug(chapter);
  return partSlug
    ? `${classPart}/${subjectSlug}/${partSlug}/${chapterSlug}`
    : `${classPart}/${subjectSlug}/${chapterSlug}`;
}
