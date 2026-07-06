export default function EmailSettings() {
  return (
    <div className="grid2">
      <div className="panel">
        <h3>Email pranešimų planas</h3>
        <p className="muted">Dabar užklausos ir užsakymai saugomi DB. Batch 9 paruošia vietą email integracijai.</p>
        <table className="table">
          <tbody>
            <tr><td>Užsakymas sukurtas</td><td>Laiškas klientui + adminui</td></tr>
            <tr><td>B2B užklausa</td><td>Laiškas adminui</td></tr>
            <tr><td>Partnerio anketa</td><td>Laiškas adminui</td></tr>
            <tr><td>Tiekėjo pasiūlymas</td><td>Laiškas adminui</td></tr>
          </tbody>
        </table>
      </div>

      <div className="panel">
        <h3>Ko reikės vėliau</h3>
        <p>Rekomenduojama naudoti Resend, nes Vercel su juo veikia paprasčiau.</p>
        <table className="table">
          <tbody>
            <tr><td>RESEND_API_KEY</td><td>Server-side raktas</td></tr>
            <tr><td>ADMIN_EMAIL</td><td>Tavo Gmail / verslo el. paštas</td></tr>
            <tr><td>FROM_EMAIL</td><td>pvz. info@nordstate.lt</td></tr>
          </tbody>
        </table>
        <div className="notice">Gmail SMTP galima, bet su Vercel dažnai patogiau naudoti Resend arba SendGrid.</div>
      </div>
    </div>
  )
}
