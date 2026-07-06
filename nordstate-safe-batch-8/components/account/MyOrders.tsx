'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { eur } from '@/lib/format'

export default function MyOrders() {
  const [orders, setOrders] = useState<any[]>([])

  useEffect(() => { load() }, [])

  async function load() {
    const { data: userData } = await supabase.auth.getUser()
    const email = userData.user?.email
    if (!email) return

    const { data, error } = await supabase
      .from('orders')
      .select('*')
      .eq('customer_email', email)
      .order('created_at', { ascending: false })

    if (error) return alert(error.message)
    setOrders(data || [])
  }

  return (
    <div className="panel">
      <h3>Mano užsakymai</h3>
      <table className="table">
        <thead><tr><th>Data</th><th>Suma</th><th>Mokėjimas</th><th>Statusas</th><th></th></tr></thead>
        <tbody>
          {orders.map((order) => (
            <tr key={order.id}>
              <td>{new Date(order.created_at).toLocaleDateString('lt-LT')}</td>
              <td>{eur(order.total)}</td>
              <td>{order.payment_method}<br /><span className="muted">{order.payment_status}</span></td>
              <td>{order.status}</td>
              <td><a className="btn" href={`/account/orders/${order.id}`}>Atidaryti</a></td>
            </tr>
          ))}
        </tbody>
      </table>
      {!orders.length && <div className="notice">Užsakymų dar nėra arba jie buvo pateikti kitu el. paštu.</div>}
    </div>
  )
}
