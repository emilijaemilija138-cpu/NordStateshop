import ClientManager from '@/components/partner/ClientManager'

export default function PartnerClientsPage() {
  return (
    <section>
      <div className="container">
        <div className="eyebrow">Partnerio klientai</div>
        <h2>Klientų sąrašas</h2>
        <p className="muted">Čia partneris gali kaupti klientus, kuriems vėliau generuos medžiagų pasiūlymus.</p>
        <ClientManager />
      </div>
    </section>
  )
}
