import InvoiceView from '@/components/orders/InvoiceView'

export default function InvoicePage({ params }: { params: { id: string } }) {
  return (
    <section>
      <div className="container">
        <InvoiceView id={params.id} />
      </div>
    </section>
  )
}
