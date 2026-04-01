import { useState } from 'react'
import { Link } from 'react-router'
import { BookOpen, Trophy, TrendingUp, Users, ArrowRight, Video, FolderOpen, Gift, Calendar, Clock, ChevronDown } from 'lucide-react'
import Button from '../../components/ui/Button'

const features = [
  { icon: BookOpen, title: 'Vzdelávajte sa', desc: 'Online kurzy práce s BBC micro:bitom — od základov MakeCode po wearables a AI.' },
  { icon: Trophy, title: 'Súťažte', desc: 'MICRO:BIT 3D CUP, ENTER Programiáda a ďalšie súťaže pre žiakov.' },
  { icon: TrendingUp, title: 'Rozvíjajte sa', desc: 'Plňte questy, získavajte odznaky a sledujte svoj postup v programe.' },
  { icon: Users, title: 'Spolupracujte', desc: 'Zdieľajte micro:bit projekty a skúsenosti s 600+ učiteľmi z celého Slovenska.' },
]

const courses = [
  { title: 'BBC micro:bit & MakeCode — Základný', duration: '6 týždňov', level: 'Začiatočník', img: 'https://erudo.sk/media/courses/BBC-microbit-zaklady-thumbnail_dv0tgSi.png' },
  { title: 'BBC micro:bit & MakeCode — Pokročilý', duration: '6 týždňov', level: 'Pokročilý', img: 'https://erudo.sk/media/courses/BBC-microbit-pokrocily-thumb_I4XWH9g.png' },
  { title: 'BBC micro:bit & Wearables — nositeľná elektronika', duration: 'Vlastné tempo', level: 'Pokročilý', img: 'https://erudo.sk/media/courses/BBC-microbit-wearables-thumb.png' },
  { title: 'BBC micro:bit & Smart AI Lens Kit', duration: 'Vlastné tempo', level: 'Mierne pokročilý', img: 'https://erudo.sk/media/courses/BBC-microbit-AIlens-thumb_HwTAfZJ.png' },
  { title: 'Inovatívne vzdelávanie: Úvod do práce s BBC micro:bit', duration: '50 hodín', level: 'Akreditované', img: 'https://erudo.sk/media/courses/BBC-microbit-pokrocily-thumb_I4XWH9g.png' },
]

const upcomingWebinars = [
  { title: 'Micro:bit vo výtvarnej výchove — keď sa stretnú technológie s umením', speaker: 'Lucia Kristofičová', date: '10. 4. 2026', duration: '60 min', img: 'https://erudo.sk/media/courses/BBC-microbit-wearables-thumb.png' },
  { title: 'Projektové vyučovanie s micro:bitmi — skúsenosti z praxe', speaker: 'Eva Gáliková', date: '8. 5. 2026', duration: '75 min', img: 'https://erudo.sk/media/courses/BBC-microbit-zaklady-thumbnail_dv0tgSi.png' },
]

const highlights = [
  { icon: Video, label: 'Webináre', desc: 'MakeCode novinky, Smart Home, PBL s micro:bitmi a ďalšie témy od lektorov z praxe.' },
  { icon: FolderOpen, label: 'Projekty', desc: 'Meteostanica, svetelný náramok, Smart City — hotové návody krok za krokom.' },
  { icon: Gift, label: 'Granty', desc: 'Micro:bit sady pre školy zadarmo, cestovné granty na EduSummit a ďalšie.' },
  { icon: Trophy, label: 'Súťaže', desc: 'MICRO:BIT 3D CUP 2026 — programovanie, 3D tlač a kreativita v jednej súťaži.' },
]

