'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { useRouter } from 'next/navigation'

export default function AdminGate({ children }: { children: React.ReactNode }) {
  const [isReady, setIsReady] = useState(false)
  const router = useRouter()

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      if (!data.user) {
        router.push('/login')
      } else {
        setIsReady(true)
      }
    })
  }, [router])

  if (!isReady) {
    return <div className="notice">Tikrinamas prisijungimas...</div>
  }

  return <>{children}</>
}
