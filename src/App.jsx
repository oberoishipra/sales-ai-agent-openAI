import React, { useState } from 'react'
import UploadTab from './components/UploadTab'
import SummaryTab from './components/SummaryTab'
import QnATab from './components/QnATab'
import SolutionTab from './components/SolutionTab'
import './styles.css'

export default function App() {
  const [activeTab, setActiveTab] = useState('upload')
  const [rfpText, setRfpText] = useState('')

  return (
    <div className="app">
      <header>
        <h1>AI Assist for Sales — RFP/RFQ/RFI</h1>
        <p className="subtitle">Upload • Summarize • Q&A • Generate Solution</p>
      </header>

      <nav className="tabs">
        <button onClick={() => setActiveTab('upload')}>Upload RFP</button>
        <button onClick={() => setActiveTab('summary')}>Summary</button>
        <button onClick={() => setActiveTab('qa')}>Q&A</button>
        <button onClick={() => setActiveTab('solution')}>Generate Solution</button>
      </nav>

      <main className="tab-content">
        {activeTab === 'upload' && <UploadTab setRfpText={setRfpText} />}
        {activeTab === 'summary' && <SummaryTab rfpText={rfpText} />}
        {activeTab === 'qa' && <QnATab rfpText={rfpText} />}
        {activeTab === 'solution' && <SolutionTab rfpText={rfpText} />}
      </main>

      <footer>Black background, white text — prototype</footer>
    </div>
  )
}
