import React, { useState } from 'react'

export default function SolutionTab({ rfpText }) {
  const [loading, setLoading] = useState(false)
  const [solution, setSolution] = useState('')

  const handleGenerate = async () => {
    if (!rfpText) return alert('Please upload an RFP first.')
    setLoading(true); setSolution('')
    try {
      const res = await fetch('/.netlify/functions/assist', {
        method: 'POST',
        headers: {'Content-Type':'application/json'},
        body: JSON.stringify({ action: 'solution', text: rfpText })
      })
      const data = await res.json()
      setSolution(data.result || data.error || 'No result')
    } catch (e) {
      setSolution('Error: ' + e.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <div style={{marginBottom:12}}>
        <button className="primary" onClick={handleGenerate} disabled={loading}>{loading ? 'Working...' : 'Generate Solution'}</button>
      </div>
      <div className="result">{solution || 'Solution will appear here.'}</div>
    </div>
  )
}
