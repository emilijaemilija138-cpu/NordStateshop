'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import type { Supplier } from '@/lib/supplier'

export default function SupplierManager() {
  const [rows, setRows] = useState<Supplier[]>([])
  const [message, setMessage] = useState('')

  useEffect(() => { load() }, [])

  async function load() {
    const { data, error } = await supabase.from('suppliers').select('*').order('created_at', { ascending: false })
    if (error) return alert(error.message)
    setRows((data || []) as Supplier[])
  }

  async function add(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)

    const { error } = await supabase.from('suppliers').insert({
      name: String(form.get('name') || ''),
      country: String(form.get('country') || ''),
      email: String(form.get('email') || ''),
      website: String(form.get('website') || ''),
      phone: String(form.get('phone') || ''),
      contact_person: String(form.get('contact_person') || ''),
      product_categories: String(form.get('product_categories') || ''),
      moq: String(form.get('moq') || ''),
      private_label: form.get('private_label') === 'on',
      shipping_terms: String(form.get('shipping_terms') || ''),
      payment_terms: String(form.get('payment_terms') || ''),
      notes: String(form.get('notes') || ''),
      status: 'new'
    })

    if (error) return alert(error.message)

    event.currentTarget.reset()
    setMessage('Tiekėjas pridėtas')
    load()
  }

  async function setStatus(id: string, status: string) {
    const { error } = await supabase.from('suppliers').update({ status }).eq('id', id)
    if (error) return alert(error.message)
    setMessage('Statusas atnaujintas')
    load()
  }

  return (
    <>
      {message && <div className="notice success">{message}</div>}
      <div className="grid2">
        <div className="panel">
          <h3>Pridėti tiekėją</h3>
          <form className="form" onSubmit={add}>
            <input name="name" placeholder="Tiekėjas / gamintojas" required />
            <input name="country" placeholder="Šalis" />
            <input name="contact_person" placeholder="Kontaktinis asmuo" />
            <input name="email" placeholder="El. paštas" />
            <input name="phone" placeholder="Telefonas" />
            <input name="website" placeholder="Svetainė" />
            <input name="product_categories" placeholder="Kategorijos, pvz. putos, silikonai, gruntai" />
            <input name="moq" placeholder="MOQ, pvz. 1 paletė / 500 vnt." />
            <input name="shipping_terms" placeholder="Pristatymo sąlygos, pvz. DAP Kaunas" />
            <input name="payment_terms" placeholder="Mokėjimo sąlygos, pvz. 30% avansas" />
            <label style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
              <input name="private_label" type="checkbox" style={{ width: 'auto' }} />
              Sutinka su private label
            </label>
            <textarea name="notes" placeholder="Pastabos, kainos, sertifikatai, sąlygos..." />
            <button className="btn primary" type="submit">Išsaugoti</button>
          </form>
        </div>

        <div className="panel">
          <h3>Tiekėjai</h3>
          <table className="table">
            <thead><tr><th>Tiekėjas</th><th>Kontaktai</th><th>Sąlygos</th><th>Statusas</th><th></th></tr></thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.id}>
                  <td><b>{row.name}</b><br /><span className="muted">{row.country} · {row.product_categories}</span></td>
                  <td>{row.contact_person}<br />{row.email}<br />{row.phone}</td>
                  <td>MOQ: {row.moq}<br />Private label: {row.private_label ? 'Taip' : 'Ne'}</td>
                  <td>{row.status}</td>
                  <td>
                    <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                      <a className="btn" href={`/admin/suppliers/${row.id}`}>Atidaryti</a>
                      <button className="btn" onClick={() => setStatus(row.id, 'contacted')}>Susisiekta</button>
                      <button className="btn" onClick={() => setStatus(row.id, 'approved')}>Patvirtinti</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {!rows.length && <div className="notice">Tiekėjų dar nėra.</div>}
        </div>
      </div>
    </>
  )
}
