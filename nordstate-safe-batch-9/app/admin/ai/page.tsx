import ProductDescriptionGenerator from '@/components/admin/ProductDescriptionGenerator'

export default function AdminAIPage() {
  return (
    <>
      <div className="eyebrow">AI</div>
      <h2>AI įrankiai adminui</h2>
      <p className="muted">Šitas etapas veikia be OpenAI API. Vėliau čia prijungsime tikrą AI generavimą.</p>
      <ProductDescriptionGenerator />
    </>
  )
}
