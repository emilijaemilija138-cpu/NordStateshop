import PartnerQuote from '@/components/PartnerQuote'

export default function PartnerPage() {
  return (
    <section>
      <div className="container">
        <div className="eyebrow">Partneriams</div>
        <h2>Perpardavimo pasiūlymas klientui</h2>
        <p className="muted">
          Susidėk produktus į krepšelį, pasirink antkainį ir sugeneruok pasiūlymą klientui.
        </p>
        <PartnerQuote />
      </div>
    </section>
  )
}
