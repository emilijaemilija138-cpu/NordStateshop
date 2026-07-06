import InvoiceView from '@/components/orders/InvoiceView'

export default function AccountOrderDetailPage({ params }: { params: { id: string } }) {
  return (
    <>
      <div className="eyebrow">Užsakymas</div>
      <h2>Mano užsakymas</h2>
      <InvoiceView id={params.id} />
    </>
  )
}
