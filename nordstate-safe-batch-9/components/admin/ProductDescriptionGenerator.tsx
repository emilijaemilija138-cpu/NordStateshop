'use client'

import { useState } from 'react'
import { generateProductDescription } from '@/lib/aiRules'
import { supabase } from '@/lib/supabase'

export default function ProductDescriptionGenerator() {
  const [name, setName] = useState('')
  const [category, setCategory] = useState('')
  const [features, setFeatures] = useState('')
  const [output, setOutput] = useState('')
  const [message, setMessage] = useState('')

  async function generate() {
    const text = generateProductDescription(name, category, features)
    setOutput(text)

    await supabase.from('ai_requests').insert({
      type: 'product_description',
      input: JSON.stringify({ name, category, features }),
      output: text,
      status: 'done'
    })
  }

  async function copyText() {
    await navigator.clipboard.writeText(output)
    setMessage('Aprašymas nukopijuotas')
  }

  return (
    <div className="grid2">
      <div className="panel">
        {message && <div className="notice success">{message}</div>}
        <h3>Produkto informacija</h3>
        <div className="form">
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Produkto pavadinimas" />
          <input value={category} onChange={(e) => setCategory(e.target.value)} placeholder="Kategorija" />
          <textarea value={features} onChange={(e) => setFeatures(e.target.value)} placeholder="Savybės, naudojimas, objektai..." />
          <button className="btn primary" type="button" onClick={generate}>Generuoti aprašymą</button>
        </div>
      </div>

      <div className="panel">
        <h3>Aprašymo ruošinys</h3>
        {!output && <div className="notice">Įvesk produkto duomenis ir sugeneruok.</div>}
        {output && (
          <>
            <textarea value={output} onChange={(e) => setOutput(e.target.value)} style={{ minHeight: 240 }} />
            <button className="btn black" type="button" onClick={copyText}>Kopijuoti</button>
          </>
        )}
      </div>
    </div>
  )
}
