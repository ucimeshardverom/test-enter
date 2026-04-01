import { Link } from 'react-router'
import { BookOpen, Trophy, TrendingUp, Users, ArrowRight, GraduationCap } from 'lucide-react'
import Button from '../../components/ui/Button'

const features = [
  { icon: BookOpen, title: 'Vzdelávajte sa', desc: 'Online kurzy, webináre a podcasty pre učiteľov na všetkých úrovniach.' },
  { icon: Trophy, title: 'Súťažte', desc: 'Prihláste svojich žiakov do súťaží a hackathonov.' },
  { icon: TrendingUp, title: 'Rozvíjajte sa', desc: 'Plňte questy, získavajte odznaky a sledujte svoj postup.' },
  { icon: Users, title: 'Spolupracujte', desc: 'Zdieľajte projekty a skúsenosti s kolegami z celého Slovenska.' },
]

export default function LandingPage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-surface px-6 py-20">
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-primary-light px-4 py-2 text-sm font-medium text-primary">
            <GraduationCap size={18} />
            Vzdelávací program pre učiteľov
          </div>
          <h1 className="text-4xl font-bold leading-tight text-text sm:text-5xl">
            Rozvíjajte digitálne zručnosti
            <br />
            <span className="text-primary">na vašej škole</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-text-secondary">
            Zapojte sa do vzdelávacích programov, absolvujte kurzy, plňte questy a získavajte odznaky.
            Zaregistrujte svoju školu a odomknite plný prístup k všetkým zdrojom.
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
            Už <strong>247 škôl</strong> a <strong>1 830 učiteľov</strong> sa zapojilo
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

      {/* CTA */}
      <section className="bg-primary px-6 py-16">
        <div className="mx-auto max-w-3xl text-center text-white">
          <h2 className="text-3xl font-bold">Začnite ešte dnes</h2>
          <p className="mt-4 text-lg text-blue-100">
            Registrácia je zadarmo a trvá menej ako minútu. Získate prístup k webinárom, blogom a vybraným kurzom hneď po registrácii.
          </p>
          <Link to="/registracia">
            <Button size="lg" className="mt-8 bg-white !text-primary hover:bg-blue-50">
              Zaregistrovať sa <ArrowRight size={18} />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-surface px-6 py-8">
        <div className="mx-auto flex max-w-5xl flex-col items-center gap-4 text-center text-sm text-text-muted">
          <div className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-md bg-primary text-white">
              <GraduationCap size={14} />
            </div>
            <span className="font-semibold text-text">Erudo</span>
          </div>
          <p>Nezisková organizácia pre rozvoj digitálneho vzdelávania na Slovensku</p>
          <p>&copy; 2026 Erudo. Všetky práva vyhradené.</p>
        </div>
      </footer>
    </div>
  )
}
