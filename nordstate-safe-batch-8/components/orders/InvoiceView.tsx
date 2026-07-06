'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { eur } from '@/lib/format'
import { company } from '@/lib/company'
import type { Order, OrderItem } from '@/lib/order'

export default function InvoiceView({ id }: { id: string }) {
  const [order, setOrder] = useState<Order | null>(null)
  const [items, setItems] = useState<OrderItem[]>([])
  const [error, setError] = useState('')

  useEffect(() => { load() }, [id])

  async function load() {
    const { data: orderData, error: orderError } = await supabase.from('orders').select('*').eq('id', id).single()
    if (orderError) {
      setError(orderError.message)
      return
    }

    setOrder(orderData as Order)

    const { data: itemData } = await supabase.from('order_items').select('*').eq('order_id', id).order('created_at', { ascending: true })
    setItems((itemData || []) as OrderItem[])
  }

  if (error) return <div className="notice danger">{error}</div>
  if (!order) return <div className="notice">Kraunama...</div>

  const invoiceNumber = order.invoice_number || `PRO-${order.id.slice(0, 8).toUpperCase()}`
  const vat = Number(order.total || 0) * 0.21
  const totalWithVat = Number(order.total || 0) * 1.21

  return (
    <div className="panel" style={{ background: '#fff' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 20, flexWrap: 'wrap' }}>
        <div>
          <h2>NORDSTATE</h2>
          <p className="muted">
            {company.name}<br />
            {company.address}<br />
            {company.email}<br />
            {company.code && <>Įm. kodas: {company.code}<br /></>}
            {company.vat && <>PVM: {company.vat}<br /></>}
          </p>
        </div>
        <div>
          <h3>Proforma / Sąskaita</h3>
          <p>Nr. <b>{invoiceNumber}</b></p>
          <p>Data: {new Date(order.created_at).toLocaleDateString('lt-LT')}</p>
          <p>Statusas: <b>{order.payment_status || 'unpaid'}</b></p>
        </div>
      </div>

      <hr style={{ margin: '24px 0', border: 0, borderTop: '1px solid #e5e7eb' }} />

      <div className="grid2">
        <div>
          <h3>Pirkėjas</h3>
          <p>
            <b>{order.company_name || order.customer_name}</b><br />
            {order.company_code && <>Įm. kodas: {order.company_code}<br /></>}
            {order.vat_code && <>PVM: {order.vat_code}<br /></>}
            {order.customer_email}<br />
            {order.customer_phone}<br />
            {order.billing_address}
          </p>
        </div>
        <div>
          <h3>Pristatymas</h3>
          <p>{order.delivery_address || 'Nenurodyta'}</p>
          <h3>Mokėjimas</h3>
          <p>
            Metodas: {order.payment_method}<br />
            Statusas: {order.payment_status}<br />
            Bankas: {company.bank}<br />
            IBAN: <b>{company.iban}</b>
          </p>
        </div>
      </div>

      <table className="table" style={{ marginTop: 24 }}>
        <thead><tr><th>Prekė</th><th>SKU</th><th>Kiekis</th><th>Vnt. kaina</th><th>Suma</th></tr></thead>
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

      <div style={{ marginTop: 24, display: 'grid', justifyContent: 'end' }}>
        <p>Be PVM: <b>{eur(order.total)}</b></p>
        <p>PVM 21%: <b>{eur(vat)}</b></p>
        <h2>Viso su PVM: {eur(totalWithVat)}</h2>
      </div>

      <div className="notice" style={{ marginTop: 24 }}>
        Mokant pavedimu per Paysera, paskirtyje įrašykite sąskaitos numerį: <b>{invoiceNumber}</b>
      </div>

      <button className="btn black" type="button" onClick={() => window.print()}>Spausdinti / Save as PDF</button>
    </div>
  )
}
