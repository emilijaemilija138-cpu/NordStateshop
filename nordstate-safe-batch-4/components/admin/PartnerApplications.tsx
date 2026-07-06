'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'

export default function PartnerApplications() {
  const [rows, setRows] = useState<any[]>([])
  const [message, setMessage] = useState('')

  useEffect(() => { load() }, [])

  async function load() {
    const { data, error } = await supabase.from('partner_applications').select('*').order('created_at', { ascending: false })
    if (error) return alert(error.message)
    setRows(data || [])
  }

  async function setStatus(id: string, status: string) {
    const { error } = await supabase.from('partner_applications').update({ status }).eq('id', id)
    if (error) return alert(error.message)
    setMessage('Statusas atnaujintas')
    load()
  }

  return (
    <>
      {message && <div className="notice success">{message}</div>}
      <div className="panel">
        <h3>Partnerių anketos</h3>
        <table className="table">
          <thead><tr><th>Partneris</th><th>Kontaktai</th><th>Veikla</th><th>Žinutė</th><th>Statusas</th><th></th></tr></thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.id}>
                <td><b>{row.name}</b><br /><span className="muted">{row.company} · {row.city}</span></td>
                <td>{row.email}<br />{row.phone}</td>
                <td>{row.activity}</td>
                <td>{row.message}</td>
                <td>{row.status}</td>
                <td><div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                  <button className="btn" onClick={() => setStatus(row.id, 'approved')}>Patvirtinti</button>
                  <button className="btn" onClick={() => setStatus(row.id, 'rejected')}>Atmesti</button>
                </div></td>
              </tr>
            ))}
          </tbody>
        </table>
        {!rows.length && <div className="notice">Partnerių anketų dar nėra.</div>}
      </div>
    </>
  )
}
