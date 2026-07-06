'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { eur } from '@/lib/format'
import type { Order, OrderItem } from '@/lib/order'

export default function OrderDetail({ id }: { id: string }) {
  const [order, setOrder] = useState<Order | null>(null)
  const [items, setItems] = useState<OrderItem[]>([])
  const [message, setMessage] = useState('')

  useEffect(() => { load() }, [id])

  async function load() {
    const { data, error } = await supabase.from('orders').select('*').eq('id', id).single()
    if (error) return alert(error.message)
    setOrder(data as Order)

    const { data: itemData } = await supabase.from('order_items').select('*').eq('order_id', id).order('created_at', { ascending: true })
    setItems((itemData || []) as OrderItem[])
  }

  async function save(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)

    const { error } = await supabase.from('orders').update({
      status: String(form.get('status') || 'new'),
      payment_status: String(form.get('payment_status') || 'unpaid'),
      invoice_number: String(form.get('invoice_number') || ''),
      notes: String(form.get('notes') || '')
    }).eq('id', id)

    if (error) return alert(error.message)

    setMessage('Užsakymas atnaujintas')
    load()
  }

  if (!order) return <div className="notice">Kraunama...</div>

  return (
    <>
      {message && <div className="notice success">{message}</div>}
      <div className="grid2">
        <div className="panel">
          <h3>Užsakymo informacija</h3>
          <p><b>{order.customer_name}</b><br />{order.customer_email}<br />{order.customer_phone}</p>
          <p>Įmonė: {order.company_name}<br />Kodas: {order.company_code}<br />PVM: {order.vat_code}</p>
          <p>Suma be PVM: <b>{eur(order.total)}</b></p>
          <a className="btn primary" href={`/invoice/${order.id}`}>Atidaryti sąskaitą</a>
        </div>

        <div className="panel">
          <h3>Statusai</h3>
          <form className="form" onSubmit={save}>
            <select name="status" defaultValue={order.status}>
              <option value="new">Naujas</option>
              <option value="processing">Vykdomas</option>
              <option value="completed">Užbaigtas</option>
              <option value="cancelled">Atšauktas</option>
            </select>
            <select name="payment_status" defaultValue={order.payment_status || 'unpaid'}>
              <option value="unpaid">Neapmokėta</option>
              <option value="paid">Apmokėta</option>
              <option value="partially_paid">Dalinai apmokėta</option>
              <option value="refunded">Grąžinta</option>
            </select>
            <input name="invoice_number" placeholder="Sąskaitos numeris" defaultValue={order.invoice_number || ''} />
            <textarea name="notes" placeholder="Pastabos" defaultValue={order.notes || ''} />
            <button className="btn primary" type="submit">Išsaugoti</button>
          </form>
        </div>
      </div>

      <div className="panel" style={{ marginTop: 22 }}>
        <h3>Užsakymo eilutės</h3>
        <table className="table">
          <thead><tr><th>Prekė</th><th>SKU</th><th>Kiekis</th><th>Kaina</th><th>Suma</th></tr></thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.id}>
                <td>{item.product_name}</td>
                <td>{item.sku}</td>
                <td>{item.quantity}</td>
                <td>{eur(item.unit_price)}</td>
                <td>{eur(item.line_total)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  )
}
