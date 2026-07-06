export default function LaunchChecklist() {
  return (
    <div className="grid2">
      <div className="panel">
        <h3>Paleidimo checklist</h3>
        <table className="table">
          <tbody>
            <tr><td>1</td><td>Visi Batch 1–10 failai įkelti į GitHub</td></tr>
            <tr><td>2</td><td>Supabase SQL paleistas iš COPY_THIS_FINAL_SQL.sql</td></tr>
            <tr><td>3</td><td>Supabase Authentication sukurtas admin user</td></tr>
            <tr><td>4</td><td>Admin user įrašytas į profiles kaip owner</td></tr>
            <tr><td>5</td><td>Vercel env variables įrašyti</td></tr>
            <tr><td>6</td><td>Deploy per Vercel</td></tr>
          </tbody>
        </table>
      </div>

      <div className="panel">
        <h3>Kas jau veikia</h3>
        <ul>
          <li>Katalogas</li>
          <li>Produkto puslapiai</li>
          <li>Krepšelis</li>
          <li>Checkout</li>
          <li>Paysera bankinis pavedimas</li>
          <li>Proforma / sąskaita</li>
          <li>Admin login</li>
          <li>Produktų valdymas</li>
          <li>Kategorijos</li>
          <li>Užsakymai</li>
          <li>B2B užklausos</li>
          <li>Tiekėjų CRM</li>
          <li>Partnerių sistema</li>
          <li>Klientų paskyros</li>
          <li>AI medžiagų planas</li>
        </ul>
      </div>
    </div>
  )
}
