import type { EducationalProgram } from '../types'

export const mockPrograms: EducationalProgram[] = [
  {
    id: 'p1',
    name: 'Informatika pre každého',
    slug: 'informatika-pre-kazdeho',
    description: 'Komplexný program zameraný na rozvoj digitálnych kompetencií učiteľov a žiakov. Zahŕňa kurzy programovania, webináre o digitálnej gramotnosti a súťaže v informatike.',
    coverImageUrl: '',
    color: '#2563eb',
    years: [
      {
        id: 'py1',
        programId: 'p1',
        label: '2025/2026',
        startDate: '2025-09-01',
        endDate: '2026-06-30',
        questIds: ['q1', 'q2', 'q3'],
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
  {
    id: 'p2',
    name: 'STEM v praxi',
    slug: 'stem-v-praxi',
    description: 'Program prepájajúci vedu, technológie, inžinierstvo a matematiku s reálnym svetom. Projekty, experimenty a medzipredmetové aktivity pre učiteľov prírodovedných predmetov.',
    coverImageUrl: '',
    color: '#16a34a',
    years: [
      {
        id: 'py2',
        programId: 'p2',
        label: '2025/2026',
        startDate: '2025-09-01',
        endDate: '2026-06-30',
        questIds: [],
        isActive: true,
      },
    ],
  },
  {
    id: 'p3',
    name: 'Kritické myslenie',
    slug: 'kriticke-myslenie',
    description: 'Rozvoj kritického myslenia a mediálnej gramotnosti na školách. Učitelia sa naučia, ako viesť žiakov k overovaniu informácií a argumentácii.',
    coverImageUrl: '',
    color: '#9333ea',
    years: [
      {
        id: 'py3',
        programId: 'p3',
        label: '2025/2026',
        startDate: '2025-09-01',
        endDate: '2026-06-30',
        questIds: [],
        isActive: true,
      },
    ],
  },
  {
    id: 'p4',
    name: 'Zelená škola',
    slug: 'zelena-skola',
    description: 'Environmentálna výchova a udržateľnosť v škole. Program podporuje učiteľov v zavádzaní ekologických projektov a výučby o zmene klímy.',
    coverImageUrl: '',
    color: '#059669',
    years: [
      {
        id: 'py4',
        programId: 'p4',
        label: '2025/2026',
        startDate: '2025-09-01',
        endDate: '2026-06-30',
        questIds: [],
        isActive: true,
      },
    ],
  },
]
