'use client'

import { useEffect, useState } from 'react'
import { cartTotal, clearCart, getCart, removeFromCart, updateQuantity } from '@/lib/cart'
import { eur } from '@/lib/format'
import type { CartLine } from '@/lib/cart'

export default function CartView() {
  const [lines, setLines] = useState<CartLine[]>([])

  function refresh() {
    setLines(getCart())
  }

  useEffect(() => {
    refresh()
    window.addEventListener('nordstate-cart-updated', refresh)
    return () => window.removeEventListener('nordstate-cart-updated', refresh)
  }, [])

  if (!lines.length) {
    return (
      <div className="notice">
        Krepšelis tuščias. <a href="/products"><b>Eiti į katalogą</b></a>
      </div>
    )
  }

  return (
    <>
      <table className="table">
        <thead>
          <tr>
            <th>Produktas</th>
            <th>Kaina</th>
            <th>Kiekis</th>
            <th>Suma</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {lines.map((line) => {
            const sum = Number(line.product.price || 0) * line.quantity

            return (
              <tr key={line.product.id}>
                <td>
                  <b>{line.product.name}</b>
                  <br />
                  <span className="muted">{line.product.sku}</span>
                </td>
                <td>{eur(line.product.price)}</td>
                <td>
                  <input
                    style={{ width: 90 }}
                    type="number"
                    min="1"
                    value={line.quantity}
                    onChange={(event) => updateQuantity(line.product.id, Number(event.target.value))}
                  />
                </td>
                <td><b>{eur(sum)}</b></td>
                <td>
                  <button className="btn" type="button" onClick={() => removeFromCart(line.product.id)}>Trinti</button>
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>

      <div style={{ marginTop: 18, display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 14, flexWrap: 'wrap' }}>
        <h2>Viso: {eur(cartTotal(lines))}</h2>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <button className="btn" type="button" onClick={clearCart}>Išvalyti</button>
          <a className="btn black" href="/partner">Daryti pasiūlymą klientui</a>
          <a className="btn primary" href="/checkout">Tęsti užsakymą</a>
        </div>
      </div>
    </>
  )
}
