import type { PodcastEpisode } from '../types'

export const mockPodcasts: PodcastEpisode[] = [
  {
    id: 'pod1',
    title: 'Učíme digitálne #1: Ako začať s informatikou',
    description: 'Prvá epizóda nášho podcastu. Rozprávame sa s učiteľkou, ktorá informatiku učí 15 rokov o tom, ako sa predmet zmenil.',
    audioUrl: '#',
    duration: '32 min',
    publishedAt: '2025-10-01',
    coverImageUrl: '',
    tags: ['informatika', 'rozhovor', 'začiatky'],
  },
  {
    id: 'pod2',
    title: 'Učíme digitálne #2: Robotika bez veľkého rozpočtu',
    description: 'Ako učiť robotiku, keď škola nemá peniaze na drahé roboty? Tipy na lacné alternatívy a DIY riešenia.',
    audioUrl: '#',
    duration: '28 min',
    publishedAt: '2025-11-01',
    coverImageUrl: '',
    tags: ['robotika', 'rozpočet', 'DIY'],
  },
  {
    id: 'pod3',
    title: 'Učíme digitálne #3: Bezpečnosť online — príbehy z praxe',
    description: 'Reálne príbehy o kyberšikane a online podvodoch, s ktorými sa stretli učitelia na slovenských školách.',
    audioUrl: '#',
    duration: '41 min',
    publishedAt: '2025-12-01',
    coverImageUrl: '',
    tags: ['bezpečnosť', 'kyberšikana', 'prax'],
  },
  {
    id: 'pod4',
    title: 'Učíme digitálne #4: AI v triede — experiment',
    description: 'Učiteľ Peter Novák opisuje, ako využíval AI asistenta na hodinách informatiky počas jedného polroka.',
    audioUrl: '#',
    duration: '35 min',
    publishedAt: '2026-01-15',
    coverImageUrl: '',
    tags: ['AI', 'experiment', 'prax'],
  },
]
