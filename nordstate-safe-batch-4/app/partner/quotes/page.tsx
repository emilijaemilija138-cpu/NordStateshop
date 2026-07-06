import QuoteManager from '@/components/partner/QuoteManager'

export default function PartnerQuotesPage() {
  return (
    <section>
      <div className="container">
        <div className="eyebrow">Partnerio pasiūlymai</div>
        <h2>Pasiūlymų valdymas</h2>
        <p className="muted">Iš krepšelio gali kurti pasiūlymą klientui, užsidėti maržą ir išsaugoti DB.</p>
        <QuoteManager />
      </div>
    </section>
  )
}
