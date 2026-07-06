'use client'

import { useEffect, useMemo, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { eur } from '@/lib/format'
import { addToCart } from '@/lib/cart'
import { isFavorite, toggleFavorite } from '@/lib/favorites'
import type { Product } from '@/lib/types'

export default function ProductGrid() {
  const [products, setProducts] = useState<Product[]>([])
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('')
  const [sort, setSort] = useState('newest')
  const [onlySale, setOnlySale] = useState(false)
  const [onlyFeatured, setOnlyFeatured] = useState(false)
  const [addedSku, setAddedSku] = useState('')
  const [favTick, setFavTick] = useState(0)

  useEffect(() => { loadProducts() }, [])

  async function loadProducts() {
    const { data, error } = await supabase.from('products').select('*').eq('is_active', true).order('created_at', { ascending: false })
    if (error) return console.error(error)
    setProducts((data || []) as Product[])
  }

  function handleAdd(product: Product) {
    addToCart(product, 1)
    setAddedSku(product.sku || product.id)
    setTimeout(() => setAddedSku(''), 1600)
  }

  function handleFavorite(product: Product) {
    toggleFavorite(product)
    setFavTick((value) => value + 1)
  }

  const categories = useMemo(() => Array.from(new Set(products.map((product) => product.category).filter(Boolean))) as string[], [products])

  const filtered = products.filter((product) => {
    const p = product as any
    const text = `${product.sku || ''} ${p.ean || ''} ${product.name} ${product.category || ''} ${p.brand || ''} ${product.description || ''}`.toLowerCase()
    return text.includes(search.toLowerCase()) && (!category || product.category === category) && (!onlySale || Boolean(p.is_sale)) && (!onlyFeatured || Boolean(p.is_featured))
  }).sort((a, b) => {
    if (sort === 'price_asc') return Number(a.price || 0) - Number(b.price || 0)
    if (sort === 'price_desc') return Number(b.price || 0) - Number(a.price || 0)
    if (sort === 'name') return a.name.localeCompare(b.name)
    return 0
  })

  return (
    <>
      {addedSku && <div className="notice success">Produktas įdėtas į krepšelį: {addedSku}</div>}
      <div className="panel" style={{ display:'grid', gap:12, marginBottom:18 }}>
        <input placeholder="Ieškoti pagal pavadinimą, SKU, EAN, gamintoją..." value={search} onChange={(e) => setSearch(e.target.value)} />
        <div style={{ display:'flex', gap:12, flexWrap:'wrap' }}>
          <select value={category} onChange={(e) => setCategory(e.target.value)} style={{ width:220 }}>
            <option value="">Visos kategorijos</option>
            {categories.map((item) => <option key={item}>{item}</option>)}
          </select>
          <select value={sort} onChange={(e) => setSort(e.target.value)} style={{ width:220 }}>
            <option value="newest">Naujausi</option><option value="name">Pagal pavadinimą</option><option value="price_asc">Kaina didėjančiai</option><option value="price_desc">Kaina mažėjančiai</option>
          </select>
          <label className="btn"><input type="checkbox" checked={onlyFeatured} onChange={(e) => setOnlyFeatured(e.target.checked)} style={{ width:'auto' }} /> TOP</label>
          <label className="btn"><input type="checkbox" checked={onlySale} onChange={(e) => setOnlySale(e.target.checked)} style={{ width:'auto' }} /> Akcijos</label>
          <a className="btn black" href="/cart">Krepšelis</a>
        </div>
      </div>

      <div className="products">
        {filtered.map((product) => {
          const p = product as any
          const fav = isFavorite(product.id)
          return (
            <article className="product" key={product.id}>
              <a href={`/products/${product.id}`}>
                <div className="pimg" style={{ position:'relative' }}>
                  {p.is_sale && <span style={badgeStyle}>AKCIJA</span>}
                  {p.is_featured && <span style={{ ...badgeStyle, left:'auto', right:10, background:'#111' }}>TOP</span>}
                  {product.image_url ? <img src={product.image_url} alt={product.name} style={{ maxWidth:'100%', maxHeight:'100%' }} /> : '📦'}
                </div>
              </a>
              <div className="pbody">
                <div className="muted">{product.sku} · {product.category}</div>
                <a href={`/products/${product.id}`}><h3>{product.name}</h3></a>
                <p className="muted">{p.brand}</p>
                <p className="muted">{product.description}</p>
                <p className="price">{eur(product.price)} be PVM</p>
                {p.min_order_qty > 1 && <p className="muted">Min. kiekis: {p.min_order_qty}</p>}
                <div style={{ display:'flex', gap:8, flexWrap:'wrap' }}>
                  <button className="btn primary" type="button" onClick={() => handleAdd(product)}>Į krepšelį</button>
                  <button className="btn" type="button" onClick={() => handleFavorite(product)}>{fav ? '★ Mėgstamas' : '☆ Mėgstamas'}</button>
                </div>
              </div>
            </article>
          )
        })}
      </div>
      {!filtered.length && <div className="notice">Produktų nėra arba nerasta.</div>}
    </>
  )
}

const badgeStyle: React.CSSProperties = { position:'absolute', top:10, left:10, background:'#d95f18', color:'#fff', fontSize:11, fontWeight:900, padding:'6px 8px' }
