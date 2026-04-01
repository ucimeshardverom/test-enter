import type { EducationalProgram } from '../types'

export const mockPrograms: EducationalProgram[] = [
  {
    id: 'p1',
    name: 'ENTER: Digitálne vzdelávanie',
    slug: 'enter',
    description:
      'V programe ENTER sa učitelia spolu s deťmi učia programovať pomocou micro:bitov — najjednoduchších programovateľných teliesok na trhu, vhodných aj pre úplných začiatočníkov. Môžu s nimi vytvárať zaujímavé projekty — od alarmu na detskú izbu až po herné konzoly či autonómne mestečká.',
    coverImageUrl: 'https://enter.study/wp-content/uploads/2023/05/enter.study-domov-microbit-hero-1.png',
    color: '#00a651',
    years: [
      {
        id: 'py1',
        programId: 'p1',
        label: '2025/2026',
        startDate: '2025-09-01',
        endDate: '2026-06-30',
        questIds: ['q1', 'q2', 'q3', 'sq1', 'sq2', 'sq3'],
        isActive: true,
      },
      {
        id: 'py0',
        programId: 'p1',
        label: '2024/2025',
        startDate: '2024-09-01',
        endDate: '2025-06-30',
        questIds: [],
        isActive: false,
      },
    ],
  },
]
