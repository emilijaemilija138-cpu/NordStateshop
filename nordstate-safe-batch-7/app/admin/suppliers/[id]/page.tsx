import SupplierDetail from '@/components/admin/SupplierDetail'

export default function SupplierDetailPage({ params }: { params: { id: string } }) {
  return (
    <>
      <div className="eyebrow">Tiekėjas</div>
      <h2>Tiekėjo kortelė</h2>
      <SupplierDetail id={params.id} />
    </>
  )
}
