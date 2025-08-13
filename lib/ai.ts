import OpenAI from 'openai'

export function getOpenAI(): OpenAI {
  const apiKey = process.env.OPENAI_API_KEY
  if (!apiKey || apiKey.trim().length === 0) {
    throw new Error('Missing OPENAI_API_KEY. Add it to your .env.local file.')
  }
  return new OpenAI({ apiKey })
}


