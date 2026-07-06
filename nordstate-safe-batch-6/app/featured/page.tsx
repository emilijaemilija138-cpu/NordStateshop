import ProductSection from '@/components/catalog/ProductSection'

export default function FeaturedPage() {
  return (
    <section>
      <div className="container">
        <div className="eyebrow">TOP</div>
        <ProductSection title="Rekomenduojami produktai" filter="featured" />
      </div>
    </section>
  )
}
