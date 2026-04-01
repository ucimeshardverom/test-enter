import { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { useAuth } from '../../context/AuthContext'
import Button from '../../components/ui/Button'
import Input from '../../components/ui/Input'
import Card from '../../components/ui/Card'
import type { UserRole } from '../../types'

const demoRoles: { role: UserRole; label: string; desc: string }[] = [
  { role: 'teacher_independent', label: 'Nezávislý učiteľ', desc: 'Základný prístup bez školy' },
  { role: 'teacher_school', label: 'Školský učiteľ', desc: 'Plný prístup cez registrovanú školu' },
  { role: 'coordinator', label: 'Koordinátor', desc: 'Správa školy a pozvánky učiteľov' },
]

export default function LoginPage() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleLogin = (role: UserRole) => {
    login(role)
    navigate('/prehlad')
  }

  return (
    <div className="flex min-h-[calc(100vh-65px)] items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <Card>
          <h2 className="mb-6 text-center text-xl font-bold text-text">Prihláste sa</h2>
          <form onSubmit={e => { e.preventDefault(); handleLogin('teacher_school') }} className="space-y-4">
            <Input label="E-mail" type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="vas@email.sk" />
            <Input label="Heslo" type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••••" />
            <Button type="submit" className="w-full">Prihlásiť sa</Button>
          </form>
          <p className="mt-4 text-center text-sm text-text-secondary">
            Nemáte účet? <Link to="/registracia" className="font-medium text-primary hover:underline">Zaregistrujte sa</Link>
          </p>
        </Card>

        {/* Demo quick login */}
        <Card className="mt-4">
          <h3 className="mb-3 text-center text-sm font-semibold text-accent">Demo prihlásenie</h3>
          <div className="space-y-2">
            {demoRoles.map(r => (
              <button
                key={r.role}
                onClick={() => handleLogin(r.role)}
                className="w-full rounded-lg border border-border px-4 py-3 text-left transition-colors hover:bg-surface-hover"
              >
                <div className="text-sm font-medium text-text">{r.label}</div>
                <div className="text-xs text-text-secondary">{r.desc}</div>
              </button>
            ))}
          </div>
        </Card>
      </div>
    </div>
  )
}
