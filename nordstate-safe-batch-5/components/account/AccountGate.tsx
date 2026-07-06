'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { useRouter } from 'next/navigation'

export default function AccountGate({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(false)
  const router = useRouter()

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      if (!data.user) router.push('/login')
      else setReady(true)
    })
  }, [router])

  if (!ready) return <div className="container" style={{ paddingTop: 40 }}><div className="notice">Tikrinamas prisijungimas...</div></div>
  return <>{children}</>
}
