import PartnerRegisterForm from '@/components/partner/PartnerRegisterForm'

export default function PartnerRegisterPage() {
  return (
    <section>
      <div className="container grid2">
        <div>
          <div className="eyebrow">Partnerio anketa</div>
          <h2>Tapk NordState partneriu.</h2>
          <p className="muted">Meistrai ir mažos įmonės galės pirkti B2B kainomis, užsidėti savo maržą ir siųsti pasiūlymus klientams.</p>
          <div className="notice">Šita forma sukuria partnerio užklausą admin panelėje.</div>
        </div>
        <PartnerRegisterForm />
      </div>
    </section>
  )
}
