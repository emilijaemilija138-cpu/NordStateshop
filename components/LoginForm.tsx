'use client'

import { useState } from 'react'
import { supabase } from '@/lib/supabase'
import { useRouter } from 'next/navigation'

export default function LoginForm() {
  const [error, setError] = useState('')
  const router = useRouter()

  async function login(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)

    const { error } = await supabase.auth.signInWithPassword({
      email: String(form.get('email') || ''),
      password: String(form.get('password') || '')
    })

    if (error) {
      setError(error.message)
      return
    }

    router.push('/admin')
  }

  return (
    <div className="panel">
      {error && <div className="notice danger">{error}</div>}
      <form className="form" onSubmit={login}>
        <input name="email" type="email" placeholder="El. paštas" required />
        <input name="password" type="password" placeholder="Slaptažodis" required />
        <button className="btn primary" type="submit">Prisijungti</button>
      </form>
    </div>
  )
}
