import type { Grant } from '../types'

export const mockGrants: Grant[] = [
  {
    id: 'g1',
    title: 'Mikrogrant na vybavenie IT učebne',
    description: 'Grant na nákup hardvéru, softvéru alebo robotických súprav pre výučbu informatiky. Maximálna výška 1000 €.',
    amount: 'do 1 000 €',
    deadline: '2026-03-31',
    eligibility: 'school',
    status: 'open',
    accessTier: 'school_only',
    applicationFields: [
      { id: 'g1f1', label: 'Názov školy', type: 'text', required: true },
      { id: 'g1f2', label: 'Čo plánujete zakúpiť?', type: 'textarea', required: true },
      { id: 'g1f3', label: 'Požadovaná suma (€)', type: 'number', required: true },
      { id: 'g1f4', label: 'Ako vybavenie využijete vo výučbe?', type: 'textarea', required: true },
      { id: 'g1f5', label: 'Počet žiakov, ktorí budú vybavenie používať', type: 'number', required: true },
    ],
  },
  {
    id: 'g2',
    title: 'Cestovný grant na konferenciu',
    description: 'Individuálny grant na pokrytie nákladov na účasť na medzinárodnej vzdelávacej konferencii.',
    amount: 'do 500 €',
    deadline: '2026-05-15',
    eligibility: 'individual',
    status: 'open',
    accessTier: 'all',
    applicationFields: [
      { id: 'g2f1', label: 'Meno a priezvisko', type: 'text', required: true },
      { id: 'g2f2', label: 'Názov konferencie', type: 'text', required: true },
      { id: 'g2f3', label: 'Miesto a dátum konferencie', type: 'text', required: true },
      { id: 'g2f4', label: 'Odhadované náklady (€)', type: 'number', required: true },
      { id: 'g2f5', label: 'Prečo sa chcete zúčastniť?', type: 'textarea', required: true },
    ],
  },
  {
    id: 'g3',
    title: 'Grant na inovatívny projekt',
    description: 'Podpora školských projektov, ktoré inovatívne využívajú technológie vo výučbe. Otvorené pre registrované školy.',
    amount: 'do 2 000 €',
    deadline: '2026-02-28',
    eligibility: 'school',
    status: 'closed',
    accessTier: 'school_only',
    applicationFields: [
      { id: 'g3f1', label: 'Názov projektu', type: 'text', required: true },
      { id: 'g3f2', label: 'Popis projektu', type: 'textarea', required: true },
      { id: 'g3f3', label: 'Požadovaná suma (€)', type: 'number', required: true },
      { id: 'g3f4', label: 'Časový harmonogram', type: 'textarea', required: true },
    ],
  },
]
