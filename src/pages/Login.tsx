import { useState, type FormEvent } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Login() {
  const { user, login, signup } = useAuth()
  const nav = useNavigate()
  const [mode, setMode] = useState<'login' | 'signup'>('login')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [pw, setPw] = useState('')
  const [err, setErr] = useState('')

  if (user) return <Navigate to="/" replace />

  async function submit(e: FormEvent) {
    e.preventDefault()
    const msg = mode === 'login' ? await login(email, pw) : await signup(name, email, pw)
    if (msg) setErr(msg)
    else nav('/')
  }

  return (
    <div className="auth">
      <h2 style={{ color: 'var(--teal)' }}>SMART CARE</h2>
      <p className="mute">{mode === 'login' ? 'Log in to continue' : 'Create your account'}</p>
      <form onSubmit={submit}>
        {mode === 'signup' && <input placeholder="Your name" aria-label="Name" value={name} onChange={(e) => setName(e.target.value)} />}
        <input type="email" placeholder="Email" aria-label="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <input type="password" placeholder="Password (6+ characters)" aria-label="Password" value={pw} onChange={(e) => setPw(e.target.value)} />
        {err && <p className="err">{err}</p>}
        <button className="btn" type="submit">{mode === 'login' ? 'Log in' : 'Sign up'}</button>
      </form>
      <p className="mute">
        {mode === 'login' ? 'New here? ' : 'Already have an account? '}
        <button className="link" onClick={() => { setMode(mode === 'login' ? 'signup' : 'login'); setErr('') }}>
          {mode === 'login' ? 'Sign up' : 'Log in'}
        </button>
      </p>
      <p className="note">Demo login. Your account is stored only in this browser.</p>
    </div>
  )
}
