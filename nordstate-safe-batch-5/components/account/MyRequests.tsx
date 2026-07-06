'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'

export default function MyRequests() {
  const [requests, setRequests] = useState<any[]>([])

  useEffect(() => {
    load()
  }, [])

  async function load() {
    const { data: userData } = await supabase.auth.getUser()
    const email = userData.user?.email
    if (!email) return

    const { data, error } = await supabase
      .from('b2b_requests')
      .select('*')
      .ilike('contact', `%${email}%`)
      .order('created_at', { ascending: false })

    if (error) return alert(error.message)
    setRequests(data || [])
  }

  return (
    <div className="panel">
      <h3>Mano B2B užklausos</h3>
      <table className="table">
        <thead><tr><th>Įmonė</th><th>Žinutė</th><th>Statusas</th><th>Data</th></tr></thead>
        <tbody>
          {requests.map((request) => (
            <tr key={request.id}>
              <td>{request.company}</td>
              <td>{request.message}</td>
              <td>{request.status}</td>
              <td>{new Date(request.created_at).toLocaleDateString('lt-LT')}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {!requests.length && <div className="notice">Užklausų dar nėra arba jos buvo pateiktos kitu kontaktu.</div>}
    </div>
  )
}
