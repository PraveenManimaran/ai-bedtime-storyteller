import { NextResponse } from 'next/server'
import { z } from 'zod'
import { getOpenAI } from '@/lib/ai'
import { buildPrompt } from '@/lib/prompt'

const schema = z.object({
  childName: z.string().min(1).max(20),
  age: z.number().int().min(3).max(10),
  theme: z.string().min(1).max(60),
  moral: z.string().min(1).max(60),
  readingLevel: z.string().min(1).max(20),
  wordCount: z.number().int().min(250).max(700),
})

export async function POST(req: Request) {
  try {
    const json = await req.json()
    const parsed = schema.safeParse(json)
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, issues: parsed.error.flatten() },
        { status: 400 }
      )
    }

    const input = parsed.data
    const prompt = buildPrompt(input)

    const openai = getOpenAI()
    const resp = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      temperature: 0.8,
      response_format: { type: 'json_object' },
      messages: [
        {
          role: 'system',
          content:
            'You are a gentle children author. Keep language age-appropriate and positive.',
        },
        { role: 'user', content: prompt },
      ],
    })

    const content = resp.choices?.[0]?.message?.content ?? '{}'
    let data: { title: string; story: string; tags?: string[] }
    try {
      data = JSON.parse(content)
    } catch {
      return NextResponse.json(
        { ok: false, error: 'Bad JSON from model' },
        { status: 502 }
      )
    }

    if (!data.title || !data.story) {
      return NextResponse.json(
        { ok: false, error: 'Missing title or story' },
        { status: 502 }
      )
    }

    return NextResponse.json({ ok: true, data }, { status: 200 })
  } catch (error) {
    console.error('API error:', error)
    return NextResponse.json(
      { ok: false, error: 'Server error' },
      { status: 500 }
    )
  }
}