export default function LandingPage() {

  return (
    <div>
      {/* Hero */}
      <section className="relative bg-surface px-6 py-20 overflow-hidden">
        <div className="mx-auto max-w-4xl text-center relative z-10">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-primary-light px-4 py-2 text-sm font-medium text-primary">
            <img src="https://enter.study/wp-content/themes/enter/public/i/favicon.png?v=1.0" alt="" className="h-5 w-5" />
            Vstúpte do sveta digitálneho vzdelávania novej generácie
          </div>
          <h1 className="text-4xl font-bold leading-tight text-text sm:text-5xl">
            Program ENTER
            <br />
            <span className="text-primary">Digitálne vzdelávanie s micro:bitmi</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-text-secondary">
            Učitelia sa spolu s deťmi učia programovať pomocou micro:bitov — od alarmu na detskú izbu
            až po herné konzoly či autonómne mestečká. Zaregistrujte svoju školu a získajte plný prístup.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link to="/registracia">
              <Button size="lg">
                Zaregistrovať sa zadarmo <ArrowRight size={18} />
              </Button>
            </Link>
            <Link to="/prihlasenie">
              <Button variant="outline" size="lg">Prihlásiť sa</Button>
            </Link>
          </div>
          <p className="mt-4 text-sm text-text-muted">
            Už <strong>580+ škôl</strong> a <strong>600+ učiteľov</strong> sa zapojilo
          </p>
        </div>
      </section>

      {/* Features */}
      <section className="px-6 py-16">
        <div className="mx-auto grid max-w-5xl gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {features.map(f => (
            <div key={f.title} className="rounded-xl border border-border bg-surface p-6 text-center">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary-light">
                <f.icon size={24} className="text-primary" />
              </div>
              <h3 className="font-semibold text-text">{f.title}</h3>
              <p className="mt-2 text-sm text-text-secondary">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Courses carousel */}
      <section className="bg-surface-alt py-16 overflow-hidden">
        <div className="mx-auto max-w-5xl px-6 mb-6">
          <h2 className="text-2xl font-bold text-text">Micro:bit kurzy pre učiteľov</h2>
          <p className="mt-1 text-text-secondary">Ukážka z ponuky kurzov — po registrácii nájdete ďalšie.</p>
        </div>
        <div className="group relative">
          <div
            className="flex gap-5 w-max animate-[carousel_35s_linear_infinite] group-hover:[animation-play-state:paused]"
          >
            {[...courses, ...courses, ...courses].map((c, i) => (
              <div key={i} className="w-64 shrink-0 rounded-xl border border-border bg-surface overflow-hidden">
                <img src={c.img} alt={c.title} className="h-36 w-full object-cover" />
                <div className="p-4">
                  <span className="inline-block rounded-full bg-primary-light px-2 py-0.5 text-[10px] font-semibold text-primary mb-2">{c.level}</span>
                  <h3 className="text-sm font-semibold text-text line-clamp-2">{c.title}</h3>
                  <p className="mt-1 text-xs text-text-muted">{c.duration}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming webinars */}
      <section className="px-6 py-16">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-2xl font-bold text-text text-center mb-2">Nadchádzajúce webináre</h2>
          <p className="text-center text-text-secondary mb-8">Živé online webináre od lektorov z praxe — zadarmo pre všetkých registrovaných učiteľov.</p>
          <div className="grid gap-6 sm:grid-cols-2">
            {upcomingWebinars.map(w => (
              <div key={w.title} className="flex gap-4 rounded-xl border border-border bg-surface overflow-hidden">
                <img src={w.img} alt={w.title} className="hidden sm:block w-36 object-cover" />
                <div className="flex-1 p-5">
                  <h3 className="font-semibold text-text line-clamp-2">{w.title}</h3>
                  <p className="mt-1 text-sm text-text-secondary">{w.speaker}</p>
                  <div className="mt-3 flex items-center gap-4 text-xs text-text-muted">
                    <span className="flex items-center gap-1"><Calendar size={12} /> {w.date}</span>
                    <span className="flex items-center gap-1"><Clock size={12} /> {w.duration}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Highlights — projects, grants, contests */}
      <section className="bg-surface-alt px-6 py-16">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-2xl font-bold text-text text-center mb-8">Čo vás v programe čaká</h2>
          <div className="grid gap-6 sm:grid-cols-2">
            {highlights.map(h => (
              <div key={h.label} className="flex items-start gap-4 rounded-xl border border-border bg-surface p-5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary-light">
                  <h.icon size={20} className="text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-text">{h.label}</h3>
                  <p className="mt-1 text-sm text-text-secondary">{h.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <FaqSection />

      {/* CTA */}
      <section className="bg-primary px-6 py-16">
        <div className="mx-auto max-w-3xl text-center text-white">
          <h2 className="text-3xl font-bold">Dajte svojim hodinám informatiky nový rozmer</h2>
          <p className="mt-4 text-lg text-green-100">
            Registrácia je zadarmo. Získate prístup k webinárom, blogom a základnému micro:bit kurzu hneď po registrácii.
            Zaregistrujte školu a odomknite pokročilé kurzy, granty na micro:bit sady a súťaže.
          </p>
          <Link to="/registracia">
            <Button size="lg" className="mt-8 bg-white !text-primary hover:bg-green-50">
              Zaregistrovať sa <ArrowRight size={18} />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-surface px-6 py-6">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-2 text-xs text-text-muted">
          <span>&copy; 2026 Erudo o.z. · Platformu prevádzkuje občianske združenie Erudo · <a href="https://erudo.sk" className="font-medium text-primary hover:underline">Naša Misia</a> · <a href="#" className="font-medium text-primary hover:underline">GDPR</a> · <a href="#" className="font-medium text-primary hover:underline">Podmienky používania</a></span>
          <img src="https://erudo.sk/media/original_images/erudo-web-logo.png" alt="Erudo" className="h-4" />
        </div>
      </footer>
    </div>
  )
}

const faqItems = [
  {
    q: 'Prečo by sa mali učitelia zapojiť?',
    a: 'Program ENTER ponúka bezplatné kurzy, webináre a materiály na prácu s BBC micro:bitom. Získate praktické zručnosti, ktoré môžete hneď využiť na hodinách — nielen informatiky, ale aj fyziky, biológie či výtvarnej výchovy. Navyše získate odznaky, certifikáty a prístup ku komunite 600+ učiteľov z celého Slovenska.',
  },
  {
    q: 'Prečo by mali riaditelia zaregistrovať školu?',
    a: 'Registrácia školy odomkne plný prístup k pokročilým kurzom, grantom na micro:bit sady zadarmo a súťažiam ako MICRO:BIT 3D CUP. Škola získa vlastnú nástenku s prehľadom postupu učiteľov, školské questy a odznaky. Je to spôsob, ako systematicky rozvíjať digitálne kompetencie celého pedagogického tímu.',
  },
  {
    q: 'Čo z toho majú rodičia a žiaci?',
    a: 'Žiaci sa učia programovať pomocou micro:bitov — najjednoduchších programovateľných zariadení na trhu. Vytvárajú reálne projekty (meteostanice, alarmy, svetelné náramky), rozvíjajú logické myslenie a kreativitu. Môžu sa zapojiť do súťaží a hackathonov s atraktívnymi cenami.',
  },
  {
    q: 'Je program naozaj zadarmo?',
    a: 'Áno. Registrácia je bezplatná, základné kurzy a webináre sú dostupné ihneď. Po registrácii školy sa odomknú pokročilé kurzy a možnosť žiadať o grant na micro:bit sady — tie sú tiež zadarmo. Program je financovaný zo zdrojov Slovak Telekom a občianskeho združenia Erudo.',
  },
  {
    q: 'Potrebujem mať skúsenosti s programovaním?',
    a: 'Nie. Základný kurz je navrhnutý pre úplných začiatočníkov. MakeCode je blokové prostredie, kde sa programuje presúvaním blokov — podobne ako v Scratchi. Kurzy vás prevedú krok za krokom.',
  },
]

function FaqSection() {
  const [open, setOpen] = useState<number | null>(null)

  return (
    <section className="px-6 py-16">
      <div className="mx-auto max-w-3xl">
        <h2 className="text-2xl font-bold text-text text-center mb-8">Často kladené otázky</h2>
        <div className="space-y-3">
          {faqItems.map((item, i) => (
            <div key={i} className="rounded-xl border border-border bg-surface overflow-hidden">
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="flex w-full items-center justify-between p-5 text-left"
              >
                <span className="font-semibold text-text pr-4">{item.q}</span>
                <ChevronDown size={18} className={`shrink-0 text-text-muted transition-transform ${open === i ? 'rotate-180' : ''}`} />
              </button>
              {open === i && (
                <div className="px-5 pb-5 text-sm text-text-secondary leading-relaxed">
                  {item.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
