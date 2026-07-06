'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { eur } from '@/lib/format'
import type { Product } from '@/lib/types'

export default function ProductSection({ title, filter }: { title: string; filter: 'featured' | 'sale' | 'new' }) {
  const [products, setProducts] = useState<Product[]>([])

  useEffect(() => { load() }, [filter])

  async function load() {
    let query = supabase.from('products').select('*').eq('is_active', true).order('created_at', { ascending: false }).limit(24)

    if (filter === 'featured') query = query.eq('is_featured', true)
    if (filter === 'sale') query = query.eq('is_sale', true)

    const { data, error } = await query
    if (error) return console.error(error)
    setProducts((data || []) as Product[])
  }

  return (
    <>
      <h2>{title}</h2>
      <div className="products">
        {products.map((product) => (
          <article className="product" key={product.id}>
            <a href={`/products/${product.id}`}>
              <div className="pimg">{product.image_url ? <img src={product.image_url} alt={product.name} style={{ maxWidth:'100%', maxHeight:'100%' }} /> : '📦'}</div>
            </a>
            <div className="pbody">
              <div className="muted">{product.sku} · {product.category}</div>
              <a href={`/products/${product.id}`}><h3>{product.name}</h3></a>
              <p className="price">{eur(product.price)} be PVM</p>
              <a className="btn primary" href={`/products/${product.id}`}>Žiūrėti</a>
            </div>
          </article>
        ))}
      </div>
      {!products.length && <div className="notice">Produktų dar nėra.</div>}
    </>
  )
}
