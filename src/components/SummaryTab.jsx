import React, { useState } from 'react'

export default function SummaryTab({ rfpText }) {
  const [loading, setLoading] = useState(false)
  const [summary, setSummary] = useState('')

  const handleSummarize = async () => {
    if (!rfpText) return alert('Please upload an RFP first.')
    setLoading(true); setSummary('')
    try {
      const res = await fetch('/.netlify/functions/assist', {
        method: 'POST',
        headers: {'Content-Type':'application/json'},
        body: JSON.stringify({ action: 'summary', text: rfpText })
      })
      const data = await res.json()
      setSummary(data.result || data.error || 'No result')
    } catch (e) {
      setSummary('Error: ' + e.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <div style={{marginBottom:12}}>
        <button className="primary" onClick={handleSummarize} disabled={loading}>{loading ? 'Working...' : 'Summarize RFP'}</button>
      </div>
      <div className="result">{summary || 'Summary will appear here.'}</div>
    </div>
  )
}
