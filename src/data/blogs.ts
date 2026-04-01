import type { BlogPost } from '../types'

export const mockBlogs: BlogPost[] = [
  {
    id: 'bl1',
    title: 'Lucia Kristofičová: Učiteľ sa z role nositeľa informácie stáva mentorom',
    excerpt: 'Rozhovor s lektorkou programu ENTER o tom, ako micro:bity menia dynamiku hodín informatiky a rolu učiteľa v triede.',
    content: `# Učiteľ ako mentor v aktívnom učení sa

Lucia Kristofičová je učiteľka a lektorka programu ENTER. V rozhovore opisuje, ako sa po zavedení micro:bitov zmenila jej rola na hodinách.

## Od prednášania k mentoringu

Keď žiaci pracujú s micro:bitmi, učiteľ sa stáva sprievodcom. Žiaci objavujú riešenia sami a učiteľ im pomáha, keď sa zaseknú.

## Čo funguje v praxi

1. Projekty v dvojiciach — žiaci sa navzájom učia
2. Postupné zvyšovanie náročnosti — od LED displeja po senzory
3. Prepojenie s inými predmetmi — fyzika, matematika, výtvarná`,
    authorName: 'Erudo',
    coverImageUrl: 'https://erudo.sk/media/courses/BBC-microbit-zaklady-thumbnail_dv0tgSi.png',
    publishedAt: '2025-09-04',
    tags: ['ENTER', 'micro:bit', 'rozhovor'],
    readTimeMinutes: 5,
  },
  {
    id: 'bl2',
    title: 'Novinky v Microsoft MakeCode aj v tomto školskom roku',
    excerpt: 'Prehľad najdôležitejších noviniek v prostredí MakeCode — nové bloky, rozšírenia a vylepšenia pre prácu s micro:bitom.',
    content: `# Novinky v MakeCode 2025/2026

Microsoft MakeCode sa neustále vyvíja. Tu sú najdôležitejšie novinky pre tento školský rok.

## Nové rozšírenia

- Data logging — zaznamenávanie dát zo senzorov priamo na micro:bit
- Bluetooth vylepšenia — jednoduchšie párovanie
- Nové blokové kategórie pre začiatočníkov

## Vylepšené simulovanie

Simulátor v MakeCode teraz podporuje viac senzorov a presnejšie zobrazenie LED displeja.`,
    authorName: 'Nika Kvassayová',
    coverImageUrl: 'https://erudo.sk/media/courses/BBC-microbit-zaklady-thumbnail_dv0tgSi.png',
    publishedAt: '2025-10-08',
    tags: ['micro:bit', 'MakeCode', 'novinky'],
    readTimeMinutes: 4,
  },
  {
    id: 'bl3',
    title: 'Využitie BBC micro:bitov na vyučovaní biológie',
    excerpt: 'Micro:bit nie je len pre hodiny informatiky. Pozrite sa, ako ho využiť na biológii — meranie teploty, svetla a vlhkosti v prírode.',
    content: `# Micro:bit na biológii

BBC micro:bit je skvelý nástroj aj mimo hodín informatiky. Na biológii ho využijete pri terénnom výskume.

## Praktické aktivity

- Meranie teploty v rôznych prostrediach (tieň vs. slnko)
- Monitorovanie svetelných podmienok pre rastliny
- Zvuková mapa — meranie hlučnosti v okolí školy

## Výhody medzipredmetového prístupu

Žiaci vidia praktické využitie programovania a zároveň sa učia prírodovedu.`,
    authorName: 'Erudo',
    coverImageUrl: 'https://erudo.sk/media/courses/BBC-microbit-zaklady-thumbnail_dv0tgSi.png',
    publishedAt: '2025-11-02',
    tags: ['micro:bit', 'biológia', 'medzipredmetové'],
    readTimeMinutes: 5,
  },
  {
    id: 'bl4',
    title: 'Prečo a ako používať design thinking v škole',
    excerpt: 'Design thinking nie je len pre dizajnérov. Metodológia, ktorá učí žiakov empatii, kreativite a riešeniu problémov.',
    content: `# Design Thinking v škole

Design thinking je iteratívny proces riešenia problémov, ktorý sa dá výborne prepojiť s projektovým vyučovaním.

## 5 fáz design thinkingu

1. **Empatia** — pochopte problém z pohľadu používateľa
2. **Definícia** — jasne pomenujteprojblém
3. **Ideácia** — generujte čo najviac nápadov
4. **Prototypovanie** — vytvorte rýchly model riešenia (tu pomôže micro:bit!)
5. **Testovanie** — overte riešenie a iterujte

## Prepojenie s ENTER

V programe ENTER žiaci riešia reálne problémy pomocou micro:bitov — design thinking im dá štruktúru.`,
    authorName: 'Eva Gáliková',
    coverImageUrl: 'https://erudo.sk/media/courses/BBC-microbit-zaklady-thumbnail_dv0tgSi.png',
    publishedAt: '2026-01-13',
    tags: ['design thinking', 'PBL', 'metodika'],
    readTimeMinutes: 6,
  },
  {
    id: 'bl5',
    title: 'Micro:bity a dejepis — nezvyčajné prepojenie, ktoré funguje',
    excerpt: 'Ako sme s micro:bitmi oživili hodiny dejepisu — od morseovky po šifrovanie správ ako v 2. svetovej vojne.',
    content: `# Micro:bit na hodine dejepisu

Prepojenie technológií s dejepisom znie nezvyčajne, ale funguje výborne.

## Projekt: Morseova abeceda

Žiaci naprogramovali micro:bit na vysielanie a prijímanie Morseovej abecedy — presne ako telegrafisti v minulosti.

## Šifrovanie správ

Pomocou jednoduchého Caesarovho šifrovania žiaci pochopili, ako fungovala vojenská komunikácia.`,
    authorName: 'Eva Gáliková',
    coverImageUrl: 'https://erudo.sk/media/courses/BBC-microbit-zaklady-thumbnail_dv0tgSi.png',
    publishedAt: '2026-02-02',
    tags: ['micro:bit', 'dejepis', 'medzipredmetové'],
    readTimeMinutes: 4,
  },
]
