'use client'

import { useState } from 'react'
import dynamic from 'next/dynamic'
import StoryForm from '@/components/StoryForm'
import type { Story } from '@/lib/types'
const StoryViewer = dynamic(() => import('@/components/StoryViewer'), { ssr: false })

export default function GeneratorClient() {
  const [result, setResult] = useState<Story | null>(null)

  return (
    <div className="mt-8 rounded-2xl bg-[#151515] text-white p-6 md:p-8 shadow-[0_10px_30px_rgba(123,97,255,.15)] border border-white/[.08]">
      <StoryForm onResult={setResult} />
      <div className="mt-6">
        <StoryViewer data={result} />
      </div>
    </div>
  )
}


