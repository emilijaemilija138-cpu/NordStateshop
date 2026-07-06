'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'

type Category = {
  id: string
  name: string
  slug: string
  description: string | null
}

export default function CategoryList() {
  const [categories, setCategories] = useState<Category[]>([])

  useEffect(() => { load() }, [])

  async function load() {
    const { data, error } = await supabase.from('categories').select('*').eq('is_active', true).order('name', { ascending: true })
    if (error) return console.error(error)
    setCategories((data || []) as Category[])
  }

  return (
    <div className="grid3">
      {categories.map((category) => (
        <a className="card" key={category.id} href={`/products?category=${category.slug}`}>
          <h3>{category.name}</h3>
          <p className="muted">{category.description}</p>
        </a>
      ))}
      {!categories.length && <div className="notice">Kategorijų dar nėra.</div>}
    </div>
  )
}
