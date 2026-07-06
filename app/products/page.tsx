import ProductGrid from '@/components/ProductGrid'

export default function ProductsPage() {
  return (
    <section>
      <div className="container">
        <div className="eyebrow">Katalogas</div>
        <h2>Produktai</h2>
        <p className="muted">Produktai kraunami iš Supabase.</p>
        <ProductGrid />
      </div>
    </section>
  )
}
