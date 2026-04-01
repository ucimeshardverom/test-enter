import type { BlogPost } from '../types'

export const mockBlogs: BlogPost[] = [
  {
    id: 'bl1',
    title: 'Ako sme zaviedli programovanie na 1. stupni — skúsenosti z praxe',
    excerpt: 'Učiteľka Zuzana Bieliková opisuje svoj ročný experiment s výučbou programovania pre najmenších žiakov.',
    content: `# Ako sme zaviedli programovanie na 1. stupni

Keď som pred rokom dostala možnosť vyskúšať programovanie s prvákmi, bola som skeptická. Dnes som presvedčená, že to bolo jedno z najlepších rozhodnutí.

## Prvé kroky

Začali sme s neplugovými aktivitami — triedenie, postupnosti, jednoduché algoritmy s kartičkami. Deti to bavilo a ani si neuvedomovali, že sa učia informatiku.

## Prechod na Scratch Jr

Po dvoch mesiacoch sme prešli na Scratch Jr na tabletoch. Deti vytvorili jednoduché animácie a boli nadšené z toho, že "počítač robí to, čo mu povedia."

## Čo som sa naučila

1. Menej je viac — krátke aktivity (15 min) fungujú najlepšie
2. Spolupráca v pároch je efektívnejšia ako individuálna práca
3. Chyby sú najlepší učiteľ — debugging je prirodzená súčasť procesu`,
    authorName: 'Mgr. Zuzana Bieliková',
    coverImageUrl: '',
    publishedAt: '2025-11-10',
    tags: ['programovanie', '1. stupeň', 'skúsenosti'],
    readTimeMinutes: 5,
  },
  {
    id: 'bl2',
    title: '5 nástrojov pre výučbu informatiky, o ktorých ste možno nepočuli',
    excerpt: 'Prehľad menej známych, ale veľmi užitočných nástrojov pre učiteľov informatiky.',
    content: `# 5 nástrojov pre výučbu informatiky

## 1. Flowgorithm
Vizuálny nástroj na tvorbu vývojových diagramov, ktoré sa dajú priamo spustiť.

## 2. Tinkercad Circuits
Online simulátor elektronických obvodov — žiaci nepotrebujú fyzické súčiastky.

## 3. Replit
Online IDE, kde žiaci programujú priamo v prehliadači bez inštalácie.

## 4. CS Unplugged
Aktivity na výučbu informatiky bez počítača — ideálne na začiatok hodiny.

## 5. Blockly Games
Séria hier od Google, ktoré učia programátorské koncepty postupne.`,
    authorName: 'Ing. Tomáš Kravčík',
    coverImageUrl: '',
    publishedAt: '2025-12-05',
    tags: ['nástroje', 'informatika', 'prehľad'],
    readTimeMinutes: 4,
  },
  {
    id: 'bl3',
    title: 'Prečo by mala každá škola učiť o umelej inteligencii',
    excerpt: 'AI mení svet práce aj vzdelávanie. Ako pripraviť žiakov na budúcnosť, v ktorej budú s AI spolupracovať?',
    content: `# Prečo učiť o AI

Umelá inteligencia nie je budúcnosť — je to prítomnosť. Naši žiaci budú pracovať s AI nástrojmi každý deň.

## Čo by mali žiaci vedieť

- Ako AI funguje (základné princípy)
- Čo AI dokáže a čo nie
- Etické otázky — zaujatosť, súkromie, autorské práva
- Ako efektívne spolupracovať s AI

## Ako začať

Nemusíte byť expert na strojové učenie. Začnite jednoduchými aktivitami — napríklad porovnaním výsledkov vyhľadávania a AI chatbota.`,
    authorName: 'doc. RNDr. Karol Samuelčík, PhD.',
    coverImageUrl: '',
    publishedAt: '2026-01-15',
    tags: ['AI', 'budúcnosť', 'vzdelávanie'],
    readTimeMinutes: 6,
  },
  {
    id: 'bl4',
    title: 'Gamifikácia — módny trend alebo efektívna metóda?',
    excerpt: 'Výskum ukazuje, že gamifikácia funguje, ale len ak je dobre navrhnutá. Ako na to?',
    content: `# Gamifikácia vo vzdelávaní

## Čo funguje
- Body a odznaky za konkrétne úspechy
- Postupné zvyšovanie náročnosti
- Spolupráca v tímoch

## Čo nefunguje
- Bodovanie za účasť bez pridanej hodnoty
- Príliš veľa odznakov (inflačný efekt)
- Porovnávanie žiakov navzájom

## Záver
Gamifikácia je nástroj, nie cieľ. Používajte ju cielene a vždy s ohľadom na vzdelávací cieľ.`,
    authorName: 'Mgr. Andrea Kušnírová',
    coverImageUrl: '',
    publishedAt: '2026-02-20',
    tags: ['gamifikácia', 'metodika', 'výskum'],
    readTimeMinutes: 4,
  },
]
