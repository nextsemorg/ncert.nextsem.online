import type { Subject, Chapter } from '../data/ncertData';

export interface WorksheetStatus {
  available: boolean;
  type?: 'interleaved-workbook' | 'laser-worksheet' | 'interactive-studio' | 'exam-paper';
  title?: string;
  url?: string;
  badgeLabel: string;
}

/**
 * Checks if a subject in a specific class has official worksheets/interleaved workbooks available.
 */
export function checkSubjectWorksheetAvailability(subject: Subject, classNum: number): WorksheetStatus {
  const subjId = (subject.id || '').toLowerCase();
  const subjName = (subject.name || '').toLowerCase();

  // Class 1 English (Mridang)
  if (classNum === 10 && (subjId.includes('c10-science') || subjName.includes('science'))) {
    return {
      available: true,
      type: 'interleaved-workbook',
      title: 'Class 10 Science Ch 1 Master Interleaved Workbook',
      url: '/class-10/science/class10_science_ch01_workbook.pdf',
      badgeLabel: 'Workbook Available'
    };
  }

  if (classNum === 10 && (subjId.includes('c10-vigyan') || subjName.includes('vigyan') || subjName.includes('विज्ञान'))) {
    return {
      available: true,
      type: 'interleaved-workbook',
      title: 'Class 10 Vigyan Ch 1 Master Interleaved Workbook',
      url: '/class-10/vigyan/class10_vigyan_ch01_workbook.pdf',
      badgeLabel: 'Workbook Available'
    };
  }

  // Class 1 English (Mridang)
  if (classNum === 1 && (subjId.includes('eng') || subjName.includes('english') || subjName.includes('mridang'))) {
    return {
      available: true,
      type: 'interleaved-workbook',
      title: 'Class 1 English In-Situ Interleaved Workbook',
      url: '/worksheets/class-01/worksheet_aemr101.pdf',
      badgeLabel: 'Worksheet Available'
    };
  }

  // Class 2 Maths (Joyful Mathematics)
  if (classNum === 2 && (subjId.includes('math') || subjName.includes('math') || subjName.includes('joyful'))) {
    return {
      available: true,
      type: 'interleaved-workbook',
      title: 'Class 2 Joyful Mathematics Interleaved Workbook',
      url: '/worksheets/class-02/worksheet_bejm111.pdf',
      badgeLabel: 'Worksheet Available'
    };
  }

  // Class 3 Maths
  if (classNum === 3 && (subjId.includes('math') || subjName.includes('math'))) {
    return {
      available: true,
      type: 'interactive-studio',
      title: 'Class 3 Maths Ch 6 Interactive Worksheet',
      url: '/maths-class3-ch6-house-of-hundreds-worksheet.html',
      badgeLabel: 'Worksheet Available'
    };
  }

  // Class 4 Maths
  if (classNum === 4 && (subjId.includes('math') || subjName.includes('math'))) {
    return {
      available: true,
      type: 'interactive-studio',
      title: 'Class 4 Maths Ch 6 Measuring Fun Worksheet',
      url: '/maths-class4-ch6-measuring-fun-worksheet.html',
      badgeLabel: 'Worksheet Available'
    };
  }

  // Class 5 Maths & English (Santoor)
  if (classNum === 5) {
    if (subjId.includes('math') || subjName.includes('math')) {
      return {
        available: true,
        type: 'interactive-studio',
        title: 'Class 5 Maths Dairy Farm Worksheet',
        url: '/maths-class5-ch6-dairy-farm-worksheet.html',
        badgeLabel: 'Worksheet Available'
      };
    }
    if (subjId.includes('santoor') || subjName.includes('santoor') || subjName.includes('english')) {
      return {
        available: true,
        type: 'interactive-studio',
        title: 'Class 5 Santoor Ch 6 Worksheet',
        url: '/santoor-class5-ch6-what-a-tank-worksheet.html',
        badgeLabel: 'Worksheet Available'
      };
    }
  }

  // Class 6 Maths & Science
  if (classNum === 6) {
    if (subjId.includes('math') || subjName.includes('math')) {
      return {
        available: true,
        type: 'interactive-studio',
        title: 'Class 6 Maths Perimeter & Area Worksheet',
        url: '/maths-class6-ch6-perimeter-and-area-worksheet.html',
        badgeLabel: 'Worksheet Available'
      };
    }
    if (subjId.includes('sci') || subjName.includes('science')) {
      return {
        available: true,
        type: 'interactive-studio',
        title: 'Class 6 Science Materials Worksheet',
        url: '/science-class6-ch6-materials-around-us-worksheet.html',
        badgeLabel: 'Worksheet Available'
      };
    }
  }

  // Class 7 Science & SST & English
  if (classNum === 7) {
    if (subjId.includes('sci') || subjName.includes('science') || subjName.includes('curiosity')) {
      return {
        available: true,
        type: 'interleaved-workbook',
        title: 'Class 7 Science Ch 10 32p Interleaved Workbook',
        url: '/class7_science_ch10_workbook.pdf',
        badgeLabel: 'Worksheet Available'
      };
    }
    if (subjId.includes('soc') || subjName.includes('social') || subjName.includes('exploring')) {
      return {
        available: true,
        type: 'laser-worksheet',
        title: 'Class 7 SST Part-2 Ch 2 Laser Print Worksheet',
        url: '/class7_sst_part2_ch2_laser_worksheet_hindi.pdf',
        badgeLabel: 'Worksheet Available'
      };
    }
    if (subjId.includes('eng') || subjName.includes('poorvi') || subjName.includes('english')) {
      return {
        available: true,
        type: 'interactive-studio',
        title: 'Class 7 Poorvi Unit 1 Interactive Worksheet',
        url: '/english-class7-poorvi-unit1-learning-together-mcq.html',
        badgeLabel: 'Worksheet Available'
      };
    }
  }

  // Class 9 Mathematics & Science
  if (classNum === 9) {
    if (subjId.includes('math') || subjName.includes('math') || subjName.includes('ganita')) {
      return {
        available: true,
        type: 'interleaved-workbook',
        title: 'Class 9 Maths Ch 13 Complete A4 Workbook (Two Variables, One Line)',
        url: 'https://drive.google.com/file/d/1ml8eXZwbURVHwDEFx3sNe6CEve6sdKiu/view',
        badgeLabel: 'Worksheet Available'
      };
    }
    if (subjId.includes('sci') || subjName.includes('science')) {
      return {
        available: true,
        type: 'laser-worksheet',
        title: 'Class 9 Science Conservation of Mass Worksheet',
        url: '/Class_9_Science_Law_of_Conservation_of_Mass_Worksheet.pdf',
        badgeLabel: 'Worksheet Available'
      };
    }
  }

  // Class 11 Economics & History (Accountancy worksheets are matched per-chapter below)
  if (classNum === 11) {
    if (subjId.includes('eco') || subjName.includes('economic') || subjName.includes('statistic')) {
      return {
        available: true,
        type: 'exam-paper',
        title: 'Class 11 Economics Printable Question Paper',
        url: '/class11-economics-ch1-ch2-printable-question-paper.html',
        badgeLabel: 'Worksheet Available'
      };
    }
    if (subjId.includes('hist') || subjName.includes('history')) {
      return {
        available: true,
        type: 'interactive-studio',
        title: 'Class 11 History Ch 1 Pages 11-12 Worksheet',
        url: '/history-class11-ch1-writing-and-city-life-pages11-12-worksheet.html',
        badgeLabel: 'Worksheet Available'
      };
    }
  }

  // Class 12 History & Chemistry & Physics
  if (classNum === 12) {
    if (subjId.includes('hist') || subjName.includes('history')) {
      return {
        available: true,
        type: 'interleaved-workbook',
        title: 'Class 12 History Ch 1 62p Complete Pure Hindi Workbook',
        url: '/class12_history_ch1_part4_workbook.pdf',
        badgeLabel: 'Worksheet Available'
      };
    }
    if (subjId.includes('chem') || subjName.includes('chemistry')) {
      return {
        available: true,
        type: 'exam-paper',
        title: 'Class 12 Chemistry Haloalkanes Test Paper',
        url: '/class12-chemistry-ch1-haloalkanes-board-test-paper.html',
        badgeLabel: 'Worksheet Available'
      };
    }
    if (subjId.includes('physic') || subjName.includes('physics')) {
      return {
        available: true,
        type: 'interactive-studio',
        title: 'Class 12 Physics Derivations Studio',
        url: '/physics-class12-ch1-all-derivations-studio.html?class=12&subject=c12-physics&book=part-1',
        badgeLabel: 'Worksheet Available'
      };
    }
  }

  // If any individual chapter has a worksheet inside this subject
  if (subject.chapters && subject.chapters.some(ch => checkChapterWorksheetAvailability(ch).available)) {
    return {
      available: true,
      badgeLabel: 'Worksheet Available'
    };
  }

  return {
    available: false,
    badgeLabel: 'Coming Soon'
  };
}

