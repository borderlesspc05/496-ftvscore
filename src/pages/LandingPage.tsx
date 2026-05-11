import { Link } from 'react-router-dom'
import { ArrowRight, Trophy, Users, Zap } from 'lucide-react'
import { Logo } from '../components/Logo'

const stats = [
  { label: 'Torneios ativos', value: '12+' },
  { label: 'Atletas cadastrados', value: '320+' },
  { label: 'Duplas participantes', value: '800+' },
]

const features = [
  {
    icon: Trophy,
    title: 'Chaveamentos ao vivo',
    desc: 'Acompanhe cada partida em tempo real com brackets atualizados automaticamente.',
  },
  {
    icon: Users,
    title: 'Perfis de atletas',
    desc: 'Estatísticas completas, histórico de troféus e ranking FTV de todos os atletas.',
  },
  {
    icon: Zap,
    title: 'Gestão de torneios',
    desc: 'Organizadores lançam resultados e gerenciam inscrições direto pela plataforma.',
  },
]

export function LandingPage() {
  return (
    <div className="min-h-screen bg-navy-900 text-sand-50 flex flex-col">
      {/* Nav */}
      <nav className="flex items-center justify-between px-6 py-4 md:px-12">
        <Logo />
        <div className="flex items-center gap-3">
          <Link
            to="/login"
            className="rounded-md px-4 py-2 text-sm font-semibold text-sand-50/80 hover:text-sand-50 transition-colors"
          >
            Entrar
          </Link>
          <Link to="/cadastro" className="btn-primary text-sm">
            Criar conta
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="flex flex-1 flex-col items-center justify-center px-6 py-20 text-center">
        <div className="relative">
          <div className="absolute inset-0 -z-10 mx-auto h-72 w-72 rounded-full bg-brand-500/10 blur-3xl" />
          <span className="pill mb-6 text-xs">Plataforma oficial · Beta</span>
          <h1 className="font-display text-5xl tracking-wider md:text-7xl lg:text-8xl">
            O futvôlei
            <br />
            <span className="text-brand-500">profissional</span>
            <br />
            em um só lugar.
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-base text-sand-50/60 md:text-lg">
            Acompanhe torneios, duplas e rankings do circuito 496 de futvôlei.
            Tudo ao vivo, tudo em tempo real.
          </p>
          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Link to="/cadastro" className="btn-primary gap-2 px-8 py-3 text-base">
              Começar agora <ArrowRight className="h-5 w-5" />
            </Link>
            <Link
              to="/login"
              className="rounded-md px-8 py-3 text-base font-semibold text-sand-50/70 ring-1 ring-line/20 hover:ring-brand-500/40 hover:text-sand-50 transition-colors"
            >
              Já tenho conta
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-line/10 bg-navy-800/50 py-10">
        <div className="mx-auto grid max-w-3xl grid-cols-3 divide-x divide-line/10">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col items-center gap-1 px-6">
              <span className="font-display text-4xl tracking-wider text-brand-500">
                {s.value}
              </span>
              <span className="text-center text-xs text-sand-50/50">{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto grid max-w-5xl gap-6 px-6 py-20 md:grid-cols-3">
        {features.map(({ icon: Icon, title, desc }) => (
          <div key={title} className="card flex flex-col gap-4">
            <span className="grid h-12 w-12 place-items-center rounded-lg bg-brand-500/15 text-brand-500">
              <Icon className="h-6 w-6" />
            </span>
            <div>
              <h3 className="font-display text-xl tracking-wide">{title}</h3>
              <p className="mt-1 text-sm text-sand-50/60">{desc}</p>
            </div>
          </div>
        ))}
      </section>

      {/* CTA final */}
      <section className="mx-auto w-full max-w-5xl px-6 pb-20">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-500/30 via-navy-800 to-navy-700 p-12 text-center">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-brand-500/5 to-transparent" />
          <h2 className="font-display text-4xl tracking-wider md:text-5xl">
            Pronto para entrar em quadra?
          </h2>
          <p className="mt-3 text-sand-50/60">
            Cadastre-se gratuitamente e acompanhe todos os torneios.
          </p>
          <Link to="/cadastro" className="btn-primary mt-8 inline-flex px-10 py-3 text-base">
            Criar conta gratuita <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-line/10 py-8 text-center text-xs text-sand-50/30">
        © {new Date().getFullYear()} FTV SCORE — Plataforma de Futvôlei
      </footer>
    </div>
  )
}
