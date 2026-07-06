'use client'

import { useState } from 'react'
import { supabase } from '@/lib/supabase'
import { useRouter } from 'next/navigation'

export default function RegisterForm() {
  const [error, setError] = useState('')
  const [done, setDone] = useState(false)
  const router = useRouter()

  async function register(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError('')

    const form = new FormData(event.currentTarget)
    const email = String(form.get('email') || '')
    const password = String(form.get('password') || '')
    const fullName = String(form.get('full_name') || '')
    const company = String(form.get('company') || '')

    const { data, error } = await supabase.auth.signUp({
      email,
      password
    })

    if (error) {
      setError(error.message)
      return
    }

    if (data.user) {
      await supabase.from('profiles').insert({
        id: data.user.id,
        email,
        full_name: fullName,
        company,
        role: 'customer'
      })
    }

    setDone(true)
    setTimeout(() => router.push('/login'), 1400)
  }

  return (
    <div className="panel">
      {error && <div className="notice danger">{error}</div>}
      {done && <div className="notice success">Paskyra sukurta. Dabar prisijunk.</div>}
      <form className="form" onSubmit={register}>
        <input name="full_name" placeholder="Vardas pavardė" required />
        <input name="company" placeholder="Įmonė / veikla" />
        <input name="email" type="email" placeholder="El. paštas" required />
        <input name="password" type="password" placeholder="Slaptažodis" required />
        <button className="btn primary" type="submit">Sukurti paskyrą</button>
      </form>
    </div>
  )
}
