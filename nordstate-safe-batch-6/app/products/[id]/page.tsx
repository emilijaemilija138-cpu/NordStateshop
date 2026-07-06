import ProductDetail from '@/components/catalog/ProductDetail'

export default function ProductDetailPage({ params }: { params: { id: string } }) {
  return (
    <section>
      <div className="container">
        <ProductDetail id={params.id} />
      </div>
    </section>
  )
}
