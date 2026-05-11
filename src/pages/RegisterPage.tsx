import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Eye, EyeOff, Loader2 } from 'lucide-react'
import { Logo } from '../components/Logo'
import { useAuth } from '../context/AuthContext'

const firebaseErrors: Record<string, string> = {
  'auth/email-already-in-use': 'Este e-mail já está cadastrado. Faça login ou use outro.',
  'auth/weak-password': 'A senha precisa ter pelo menos 6 caracteres.',
  'auth/invalid-email': 'E-mail inválido.',
}

export function RegisterPage() {
  const { signUp } = useAuth()
  const navigate = useNavigate()

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setError('')
    if (password.length < 6) {
      setError('A senha precisa ter pelo menos 6 caracteres.')
      return
    }
    setLoading(true)
    try {
      await signUp(email, password, name.trim())
      navigate('/inicio')
    } catch (err: unknown) {
      const code = (err as { code?: string }).code ?? ''
      setError(firebaseErrors[code] ?? 'Erro ao criar conta. Tente novamente.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-navy-900 px-4 py-10">
      <div className="w-full max-w-md">
        <div className="mb-8 flex flex-col items-center gap-4">
          <Link to="/">
            <Logo />
          </Link>
          <div className="text-center">
            <h1 className="font-display text-3xl tracking-wider">Criar conta</h1>
            <p className="mt-1 text-sm text-sand-50/50">
              Grátis. Entre para o circuito FTV SCORE.
            </p>
          </div>
        </div>

        <div className="card space-y-5">
          {error && (
            <div className="rounded-lg bg-red-500/10 px-4 py-3 text-sm text-red-400">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-medium uppercase tracking-wider text-sand-50/50">
                Nome completo
              </label>
              <input
                type="text"
                required
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Seu nome"
                className="w-full rounded-lg border border-line/10 bg-navy-700 px-4 py-3 text-sm text-sand-50 placeholder:text-sand-50/30 focus:border-brand-500 focus:outline-none transition-colors"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium uppercase tracking-wider text-sand-50/50">
                E-mail
              </label>
              <input
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="seu@email.com"
                className="w-full rounded-lg border border-line/10 bg-navy-700 px-4 py-3 text-sm text-sand-50 placeholder:text-sand-50/30 focus:border-brand-500 focus:outline-none transition-colors"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium uppercase tracking-wider text-sand-50/50">
                Senha
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  autoComplete="new-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Mín. 6 caracteres"
                  className="w-full rounded-lg border border-line/10 bg-navy-700 px-4 py-3 pr-11 text-sm text-sand-50 placeholder:text-sand-50/30 focus:border-brand-500 focus:outline-none transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-sand-50/40 hover:text-sand-50/80"
                  aria-label={showPassword ? 'Ocultar senha' : 'Mostrar senha'}
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full py-3 text-base disabled:opacity-60"
            >
              {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : 'Criar conta'}
            </button>
          </form>

          <p className="text-center text-sm text-sand-50/40">
            Já tem conta?{' '}
            <Link to="/login" className="font-semibold text-brand-500 hover:text-brand-400">
              Entrar
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
