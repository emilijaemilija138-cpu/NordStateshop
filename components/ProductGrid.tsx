'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { eur } from '@/lib/format'
import { addToCart } from '@/lib/cart'
import type { Product } from '@/lib/types'

export default function ProductGrid() {
  const [products, setProducts] = useState<Product[]>([])
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('')
  const [addedSku, setAddedSku] = useState('')

  useEffect(() => {
    loadProducts()
  }, [])

  async function loadProducts() {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .eq('is_active', true)
      .order('created_at', { ascending: false })

    if (error) {
      console.error(error)
      return
    }

    setProducts((data || []) as Product[])
  }

  function handleAdd(product: Product) {
    addToCart(product, 1)
    setAddedSku(product.sku || product.id)
    setTimeout(() => setAddedSku(''), 1600)
  }

  const filtered = products.filter((product) => {
    const text = `${product.sku || ''} ${product.name} ${product.category || ''} ${product.description || ''}`.toLowerCase()
    const matchesSearch = text.includes(search.toLowerCase())
    const matchesCategory = !category || product.category === category
    return matchesSearch && matchesCategory
  })

  return (
    <>
      {addedSku && <div className="notice success">Produktas įdėtas į krepšelį: {addedSku}</div>}

      <div className="panel" style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 18 }}>
        <input
          placeholder="Ieškoti produkto..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          style={{ flex: 1, minWidth: 240 }}
        />
        <select
          value={category}
          onChange={(event) => setCategory(event.target.value)}
          style={{ width: 220 }}
        >
          <option value="">Visos kategorijos</option>
          <option>Dažai</option>
          <option>Gruntai</option>
          <option>Glaistai</option>
          <option>Putos</option>
          <option>Mediena</option>
          <option>Tvirtinimas</option>
          <option>Įrankiai</option>
          <option>Chemija</option>
        </select>
        <a className="btn black" href="/cart">Krepšelis</a>
      </div>

      <div className="products">
        {filtered.map((product) => (
          <article className="product" key={product.id}>
            <div className="pimg">
              {product.image_url ? (
                <img src={product.image_url} alt={product.name} style={{ maxWidth: '100%', maxHeight: '100%' }} />
              ) : (
                '📦'
              )}
            </div>
            <div className="pbody">
              <div className="muted">{product.sku} · {product.category}</div>
              <h3>{product.name}</h3>
              <p className="muted">{product.description}</p>
              <p className="price">{eur(product.price)} be PVM</p>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                <button className="btn primary" type="button" onClick={() => handleAdd(product)}>Į krepšelį</button>
                <a className="btn" href="/checkout">Pirkti / užklausti</a>
              </div>
            </div>
          </article>
        ))}
      </div>

      {!filtered.length && <div className="notice">Produktų nėra arba nerasta.</div>}
    </>
  )
}
