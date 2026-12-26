import type { BoardId } from '../types/exam';

export interface BoardDefinition {
  id: BoardId;
  name: string;
  fullName: string;
  hindiName: string;
  description: string;
  defaultExams: string[];
}

export const BOARD_DEFINITIONS: Record<BoardId, BoardDefinition> = {
  RSSB: {
    id: 'RSSB',
    name: 'RSSB',
    fullName: 'Rajasthan Staff Selection Board',
    hindiName: 'राजस्थान कर्मचारी चयन बोर्ड',
    description:
      'State-level recruitment papers including CET, Patwari, VDO, Junior Accountant, LDC, Animal Attendant, and REET Mains.',
    defaultExams: [
      'CET Graduation Level',
      'CET Senior Secondary (12th)',
      'Patwari',
      'VDO',
      'Junior Accountant',
      'LDC',
      'Animal Attendant (Pashu Parichar)',
      'Supervisor',
      'REET Mains',
    ],
  },
  RPSC: {
    id: 'RPSC',
    name: 'RPSC',
    fullName: 'Rajasthan Public Service Commission',
    hindiName: 'राजस्थान लोक सेवा आयोग',
    description:
      'Gazetted & state service papers including RAS Pre, School Lecturer (1st Grade), Senior Teacher (2nd Grade), SI, EO/RO, and JLO.',
    defaultExams: [
      'RAS Pre',
      'School Lecturer (1st Grade)',
      'Senior Teacher (2nd Grade)',
      'Sub Inspector (SI)',
      'EO/RO',
      'Junior Legal Officer (JLO)',
    ],
  },
};

export const OPTION_E_DEFAULT_LABEL = 'अनुत्तरित प्रश्न / Question Not Attempted';

export const OPTION_LETTERS = ['A', 'B', 'C', 'D', 'E'] as const;

export const NEGATIVE_PRESETS = [
  { label: '1/3 (0.33)', value: 0.33 },
  { label: '1/4 (0.25)', value: 0.25 },
  { label: '1/2 (0.50)', value: 0.5 },
  { label: '2/3 (0.66)', value: 0.66 },
] as const;
