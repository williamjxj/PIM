"use server"

// Server-side API calls to keep the API key secure
const API_URL_BASE = "https://generativelanguage.googleapis.com/v1beta/models/"
const GEMINI_MODEL = "gemini-2.0-flash-exp"
const API_KEY = process.env.GEMINI_API_KEY || ""

const fetchWithBackoff = async (url: string, options: RequestInit, maxRetries = 3) => {
  let lastError: Error | null = null
  for (let i = 0; i < maxRetries; i++) {
    try {
      const response = await fetch(url, options)
      if (!response.ok) {
        const errorBody = await response.json()
        throw new Error(errorBody.error?.message || `HTTP error! status: ${response.status}`)
      }
      return response
    } catch (e) {
      lastError = e as Error
      if (i < maxRetries - 1) {
        const delay = Math.pow(2, i) * 1000 + Math.random() * 1000
        await new Promise((resolve) => setTimeout(resolve, delay))
      }
    }
  }
  throw lastError
}

export async function performSearch(searchQuery: string) {
  if (!API_KEY) {
    return { success: false, error: "API key not configured" }
  }

  const apiUrl = `${API_URL_BASE}${GEMINI_MODEL}:generateContent?key=${API_KEY}`
  const systemPrompt =
    "You are a concise search engine assistant. Answer the user's query in a single, short paragraph (max 3 sentences) based on grounded search results. Provide only the answer."

  const payload = {
    contents: [{ parts: [{ text: searchQuery }] }],
    tools: [{ google_search: {} }],
    systemInstruction: { parts: [{ text: systemPrompt }] },
  }

  try {
    const response = await fetchWithBackoff(apiUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    })
    const result = await response.json()
    const text = result.candidates?.[0]?.content?.parts?.[0]?.text

    if (text) {
      return { success: true, data: text }
    } else {
      return { success: false, error: "Could not find relevant information." }
    }
  } catch (e) {
    return { success: false, error: "A network or API error occurred during search." }
  }
}

export async function translateText(sourceText: string, direction: string) {
  if (!API_KEY) {
    return { success: false, error: "API key not configured" }
  }

  const apiUrl = `${API_URL_BASE}${GEMINI_MODEL}:generateContent?key=${API_KEY}`
  const isEnToZh = direction === "en_to_zh"
  const promptInstructions = isEnToZh
    ? `Translate the following English text into professional, accurate simplified Chinese:`
    : `Translate the following Simplified Chinese text into professional, accurate English:`

  const systemPrompt =
    "You are an expert bilingual translator. Your task is to provide only the professional, accurate translation of the user's text. Do not include any extra commentary, headers, or explanations. Just the translated text."
  const userQuery = `${promptInstructions}\n\n"${sourceText}"`

  const payload = {
    contents: [{ parts: [{ text: userQuery }] }],
    systemInstruction: { parts: [{ text: systemPrompt }] },
  }

  try {
    const response = await fetchWithBackoff(apiUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    })
    const result = await response.json()
    const text = result.candidates?.[0]?.content?.parts?.[0]?.text

    if (text) {
      return { success: true, data: text.replace(/^["']|["']$/g, "").trim() }
    } else {
      return { success: false, error: "Translation failed: Could not retrieve text from the model." }
    }
  } catch (e) {
    return { success: false, error: "A network or API error occurred. Please check your text and try again." }
  }
}

export async function fetchFinancialData() {
  if (!API_KEY) {
    return { success: false, error: "API key not configured" }
  }

  const apiUrl = `${API_URL_BASE}${GEMINI_MODEL}:generateContent?key=${API_KEY}`
  const userQuery = `What is the current price of Bitcoin (BTC) in USD, the current price of Ethereum (ETH) in USD, the current USD to CAD exchange rate, and the current CAD to RMB exchange rate? Provide a brief one-sentence summary of the crypto market's latest quarterly trend.`
  const systemPrompt = `You are a professional financial data aggregator. Provide the requested data concisely. Use Markdown formatting for the requested information and trend summary. Focus on providing the numeric values and the brief summary.`

  const payload = {
    contents: [{ parts: [{ text: userQuery }] }],
    tools: [{ google_search: {} }],
    systemInstruction: { parts: [{ text: systemPrompt }] },
  }

  try {
    const response = await fetchWithBackoff(apiUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    })
    const result = await response.json()
    const text = result.candidates?.[0]?.content?.parts?.[0]?.text

    if (text) {
      return { success: true, data: text }
    } else {
      return { success: false, error: "Could not retrieve real-time financial data." }
    }
  } catch (e) {
    return { success: false, error: "Failed to fetch data. Check your network connection." }
  }
}
