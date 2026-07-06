import PartnerQuote from '@/components/PartnerQuote'

export default function PartnerPage() {
  return (
    <section>
      <div className="container">
        <div className="eyebrow">Partneriams</div>
        <h2>Partnerių kabinetas</h2>
        <p className="muted">Meistrai ir įmonės gali valdyti klientus, kurti pasiūlymus ir perparduoti medžiagas su marža.</p>

        <div className="grid3" style={{ marginTop: 24, marginBottom: 24 }}>
          <div className="card"><h3>Tapti partneriu</h3><p className="muted">Užpildyk partnerio anketą.</p><a className="btn primary" href="/partner/register">Registruotis</a></div>
          <div className="card dark"><h3>Klientai</h3><p>Partnerio klientų sąrašas.</p><a className="btn primary" href="/partner/clients">Klientai</a></div>
          <div className="card"><h3>Pasiūlymai</h3><p className="muted">Iš krepšelio sukurk pasiūlymą klientui.</p><a className="btn black" href="/partner/quotes">Pasiūlymai</a></div>
        </div>

        <PartnerQuote />
      </div>
    </section>
  )
}
