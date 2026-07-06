import MaterialPlanner from '@/components/ai/MaterialPlanner'

export default function AIPage() {
  return (
    <section>
      <div className="container">
        <div className="eyebrow">AI pagalbininkas</div>
        <h2>Objekto medžiagų planas</h2>
        <p className="muted">Šitas etapas veikia be OpenAI rakto: naudoja taisyklių pagrindą. Vėliau prijungsime tikrą AI per API.</p>
        <MaterialPlanner />
      </div>
    </section>
  )
}
