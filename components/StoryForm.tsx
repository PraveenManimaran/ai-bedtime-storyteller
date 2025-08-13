'use client'

import { useState } from 'react'
import type { Story } from '@/lib/types'

type Props = { onResult: (data: Story) => void }

export default function StoryForm({ onResult }: Props) {
  const [childName, setChildName] = useState('Mia')
  const [age, setAge] = useState<string>('6')
  const [theme, setTheme] = useState('Magical Forest')
  const [moral, setMoral] = useState('Kindness')
  const [readingLevel, setReadingLevel] = useState('K-1')
  const [wordCount, setWordCount] = useState<string>('400')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  function surpriseMe() {
    const themes = [
      'Magical Forest',
      'Underwater Kingdom',
      'Space Explorers',
      'Dragon’s Mountain',
      'Enchanted Castle',
      'Pirate Treasure Hunt',
      'Forest Friends',
      'Jungle Safari',
      'Polar Bear’s Arctic Journey',
      'Farmyard Adventures',
      'Ocean Creatures',
      'New Kid in Town',
      'The Kindness Quest',
      'Helping Hands',
      'Sharing is Magic',
      'Toyshop After Dark',
      'The Magic Paintbrush',
      'Time-Traveling Treehouse',
      'The Flying Bicycle',
      'Tiny Town Inside a Book',
      'Snowy Winter Day',
      'Spring Garden Mystery',
      'Summer Camp Adventures',
      'Halloween Night Magic',
      'Holiday Helpers',
    ]
    const morals = ['Kindness', 'Courage', 'Friendship']
    setChildName(['Mia', 'Leo', 'Ava', 'Noah'][Math.floor(Math.random() * 4)])
    setAge(String([5, 6, 7, 8][Math.floor(Math.random() * 4)]))
    setTheme(themes[Math.floor(Math.random() * themes.length)])
    setMoral(morals[Math.floor(Math.random() * morals.length)])
    setReadingLevel(['K-1', 'Grades 2-3', 'Grades 4-5'][Math.floor(Math.random() * 3)])
    setWordCount(String([300, 400, 500, 600][Math.floor(Math.random() * 4)]))
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError(null)
    try {
      const res = await fetch('/api/story', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          childName,
          age: Number(age),
          theme,
          moral,
          readingLevel,
          wordCount: Number(wordCount),
        }),
      })
      const payload = await res.json()
      if (!res.ok || !payload?.ok) {
        setError(payload?.error || 'There was a problem. Please adjust and try again.')
      } else {
        onResult(payload.data) // now a {title, story, tags} object
      }
    } catch (error) {
      console.error('Error generating story:', error)
      setError('Network error. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={onSubmit}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium mb-1 text-white/90">Child&apos;s Name</label>
          <input
            className="w-full rounded-lg border border-white/[.12] bg-[#0f0f0f] text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-[#b6a4ff] px-3 py-2"
            placeholder="Enter your child's name"
            value={childName}
            onChange={(e) => setChildName(e.target.value)}
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1 text-white/90">Age</label>
          <input
            type="number"
            className="w-full rounded-lg border border-white/[.12] bg-[#0f0f0f] text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-[#b6a4ff] px-3 py-2"
            placeholder="6"
            value={age}
            onChange={(e) => setAge(e.target.value)}
          />
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium mb-1 text-white/90">Story Theme</label>
          <select
            className="w-full rounded-lg border border-white/[.12] bg-[#0f0f0f] text-white focus:outline-none focus:ring-2 focus:ring-[#b6a4ff] px-3 py-2"
            value={theme}
            onChange={(e) => setTheme(e.target.value)}
          >
            <option>Magical Forest</option>
            <option>Underwater Kingdom</option>
            <option>Space Explorers</option>
            <option>Dragon’s Mountain</option>
            <option>Enchanted Castle</option>
            <option>Pirate Treasure Hunt</option>
            <option>Forest Friends</option>
            <option>Jungle Safari</option>
            <option>Polar Bear’s Arctic Journey</option>
            <option>Farmyard Adventures</option>
            <option>Ocean Creatures</option>
            <option>New Kid in Town</option>
            <option>The Kindness Quest</option>
            <option>Helping Hands</option>
            <option>Sharing is Magic</option>
            <option>Toyshop After Dark</option>
            <option>The Magic Paintbrush</option>
            <option>Time-Traveling Treehouse</option>
            <option>The Flying Bicycle</option>
            <option>Tiny Town Inside a Book</option>
            <option>Snowy Winter Day</option>
            <option>Spring Garden Mystery</option>
            <option>Summer Camp Adventures</option>
            <option>Halloween Night Magic</option>
            <option>Holiday Helpers</option>
          </select>
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium mb-1 text-white/90">Story Moral (Optional)</label>
          <textarea
            rows={3}
            className="w-full rounded-lg border border-white/[.12] bg-[#0f0f0f] text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-[#b6a4ff] px-3 py-2"
            placeholder="What lesson should the story teach? (e.g., kindness, courage, friendship)"
            value={moral}
            onChange={(e) => setMoral(e.target.value)}
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1 text-white/90">Reading Level</label>
          <select
            className="w-full rounded-lg border border-white/[.12] bg-[#0f0f0f] text-white focus:outline-none focus:ring-2 focus:ring-[#b6a4ff] px-3 py-2"
            value={readingLevel}
            onChange={(e) => setReadingLevel(e.target.value)}
          >
            <option>Select reading level</option>
            <option value="K-1">K-1</option>
            <option value="Grades 2-3">Grades 2-3</option>
            <option value="Grades 4-5">Grades 4-5</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium mb-1 text-white/90">Word Count</label>
          <input
            type="number"
            className="w-full rounded-lg border border-white/[.12] bg-[#0f0f0f] text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-[#b6a4ff] px-3 py-2"
            placeholder="400"
            value={wordCount}
            onChange={(e) => setWordCount(e.target.value)}
          />
        </div>

        <div className="md:col-span-2 mt-2 flex flex-col sm:flex-row gap-3">
          <button
            type="submit"
            disabled={loading}
            aria-busy={loading}
            className="relative flex-1 rounded-lg bg-[#a78bfa] hover:bg-[#9a7ff8] text-white px-4 py-2 font-medium shadow-md shadow-[#a78bfa]/30 disabled:opacity-60"
          >
            {loading && (
              <span className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex items-center">
                <span className="h-4 w-4 rounded-full border-2 border-white/50 border-t-transparent animate-spin" />
              </span>
            )}
            <span className={loading ? 'opacity-90' : ''}>{loading ? 'Generating…' : 'Generate Story'}</span>
          </button>
          <button
            type="button"
            onClick={surpriseMe}
            className="flex-1 rounded-lg border border-white/[.16] text-white px-4 py-2 font-medium hover:bg-white/[.04]"
          >
            Surprise Me
          </button>
        </div>
      </div>

      {error && (
        <div className="fixed left-1/2 -translate-x-1/2 bottom-6 z-50">
          <div className="rounded-md bg-red-600 text-white text-sm px-4 py-2 shadow-lg">
            {error}
          </div>
        </div>
      )}
    </form>
  )
}
