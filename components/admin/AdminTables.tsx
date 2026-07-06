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
      <thead><tr><th>Klientas</th><th>Kontaktai</th><th>Suma</th><th>Statusas</th></tr></thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row.id}>
            <td>{row.customer_name}</td>
            <td>{row.customer_email}<br />{row.customer_phone}</td>
            <td>{eur(row.total)}</td>
            <td>{row.status}</td>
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
  const [rows, setRows] = useState<any[]>([])

  useEffect(() => {
    load()
  }, [])

  async function load() {
    const { data } = await supabase
      .from('suppliers')
      .select('*')
      .order('created_at', { ascending: false })

    setRows(data || [])
  }

  async function add(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)

    const { error } = await supabase.from('suppliers').insert({
      name: String(form.get('name') || ''),
      country: String(form.get('country') || ''),
      email: String(form.get('email') || ''),
      website: String(form.get('website') || ''),
      notes: String(form.get('notes') || ''),
      status: 'new'
    })

    if (error) {
      alert(error.message)
      return
    }

    event.currentTarget.reset()
    load()
  }

  return (
    <div className="grid2">
      <div className="panel">
        <h3>Pridėti tiekėją</h3>
        <form className="form" onSubmit={add}>
          <input name="name" placeholder="Tiekėjas" required />
          <input name="country" placeholder="Šalis" />
          <input name="email" placeholder="El. paštas" />
          <input name="website" placeholder="Svetainė" />
          <textarea name="notes" placeholder="Pastabos, MOQ, private label..." />
          <button className="btn primary" type="submit">Išsaugoti</button>
        </form>
      </div>

      <div className="panel">
        <h3>Tiekėjai</h3>
        <table className="table">
          <thead><tr><th>Tiekėjas</th><th>Kontaktai</th><th>Statusas</th></tr></thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.id}>
                <td>{row.name}<br />{row.country}</td>
                <td>{row.email}<br />{row.website}</td>
                <td>{row.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
