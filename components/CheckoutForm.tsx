'use client'

import { useState } from 'react'
import { supabase } from '@/lib/supabase'

export default function CheckoutForm() {
  const [done, setDone] = useState(false)

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)

    const { error } = await supabase.from('orders').insert({
      customer_name: String(form.get('name') || ''),
      customer_email: String(form.get('email') || ''),
      customer_phone: String(form.get('phone') || ''),
      total: Number(form.get('total') || 0),
      status: 'new',
      payment_method: String(form.get('payment') || 'bank')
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
      {done && <div className="notice success">Užsakymas išsaugotas admin panelėje.</div>}
      <form className="form" onSubmit={submit}>
        <input name="name" placeholder="Vardas / įmonė" required />
        <input name="email" type="email" placeholder="El. paštas" required />
        <input name="phone" placeholder="Telefonas" />
        <input name="total" type="number" step="0.01" placeholder="Suma" />
        <select name="payment">
          <option value="bank">Bankinis pavedimas</option>
          <option value="paysera_pending">Paysera vėliau</option>
        </select>
        <button className="btn primary" type="submit">Pateikti užsakymą</button>
      </form>
    </div>
  )
}
