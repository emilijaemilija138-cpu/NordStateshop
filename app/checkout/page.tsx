import CheckoutForm from '@/components/CheckoutForm'

export default function CheckoutPage() {
  return (
    <section>
      <div className="container grid2">
        <div>
          <div className="eyebrow">Checkout</div>
          <h2>Užsakymas</h2>
          <p className="muted">Mokėjimai bus prijungti vėliau su Paysera API raktais.</p>
        </div>
        <CheckoutForm />
      </div>
    </section>
  )
}
