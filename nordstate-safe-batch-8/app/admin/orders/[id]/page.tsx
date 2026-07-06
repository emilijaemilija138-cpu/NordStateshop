import OrderDetail from '@/components/admin/OrderDetail'

export default function AdminOrderDetailPage({ params }: { params: { id: string } }) {
  return (
    <>
      <div className="eyebrow">Užsakymas</div>
      <h2>Užsakymo detalės</h2>
      <OrderDetail id={params.id} />
    </>
  )
}
