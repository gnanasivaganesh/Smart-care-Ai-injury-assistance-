import { AID } from '../lib/data'

export default function FirstAid() {
  return (
    <section className="view on">
      <h2>First-aid library</h2>
      <p className="mute">Basic steps. In an emergency, call 112 first.</p>
      {AID.map(([title, steps]) => (
        <details key={title}>
          <summary>{title}</summary>
          <ol className="steps">{steps.map((s) => <li key={s}>{s}</li>)}</ol>
        </details>
      ))}
    </section>
  )
}
