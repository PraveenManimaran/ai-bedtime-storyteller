'use client'

type Story = { title: string; story: string; tags?: string[] }
type Props = { data: Story | null }

export default function StoryViewer({ data }: Props) {
  if (!data) {
    return <div className="text-gray-500">No story yet. Fill the form and click Generate.</div>
  }

  const paragraphs = data.story.split(/\n\s*\n/).filter(Boolean)

  return (
    <article className="border rounded p-5 bg-white text-gray-900 shadow-[0_10px_30px_rgba(0,0,0,.12)]">
      <div className="max-w-prose">
        <h2 className="text-2xl font-semibold mb-3">{data.title}</h2>
        {paragraphs.map((p, i) => (
          <p key={i} className="mb-5 leading-relaxed">{p}</p>
        ))}
        {data.tags?.length ? (
          <div className="mt-6 text-sm text-gray-600">Tags: {data.tags.join(', ')}</div>
        ) : null}
      </div>
    </article>
  )
}