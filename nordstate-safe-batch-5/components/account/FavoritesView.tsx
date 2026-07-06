'use client'

import { useEffect, useState } from 'react'
import { getFavorites, saveFavorites } from '@/lib/favorites'
import { addToCart } from '@/lib/cart'
import { eur } from '@/lib/format'
import type { Product } from '@/lib/types'

export default function FavoritesView() {
  const [items, setItems] = useState<Product[]>([])

  function refresh() {
    setItems(getFavorites())
  }

  useEffect(() => {
    refresh()
    window.addEventListener('nordstate-favorites-updated', refresh)
    return () => window.removeEventListener('nordstate-favorites-updated', refresh)
  }, [])

  function remove(productId: string) {
    saveFavorites(items.filter((item) => item.id !== productId))
    refresh()
  }

  if (!items.length) {
    return <div className="notice">Mėgstamų produktų dar nėra. <a href="/products"><b>Eiti į katalogą</b></a></div>
  }

  return (
    <div className="panel">
      <h3>Mėgstami produktai</h3>
      <table className="table">
        <thead><tr><th>Produktas</th><th>Kaina</th><th></th></tr></thead>
        <tbody>
          {items.map((product) => (
            <tr key={product.id}>
              <td><b>{product.name}</b><br /><span className="muted">{product.sku}</span></td>
              <td>{eur(product.price)}</td>
              <td><div style={{ display:'flex', gap:8, flexWrap:'wrap' }}>
                <button className="btn primary" onClick={() => addToCart(product, 1)}>Į krepšelį</button>
                <button className="btn" onClick={() => remove(product.id)}>Pašalinti</button>
              </div></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
