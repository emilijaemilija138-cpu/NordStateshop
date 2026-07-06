'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'

type Category = { id: string; name: string; slug: string; description: string | null; is_active: boolean }

export default function CategoryManager() {
  const [categories, setCategories] = useState<Category[]>([])
  const [message, setMessage] = useState('')

  useEffect(() => { load() }, [])

  async function load() {
    const { data, error } = await supabase.from('categories').select('*').order('name', { ascending: true })
    if (error) return alert(error.message)
    setCategories((data || []) as Category[])
  }

  async function add(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const name = String(form.get('name') || '').trim()
    const slug = String(form.get('slug') || name.toLowerCase().replaceAll(' ', '-')).trim()
    const { error } = await supabase.from('categories').insert({ name, slug, description: String(form.get('description') || ''), is_active: true })
    if (error) return alert(error.message)
    event.currentTarget.reset()
    setMessage('Kategorija pridėta')
    load()
  }

  async function toggle(category: Category) {
    const { error } = await supabase.from('categories').update({ is_active: !category.is_active }).eq('id', category.id)
    if (error) return alert(error.message)
    load()
  }

  return (
    <>
      {message && <div className="notice success">{message}</div>}
      <div className="grid2">
        <div className="panel">
          <h3>Pridėti kategoriją</h3>
          <form className="form" onSubmit={add}>
            <input name="name" placeholder="Kategorijos pavadinimas" required />
            <input name="slug" placeholder="URL slug, pvz. gruntai" />
            <textarea name="description" placeholder="Aprašymas" />
            <button className="btn primary" type="submit">Pridėti</button>
          </form>
        </div>
        <div className="panel">
          <h3>Kategorijos</h3>
          <table className="table"><thead><tr><th>Pavadinimas</th><th>Slug</th><th>Statusas</th><th></th></tr></thead><tbody>
            {categories.map((category) => <tr key={category.id}><td>{category.name}</td><td>{category.slug}</td><td>{category.is_active ? 'Aktyvi' : 'Paslėpta'}</td><td><button className="btn" type="button" onClick={() => toggle(category)}>{category.is_active ? 'Slėpti' : 'Rodyti'}</button></td></tr>)}
          </tbody></table>
        </div>
      </div>
    </>
  )
}
