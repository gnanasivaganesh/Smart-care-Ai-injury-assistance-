import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

const TOOLS: [string, string, string][] = [
  ['/scan', 'Injury scan', 'Upload a photo and get first-aid steps.'],
  ['/sos', 'Emergency SOS', 'Emergency numbers and a hospital finder.'],
  ['/assistant', 'Health assistant', 'Describe symptoms and get precautions.'],
  ['/seniors', 'Senior monitoring', 'Heart rate, BP, SpO₂ and medicines.'],
  ['/aid', 'First-aid library', 'CPR, choking, burns, bleeding and more.'],
]

export default function Home() {
  const [hr, setHr] = useState(76)
  useEffect(() => {
    const t = setInterval(() => setHr(72 + Math.round(Math.random() * 8)), 2500)
    return () => clearInterval(t)
  }, [])
  return (
    <section className="view on">
      <div className="hero">
        <div>
          <h1>Smart help for injuries. Peace of mind for seniors.</h1>
          <p className="mute" style={{ fontSize: 18 }}>Get first-aid steps in seconds, call for help with one tap, and watch your parents' vitals from anywhere.</p>
          <Link className="btn" to="/scan">Scan an injury</Link> <Link className="btn alt" to="/seniors">Senior dashboard</Link>
        </div>
        <div className="pulse">
          <span className="mute">Heart rate</span>
          <div className="hr">{hr} <small style={{ fontSize: 18, color: 'var(--mute)' }}>bpm</small></div>
          <svg viewBox="0 0 300 60" fill="none"><path d="M0 34h60l10-24 14 46 14-34 10 12h192" stroke="#d33f3f" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </div>
      </div>
      <h2>Care tools for real moments</h2>
      <div className="grid">
        {TOOLS.map(([to, t, d]) => <Link key={to} className="card" to={to}><h3>{t}</h3><span className="mute">{d}</span></Link>)}
      </div>
    </section>
  )
}
