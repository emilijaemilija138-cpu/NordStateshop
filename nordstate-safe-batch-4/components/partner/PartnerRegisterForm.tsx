'use client'

import { useState } from 'react'
import { supabase } from '@/lib/supabase'

export default function PartnerRegisterForm() {
  const [done, setDone] = useState(false)

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)

    const { error } = await supabase.from('partner_applications').insert({
      name: String(form.get('name') || ''),
      company: String(form.get('company') || ''),
      email: String(form.get('email') || ''),
      phone: String(form.get('phone') || ''),
      city: String(form.get('city') || ''),
      activity: String(form.get('activity') || ''),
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
      {done && <div className="notice success">Partnerio anketa išsaugota. Admin panelėje atsiras prie partnerių.</div>}
      <form className="form" onSubmit={submit}>
        <input name="name" placeholder="Vardas" required />
        <input name="company" placeholder="Įmonė / veikla" />
        <input name="email" type="email" placeholder="El. paštas" required />
        <input name="phone" placeholder="Telefonas" />
        <input name="city" placeholder="Miestas" />
        <select name="activity">
          <option>Statybos / remontas</option>
          <option>Langai / durys</option>
          <option>Dažymas / glaistymas</option>
          <option>Mediena / restauracija</option>
          <option>Kita</option>
        </select>
        <textarea name="message" placeholder="Trumpai parašyk, kokius klientus turi ir ką nori perparduoti..." />
        <button className="btn primary" type="submit">Siųsti partnerio anketą</button>
      </form>
    </div>
  )
}
