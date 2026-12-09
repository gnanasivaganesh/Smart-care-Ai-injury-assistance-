import { useEffect, useRef, useState } from 'react'
import { KB } from '../lib/data'
import type { ChatMsg } from '../lib/types'

const FALLBACK = 'Thanks for sharing. Rest, drink water and watch how you feel. If symptoms get worse, please see a doctor.'

export default function Assistant() {
  const [msgs, setMsgs] = useState<ChatMsg[]>([{ me: false, text: "Hi, I'm your health assistant. What are you feeling today?" }])
  const [q, setQ] = useState('')
  const box = useRef<HTMLDivElement>(null)

  useEffect(() => { box.current?.scrollTo(0, box.current.scrollHeight) }, [msgs])

  function send() {
    const t = q.trim()
    if (!t) return
    setMsgs((m) => [...m, { me: true, text: t }]); setQ('')
    const hit = KB.find((k) => k.re.test(t.toLowerCase()))
    setTimeout(() => setMsgs((m) => [...m, { me: false, text: (hit ? hit.reply : FALLBACK) + ' (Demo only, not medical advice.)' }]), 500)
  }

  return (
    <section className="view on">
      <h2>Health assistant</h2>
      <p className="mute">Describe a symptom, like fever, headache or cough.</p>
      <div className="chat" ref={box}>
        {msgs.map((m, i) => <div key={i} className={`msg${m.me ? ' me' : ''}`}>{m.text}</div>)}
      </div>
      <div className="row">
        <input type="text" value={q} placeholder="Type your symptoms…" aria-label="Symptoms" onChange={(e) => setQ(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && send()} />
        <button className="btn" onClick={send}>Send</button>
      </div>
    </section>
  )
}
