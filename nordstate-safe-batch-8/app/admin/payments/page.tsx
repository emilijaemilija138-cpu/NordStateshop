import PaymentSettings from '@/components/admin/PaymentSettings'

export default function AdminPaymentsPage() {
  return (
    <>
      <div className="eyebrow">Mokėjimai</div>
      <h2>Paysera / mokėjimų nustatymai</h2>
      <PaymentSettings />
    </>
  )
}
