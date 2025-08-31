import React, { useState } from 'react'

export default function UploadTab({ setRfpText }) {
  const [file, setFile] = useState(null)
  const [preview, setPreview] = useState('')

  const handleFile = (e) => {
    setFile(e.target.files[0])
  }

  const handleUpload = async () => {
    if (!file) return alert('Please select a file.')
    const text = await file.text()
    setRfpText(text)
    setPreview(text.slice(0, 800))
    alert('RFP uploaded into session. Switch to Summary / Q&A / Solution.')
  }

  return (
    <div>
      <div style={{marginBottom:12}}>
        <input type="file" accept=".txt,.md,.rtf,.pdf" onChange={handleFile} />
      </div>
      <button className="primary" onClick={handleUpload}>Upload RFP</button>
      {preview && <div className="result"><strong>Preview:</strong>\n{preview}</div>}
    </div>
  )
}
