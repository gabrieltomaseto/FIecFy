import { useState } from 'react'
import { ArrowRight, Eye, EyeOff, Headphones } from 'lucide-react'
import { useLocation, useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import { useAuth } from '../context/AuthContext'
import { getMessage } from '../services/api'

export default function LoginPage() {
  const [mode, setMode] = useState('login')
  const [showPassword, setShowPassword] = useState(false)
  const [busy, setBusy] = useState(false)
  const [form, setForm] = useState({ name: '', email: 'demo@fiecfy.app', password: 'password', password_confirmation: 'password' })
  const { login, register } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const isRegister = mode === 'register'
  const inputClass = 'w-full border border-zinc-700 bg-black px-3.5 py-3 text-sm text-white outline-none transition focus:border-[#1ed760]'

  function update(field, value) { setForm((current) => ({ ...current, [field]: value })) }
  async function submit(event) {
    event.preventDefault()
    if (isRegister && form.password !== form.password_confirmation) {
      toast.error('A confirmação da senha não confere.')
      return
    }
    setBusy(true)
    try {
      if (isRegister) await register(form)
      else await login({ email: form.email, password: form.password })
      navigate(location.state?.from?.pathname || '/', { replace: true })
    } catch (error) {
      toast.error(getMessage(error, 'Confira os dados informados.'))
    } finally { setBusy(false) }
  }

  return <main className="grid min-h-screen place-items-center bg-black px-5 py-8 text-white"><section className="w-full max-w-[430px] border border-zinc-800 bg-[#151515] p-7 sm:p-9"><div className="mb-7 text-center"><div className="mb-5 flex items-center justify-center font-display text-xl font-bold tracking-[.12em] text-white">FIEC<span className="text-[#1ed760]">fy</span></div><div className="mx-auto mb-5 flex h-11 w-11 items-center justify-center bg-[#1ed760] text-black"><Headphones size={20} /></div><h1 className="font-display text-2xl font-bold">{isRegister ? 'Criar conta' : 'Entrar no Fiecfy'}</h1><p className="mt-2 text-sm text-zinc-400">{isRegister ? 'Monte sua biblioteca musical.' : 'Acesse sua biblioteca musical.'}</p></div><div className="mb-7 grid grid-cols-2 border-b border-zinc-700 text-sm"><button type="button" onClick={() => setMode('login')} className={`border-b-2 py-3 text-left font-semibold transition ${!isRegister ? 'border-[#1ed760] text-white' : 'border-transparent text-zinc-500'}`}>Entrar</button><button type="button" onClick={() => setMode('register')} className={`border-b-2 py-3 text-left font-semibold transition ${isRegister ? 'border-[#1ed760] text-white' : 'border-transparent text-zinc-500'}`}>Cadastrar</button></div><form onSubmit={submit} className="space-y-4">{isRegister && <label className="block"><span className="mb-2 block text-xs font-semibold text-zinc-400">Nome</span><input required value={form.name} onChange={(event) => update('name', event.target.value)} className={inputClass} /></label>}<label className="block"><span className="mb-2 block text-xs font-semibold text-zinc-400">E-mail</span><input required type="email" value={form.email} onChange={(event) => update('email', event.target.value)} className={inputClass} /></label><label className="block"><span className="mb-2 block text-xs font-semibold text-zinc-400">Senha</span><div className="relative"><input required minLength={isRegister ? 8 : undefined} type={showPassword ? 'text' : 'password'} value={form.password} onChange={(event) => update('password', event.target.value)} className={`${inputClass} pr-11`} /><button type="button" onClick={() => setShowPassword((value) => !value)} className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500">{showPassword ? <EyeOff size={17} /> : <Eye size={17} />}</button></div></label>{isRegister && <label className="block"><span className="mb-2 block text-xs font-semibold text-zinc-400">Confirme a senha</span><input required minLength="8" type="password" value={form.password_confirmation} onChange={(event) => update('password_confirmation', event.target.value)} className={inputClass} /></label>}<button disabled={busy} className="mt-3 flex w-full items-center justify-center gap-2 bg-[#1ed760] py-3.5 text-sm font-bold text-black transition hover:bg-[#a6e3b8] disabled:opacity-50">{busy ? 'Aguarde…' : isRegister ? 'Criar conta' : 'Entrar'} {!busy && <ArrowRight size={17} />}</button></form>{!isRegister && <p className="mt-6 border-t border-zinc-800 pt-5 text-center text-xs text-zinc-500">Demo: demo@fiecfy.app / password</p>}</section></main>
}
