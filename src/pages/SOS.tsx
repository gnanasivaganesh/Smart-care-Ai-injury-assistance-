import { useState } from 'react'

const NUMS: [string, string][] = [['112', 'National emergency (India)'], ['108', 'Ambulance'], ['100', 'Police'], ['101', 'Fire']]

export default function SOS() {
  const [on, setOn] = useState(false)
  function press() {
    if (window.confirm('Call emergency services (112)?')) {
      setOn(true)
      window.location.href = 'tel:112'
    }
  }
  return (
    <section className="view on">
      <h2>Emergency SOS</h2>
      <p className="mute">Press and confirm to call 112. Use only in a real emergency.</p>
      <div className={`alert${on ? ' on' : ''}`}>
        <b>Calling emergency services…</b>
        <p style={{ margin: '6px 0 10px' }}>If your phone does not dial, tap below.</p>
        <a className="btn" style={{ background: 'var(--red)' }} href="tel:112">Call 112 now</a>
      </div>
      <button className="sos" onClick={press}>SOS</button>
      <div className="grid">
        {NUMS.map(([n, d]) => <a key={n} className="card" href={`tel:${n}`}><h3>{n}</h3><span className="mute">{d}</span></a>)}
      </div>
      <a className="btn" target="_blank" rel="noopener noreferrer" href="https://www.google.com/maps/search/hospitals+near+me">Find hospitals near me</a>
    </section>
  )
}
