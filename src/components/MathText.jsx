import React from 'react'
import katex from 'katex'

/**
 * Renders mixed Chinese prose and LaTeX math ($...$ and $$...$$) safely using KaTeX.
 */
export default function MathText({ text, className = '' }) {
  if (!text) return null

  const parts = []
  const regex = /(\$\$[\s\S]+?\$\$|\$[^$\n]+?\$)/g
  let lastIndex = 0
  let match

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push({ type: 'text', content: text.slice(lastIndex, match.index) })
    }
    const raw = match[0]
    const isDisplay = raw.startsWith('$$')
    const tex = isDisplay ? raw.slice(2, -2).trim() : raw.slice(1, -1).trim()
    parts.push({ type: isDisplay ? 'display' : 'inline', content: tex })
    lastIndex = regex.lastIndex
  }

  if (lastIndex < text.length) {
    parts.push({ type: 'text', content: text.slice(lastIndex) })
  }

  return (
    <span className={className}>
      {parts.map((part, idx) => {
        if (part.type === 'text') {
          return <React.Fragment key={idx}>{part.content}</React.Fragment>
        }
        try {
          const html = katex.renderToString(part.content, {
            displayMode: part.type === 'display',
            throwOnError: false,
            strict: false,
          })
          return (
            <span
              key={idx}
              dangerouslySetInnerHTML={{ __html: html }}
            />
          )
        } catch {
          return <code key={idx}>{part.content}</code>
        }
      })}
    </span>
  )
}
