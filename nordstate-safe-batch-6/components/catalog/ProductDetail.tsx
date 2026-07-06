'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { eur } from '@/lib/format'
import { addToCart } from '@/lib/cart'
import { toggleFavorite, isFavorite } from '@/lib/favorites'
import type { Product } from '@/lib/types'

export default function ProductDetail({ id }: { id: string }) {
  const [product, setProduct] = useState<Product | null>(null)
  const [qty, setQty] = useState(1)
  const [message, setMessage] = useState('')
  const [favTick, setFavTick] = useState(0)

  useEffect(() => {
    load()
  }, [id])

  async function load() {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .eq('id', id)
      .single()

    if (error) {
      setMessage(error.message)
      return
    }

    setProduct(data as Product)
  }

  async function sendInquiry(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!product) return

    const form = new FormData(event.currentTarget)

    const { error } = await supabase.from('b2b_requests').insert({
      company: String(form.get('company') || ''),
      contact_name: String(form.get('name') || ''),
      contact: String(form.get('contact') || ''),
      message: `Produkto užklausa: ${product.name} (${product.sku}) kiekis: ${qty}. Papildomai: ${String(form.get('message') || '')}`,
      status: 'new'
    })

    if (error) return alert(error.message)

    setMessage('Užklausa išsiųsta')
    event.currentTarget.reset()
  }

  if (!product) return <div className="notice">{message || 'Kraunama...'}</div>

  const p = product as any
  const fav = isFavorite(product.id)

  return (
    <div className="grid2">
      <div className="panel">
        <div className="pimg" style={{ height: 360 }}>
          {product.image_url ? <img src={product.image_url} alt={product.name} style={{ maxWidth: '100%', maxHeight: '100%' }} /> : '📦'}
        </div>
      </div>

      <div className="panel">
        {message && <div className="notice success">{message}</div>}
        <p className="muted">{product.sku} · {product.category}</p>
        <h2>{product.name}</h2>
        <p className="muted">{p.brand}</p>
        <p>{product.description}</p>

        <div className="grid2">
          <div className="card"><b>Kaina</b><br /><span className="price">{eur(product.price)} be PVM</span></div>
          <div className="card"><b>B2B</b><br /><span className="price">{eur(product.b2b_price)} be PVM</span></div>
        </div>

        <div style={{ marginTop: 16 }} className="form">
          <input type="number" min="1" value={qty} onChange={(e) => setQty(Number(e.target.value))} />
          <button className="btn primary" onClick={() => { addToCart(product, qty); setMessage('Įdėta į krepšelį') }}>Į krepšelį</button>
          <button className="btn" onClick={() => { toggleFavorite(product); setFavTick(favTick + 1) }}>{fav ? '★ Mėgstamas' : '☆ Pridėti prie mėgstamų'}</button>
        </div>

        <hr style={{ margin: '24px 0', border: 0, borderTop: '1px solid #e5e7eb' }} />

        <h3>Produkto užklausa</h3>
        <form className="form" onSubmit={sendInquiry}>
          <input name="company" placeholder="Įmonė / vardas" required />
          <input name="name" placeholder="Kontaktinis asmuo" />
          <input name="contact" placeholder="Telefonas / el. paštas" required />
          <textarea name="message" placeholder="Kiekio, pristatymo ar objekto klausimas..." />
          <button className="btn black" type="submit">Siųsti užklausą</button>
        </form>
      </div>
    </div>
  )
}
