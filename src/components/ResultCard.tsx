import type { ScanResult } from '../lib/types'

export default function ResultCard({ r }: { r: ScanResult }) {
  return (
    <div className="card">
      <span className={`tag ${r.sev}`}>{r.label} severity</span>
      <h3 style={{ marginTop: 8 }}>{r.name}</h3>
      <ol className="steps">{r.steps.map((s) => <li key={s}>{s}</li>)}</ol>
      {r.sev === 'high' && <a className="btn" style={{ background: 'var(--red)' }} href="tel:112">Call 112</a>}
    </div>
  )
}
