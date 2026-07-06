'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { eur } from '@/lib/format'

export function OrdersTable() {
  const [rows, setRows] = useState<any[]>([])

  useEffect(() => {
    supabase
      .from('orders')
      .select('*')
      .order('created_at', { ascending: false })
      .then(({ data }) => setRows(data || []))
  }, [])

  return (
    <table className="table">
      <thead><tr><th>Klientas</th><th>Kontaktai</th><th>Suma</th><th>Statusas</th><th></th></tr></thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row.id}>
            <td>{row.customer_name}</td>
            <td>{row.customer_email}<br />{row.customer_phone}</td>
            <td>{eur(row.total)}<br /><span className="muted">{row.payment_status}</span></td>
            <td>{row.status}</td>
            <td><a className="btn" href={`/admin/orders/${row.id}`}>Atidaryti</a></td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

export function RequestsTable() {
  const [rows, setRows] = useState<any[]>([])

  useEffect(() => {
    supabase
      .from('b2b_requests')
      .select('*')
      .order('created_at', { ascending: false })
      .then(({ data }) => setRows(data || []))
  }, [])

  return (
    <table className="table">
      <thead><tr><th>Įmonė</th><th>Kontaktas</th><th>Žinutė</th><th>Statusas</th></tr></thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row.id}>
            <td>{row.company}<br />{row.contact_name}</td>
            <td>{row.contact}</td>
            <td>{row.message}</td>
            <td>{row.status}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

export function SupplierManager() {
  return (
    <div className="notice">
      Tiekėjų valdymas perkeltas į atskirą komponentą nuo Batch 7: components/admin/SupplierManager.tsx
    </div>
  )
}
