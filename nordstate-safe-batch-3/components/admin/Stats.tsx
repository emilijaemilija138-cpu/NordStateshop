'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { eur } from '@/lib/format'

export default function Stats() {
  const [stats, setStats] = useState({ products: 0, orders: 0, requests: 0, suppliers: 0 })
  const [orders, setOrders] = useState<any[]>([])
  const [requests, setRequests] = useState<any[]>([])

  useEffect(() => { load() }, [])

  async function load() {
    const [products, ordersCount, requestsCount, suppliers, latestOrders, latestRequests] = await Promise.all([
      supabase.from('products').select('id', { count: 'exact', head: true }),
      supabase.from('orders').select('id', { count: 'exact', head: true }),
      supabase.from('b2b_requests').select('id', { count: 'exact', head: true }),
      supabase.from('suppliers').select('id', { count: 'exact', head: true }),
      supabase.from('orders').select('*').order('created_at', { ascending: false }).limit(5),
      supabase.from('b2b_requests').select('*').order('created_at', { ascending: false }).limit(5)
    ])
    setStats({ products: products.count || 0, orders: ordersCount.count || 0, requests: requestsCount.count || 0, suppliers: suppliers.count || 0 })
    setOrders(latestOrders.data || [])
    setRequests(latestRequests.data || [])
  }

  return (
    <>
      <div className="grid4">
        <div className="card"><h3>{stats.products}</h3><p className="muted">Produktai</p></div>
        <div className="card"><h3>{stats.orders}</h3><p className="muted">Užsakymai</p></div>
        <div className="card"><h3>{stats.requests}</h3><p className="muted">Užklausos</p></div>
        <div className="card"><h3>{stats.suppliers}</h3><p className="muted">Tiekėjai</p></div>
      </div>
      <div className="grid2" style={{ marginTop:22 }}>
        <div className="panel"><h3>Naujausi užsakymai</h3><table className="table"><thead><tr><th>Klientas</th><th>Suma</th><th>Statusas</th></tr></thead><tbody>{orders.map((o) => <tr key={o.id}><td>{o.customer_name}</td><td>{eur(o.total)}</td><td>{o.status}</td></tr>)}</tbody></table>{!orders.length && <div className="notice">Užsakymų dar nėra.</div>}</div>
        <div className="panel"><h3>Naujausios B2B užklausos</h3><table className="table"><thead><tr><th>Įmonė</th><th>Kontaktas</th><th>Statusas</th></tr></thead><tbody>{requests.map((r) => <tr key={r.id}><td>{r.company}</td><td>{r.contact}</td><td>{r.status}</td></tr>)}</tbody></table>{!requests.length && <div className="notice">Užklausų dar nėra.</div>}</div>
      </div>
    </>
  )
}
