import { useEffect, useState } from 'react'
import { DAYS, HR_WEEK } from '../lib/data'
import { useAuth } from '../context/AuthContext'

export default function Seniors() {
  const { user } = useAuth()
  const [hr, setHr] = useState(76)

  useEffect(() => {
    const t = setInterval(() => setHr(72 + Math.round(Math.random() * 8)), 2500)
    return () => clearInterval(t)
  }, [])

  const pts = HR_WEEK.map((v, i) => [20 + i * 46, 130 - (v - 60) * 4])

  return (
    <section className="view on">
      <h2>{user?.name}'s health today</h2>
      <p className="mute">Sample data for the demo.</p>
      <div className="stat">
        <div className="card"><span className="mute">Heart rate</span><b>{hr}</b>bpm <span className="tag low">Normal</span></div>
        <div className="card"><span className="mute">Blood pressure</span><b>128/82</b>mmHg <span className="tag mod">Watch</span></div>
        <div className="card"><span className="mute">SpO₂</span><b>97</b>% <span className="tag low">Normal</span></div>
        <div className="card"><span className="mute">Temperature</span><b>36.8</b>°C <span className="tag low">Normal</span></div>
      </div>
      <div className="chart">
        <h3>Heart rate this week</h3>
        <svg viewBox="0 0 320 150" role="img" aria-label="Heart rate chart for the week">
          <polyline fill="none" stroke="#0e6b66" strokeWidth="3" points={pts.map((p) => p.join(',')).join(' ')} />
          {pts.map((p, i) => (
            <g key={i}>
              <circle cx={p[0]} cy={p[1]} r="4" fill="#0e6b66" />
              <text x={p[0]} y="146" fontSize="10" textAnchor="middle" fill="#5b7370">{DAYS[i]}</text>
              <text x={p[0]} y={p[1] - 9} fontSize="10" textAnchor="middle" fill="#16302e">{HR_WEEK[i]}</text>
            </g>
          ))}
        </svg>
      </div>
      <div className="grid">
        <div className="card"><h3>Next medicine</h3>Metformin 500 mg at 1:30 PM</div>
        <div className="card"><h3>Appointment</h3>Dr. Rao, cardiology<br /><span className="mute">Friday, 10:30 AM</span></div>
        <div className="card"><h3>Caregiver</h3>Sunita (daughter)<br /><a href="tel:+910000000000">Call caregiver</a></div>
      </div>
    </section>
  )
}
