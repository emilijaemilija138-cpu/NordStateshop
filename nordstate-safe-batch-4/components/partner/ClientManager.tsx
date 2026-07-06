'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import type { PartnerClient } from '@/lib/partner'

export default function ClientManager() {
  const [clients, setClients] = useState<PartnerClient[]>([])
  const [message, setMessage] = useState('')

  useEffect(() => { load() }, [])

  async function load() {
    const { data, error } = await supabase.from('partner_clients').select('*').order('created_at', { ascending: false })
    if (error) return alert(error.message)
    setClients((data || []) as PartnerClient[])
  }

  async function add(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)

    const { error } = await supabase.from('partner_clients').insert({
      name: String(form.get('name') || ''),
      email: String(form.get('email') || ''),
      phone: String(form.get('phone') || ''),
      company: String(form.get('company') || ''),
      notes: String(form.get('notes') || '')
    })

    if (error) return alert(error.message)

    event.currentTarget.reset()
    setMessage('Klientas pridėtas')
    load()
  }

  return (
    <>
      {message && <div className="notice success">{message}</div>}
      <div className="grid2">
        <div className="panel">
          <h3>Pridėti klientą</h3>
          <form className="form" onSubmit={add}>
            <input name="name" placeholder="Kliento vardas" required />
            <input name="company" placeholder="Įmonė" />
            <input name="email" type="email" placeholder="El. paštas" />
            <input name="phone" placeholder="Telefonas" />
            <textarea name="notes" placeholder="Pastabos apie klientą / objektus" />
            <button className="btn primary" type="submit">Pridėti klientą</button>
          </form>
        </div>
        <div className="panel">
          <h3>Klientai</h3>
          <table className="table">
            <thead><tr><th>Klientas</th><th>Kontaktai</th><th>Pastabos</th></tr></thead>
            <tbody>
              {clients.map((client) => (
                <tr key={client.id}>
                  <td><b>{client.name}</b><br /><span className="muted">{client.company}</span></td>
                  <td>{client.email}<br />{client.phone}</td>
                  <td>{client.notes}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {!clients.length && <div className="notice">Klientų dar nėra.</div>}
        </div>
      </div>
    </>
  )
}
