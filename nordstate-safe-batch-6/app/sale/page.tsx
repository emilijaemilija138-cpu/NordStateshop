import ProductSection from '@/components/catalog/ProductSection'

export default function SalePage() {
  return (
    <section>
      <div className="container">
        <div className="eyebrow">Akcijos</div>
        <ProductSection title="Akcijiniai produktai" filter="sale" />
      </div>
    </section>
  )
}
