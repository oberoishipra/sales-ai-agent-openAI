import React, { useState } from 'react'

export default function QnATab({ rfpText }) {
  const [question, setQuestion] = useState('')
  const [answer, setAnswer] = useState('')
  const [loading, setLoading] = useState(false)

  const handleAsk = async () => {
    if (!rfpText) return alert('Please upload an RFP first.')
    if (!question) return alert('Please enter a question.')
    setLoading(true); setAnswer('')
    try {
      const res = await fetch('/.netlify/functions/assist', {
        method: 'POST',
        headers: {'Content-Type':'application/json'},
        body: JSON.stringify({ action: 'qa', text: rfpText, question })
      })
      const data = await res.json()
      setAnswer(data.result || data.error || 'No result')
    } catch (e) {
      setAnswer('Error: ' + e.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <input value={question} onChange={e=>setQuestion(e.target.value)} placeholder="Enter question..." style={{width:'100%',padding:8,borderRadius:6,marginBottom:8,background:'#0b0b0b',border:'1px solid #222',color:'#fff'}} />
      <div style={{marginBottom:12}}>
        <button className="primary" onClick={handleAsk} disabled={loading}>{loading ? 'Working...' : 'Ask'}</button>
      </div>
      <div className="result">{answer || 'Answer will appear here.'}</div>
    </div>
  )
}
