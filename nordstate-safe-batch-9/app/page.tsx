import Link from 'next/link'
import ProductSection from '@/components/catalog/ProductSection'

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container">
          <div className="eyebrow">NordState OS</div>
          <h1>Statybinių medžiagų platforma su AI pagalbininku.</h1>
          <p>Katalogas, B2B užklausos, krepšelis, partnerių maržos, tiekėjų CRM, sąskaitos ir AI medžiagų planavimas.</p>
          <div className="actions">
            <Link className="btn primary" href="/products">Noriu pirkti</Link>
            <Link className="btn black" href="/request">Esu įmonė</Link>
            <Link className="btn" href="/ai">AI medžiagų planas</Link>
            <Link className="btn" href="/suppliers/apply">Esu tiekėjas</Link>
          </div>
        </div>
      </section>

      <section>
        <div className="container grid4">
          <Link className="card" href="/categories"><h3>Kategorijos</h3><p className="muted">Greitas kelias į katalogą.</p></Link>
          <Link className="card" href="/featured"><h3>TOP produktai</h3><p className="muted">Rekomenduojami produktai.</p></Link>
          <Link className="card" href="/ai"><h3>AI planas</h3><p className="muted">Pagal objekto aprašymą pasiūlo medžiagas.</p></Link>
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
