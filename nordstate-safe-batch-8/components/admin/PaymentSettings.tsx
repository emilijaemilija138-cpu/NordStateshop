export default function PaymentSettings() {
  return (
    <div className="grid2">
      <div className="panel">
        <h3>Paysera bankinis pavedimas</h3>
        <p className="muted">Šitas etapas naudoja Paysera kaip bankinę sąskaitą pavedimams.</p>
        <p>Vercel Environment Variables:</p>
        <table className="table">
          <tbody>
            <tr><td>NEXT_PUBLIC_PAYSERA_IBAN</td><td>Tavo Paysera IBAN</td></tr>
            <tr><td>NEXT_PUBLIC_COMPANY_NAME</td><td>MB NordState</td></tr>
            <tr><td>NEXT_PUBLIC_COMPANY_CODE</td><td>Įmonės kodas</td></tr>
            <tr><td>NEXT_PUBLIC_COMPANY_VAT</td><td>PVM kodas</td></tr>
            <tr><td>NEXT_PUBLIC_COMPANY_ADDRESS</td><td>Adresas</td></tr>
          </tbody>
        </table>
      </div>

      <div className="panel">
        <h3>Paysera Checkout vėliau</h3>
        <p className="muted">Automatiniam kortelių/banko apmokėjimui reikės Paysera Checkout projekto.</p>
        <p>Reikės:</p>
        <ul>
          <li>Paysera projectid</li>
          <li>Paysera sign_password</li>
          <li>Callback URL</li>
          <li>Success/Cancel URL</li>
        </ul>
        <div className="notice">Šitų raktų viešai nedėk į frontend. Juos reikės laikyti server-side env.</div>
      </div>
    </div>
  )
}
