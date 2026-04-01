import type { PodcastEpisode } from '../types'

export const mockPodcasts: PodcastEpisode[] = [
  {
    id: 'pod1',
    title: 'ENTER Podcast #1: Ako micro:bity zmenili naše hodiny informatiky',
    description: 'Rozhovor s učiteľom Radovanom Zajícom zo ZŠ Kukučínova vo Vranove nad Topľou o jeho skúsenostiach s micro:bitmi v triede.',
    audioUrl: '#',
    duration: '32 min',
    publishedAt: '2025-10-01',
    coverImageUrl: '',
    tags: ['micro:bit', 'rozhovor', 'skúsenosti'],
  },
  {
    id: 'pod2',
    title: 'ENTER Podcast #2: Wearables a nositeľná elektronika vo výučbe',
    description: 'Nika Kvassayová vysvetľuje, ako zaradiť wearables projekty do výučby — od jednoduchých LED náramkov po interaktívne oblečenie.',
    audioUrl: '#',
    duration: '28 min',
    publishedAt: '2025-11-01',
    coverImageUrl: '',
    tags: ['wearables', 'micro:bit', 'projekty'],
  },
  {
    id: 'pod3',
    title: 'ENTER Podcast #3: 3D tlač a micro:bit — kombinácia, ktorá baví žiakov',
    description: 'Ako prepojiť 3D tlač s micro:bitom? Tipy na projekty pre MICRO:BIT 3D CUP a bežné hodiny informatiky.',
    audioUrl: '#',
    duration: '41 min',
    publishedAt: '2025-12-01',
    coverImageUrl: '',
    tags: ['3D tlač', 'micro:bit', 'MICRO:BIT 3D CUP'],
  },
  {
    id: 'pod4',
    title: 'ENTER Podcast #4: AI v triede — Smart AI Lens Kit v praxi',
    description: 'Praktické skúsenosti s AI Lens Kitom pre micro:bit — rozpoznávanie objektov, farieb a tvárí na hodinách informatiky.',
    audioUrl: '#',
    duration: '35 min',
    publishedAt: '2026-01-15',
    coverImageUrl: '',
    tags: ['AI', 'micro:bit', 'Smart AI Lens'],
  },
]