/**
 * Checks if a specific chapter has an in-situ worksheet / workbook.
 */
export function checkChapterWorksheetAvailability(chapter: Chapter): WorksheetStatus {
  const id = (chapter.id || '').toLowerCase();
  const num = chapter.chapterNumber;
  const title = (chapter.title || '').toLowerCase();

  // Class 10 Science Chapter 1
  if (id === 'c10-s-ch1' || (num === 1 && (id.includes('c10-s') || id.includes('jesc101') || title.includes('chemical reactions')))) {
    return {
      available: true,
      type: 'interleaved-workbook',
      title: 'Class 10 Science Ch 1 Master Interleaved Workbook',
      url: '/class-10/science/class10_science_ch01_workbook.pdf',
      badgeLabel: 'Workbook Available'
    };
  }

  // Class 10 Vigyan Chapter 1
  if (id === 'c10-v-ch1' || (num === 1 && (id.includes('c10-v') || id.includes('jhsc101') || title.includes('रासायनिक अभिक्रियाएं')))) {
    return {
      available: true,
      type: 'interleaved-workbook',
      title: 'Class 10 Vigyan Ch 1 Master Interleaved Workbook',
      url: '/class-10/vigyan/class10_vigyan_ch01_workbook.pdf',
      badgeLabel: 'Workbook Available'
    };
  }

  // Class 4 English (Santoor) Ch 8: The Lagori Champions
  if (id === 'c4-e-ch8' || (num === 8 && (id.includes('c4-e') || id.includes('desa108') || title.includes('lagori')))) {
    return {
      available: true,
      type: 'interleaved-workbook',
      title: 'Class 4 English Ch 8 The Lagori Champions 32p Workbook',
      url: '/class-4/english/class04_english_ch08_workbook.pdf',
      badgeLabel: 'Workbook Available'
    };
  }

  // Class 5 Maths Chapter 12: Racing Seconds (दौड़ते सेकंड)
  if (id === 'c5-m-ch12' || (num === 12 && (id.includes('c5-m') || id.includes('eemm112') || title.includes('racing seconds') || title.includes('दौड़ते सेकंड')))) {
    return {
      available: true,
      type: 'interleaved-workbook',
      title: 'Class 5 Maths Ch 12 Racing Seconds Master Workbook',
      url: '/class-5/maths/class05_maths_ch12_workbook.pdf',
      badgeLabel: 'Workbook Available'
    };
  }

  // Class 7 Vigyan (Hindi Science) Ch 9: जंतुओं में जीवन प्रक्रियाएँ
  if (id === 'c7-vig-ch9' || (num === 9 && (id.includes('c7-vig') || id.includes('ghcu1') || title.includes('जंतुओं में जीवन')))) {
    return {
      available: true,
      type: 'interleaved-workbook',
      title: 'Class 7 Vigyan Ch 9 (जंतुओं में जैव प्रक्रम) 32p Workbook',
      url: '/class-7/vigyan/class07_vigyan_ch09_workbook.pdf',
      badgeLabel: 'Workbook Available'
    };
  }

  // Class 7 Maths Part II Chapter 2: Operations with Integers (पूर्णांकों पर संक्रियाएँ)
  if (id === 'c7-m2-ch2' || (num === 2 && (id.includes('c7-m2') || id.includes('gegp202') || title.includes('operations with integers') || title.includes('पूर्णांकों पर संक्रियाएँ')))) {
    return {
      available: true,
      type: 'interleaved-workbook',
      title: 'Class 7 Maths Part II Ch 2 Operations with Integers Master Workbook',
      url: '/class-7/maths/class07_maths2_ch02_workbook.pdf',
      badgeLabel: 'Workbook Available'
    };
  }

  if (id === 'c9-m2-ch13' || id.includes('iemh205') || (num === 13 && (title.includes('two variables') || title.includes('दो चर')))) {
    return {
      available: true,
      type: 'interleaved-workbook',
      title: 'Class 9 Maths Ch 13 Complete A4 Workbook (All 38p Solved + 5 Qs Each)',
      url: 'https://drive.google.com/file/d/1ml8eXZwbURVHwDEFx3sNe6CEve6sdKiu/view',
      badgeLabel: 'Worksheet Available'
    };
  }

  if (id === 'c12-hist-ch10' || id === 'c12-hist-hi-ch10' || id.includes('lhhs302') || id.includes('lehs302') || (num === 10 && (title.includes('rebels') || title.includes('1857') || title.includes('विद्रोही और राज')))) {
    return {
      available: true,
      type: 'interleaved-workbook',
      title: 'Class 12 History Ch 10 (1857 Revolt) Spiral Workbook',
      url: 'https://drive.google.com/file/d/1VjjvLVltgbmV-WD3MQ7jzO6S3H9tx0k3/view',
      badgeLabel: 'Worksheet Available'
    };
  }

  if (id === 'c12-hist-ch9' || id === 'c12-hist-hi-ch9' || id.includes('lehs301') || id.includes('lhhs301') || (num === 9 && (title.includes('colonialism') || title.includes('उपनिवेशवाद')))) {
    return {
      available: true,
      type: 'interleaved-workbook',
      title: '62-Page In-Situ Interleaved Workbook',
      url: '/class12_history_ch1_part4_workbook.pdf',
      badgeLabel: 'Worksheet Available'
    };
  }

  if (id === 'c11-acc-ch1' || id.includes('keac101') || (num === 1 && title.includes('introduction to accounting'))) {
    return {
      available: true,
      type: 'interleaved-workbook',
      title: 'Class 11 Accountancy Ch 1 Spiral Workbook (Cover + P.1–8)',
      url: 'https://drive.google.com/file/d/1q7rd6auDuS9Tdxwa6bqvntCo_u3mcjj4/view',
      badgeLabel: 'Worksheet Available'
    };
  }

  if (id === 'c11-acc-ch2' || id.includes('keac102') || (num === 2 && title.includes('theory base of accounting'))) {
    return {
      available: true,
      type: 'interleaved-workbook',
      title: 'Class 11 Accountancy Ch 2 Spiral Workbook (Cover + P.1–8)',
      url: 'https://drive.google.com/file/d/1SyUyQv0eQwbwo3IMYVPn-0E4oWeOwC9-/view',
      badgeLabel: 'Worksheet Available'
    };
  }

  if (id === 'c11-acc-ch17-tsg' || (num === 17 && title.includes('rectification'))) {
    return {
      available: true,
      type: 'interleaved-workbook',
      title: '24-Page Practical Workbook (One-Sided Q1-Q5)',
      url: '/class-11/accountancy/class11_accountancy_ch17_workbook.pdf',
      badgeLabel: 'Worksheet Available'
    };
  }

  if (id === 'c7-sci-ch10' || id.includes('gecu110') || (num === 10 && (title.includes('plant') || title.includes('पादप')))) {
    return {
      available: true,
      type: 'interleaved-workbook',
      title: '32-Page In-Situ Interleaved Workbook',
      url: '/class7_science_ch10_workbook.pdf',
      badgeLabel: 'Worksheet Available'
    };
  }

  if (id === 'c1-eng-ch1' || id.includes('aemr101') || (num === 1 && title.includes('two little hands'))) {
    return {
      available: true,
      type: 'interleaved-workbook',
      title: 'Class 1 English 28p Interleaved Workbook',
      url: '/worksheets/class-01/worksheet_aemr101.pdf',
      badgeLabel: 'Worksheet Available'
    };
  }

  if (id === 'c1-eng-ch2' || id.includes('aemr102') || (num === 2 && title.includes('greetings'))) {
    return {
      available: true,
      type: 'interleaved-workbook',
      title: 'Class 1 English 64p Interleaved Workbook',
      url: '/worksheets/class-01/worksheet_aemr102.pdf',
      badgeLabel: 'Worksheet Available'
    };
  }

  if (id === 'c2-m-ch11' || id.includes('bejm111') || (num === 11 && title.includes('data handling'))) {
    return {
      available: true,
      type: 'interleaved-workbook',
      title: 'Class 2 Maths 32p Interleaved Workbook',
      url: '/worksheets/class-02/worksheet_bejm111.pdf',
      badgeLabel: 'Worksheet Available'
    };
  }

  return {
    available: false,
    badgeLabel: 'Coming Soon'
  };
}