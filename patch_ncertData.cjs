const fs = require('fs');

let code = fs.readFileSync('c:/Users/Manoj/nextsemorg/ncert.nextsem.online/src/data/ncertData.ts', 'utf8');

const tsgChapter = `          },
          {
            id: 'c11-acc-ch17-tsg',
            chapterNumber: 17,
            title: 'Rectification of Errors (TS Grewal 2026 Edition)',
            nepHighlights: 'TS Grewal Master Edition: Types of Errors, Suspense Account, Rectification entries before/after Trial Balance, and next financial year (P&L Adjustment A/c).',
            summaryTextbook: 'TS Grewal 2026 Edition Chapter 17 comprehensive study covering Error Classification (Omission, Commission, Principle, Compensating), Rectification without Suspense Account, Preparation of Suspense Account, Two-Sided Errors, Next Year P&L Adjustment, and Statement of Corrected Net Profit.',
            officialPdfUrl: '/pdf/Class 11/11th Financial Accounting-I/TS Grewal 2026 edition/ch-17 Rectification of errors.pdf',
            officialBookCode: 'tsg11',
            exerciseSolutions: [
              {
                id: 'c11-acc-ch17-q1',
                questionNo: 'TS Grewal Illustration 1',
                questionText: 'Pass Rectification Entries for the following errors identified before preparing Trial Balance:\\n(i) Purchases Book was overcast by Rs. 1,000.\\n(ii) Sales Book was undercast by Rs. 2,000.\\n(iii) Return Inwards Book was overcast by Rs. 500.\\n(iv) Return Outwards Book was undercast by Rs. 800.',
                difficulty: 'Easy',
                type: 'Exercise',
                givenData: 'One-sided casting errors before closing books of account.',
                formula: 'Before Trial Balance, single-sided errors are corrected by explanatory ledger notes without using Suspense Account.',
                stepByStepSolution: [
                  'Step 1: (i) Purchases Book overcast by Rs. 1,000 -> Purchases Account shows excess debit. Rectified by crediting Purchases A/c: By Overcasting of Purchases Book Rs. 1,000.',
                  'Step 2: (ii) Sales Book undercast by Rs. 2,000 -> Sales Account shows short credit. Rectified by crediting Sales A/c: By Undercasting of Sales Book Rs. 2,000.',
                  'Step 3: (iii) Return Inwards Book overcast by Rs. 500 -> Return Inwards shows excess debit. Rectified by crediting Return Inwards A/c: By Overcasting of Return Inwards Book Rs. 500.',
                  'Step 4: (iv) Return Outwards Book undercast by Rs. 800 -> Return Outwards shows short credit. Rectified by crediting Return Outwards A/c: By Undercasting of Return Outwards Book Rs. 800.'
                ],
                finalAnswer: 'All one-sided errors corrected directly in ledger accounts without routing through Suspense Account.',
                keyTakeaway: 'Before Trial Balance, errors affecting only one account do not require journal entries; they are rectified directly on the opposite side of that ledger account.',
                nepCompetencyNote: 'Forensic double-entry verification and pre-audit balancing.'
              },
              {
                id: 'c11-acc-ch17-q2',
                questionNo: 'TS Grewal Illustration 5 (Post-Trial Balance)',
                questionText: 'An accountant detected the following errors after preparing Trial Balance (difference was placed in Suspense Account):\\n(i) Sale of old furniture Rs. 3,500 was entered in Sales Book.\\n(ii) Rs. 1,500 received from debtor Anita was debited to her account.\\n(iii) Purchase of goods Rs. 8,000 from Rohit was omitted from books.\\nPass journal entries and prepare Suspense Account.',
                difficulty: 'Medium',
                type: 'Exercise',
                givenData: 'Errors of principle, posting to wrong side, and complete omission.',
                formula: '1. Cancel incorrect entry. 2. Post correct debit/credit. 3. Balance unequal debit/credit with Suspense Account.',
                stepByStepSolution: [
                  'Step 1: (i) Error of Principle -> Sales A/c Dr. Rs. 3,500 | To Furniture A/c Rs. 3,500 (Two-sided error, Suspense not affected).',
                  'Step 2: (ii) Anita was debited instead of credited by Rs. 1,500. Correction requires credit of Rs. 3,000: Suspense A/c Dr. Rs. 3,000 | To Anita A/c Rs. 3,000.',
                  'Step 3: (iii) Complete omission -> Purchases A/c Dr. Rs. 8,000 | To Rohit A/c Rs. 8,000 (Two-sided error).',
                  'Step 4: Suspense A/c posted with Rs. 3,000 debit to rectify Anita account discrepancy.'
                ],
                finalAnswer: 'Rectification entries successfully passed and Suspense Account balance appropriately adjusted.',
                keyTakeaway: 'Errors of principle do not affect Trial Balance; one-sided posting errors require double the amount if posted to the reverse side.',
                nepCompetencyNote: 'Trial balance diagnostics and suspense account liquidation.'
              }
            ],
            competencyQuestions: [
              {
                id: 'c11-acc-ch17-cbq1',
                questionNo: 'CBSE Competency Based Case Study',
                questionText: 'A firm closed its books for FY 2025-26 without rectifying certain errors. In the next financial year (2026-27), the auditor found:\\n(i) Wages Rs. 6,000 paid for machinery installation was charged to Wages Account.\\n(ii) Closing stock of previous year was undervalued by Rs. 10,000.\\nHow will these errors be rectified in 2026-27 so that current year operational profit is not distorted?',
                difficulty: 'Hard',
                type: 'Competency',
                givenData: 'Prior period errors identified in subsequent accounting period.',
                formula: 'For nominal accounts in subsequent year, substitute with Profit and Loss Adjustment Account to protect current year P&L.',
                stepByStepSolution: [
                  'Step 1: (i) Installation wages is capital expenditure capitalized to Machinery. Rectification in subsequent year replaces nominal Wages A/c with P&L Adjustment: Machinery A/c Dr. Rs. 6,000 | To Profit & Loss Adjustment A/c Rs. 6,000.',
                  'Step 2: (ii) Previous year closing stock undervaluation reduced previous net profit by Rs. 10,000. In current year, opening stock is also understated by Rs. 10,000. Rectification: Opening Stock / Stock A/c Dr. Rs. 10,000 | To Profit & Loss Adjustment A/c Rs. 10,000.',
                  'Step 3: Close Profit & Loss Adjustment Account by transferring its net credit balance (Rs. 16,000) to Capital Account: Profit & Loss Adjustment A/c Dr. Rs. 16,000 | To Capital A/c Rs. 16,000.'
                ],
                finalAnswer: 'Nominal accounts replaced with P&L Adjustment A/c; balance transferred to Capital Account without distorting 2026-27 Trading and P&L results.',
                keyTakeaway: 'Subsequent period rectification uses Profit & Loss Adjustment Account to prevent historical errors from distorting current year performance.',
                nepCompetencyNote: 'Financial reporting integrity, GAAP compliance, and subsequent period adjustments.'
              }
            ],
            quiz: [
              {
                id: 'q1-ch17',
                question: 'Which of the following errors will NOT cause disagreement in the Trial Balance?',
                options: ['Error of Principle', 'Wrong posting of amount to one account', 'Omission to post ledger balance into Trial Balance', 'Undercasting of Sales Day Book'],
                correctIndex: 0,
                explanation: 'Errors of Principle follow double entry on both sides with equal amounts, hence Trial Balance still tallies.'
              },
              {
                id: 'q2-ch17',
                question: 'When errors are rectified in the subsequent accounting year, nominal accounts are replaced by:',
                options: ['Suspense Account', 'Profit & Loss Adjustment Account', 'Reserve Fund Account', 'Drawings Account'],
                correctIndex: 1,
                explanation: 'To avoid distorting current year revenues and expenses, prior-period nominal items are routed through Profit & Loss Adjustment Account.'
              }
            ]
          }`;

const searchToken = "id: 'c11-acc-ch11'";
const tokenIdx = code.indexOf(searchToken);
if (tokenIdx === -1) throw new Error('Token not found');

const sub = code.substring(tokenIdx);
let crlfMatch = sub.indexOf("        ]\r\n      },");
let eol = "\r\n";
let offset = crlfMatch;
if (crlfMatch === -1) {
  let lfMatch = sub.indexOf("        ]\n      },");
  if (lfMatch === -1) throw new Error("Could not find end of chapters array");
  offset = lfMatch;
  eol = "\n";
}

const endOfChaptersIdx = tokenIdx + offset;
const updated = code.substring(0, endOfChaptersIdx) + tsgChapter + eol + code.substring(endOfChaptersIdx);
fs.writeFileSync('c:/Users/Manoj/nextsemorg/ncert.nextsem.online/src/data/ncertData.ts', updated, 'utf8');
console.log('Successfully inserted TS Grewal Ch 17 into ncertData.ts');
