'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import type { Supplier, SupplierContact } from '@/lib/supplier'

export default function SupplierDetail({ id }: { id: string }) {
  const [supplier, setSupplier] = useState<Supplier | null>(null)
  const [contacts, setContacts] = useState<SupplierContact[]>([])
  const [message, setMessage] = useState('')

  useEffect(() => { load() }, [id])

  async function load() {
    const { data, error } = await supabase.from('suppliers').select('*').eq('id', id).single()
    if (error) return alert(error.message)
    setSupplier(data as Supplier)

    const { data: contactData } = await supabase.from('supplier_contacts').select('*').eq('supplier_id', id).order('created_at', { ascending: false })
    setContacts((contactData || []) as SupplierContact[])
  }

  async function save(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)

    const { error } = await supabase.from('suppliers').update({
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
      status: String(form.get('status') || 'new')
    }).eq('id', id)

    if (error) return alert(error.message)
    setMessage('Tiekėjas atnaujintas')
    load()
  }

  async function addContact(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)

    const { error } = await supabase.from('supplier_contacts').insert({
      supplier_id: id,
      name: String(form.get('name') || ''),
      email: String(form.get('email') || ''),
      phone: String(form.get('phone') || ''),
      position: String(form.get('position') || ''),
      notes: String(form.get('notes') || '')
    })

    if (error) return alert(error.message)
    event.currentTarget.reset()
    setMessage('Kontaktas pridėtas')
    load()
  }

  if (!supplier) return <div className="notice">Kraunama...</div>

  return (
    <>
      {message && <div className="notice success">{message}</div>}
      <div className="grid2">
        <div className="panel">
          <h3>Tiekėjo kortelė</h3>
          <form className="form" onSubmit={save}>
            <input name="name" defaultValue={supplier.name} placeholder="Tiekėjas" required />
            <input name="country" defaultValue={supplier.country || ''} placeholder="Šalis" />
            <input name="contact_person" defaultValue={supplier.contact_person || ''} placeholder="Kontaktinis asmuo" />
            <input name="email" defaultValue={supplier.email || ''} placeholder="El. paštas" />
            <input name="phone" defaultValue={supplier.phone || ''} placeholder="Telefonas" />
            <input name="website" defaultValue={supplier.website || ''} placeholder="Svetainė" />
            <input name="product_categories" defaultValue={supplier.product_categories || ''} placeholder="Produktų kategorijos" />
            <input name="moq" defaultValue={supplier.moq || ''} placeholder="MOQ" />
            <input name="shipping_terms" defaultValue={supplier.shipping_terms || ''} placeholder="Pristatymo sąlygos" />
            <input name="payment_terms" defaultValue={supplier.payment_terms || ''} placeholder="Mokėjimo sąlygos" />
            <select name="status" defaultValue={supplier.status}>
              <option value="new">Naujas</option>
              <option value="contacted">Susisiekta</option>
              <option value="approved">Patvirtintas</option>
              <option value="rejected">Atmestas</option>
            </select>
            <label style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
              <input name="private_label" type="checkbox" defaultChecked={Boolean(supplier.private_label)} style={{ width: 'auto' }} />
              Private label
            </label>
            <textarea name="notes" defaultValue={supplier.notes || ''} placeholder="Pastabos" />
            <button className="btn primary" type="submit">Išsaugoti</button>
          </form>
        </div>

        <div className="panel">
          <h3>Kontaktai</h3>
          <form className="form" onSubmit={addContact}>
            <input name="name" placeholder="Vardas" required />
            <input name="position" placeholder="Pareigos" />
            <input name="email" placeholder="El. paštas" />
            <input name="phone" placeholder="Telefonas" />
            <textarea name="notes" placeholder="Pastabos" />
            <button className="btn primary" type="submit">Pridėti kontaktą</button>
          </form>

          <table className="table" style={{ marginTop: 18 }}>
            <thead><tr><th>Kontaktas</th><th>Duomenys</th><th>Pastabos</th></tr></thead>
            <tbody>
              {contacts.map((contact) => (
                <tr key={contact.id}>
                  <td><b>{contact.name}</b><br />{contact.position}</td>
                  <td>{contact.email}<br />{contact.phone}</td>
                  <td>{contact.notes}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {!contacts.length && <div className="notice">Kontaktų dar nėra.</div>}
        </div>
      </div>
    </>
  )
}
