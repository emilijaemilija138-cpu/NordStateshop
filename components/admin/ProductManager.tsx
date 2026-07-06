'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { eur } from '@/lib/format'
import type { Product } from '@/lib/types'

export default function ProductManager() {
  const [products, setProducts] = useState<Product[]>([])

  useEffect(() => {
    load()
  }, [])

  async function load() {
    const { data } = await supabase
      .from('products')
      .select('*')
      .order('created_at', { ascending: false })

    setProducts((data || []) as Product[])
  }

  async function add(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)

    const { error } = await supabase.from('products').insert({
      sku: String(form.get('sku') || ''),
      name: String(form.get('name') || ''),
      category: String(form.get('category') || ''),
      description: String(form.get('description') || ''),
      price: Number(form.get('price') || 0),
      b2b_price: Number(form.get('b2b_price') || 0),
      stock: Number(form.get('stock') || 0),
      image_url: String(form.get('image_url') || ''),
      is_active: true
    })

    if (error) {
      alert(error.message)
      return
    }

    event.currentTarget.reset()
    load()
  }

  return (
    <div className="grid2">
      <div className="panel">
        <h3>Pridėti produktą</h3>
        <form className="form" onSubmit={add}>
          <input name="sku" placeholder="SKU" required />
          <input name="name" placeholder="Pavadinimas" required />
          <select name="category">
            <option>Dažai</option>
            <option>Gruntai</option>
            <option>Glaistai</option>
            <option>Putos</option>
            <option>Mediena</option>
            <option>Tvirtinimas</option>
            <option>Įrankiai</option>
            <option>Chemija</option>
          </select>
          <input name="price" type="number" step="0.01" placeholder="Kaina" required />
          <input name="b2b_price" type="number" step="0.01" placeholder="B2B kaina" />
          <input name="stock" type="number" placeholder="Likutis" />
          <input name="image_url" placeholder="Nuotraukos URL" />
          <textarea name="description" placeholder="Aprašymas" />
          <button className="btn primary" type="submit">Išsaugoti</button>
        </form>
      </div>

      <div className="panel">
        <h3>Produktai</h3>
        <table className="table">
          <thead>
            <tr><th>SKU</th><th>Pavadinimas</th><th>Kaina</th></tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product.id}>
                <td>{product.sku}</td>
                <td>{product.name}</td>
                <td>{eur(product.price)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
