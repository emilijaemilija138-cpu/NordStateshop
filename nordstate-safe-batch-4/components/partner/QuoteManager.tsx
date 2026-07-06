'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { eur } from '@/lib/format'
import { cartTotal, getCart } from '@/lib/cart'
import type { CartLine } from '@/lib/cart'
import type { PartnerQuote } from '@/lib/partner'

export default function QuoteManager() {
  const [cartLines, setCartLines] = useState<CartLine[]>([])
  const [quotes, setQuotes] = useState<PartnerQuote[]>([])
  const [margin, setMargin] = useState(20)
  const [message, setMessage] = useState('')

  useEffect(() => {
    setCartLines(getCart())
    load()
  }, [])

  async function load() {
    const { data, error } = await supabase.from('partner_quotes').select('*').order('created_at', { ascending: false })
    if (error) return alert(error.message)
    setQuotes((data || []) as PartnerQuote[])
  }

  async function saveQuote(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const form = new FormData(event.currentTarget)
    const totalCost = cartTotal(cartLines)
    const totalClientPrice = totalCost * (1 + Number(margin || 0) / 100)
    const profit = totalClientPrice - totalCost

    const { data, error } = await supabase.from('partner_quotes').insert({
      client_name: String(form.get('client_name') || ''),
      client_contact: String(form.get('client_contact') || ''),
      project_name: String(form.get('project_name') || ''),
      total_cost: totalCost,
      total_client_price: totalClientPrice,
      profit,
      margin_percent: Number(margin || 0),
      status: 'draft'
    }).select('id').single()

    if (error) return alert(error.message)

    const quoteId = data?.id
    if (quoteId && cartLines.length) {
      const items = cartLines.map((line) => ({
        quote_id: quoteId,
        product_id: line.product.id,
        product_name: line.product.name,
        sku: line.product.sku,
        quantity: line.quantity,
        unit_cost: Number(line.product.price || 0),
        unit_client_price: Number(line.product.price || 0) * (1 + Number(margin || 0) / 100)
      }))

      await supabase.from('partner_quote_items').insert(items)
    }

    event.currentTarget.reset()
    setMessage('Pasiūlymas išsaugotas')
    load()
  }

  const totalCost = cartTotal(cartLines)
  const totalClientPrice = totalCost * (1 + Number(margin || 0) / 100)
  const profit = totalClientPrice - totalCost

  return (
    <>
      {message && <div className="notice success">{message}</div>}

      <div className="grid2">
        <div className="panel">
          <h3>Naujas pasiūlymas iš krepšelio</h3>
          {!cartLines.length && <div className="notice">Pirma įsidėk produktų į krepšelį.</div>}
          <form className="form" onSubmit={saveQuote}>
            <input name="client_name" placeholder="Kliento vardas / įmonė" required />
            <input name="client_contact" placeholder="Kliento kontaktas" />
            <input name="project_name" placeholder="Projektas / objektas" />
            <input type="number" value={margin} onChange={(e) => setMargin(Number(e.target.value))} placeholder="Marža %" />
            <button className="btn primary" type="submit" disabled={!cartLines.length}>Išsaugoti pasiūlymą</button>
          </form>
        </div>

        <div className="panel">
          <h3>Skaičiavimas</h3>
          <p>NordState kaina: <b>{eur(totalCost)}</b></p>
          <p>Kliento kaina: <b>{eur(totalClientPrice)}</b></p>
          <p>Pelnas: <b style={{ color: '#157347' }}>{eur(profit)}</b></p>
          <button className="btn black" type="button" onClick={() => window.print()}>Spausdinti / PDF</button>
        </div>
      </div>

      <div className="panel" style={{ marginTop: 22 }}>
        <h3>Išsaugoti pasiūlymai</h3>
        <table className="table">
          <thead><tr><th>Projektas</th><th>Klientas</th><th>Kaina klientui</th><th>Pelnas</th><th>Statusas</th></tr></thead>
          <tbody>
            {quotes.map((quote) => (
              <tr key={quote.id}>
                <td>{quote.project_name}</td>
                <td>{quote.client_name}<br /><span className="muted">{quote.client_contact}</span></td>
                <td>{eur(quote.total_client_price)}</td>
                <td style={{ color: '#157347', fontWeight: 900 }}>{eur(quote.profit)}</td>
                <td>{quote.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {!quotes.length && <div className="notice">Pasiūlymų dar nėra.</div>}
      </div>
    </>
  )
}
