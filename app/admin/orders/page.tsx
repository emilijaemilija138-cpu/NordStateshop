import { OrdersTable } from '@/components/admin/AdminTables'

export default function AdminOrdersPage() {
  return (
    <>
      <div className="eyebrow">Užsakymai</div>
      <h2>Užsakymai</h2>
      <OrdersTable />
    </>
  )
}
