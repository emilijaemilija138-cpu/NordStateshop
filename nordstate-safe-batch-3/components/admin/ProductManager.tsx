'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { eur } from '@/lib/format'
import type { Product } from '@/lib/types'

export default function ProductManager() {
  const [products, setProducts] = useState<Product[]>([])
  const [editing, setEditing] = useState<Product | null>(null)
  const [message, setMessage] = useState('')

  useEffect(() => { load() }, [])

  async function load() {
    const { data, error } = await supabase.from('products').select('*').order('created_at', { ascending: false })
    if (error) return alert(error.message)
    setProducts((data || []) as Product[])
  }

  function productPayload(form: FormData) {
    return {
      sku: String(form.get('sku') || ''),
      name: String(form.get('name') || ''),
      category: String(form.get('category') || ''),
      description: String(form.get('description') || ''),
      price: Number(form.get('price') || 0),
      b2b_price: Number(form.get('b2b_price') || 0),
      stock: Number(form.get('stock') || 0),
      image_url: String(form.get('image_url') || ''),
      ean: String(form.get('ean') || ''),
      brand: String(form.get('brand') || ''),
      min_order_qty: Number(form.get('min_order_qty') || 1),
      is_featured: form.get('is_featured') === 'on',
      is_sale: form.get('is_sale') === 'on'
    }
  }

  async function add(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const { error } = await supabase.from('products').insert({ ...productPayload(form), is_active: true })
    if (error) return alert(error.message)
    event.currentTarget.reset()
    setMessage('Produktas pridėtas')
    load()
  }

  async function saveEdit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!editing) return
    const form = new FormData(event.currentTarget)
    const { error } = await supabase.from('products').update(productPayload(form)).eq('id', editing.id)
    if (error) return alert(error.message)
    setEditing(null)
    setMessage('Produktas atnaujintas')
    load()
  }

  async function toggleActive(product: Product) {
    const { error } = await supabase.from('products').update({ is_active: !product.is_active }).eq('id', product.id)
    if (error) return alert(error.message)
    load()
  }

  async function deleteProduct(product: Product) {
    if (!confirm(`Trinti produktą: ${product.name}?`)) return
    const { error } = await supabase.from('products').delete().eq('id', product.id)
    if (error) return alert(error.message)
    setMessage('Produktas ištrintas')
    load()
  }

  return (
    <>
      {message && <div className="notice success">{message}</div>}
      <div className="grid2">
        <div className="panel">
          <h3>{editing ? 'Redaguoti produktą' : 'Pridėti produktą'}</h3>
          <form className="form" onSubmit={editing ? saveEdit : add}>
            <ProductFields product={editing} />
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <button className="btn primary" type="submit">{editing ? 'Išsaugoti' : 'Pridėti'}</button>
              {editing && <button className="btn" type="button" onClick={() => setEditing(null)}>Atšaukti</button>}
            </div>
          </form>
        </div>

        <div className="panel">
          <h3>Produktai</h3>
          <table className="table">
            <thead><tr><th>SKU</th><th>Pavadinimas</th><th>Kaina</th><th>Statusas</th><th>Veiksmai</th></tr></thead>
            <tbody>
              {products.map((product) => {
                const p = product as any
                return (
                  <tr key={product.id}>
                    <td>{product.sku}<br /><span className="muted">{p.ean}</span></td>
                    <td><b>{product.name}</b><br /><span className="muted">{p.brand} · {product.category}</span></td>
                    <td>{eur(product.price)}<br /><span className="muted">B2B: {eur(product.b2b_price)}</span></td>
                    <td>{product.is_active ? 'Aktyvus' : 'Paslėptas'}{p.is_featured && <><br /><span className="muted">TOP</span></>}{p.is_sale && <><br /><span className="muted">Akcija</span></>}</td>
                    <td><div style={{ display:'flex', gap:6, flexWrap:'wrap' }}>
                      <button className="btn" type="button" onClick={() => setEditing(product)}>Edit</button>
                      <button className="btn" type="button" onClick={() => toggleActive(product)}>{product.is_active ? 'Slėpti' : 'Rodyti'}</button>
                      <button className="btn" type="button" onClick={() => deleteProduct(product)}>Trinti</button>
                    </div></td>
                  </tr>
                )
              })}
            </tbody>
          </table>
          {!products.length && <div className="notice">Produktų dar nėra.</div>}
        </div>
      </div>
    </>
  )
}

function ProductFields({ product }: { product: any }) {
  return (
    <>
      <input name="sku" placeholder="SKU" defaultValue={product?.sku || ''} required />
      <input name="ean" placeholder="EAN / barkodas" defaultValue={product?.ean || ''} />
      <input name="name" placeholder="Pavadinimas" defaultValue={product?.name || ''} required />
      <input name="brand" placeholder="Gamintojas / brandas" defaultValue={product?.brand || ''} />
      <select name="category" defaultValue={product?.category || 'Dažai'}>
        <option>Dažai</option><option>Gruntai</option><option>Glaistai</option><option>Putos</option><option>Mediena</option><option>Tvirtinimas</option><option>Įrankiai</option><option>Chemija</option><option>Abrazyvai</option><option>Apsauga</option>
      </select>
      <input name="price" type="number" step="0.01" placeholder="Kaina" defaultValue={product?.price || ''} required />
      <input name="b2b_price" type="number" step="0.01" placeholder="B2B kaina" defaultValue={product?.b2b_price || ''} />
      <input name="stock" type="number" placeholder="Likutis" defaultValue={product?.stock || ''} />
      <input name="min_order_qty" type="number" placeholder="Minimalus užsakymo kiekis" defaultValue={product?.min_order_qty || 1} />
      <input name="image_url" placeholder="Nuotraukos URL" defaultValue={product?.image_url || ''} />
      <textarea name="description" placeholder="Aprašymas" defaultValue={product?.description || ''} />
      <label style={{ display:'flex', gap:8, alignItems:'center' }}><input name="is_featured" type="checkbox" defaultChecked={Boolean(product?.is_featured)} style={{ width:'auto' }} /> TOP produktas</label>
      <label style={{ display:'flex', gap:8, alignItems:'center' }}><input name="is_sale" type="checkbox" defaultChecked={Boolean(product?.is_sale)} style={{ width:'auto' }} /> Akcija</label>
    </>
  )
}
