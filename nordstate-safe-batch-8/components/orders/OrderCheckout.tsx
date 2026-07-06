'use client'

import { useEffect, useState } from 'react'
import { cartTotal, clearCart, getCart } from '@/lib/cart'
import { supabase } from '@/lib/supabase'
import { eur } from '@/lib/format'
import type { CartLine } from '@/lib/cart'

export default function OrderCheckout() {
  const [lines, setLines] = useState<CartLine[]>([])
  const [doneId, setDoneId] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    setLines(getCart())
  }, [])

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!lines.length) return alert('Krepšelis tuščias')

    setLoading(true)
    const form = new FormData(event.currentTarget)
    const total = cartTotal(lines)

    const { data, error } = await supabase.from('orders').insert({
      customer_name: String(form.get('customer_name') || ''),
      customer_email: String(form.get('customer_email') || ''),
      customer_phone: String(form.get('customer_phone') || ''),
      company_name: String(form.get('company_name') || ''),
      company_code: String(form.get('company_code') || ''),
      vat_code: String(form.get('vat_code') || ''),
      billing_address: String(form.get('billing_address') || ''),
      delivery_address: String(form.get('delivery_address') || ''),
      notes: String(form.get('notes') || ''),
      total,
      payment_method: String(form.get('payment_method') || 'paysera_bank_transfer'),
      payment_status: 'unpaid',
      status: 'new'
    }).select('id').single()

    if (error) {
      setLoading(false)
      alert(error.message)
      return
    }

    const orderId = data?.id

    if (orderId) {
      const items = lines.map((line) => ({
        order_id: orderId,
        product_id: line.product.id,
        product_name: line.product.name,
        sku: line.product.sku,
        quantity: line.quantity,
        unit_price: Number(line.product.price || 0),
        line_total: Number(line.product.price || 0) * line.quantity
      }))

      const { error: itemsError } = await supabase.from('order_items').insert(items)

      if (itemsError) {
        setLoading(false)
        alert(itemsError.message)
        return
      }

      clearCart()
      setDoneId(orderId)
    }

    setLoading(false)
  }

  if (doneId) {
    return (
      <div className="panel">
        <div className="notice success">Užsakymas sukurtas.</div>
        <p>Užsakymo ID: <b>{doneId}</b></p>
        <p className="muted">Mokėjimas: Paysera bankinis pavedimas. Sąskaitą / proformą gali atsispausdinti.</p>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <a className="btn primary" href={`/invoice/${doneId}`}>Atidaryti sąskaitą / proformą</a>
          <a className="btn" href="/products">Grįžti į katalogą</a>
        </div>
      </div>
    )
  }

  const total = cartTotal(lines)

  return (
    <div className="grid2">
      <div className="panel">
        <h3>Užsakymo prekės</h3>
        {!lines.length && <div className="notice">Krepšelis tuščias. <a href="/products"><b>Eiti į katalogą</b></a></div>}
        <table className="table">
          <thead><tr><th>Prekė</th><th>Kiekis</th><th>Suma</th></tr></thead>
          <tbody>
            {lines.map((line) => (
              <tr key={line.product.id}>
                <td>{line.product.name}<br /><span className="muted">{line.product.sku}</span></td>
                <td>{line.quantity}</td>
                <td>{eur(Number(line.product.price || 0) * line.quantity)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <h2 style={{ marginTop: 18 }}>Viso be PVM: {eur(total)}</h2>
      </div>

      <div className="panel">
        <h3>Kliento duomenys</h3>
        <form className="form" onSubmit={submit}>
          <input name="customer_name" placeholder="Vardas / kontaktinis asmuo" required />
          <input name="customer_email" type="email" placeholder="El. paštas" required />
          <input name="customer_phone" placeholder="Telefonas" />
          <input name="company_name" placeholder="Įmonės pavadinimas" />
          <input name="company_code" placeholder="Įmonės kodas" />
          <input name="vat_code" placeholder="PVM kodas" />
          <input name="billing_address" placeholder="Sąskaitos adresas" />
          <input name="delivery_address" placeholder="Pristatymo adresas" />
          <select name="payment_method">
            <option value="paysera_bank_transfer">Paysera bankinis pavedimas</option>
            <option value="paysera_checkout_pending">Paysera Checkout — bus prijungta su API</option>
          </select>
          <textarea name="notes" placeholder="Pastabos užsakymui" />
          <button className="btn primary" type="submit" disabled={loading || !lines.length}>{loading ? 'Kuriama...' : 'Pateikti užsakymą'}</button>
        </form>
      </div>
    </div>
  )
}
