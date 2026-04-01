import type { ResearchForm } from '../types'

export const mockResearchForms: ResearchForm[] = [
  {
    id: 'r1',
    title: 'Vstupný dotazník — Program ENTER 2025/2026',
    description: 'Krátky dotazník o vašich skúsenostiach s výučbou informatiky a micro:bitmi. Pomôže nám nastaviť program podľa vašich potrieb.',
    fields: [
      { id: 'r1f1', label: 'Koľko rokov učíte informatiku?', type: 'select', options: ['Menej ako 1 rok', '1–3 roky', '3–5 rokov', '5–10 rokov', 'Viac ako 10 rokov'], required: true },
      { id: 'r1f2', label: 'Máte skúsenosti s BBC micro:bitom?', type: 'radio', options: ['Áno, používam ho pravidelne', 'Skúšal/a som ho', 'Nie, ešte som ho nepoužil/a'], required: true },
      { id: 'r1f3', label: 'Aké vybavenie máte k dispozícii?', type: 'checkbox', options: ['Počítačová učebňa', 'Tablety', 'Micro:bity', '3D tlačiareň', 'Robotické sady', 'Nič z uvedeného'], required: true },
      { id: 'r1f4', label: 'Čo od programu ENTER očakávate?', type: 'textarea', required: false },
    ],
    deadline: '2025-10-31',
    programYearId: 'py1',
    status: 'closed',
  },
  {
    id: 'r2',
    title: 'Záverečný dotazník — Program ENTER 2025/2026',
    description: 'Záverečné hodnotenie programu ENTER. Vaša spätná väzba je pre nás kľúčová pri plánovaní ďalšieho ročníka.',
    fields: [
      { id: 'r2f1', label: 'Ako hodnotíte program ENTER celkovo?', type: 'radio', options: ['Výborný', 'Dobrý', 'Priemerný', 'Podpriemerný', 'Zlý'], required: true },
      { id: 'r2f2', label: 'Ktoré aktivity boli pre vás najužitočnejšie?', type: 'checkbox', options: ['Kurzy (micro:bit, wearables, AI)', 'Webináre', 'Projekty a inšpirácie', 'Súťaže (3D CUP, Programiáda)', 'Granty (micro:bit sady)'], required: true },
      { id: 'r2f3', label: 'Začali ste vďaka programu ENTER používať micro:bity vo výučbe?', type: 'radio', options: ['Áno, pravidelne', 'Áno, občas', 'Nie'], required: true },
      { id: 'r2f4', label: 'Čo by ste zlepšili?', type: 'textarea', required: false },
      { id: 'r2f5', label: 'Odporučili by ste program kolegom?', type: 'radio', options: ['Určite áno', 'Skôr áno', 'Skôr nie', 'Určite nie'], required: true },
    ],
    deadline: '2026-06-30',
    programYearId: 'py1',
    status: 'open',
  },
]
