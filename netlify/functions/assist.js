import OpenAI from 'openai'

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY })

async function summarizeText(text) {
  const sys = `You are an expert capture/pricing strategist. Return a crisp, executive-ready RFP summary with sections: Opportunity Overview, Scope & Deliverables, Security/Compliance, Key Dates, Evaluation Criteria, Integrations/Dependencies, SLAs/Support, Budget/Commercial, Risks & Mitigations (short bullets). If info is missing, say 'Not specified'.`
  const user = `RFP Text:\n\n${text}`
  const res = await client.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [{ role: 'system', content: sys }, { role: 'user', content: user }],
    temperature: 0.2,
    max_tokens: 800
  })
  return res.choices[0].message.content
}

async function answerQuestion(text, question) {
  const sys = `You are an RFP assistant. Answer strictly from the provided RFP text. If not present, say 'Not specified in the RFP'. Cite short snippet where relevant.`
  const user = `RFP Text:\n\n${text}\n\nQuestion: ${question}`
  const res = await client.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [{ role: 'system', content: sys }, { role: 'user', content: user }],
    temperature: 0.2,
    max_tokens: 600
  })
  return res.choices[0].message.content
}

async function generateSolution(text) {
  const sys = `You are a senior solutions architect and proposal lead. Produce an initial solution outline: Win Themes, Proposed Architecture (ASCII), Delivery Plan & Timeline, Team & Roles, Compliance Strategy, Risks & Mitigations, Assumptions & Clarifying Questions.`
  const user = `RFP Text:\n\n${text}`
  const res = await client.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [{ role: 'system', content: sys }, { role: 'user', content: user }],
    temperature: 0.3,
    max_tokens: 900
  })
  return res.choices[0].message.content
}

export async function handler(event) {
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: 'Method Not Allowed' }
  }
  try {
    const body = JSON.parse(event.body || '{}')
    const { action, text, question } = body

    if (!text || typeof text !== 'string' || text.trim().length === 0) {
      return { statusCode: 400, body: JSON.stringify({ error: 'Missing RFP text. Upload an RFP first.' }) }
    }

    if (!process.env.OPENAI_API_KEY) {
      return { statusCode: 500, body: JSON.stringify({ error: 'Missing OPENAI_API_KEY in environment' }) }
    }

    let result = ''
    if (action === 'summary') {
      result = await summarizeText(text)
    } else if (action === 'qa') {
      if (!question) return { statusCode: 400, body: JSON.stringify({ error: 'Missing question' }) }
      result = await answerQuestion(text, question)
    } else if (action === 'solution') {
      result = await generateSolution(text)
    } else {
      return { statusCode: 400, body: JSON.stringify({ error: 'Unknown action' }) }
    }

    return { statusCode: 200, body: JSON.stringify({ result }) }
  } catch (e) {
    console.error(e)
    return { statusCode: 500, body: JSON.stringify({ error: e.message || 'Server error' }) }
  }
}
