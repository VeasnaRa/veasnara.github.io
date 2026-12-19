'use client'

import { useEffect, useState } from 'react'
import RichText from './RichText'

export default function AnimatedAbout({ title, content }) {
  const [replayKey, setReplayKey] = useState(0)

  useEffect(() => {
    const onReplay = () => setReplayKey(prev => prev + 1)
    window.addEventListener('replay-home-intro', onReplay)
    return () => window.removeEventListener('replay-home-intro', onReplay)
  }, [])

  const titleWords = (title || '').split(/(\s+)/)
  let wordIndex = 0

  return (
    <section key={replayKey} className="space-y-4">
      <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white tracking-tight">
        {titleWords.map((part, idx) => {
          if (!part) return null
          if (/^\s+$/.test(part)) return part
          const delay = wordIndex * 105
          wordIndex += 1
          return (
            <span
              key={`title-${idx}`}
              className="token-word"
              style={{ '--token-delay': `${delay}ms` }}
            >
              {part}
            </span>
          )
        })}
      </h2>
      <div className="prose prose-lg max-w-none">
        <RichText
          text={content}
          className="text-gray-700 dark:text-slate-300 leading-relaxed"
          animate={true}
          stepMs={42}
          startDelayMs={wordIndex * 105 + 180}
        />
      </div>
    </section>
  )
}
