import CategoryList from '@/components/catalog/CategoryList'

export default function CategoriesPage() {
  return (
    <section>
      <div className="container">
        <div className="eyebrow">Kategorijos</div>
        <h2>Produktų kategorijos</h2>
        <CategoryList />
      </div>
    </section>
  )
}
