import SupplierManager from '@/components/admin/SupplierManager'

export default function AdminSuppliersPage() {
  return (
    <>
      <div className="eyebrow">Tiekėjai</div>
      <h2>Tiekėjų CRM</h2>
      <p className="muted">Čia valdai gamintojus, MOQ, private label galimybes, kontaktus ir sąlygas.</p>
      <SupplierManager />
    </>
  )
}
