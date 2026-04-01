import type { ResearchForm } from '../types'

export const mockResearchForms: ResearchForm[] = [
  {
    id: 'r1',
    title: 'Vstupný dotazník — Informatika pre každého 2025/2026',
    description: 'Krátky dotazník o vašich skúsenostiach s výučbou informatiky. Pomôže nám nastaviť program podľa vašich potrieb.',
    fields: [
      { id: 'r1f1', label: 'Koľko rokov učíte informatiku?', type: 'select', options: ['Menej ako 1 rok', '1–3 roky', '3–5 rokov', '5–10 rokov', 'Viac ako 10 rokov'], required: true },
      { id: 'r1f2', label: 'Ktoré témy vám robia najväčšie problémy?', type: 'checkbox', options: ['Programovanie', 'Algoritmické myslenie', 'Bezpečnosť na internete', 'Hardware', 'Databázy', 'AI a strojové učenie'], required: true },
      { id: 'r1f3', label: 'Aké vybavenie máte k dispozícii?', type: 'checkbox', options: ['Počítačová učebňa', 'Tablety', 'Roboty', 'micro:bity', 'Interaktívna tabuľa', 'Nič z uvedeného'], required: true },
      { id: 'r1f4', label: 'Čo od programu očakávate?', type: 'textarea', required: false },
    ],
    deadline: '2025-10-31',
    programYearId: 'py1',
    status: 'closed',
  },
  {
    id: 'r2',
    title: 'Záverečný dotazník — Informatika pre každého 2025/2026',
    description: 'Záverečné hodnotenie programu. Vaša spätná väzba je pre nás kľúčová.',
    fields: [
      { id: 'r2f1', label: 'Ako hodnotíte program celkovo?', type: 'radio', options: ['Výborný', 'Dobrý', 'Priemerný', 'Podpriemerný', 'Zlý'], required: true },
      { id: 'r2f2', label: 'Ktoré aktivity boli pre vás najužitočnejšie?', type: 'checkbox', options: ['Kurzy', 'Webináre', 'Projekty', 'Súťaže', 'Granty'], required: true },
      { id: 'r2f3', label: 'Zmenili ste niečo vo svojej výučbe vďaka programu?', type: 'radio', options: ['Áno, výrazne', 'Áno, čiastočne', 'Nie'], required: true },
      { id: 'r2f4', label: 'Čo by ste zlepšili?', type: 'textarea', required: false },
      { id: 'r2f5', label: 'Odporučili by ste program kolegom?', type: 'radio', options: ['Určite áno', 'Skôr áno', 'Skôr nie', 'Určite nie'], required: true },
    ],
    deadline: '2026-06-30',
    programYearId: 'py1',
    status: 'open',
  },
]
