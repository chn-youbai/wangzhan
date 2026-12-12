import React from 'react'
import katex from 'katex'

/**
 * Parses mixed Chinese prose, Markdown bold (**...**), and LaTeX math ($...$ / $$...$$)
 * into a structured token tree, supporting inline math nested inside **bold**.
 */
function parseRichMath(text) {
  const root = []
  let inBold = false
  let boldChildren = []
  let textBuf = ''

  const target = () => (inBold ? boldChildren : root)
  const flushText = () => {
    if (textBuf) {
      target().push({ type: 'text', content: textBuf })
      textBuf = ''
    }
  }

  let i = 0
  const len = text.length
  while (i < len) {
    // Display math $$...$$
    if (text[i] === '$' && text[i + 1] === '$') {
      const end = text.indexOf('$$', i + 2)
      if (end !== -1) {
        flushText()
        target().push({ type: 'display', content: text.slice(i + 2, end).trim() })
        i = end + 2
        continue
      }
    }

    // Inline math $...$ (single line)
    if (text[i] === '$') {
      const end = text.indexOf('$', i + 1)
      if (end !== -1) {
        const inner = text.slice(i + 1, end)
        if (!inner.includes('\n') && inner.trim().length > 0) {
          flushText()
          target().push({ type: 'inline', content: inner.trim() })
          i = end + 1
          continue
        }
      }
    }

    // Bold **...**
    if (text[i] === '*' && text[i + 1] === '*') {
      if (!inBold) {
        const nextClose = text.indexOf('**', i + 2)
        if (nextClose !== -1) {
          flushText()
          inBold = true
          boldChildren = []
          i += 2
          continue
        }
      } else {
        flushText()
        root.push({ type: 'bold', children: boldChildren })
        boldChildren = []
        inBold = false
        i += 2
        continue
      }
    }

    textBuf += text[i]
    i += 1
  }

  flushText()
  if (inBold) {
    root.push({ type: 'text', content: '**' })
    root.push(...boldChildren)
  }

  return root
}

function renderNodes(nodes, keyPrefix = '') {
  return nodes.map((node, idx) => {
    const key = `${keyPrefix}${idx}`
    if (node.type === 'text') {
      return <React.Fragment key={key}>{node.content}</React.Fragment>
    }
    if (node.type === 'bold') {
      return <strong key={key}>{renderNodes(node.children, `${key}-`)}</strong>
    }
    try {
      const html = katex.renderToString(node.content, {
        displayMode: node.type === 'display',
        throwOnError: false,
        strict: false,
      })
      return (
        <span
          key={key}
          className={node.type === 'display' ? 'math-display-wrap' : 'math-inline-wrap'}
          dangerouslySetInnerHTML={{ __html: html }}
        />
      )
    } catch {
      return <code key={key}>{node.content}</code>
    }
  })
}

/**
 * Converts a string with LaTeX / Markdown bold into clean plain text
 * for native HTML elements (like <option>) that cannot render KaTeX markup.
 */
export function stripLatexToPlainText(text) {
  if (!text) return ''
  return text
    .replace(/\*\*/g, '')
    .replace(/\$\$([\s\S]+?)\$\$|\$([^$\n]+?)\$/g, (_, d, s) => {
      let expr = (d || s || '').trim()
      expr = expr
        .replace(/\\frac\{([^{}]+)\}\{([^{}]+)\}/g, '$1/$2')
        .replace(/\\text\{([^{}]*)\}/g, '$1')
        .replace(/\\mathbb\{([^{}]*)\}/g, '$1')
        .replace(/\\vec\{([^{}]*)\}/g, '$1')
        .replace(/\\sqrt\{([^{}]*)\}/g, '√($1)')
        .replace(/\\\{/g, '{')
        .replace(/\\\}/g, '}')
        .replace(/\\times/g, '×')
        .replace(/\\cdot/g, '·')
        .replace(/\\le/g, '≤')
        .replace(/\\ge/g, '≥')
        .replace(/\\neq|\\ne/g, '≠')
        .replace(/\\approx/g, '≈')
        .replace(/\\pm/g, '±')
        .replace(/\\infty/g, '∞')
        .replace(/\\pi/g, 'π')
        .replace(/\\theta/g, 'θ')
        .replace(/\\alpha/g, 'α')
        .replace(/\\beta/g, 'β')
        .replace(/\\triangle/g, '△')
        .replace(/\\angle/g, '∠')
        .replace(/\\perp/g, '⊥')
        .replace(/\\parallel/g, '∥')
        .replace(/\\circ/g, '°')
        .replace(/\\in/g, '∈')
        .replace(/\\not\\subset/g, '⊄')
        .replace(/\\subset/g, '⊂')
        .replace(/\\Rightarrow/g, '⇒')
        .replace(/\\Leftrightarrow|\\iff/g, '⇔')
        .replace(/\\cdots|\\dots/g, '…')
        .replace(/\\([a-zA-Z]+)/g, '$1')
        .replace(/[{}]/g, '')
      return expr
    })
}

/**
 * Renders mixed Chinese prose, **bold**, and LaTeX math ($...$ and $$...$$) safely using KaTeX.
 */
export default function MathText({ text, className = '' }) {
  if (!text) return null
  const nodes = parseRichMath(String(text))
  return <span className={className}>{renderNodes(nodes)}</span>
}
