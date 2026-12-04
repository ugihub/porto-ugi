import {
    buildLocalPortfolioFallback,
    buildPortfolioSystemPrompt,
    getOutOfScopeResponse,
    isPortfolioQuestion
} from './chatContext.js'

const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions'
const DEFAULT_GROQ_MODEL = 'qwen/qwen3.8-27b'
const ALLOWED_MESSAGE_ROLES = new Set(['user', 'assistant'])
const MAX_HISTORY_MESSAGES = 12

const readBody = (body) => {
    if (!body) return {}
    if (typeof body === 'string') {
        try {
            return JSON.parse(body)
        } catch {
            return {}
        }
    }
    return body
}

const toChatMessages = (messages) => messages
    .filter((message) => (
        message
        && ALLOWED_MESSAGE_ROLES.has(message.role)
        && typeof message.content === 'string'
        && message.content.trim()
    ))
    .slice(-MAX_HISTORY_MESSAGES)
    .map((message) => ({
        role: message.role,
        content: message.content.trim()
    }))

const readProviderResponse = async (response) => {
    const contentType = response.headers.get('content-type') || ''
    if (contentType.includes('application/json')) {
        return response.json()
    }

    return {
        error: {
            message: await response.text()
        }
    }
}

const stripThinkingTags = (text = '') => (
    text.replace(/<think>[\s\S]*?<\/think>/gi, '').trim()
)

export default async function handler(req, res) {
    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method not allowed' })
    }

    // --- 1. Basic IP Rate Limiting ---
    // In a real app you would use Redis or Upstash for distributed rate limiting.
    // For a simple Vercel specific limit, this memory limit works per-instance (cold starts reset it).
    // It's not perfect but blocks simple aggressive scripts hitting the same edge node.
    const ip = req.headers['x-forwarded-for'] || req.socket.remoteAddress || 'unknown'
    global.rateLimitCache = global.rateLimitCache || {}

    const now = Date.now()
    const limitWindowMs = 60 * 1000 // 1 minute
    const maxRequestsPerWindow = 10

    if (!global.rateLimitCache[ip]) {
        global.rateLimitCache[ip] = { count: 1, firstRequest: now }
    } else {
        const timePassed = now - global.rateLimitCache[ip].firstRequest
        if (timePassed < limitWindowMs) {
            global.rateLimitCache[ip].count++
            if (global.rateLimitCache[ip].count > maxRequestsPerWindow) {
                return res.status(429).json({ error: 'Too many requests. Please try again later.' })
            }
        } else {
            // Reset window
            global.rateLimitCache[ip] = { count: 1, firstRequest: now }
        }
    }

    try {
        const { messages } = readBody(req.body)

        if (!messages || !Array.isArray(messages)) {
            return res.status(400).json({ error: 'Invalid messages array' })
        }

        const sanitizedMessages = toChatMessages(messages)
        if (sanitizedMessages.length === 0) {
            return res.status(400).json({ error: 'No valid chat messages provided' })
        }

        const latestUserMessage = [...sanitizedMessages].reverse().find((message) => message.role === 'user')?.content
        if (latestUserMessage && !isPortfolioQuestion(latestUserMessage)) {
            return res.status(200).json({ content: getOutOfScopeResponse(latestUserMessage) })
        }

        // --- 2. Call Groq API securely (with deterministic portfolio fallback) ---
        const groqApiKey = process.env.GROQ_API_KEY

        if (!groqApiKey) {
            return res.status(200).json({
                content: buildLocalPortfolioFallback(latestUserMessage),
                fallback: true
            })
        }

        // Add the system prompt to the beginning of the messages array
        const groqMessages = [
            {
                role: 'system',
                content: buildPortfolioSystemPrompt()
            },
            ...sanitizedMessages
        ]

        try {
            const response = await fetch(GROQ_API_URL, {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${groqApiKey}`,
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    model: process.env.GROQ_MODEL || DEFAULT_GROQ_MODEL,
                    messages: groqMessages,
                    reasoning_effort: 'none',
                    max_tokens: 500,
                    temperature: 0.7,
                }),
            })

            const data = await readProviderResponse(response)

            if (!response.ok) {
                console.warn('Groq API unavailable, serving portfolio fallback:', response.status, data.message || data.error?.message || data)
                return res.status(200).json({
                    content: buildLocalPortfolioFallback(latestUserMessage),
                    fallback: true
                })
            }

            const content = data.choices?.[0]?.message?.content
            const rawText = Array.isArray(content)
                ? content.map((part) => part.text || '').join('')
                : (content || '')
            const cleanContent = stripThinkingTags(rawText)

            return res.status(200).json({
                content: cleanContent || buildLocalPortfolioFallback(latestUserMessage)
            })
        } catch (providerError) {
            console.warn('Groq request failed, serving portfolio fallback:', providerError?.message || providerError)
            return res.status(200).json({
                content: buildLocalPortfolioFallback(latestUserMessage),
                fallback: true
            })
        }
    } catch (error) {
        if (error?.statusCode === 400 && /invalid json/i.test(error.message || '')) {
            return res.status(400).json({ error: 'Invalid JSON request body' })
        }

        console.error('Server error calling Groq:', error)
        return res.status(500).json({ error: 'Internal server error processing the chat request.' })
    }
}
