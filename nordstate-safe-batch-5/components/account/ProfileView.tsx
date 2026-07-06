'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'

export default function ProfileView() {
  const [profile, setProfile] = useState<any>(null)
  const [message, setMessage] = useState('')

  useEffect(() => {
    load()
  }, [])

  async function load() {
    const { data: userData } = await supabase.auth.getUser()
    if (!userData.user) return

    const { data } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', userData.user.id)
      .single()

    setProfile(data || {
      id: userData.user.id,
      email: userData.user.email,
      full_name: '',
      company: '',
      role: 'customer'
    })
  }

  async function save(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const { data: userData } = await supabase.auth.getUser()
    if (!userData.user) return

    const form = new FormData(event.currentTarget)

    const payload = {
      id: userData.user.id,
      email: userData.user.email,
      full_name: String(form.get('full_name') || ''),
      company: String(form.get('company') || ''),
      role: profile?.role || 'customer'
    }

    const { error } = await supabase.from('profiles').upsert(payload)

    if (error) return alert(error.message)

    setMessage('Profilis išsaugotas')
    load()
  }

  async function logout() {
    await supabase.auth.signOut()
    window.location.href = '/'
  }

  if (!profile) return <div className="notice">Kraunama...</div>

  return (
    <div className="grid2">
      <div className="panel">
        {message && <div className="notice success">{message}</div>}
        <h3>Profilis</h3>
        <form className="form" onSubmit={save}>
          <input value={profile.email || ''} disabled />
          <input name="full_name" placeholder="Vardas pavardė" defaultValue={profile.full_name || ''} />
          <input name="company" placeholder="Įmonė" defaultValue={profile.company || ''} />
          <input value={profile.role || 'customer'} disabled />
          <button className="btn primary" type="submit">Išsaugoti</button>
          <button className="btn" type="button" onClick={logout}>Atsijungti</button>
        </form>
      </div>
      <div className="panel">
        <h3>Paskyros galimybės</h3>
        <p className="muted">Čia bus užsakymų istorija, B2B užklausos, mėgstami produktai ir pakartotinis užsakymas.</p>
        <a className="btn primary" href="/account/orders">Mano užsakymai</a>
      </div>
    </div>
  )
}
