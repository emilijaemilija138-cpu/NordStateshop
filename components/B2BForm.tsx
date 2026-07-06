'use client'

import { useState } from 'react'
import { supabase } from '@/lib/supabase'

export default function B2BForm() {
  const [done, setDone] = useState(false)

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)

    const { error } = await supabase.from('b2b_requests').insert({
      company: String(form.get('company') || ''),
      contact_name: String(form.get('contact_name') || ''),
      contact: String(form.get('contact') || ''),
      message: String(form.get('message') || ''),
      status: 'new'
    })

    if (error) {
      alert(error.message)
      return
    }

    setDone(true)
    event.currentTarget.reset()
  }

  return (
    <div className="panel">
      {done && <div className="notice success">Užklausa išsaugota admin panelėje.</div>}
      <form className="form" onSubmit={submit}>
        <input name="company" placeholder="Įmonė" required />
        <input name="contact_name" placeholder="Kontaktinis asmuo" />
        <input name="contact" placeholder="Telefonas / el. paštas" required />
        <textarea name="message" placeholder="Medžiagų sąrašas, kiekiai, objektas..." required />
        <button className="btn primary" type="submit">Siųsti užklausą</button>
      </form>
    </div>
  )
}
