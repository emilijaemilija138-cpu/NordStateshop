'use client'

import { useState } from 'react'
import { generateMaterialPlan } from '@/lib/aiRules'
import { supabase } from '@/lib/supabase'

export default function MaterialPlanner() {
  const [input, setInput] = useState('')
  const [results, setResults] = useState<any[]>([])
  const [message, setMessage] = useState('')

  async function analyze() {
    const plan = generateMaterialPlan(input)
    setResults(plan)

    await supabase.from('ai_requests').insert({
      type: 'material_plan',
      input,
      output: JSON.stringify(plan),
      status: 'done'
    })
  }

  async function sendB2B() {
    const text = results.map((item) => `${item.name} – ${item.quantityHint}`).join('\n')

    const { error } = await supabase.from('b2b_requests').insert({
      company: 'AI medžiagų planas',
      contact_name: '',
      contact: '',
      message: `Objekto aprašymas:\n${input}\n\nSiūlomos medžiagos:\n${text}`,
      status: 'new'
    })

    if (error) return alert(error.message)
    setMessage('AI planas išsiųstas į B2B užklausas')
  }

  return (
    <div className="grid2">
      <div className="panel">
        {message && <div className="notice success">{message}</div>}
        <h3>Objekto aprašymas</h3>
        <div className="form">
          <textarea
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder="Pvz. Reikia perdažyti 120m² buto sienas, prieš tai paglaistyti ir nugruntuoti..."
          />
          <button className="btn primary" type="button" onClick={analyze}>Sugeneruoti medžiagų planą</button>
        </div>
      </div>

      <div className="panel">
        <h3>Siūlomos medžiagos</h3>
        {!results.length && <div className="notice">Įrašyk objekto aprašymą ir spausk generuoti.</div>}
        <table className="table">
          <thead><tr><th>Medžiaga</th><th>Kategorija</th><th>Kiekio logika</th></tr></thead>
          <tbody>
            {results.map((item, index) => (
              <tr key={index}>
                <td><b>{item.name}</b><br /><span className="muted">{item.reason}</span></td>
                <td>{item.category}</td>
                <td>{item.quantityHint}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {results.length > 0 && <button className="btn black" style={{ marginTop: 14 }} type="button" onClick={sendB2B}>Siųsti į B2B užklausas</button>}
      </div>
    </div>
  )
}
