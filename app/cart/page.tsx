import CartView from '@/components/CartView'

export default function CartPage() {
  return (
    <section>
      <div className="container">
        <div className="eyebrow">Krepšelis</div>
        <h2>Jūsų prekės</h2>
        <p className="muted">Čia galite tęsti pirkimą arba sugeneruoti pasiūlymą savo klientui.</p>
        <CartView />
      </div>
    </section>
  )
}
