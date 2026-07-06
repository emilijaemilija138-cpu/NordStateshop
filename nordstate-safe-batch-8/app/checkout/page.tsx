import OrderCheckout from '@/components/orders/OrderCheckout'

export default function CheckoutPage() {
  return (
    <section>
      <div className="container">
        <div className="eyebrow">Checkout</div>
        <h2>Užsakymo pateikimas</h2>
        <p className="muted">Šiame etape veikia Paysera bankinis pavedimas, užsakymo išsaugojimas, eilutės ir sąskaita/proforma.</p>
        <OrderCheckout />
      </div>
    </section>
  )
}
