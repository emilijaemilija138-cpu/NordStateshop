import Link from 'next/link'

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container">
          <div className="eyebrow">Construction Supply Platform</div>
          <h1>Medžiagos, B2B užklausos ir perpardavimas vienoje sistemoje.</h1>
          <p>Pradžia realiai platformai: katalogas, užsakymai, adminas, tiekėjai ir partnerių modelis.</p>
          <div className="actions">
            <Link className="btn primary" href="/products">Noriu pirkti</Link>
            <Link className="btn black" href="/request">Esu įmonė</Link>
            <Link className="btn" href="/partner">Noriu perparduoti</Link>
          </div>
        </div>
      </section>

      <section>
        <div className="container grid3">
          <div className="card"><h3>Perku sau</h3><p className="muted">Katalogas ir užsakymas.</p></div>
          <div className="card dark"><h3>Perparduodu</h3><p>Maržos ir pasiūlymai klientams.</p></div>
          <div className="card"><h3>Turiu objektą</h3><p className="muted">B2B užklausa adminui.</p></div>
        </div>
      </section>
    </>
  )
}
