import type { Grant } from '../types'

export const mockGrants: Grant[] = [
  {
    id: 'g1',
    title: 'ENTER Grantová výzva — micro:bit sady pre školy',
    description: 'Získajte sadu BBC micro:bitov pre vašu školu zadarmo. Grant pokrýva micro:bit V2 sady vrátane príslušenstva pre celú triedu.',
    amount: 'sada micro:bitov (15 ks)',
    deadline: '2026-04-30',
    eligibility: 'school',
    status: 'open',
    accessTier: 'school_only',
    applicationFields: [
      { id: 'g1f1', label: 'Názov školy', type: 'text', required: true },
      { id: 'g1f2', label: 'Koľko žiakov bude micro:bity používať?', type: 'number', required: true },
      { id: 'g1f3', label: 'Aké predmety plánujete vyučovať s micro:bitmi?', type: 'textarea', required: true },
      { id: 'g1f4', label: 'Máte skúsenosti s programovaním micro:bitov?', type: 'select', options: ['Áno, už ich používame', 'Čiastočne', 'Nie, sme začiatočníci'], required: true },
      { id: 'g1f5', label: 'Ako plánujete micro:bity zaradiť do výučby?', type: 'textarea', required: true },
    ],
  },
  {
    id: 'g2',
    title: 'Cestovný grant na EduSummit 2026',
    description: 'Individuálny grant na pokrytie cestovných nákladov na konferenciu EduSummit 2026 — najväčšiu vzdelávaciu konferenciu pre učiteľov informatiky na Slovensku.',
    amount: 'do 300 €',
    deadline: '2026-05-15',
    eligibility: 'individual',
    status: 'open',
    accessTier: 'all',
    applicationFields: [
      { id: 'g2f1', label: 'Meno a priezvisko', type: 'text', required: true },
      { id: 'g2f2', label: 'Škola', type: 'text', required: true },
      { id: 'g2f3', label: 'Odhadované cestovné náklady (€)', type: 'number', required: true },
      { id: 'g2f4', label: 'Prečo sa chcete zúčastniť EduSummitu?', type: 'textarea', required: true },
    ],
  },
  {
    id: 'g3',
    title: 'Grant na rozšírenia k micro:bitom',
    description: 'Grant na nákup rozšírení a príslušenstva k micro:bitom — senzory, motorčeky, LED pásky, AI Lens Kit a ďalšie.',
    amount: 'do 500 €',
    deadline: '2026-02-28',
    eligibility: 'school',
    status: 'closed',
    accessTier: 'school_only',
    applicationFields: [
      { id: 'g3f1', label: 'Čo plánujete zakúpiť?', type: 'textarea', required: true },
      { id: 'g3f2', label: 'Na aké projekty rozšírenia využijete?', type: 'textarea', required: true },
      { id: 'g3f3', label: 'Požadovaná suma (€)', type: 'number', required: true },
    ],
  },
]
