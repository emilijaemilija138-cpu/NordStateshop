import ProductSection from '@/components/catalog/ProductSection'

export default function NewPage() {
  return (
    <section>
      <div className="container">
        <div className="eyebrow">Naujienos</div>
        <ProductSection title="Naujausi produktai" filter="new" />
      </div>
    </section>
  )
}
