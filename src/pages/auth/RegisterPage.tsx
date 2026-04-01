import { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { useAuth } from '../../context/AuthContext'
import Button from '../../components/ui/Button'
import Input from '../../components/ui/Input'
import Card from '../../components/ui/Card'

export default function RegisterPage() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ firstName: '', lastName: '', email: '', password: '' })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    login('teacher_independent')
    navigate('/prehlad')
  }

  return (
    <div className="flex min-h-[calc(100vh-65px)] items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <Card>
          <h2 className="mb-2 text-center text-xl font-bold text-text">Vytvorte si účet</h2>
          <p className="mb-6 text-center text-sm text-text-secondary">
            Registrácia je zadarmo. Získate okamžitý prístup k webinárom a vybraným kurzom.
          </p>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <Input label="Meno" value={form.firstName} onChange={e => setForm(p => ({ ...p, firstName: e.target.value }))} required />
              <Input label="Priezvisko" value={form.lastName} onChange={e => setForm(p => ({ ...p, lastName: e.target.value }))} required />
            </div>
            <Input label="E-mail" type="email" value={form.email} onChange={e => setForm(p => ({ ...p, email: e.target.value }))} required placeholder="vas@email.sk" />
            <Input label="Heslo" type="password" value={form.password} onChange={e => setForm(p => ({ ...p, password: e.target.value }))} required placeholder="Min. 8 znakov" />
            <Button type="submit" className="w-full">Zaregistrovať sa</Button>
          </form>
          <p className="mt-4 text-center text-sm text-text-secondary">
            Už máte účet? <Link to="/prihlasenie" className="font-medium text-primary hover:underline">Prihláste sa</Link>
          </p>
        </Card>
      </div>
    </div>
  )
}
