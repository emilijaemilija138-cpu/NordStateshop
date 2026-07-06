import Link from 'next/link'
import ProductSection from '@/components/catalog/ProductSection'

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container">
          <div className="eyebrow">NordState OS</div>
          <h1>Statybinių medžiagų platforma pirkėjams, įmonėms, partneriams ir tiekėjams.</h1>
          <p>Katalogas, B2B užklausos, krepšelis, partnerių maržos, tiekėjų CRM ir admin valdymas vienoje sistemoje.</p>
          <div className="actions">
            <Link className="btn primary" href="/products">Noriu pirkti</Link>
            <Link className="btn black" href="/request">Esu įmonė</Link>
            <Link className="btn" href="/partner">Noriu perparduoti</Link>
            <Link className="btn" href="/suppliers/apply">Esu tiekėjas</Link>
          </div>
        </div>
      </section>

      <section>
        <div className="container grid4">
          <Link className="card" href="/categories"><h3>Kategorijos</h3><p className="muted">Greitas kelias į katalogą.</p></Link>
          <Link className="card" href="/featured"><h3>TOP produktai</h3><p className="muted">Rekomenduojami produktai.</p></Link>
          <Link className="card" href="/sale"><h3>Akcijos</h3><p className="muted">Akcijiniai pasiūlymai.</p></Link>
          <Link className="card" href="/suppliers/apply"><h3>Tiekėjams</h3><p className="muted">Pasiūlykite produktus platformai.</p></Link>
        </div>
      </section>

      <section>
        <div className="container">
          <ProductSection title="TOP produktai" filter="featured" />
        </div>
      </section>
    </>
  )
}
