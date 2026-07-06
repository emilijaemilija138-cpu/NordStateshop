'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'

export default function Stats() {
  const [stats, setStats] = useState({
    products: 0,
    orders: 0,
    requests: 0,
    suppliers: 0
  })

  useEffect(() => {
    load()
  }, [])

  async function load() {
    const [products, orders, requests, suppliers] = await Promise.all([
      supabase.from('products').select('id', { count: 'exact', head: true }),
      supabase.from('orders').select('id', { count: 'exact', head: true }),
      supabase.from('b2b_requests').select('id', { count: 'exact', head: true }),
      supabase.from('suppliers').select('id', { count: 'exact', head: true })
    ])

    setStats({
      products: products.count || 0,
      orders: orders.count || 0,
      requests: requests.count || 0,
      suppliers: suppliers.count || 0
    })
  }

  return (
    <div className="grid4">
      <div className="card"><h3>{stats.products}</h3><p className="muted">Produktai</p></div>
      <div className="card"><h3>{stats.orders}</h3><p className="muted">Užsakymai</p></div>
      <div className="card"><h3>{stats.requests}</h3><p className="muted">Užklausos</p></div>
      <div className="card"><h3>{stats.suppliers}</h3><p className="muted">Tiekėjai</p></div>
    </div>
  )
}
