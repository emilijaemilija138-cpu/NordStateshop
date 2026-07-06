'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import type { SupplierOffer } from '@/lib/supplier'

export default function SupplierOffers() {
  const [rows, setRows] = useState<SupplierOffer[]>([])

  useEffect(() => { load() }, [])

  async function load() {
    const { data, error } = await supabase.from('supplier_offers').select('*').order('created_at', { ascending: false })
    if (error) return alert(error.message)
    setRows((data || []) as SupplierOffer[])
  }

  async function setStatus(id: string, status: string) {
    const { error } = await supabase.from('supplier_offers').update({ status }).eq('id', id)
    if (error) return alert(error.message)
    load()
  }

  return (
    <div className="panel">
      <h3>Tiekėjų pasiūlymai</h3>
      <table className="table">
        <thead><tr><th>Tiekėjas</th><th>Kontaktai</th><th>Kategorijos</th><th>Žinutė</th><th>Statusas</th><th></th></tr></thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id}>
              <td><b>{row.supplier_name}</b><br /><span className="muted">{row.country}</span></td>
              <td>{row.contact}</td>
              <td>{row.categories}</td>
              <td>{row.message}</td>
              <td>{row.status}</td>
              <td><div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                <button className="btn" onClick={() => setStatus(row.id, 'contacted')}>Susisiekta</button>
                <button className="btn" onClick={() => setStatus(row.id, 'approved')}>Patvirtinti</button>
              </div></td>
            </tr>
          ))}
        </tbody>
      </table>
      {!rows.length && <div className="notice">Tiekėjų pasiūlymų dar nėra.</div>}
    </div>
  )
}
