import { useState, type ChangeEvent } from 'react'
import ResultCard from '../components/ResultCard'
import { RESULTS } from '../lib/data'
import { loadScans, saveScan } from '../lib/storage'
import type { ScanResult } from '../lib/types'

export default function InjuryScan() {
  const [img, setImg] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)
  const [res, setRes] = useState<ScanResult | null>(null)
  const [past, setPast] = useState<ScanResult[]>(loadScans())

  function onFile(e: ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0]
    if (!f) return
    setImg(URL.createObjectURL(f)); setBusy(true); setRes(null)
    setTimeout(() => {
      const r = RESULTS[Math.floor(Math.random() * RESULTS.length)]
      setRes(r); setPast(saveScan(r)); setBusy(false)
    }, 1200)
  }

  return (
    <section className="view on">
      <h2>Injury scan</h2>
      <p className="mute">Upload a photo. The result is a simulation, not a diagnosis.</p>
      <label className="drop">
        <input type="file" accept="image/*" capture="environment" hidden onChange={onFile} />
        {img && <img id="preview" src={img} alt="Selected injury" style={{ display: 'block' }} />}
        <b>{img ? 'Tap to choose another photo' : 'Tap to take or upload a photo'}</b>
      </label>
      <div style={{ marginTop: 16 }}>
        {busy && <p className="mute">Analysing photo…</p>}
        {res && <ResultCard r={res} />}
      </div>
      {past.length > 0 && (
        <>
          <h3 style={{ marginTop: 24 }}>Recent scans</h3>
          {past.map((p, i) => <p key={i} className="mute">{p.name} · {p.label} · {p.at}</p>)}
        </>
      )}
    </section>
  )
}
