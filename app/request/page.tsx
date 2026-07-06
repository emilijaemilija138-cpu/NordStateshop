import B2BForm from '@/components/B2BForm'

export default function RequestPage() {
  return (
    <section>
      <div className="container grid2">
        <div>
          <div className="eyebrow">B2B</div>
          <h2>Objekto užklausa</h2>
          <p className="muted">Užklausa išsaugoma admin panelėje.</p>
        </div>
        <B2BForm />
      </div>
    </section>
  )
}
