export type StoryInputs = {
  childName: string
  age: number
  theme: string
  moral: string
  readingLevel: string
  wordCount: number
}

export function buildPrompt(i: StoryInputs) {
  return `Write a bedtime story with:
- Child name: ${i.childName}
- Age: ${i.age}
- Theme: ${i.theme}
- Moral: ${i.moral}
- Reading level: ${i.readingLevel}
- Target length: ${i.wordCount} words

Constraints:
- Title on the first line.
- 4 to 8 short paragraphs.
- Include the child name at least twice.
- Keep it calm and positive.
- End with a single line: "Moral: <moral sentence>"

Return ONLY JSON:
{
  "title": "string",
  "story": "string",
  "tags": ["string", "string"]
}`
}


