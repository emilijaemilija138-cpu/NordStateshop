'use client'

import { useState } from 'react'
import { supabase } from '@/lib/supabase'

export default function SupplierApplyForm() {
  const [done, setDone] = useState(false)

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)

    const { error } = await supabase.from('supplier_offers').insert({
      supplier_name: String(form.get('supplier_name') || ''),
      contact: String(form.get('contact') || ''),
      country: String(form.get('country') || ''),
      categories: String(form.get('categories') || ''),
      message: String(form.get('message') || ''),
      status: 'new'
    })

    if (error) return alert(error.message)
    setDone(true)
    event.currentTarget.reset()
  }

  return (
    <div className="panel">
      {done && <div className="notice success">Tiekėjo pasiūlymas išsaugotas.</div>}
      <form className="form" onSubmit={submit}>
        <input name="supplier_name" placeholder="Tiekėjas / gamintojas" required />
        <input name="contact" placeholder="El. paštas / telefonas" required />
        <input name="country" placeholder="Šalis" />
        <input name="categories" placeholder="Produktų kategorijos" />
        <textarea name="message" placeholder="Ką galite tiekti? MOQ, kainos, private label, pristatymas..." />
        <button className="btn primary" type="submit">Siųsti tiekėjo pasiūlymą</button>
      </form>
    </div>
  )
}
