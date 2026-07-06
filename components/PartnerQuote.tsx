'use client'

import { useEffect, useMemo, useState } from 'react'
import { cartTotal, getCart } from '@/lib/cart'
import { eur } from '@/lib/format'
import type { CartLine } from '@/lib/cart'

export default function PartnerQuote() {
  const [lines, setLines] = useState<CartLine[]>([])
  const [margin, setMargin] = useState(20)
  const [partnerName, setPartnerName] = useState('')
  const [clientName, setClientName] = useState('')

  function refresh() {
    setLines(getCart())
  }

  useEffect(() => {
    refresh()
    window.addEventListener('nordstate-cart-updated', refresh)
    return () => window.removeEventListener('nordstate-cart-updated', refresh)
  }, [])

  const baseTotal = cartTotal(lines)
  const clientTotal = useMemo(() => baseTotal * (1 + Number(margin || 0) / 100), [baseTotal, margin])
  const profit = clientTotal - baseTotal

  function printQuote() {
    window.print()
  }

  if (!lines.length) {
    return (
      <div className="notice">
        Pirma įsidėk produktų į krepšelį. <a href="/products"><b>Eiti į katalogą</b></a>
      </div>
    )
  }

  return (
    <>
      <div className="grid2">
        <div className="panel">
          <h3>Partnerio nustatymai</h3>
          <div className="form">
            <input value={partnerName} onChange={(e) => setPartnerName(e.target.value)} placeholder="Tavo vardas / įmonė" />
            <input value={clientName} onChange={(e) => setClientName(e.target.value)} placeholder="Kliento vardas / įmonė" />
            <input type="number" value={margin} onChange={(e) => setMargin(Number(e.target.value))} placeholder="Antkainis %" />
            <button className="btn black" type="button" onClick={printQuote}>Spausdinti / Save as PDF</button>
          </div>
        </div>

        <div className="panel">
          <h3>Skaičiavimas</h3>
          <p>NordState kaina: <b>{eur(baseTotal)}</b></p>
          <p>Kliento kaina: <b>{eur(clientTotal)}</b></p>
          <p>Pelnas: <b style={{ color: '#157347' }}>{eur(profit)}</b></p>
        </div>
      </div>

      <div className="panel" style={{ marginTop: 22 }}>
        <h2>Pasiūlymas klientui</h2>
        <p className="muted">
          {partnerName || 'Partneris'} → {clientName || 'Klientas'}
        </p>

        <table className="table">
          <thead>
            <tr>
              <th>Produktas</th>
              <th>Kiekis</th>
              <th>NordState kaina</th>
              <th>Kliento kaina</th>
              <th>Pelnas</th>
            </tr>
          </thead>
          <tbody>
            {lines.map((line) => {
              const base = Number(line.product.price || 0) * line.quantity
              const client = base * (1 + Number(margin || 0) / 100)
              const rowProfit = client - base

              return (
                <tr key={line.product.id}>
                  <td>
                    <b>{line.product.name}</b>
                    <br />
                    <span className="muted">{line.product.sku}</span>
                  </td>
                  <td>{line.quantity}</td>
                  <td>{eur(base)}</td>
                  <td><b>{eur(client)}</b></td>
                  <td style={{ color: '#157347', fontWeight: 900 }}>{eur(rowProfit)}</td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </>
  )
}
