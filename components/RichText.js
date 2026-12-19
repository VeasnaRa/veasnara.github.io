// Renders plain config strings (e.g. siteConfig.aboutSection.content) as paragraphs.
// Supports two bits of markdown so site.config.js stays plain text:
//   [École Nationale Supérieure ... (ENSIIE)](https://www.ensiie.fr/)   → link
//   **Data Science**                                                    → bold

// One alternation so links and bold are matched in the order they appear:
// group 1/2 = link label/url, group 3 = bold text.
const INLINE_PATTERN = /\[([^\]]+)\]\(([^)\s]+)\)|\*\*(.+?)\*\*/g

function renderTokenizedText(text, keyPrefix, tokenCounter, animate, stepMs, startDelayMs) {
  if (!animate) return text

  // Split into alternating word and whitespace tokens so spacing stays exact
  // and inline flow wraps naturally without layout shift.
  const parts = text.split(/(\s+)/)
  return parts.map((part, idx) => {
    if (!part) return null
    if (/^\s+$/.test(part)) return part

    const delay = startDelayMs + tokenCounter.current * stepMs
    tokenCounter.current += 1

    return (
      <span
        key={`${keyPrefix}-t-${idx}`}
        className="token-word"
        style={{ '--token-delay': `${delay}ms` }}
      >
        {part}
      </span>
    )
  })
}

function renderInline(text, keyPrefix, tokenCounter, animate, stepMs, startDelayMs) {
  const nodes = []
  let cursor = 0

  for (const match of text.matchAll(INLINE_PATTERN)) {
    const [full, label, url, bold] = match

    if (match.index > cursor) {
      nodes.push(
        renderTokenizedText(
          text.slice(cursor, match.index),
          `${keyPrefix}-p-${cursor}`,
          tokenCounter,
          animate,
          stepMs,
          startDelayMs
        )
      )
    }

    if (bold !== undefined) {
      nodes.push(
        <strong key={`${keyPrefix}-b-${match.index}`}>
          {renderTokenizedText(bold, `${keyPrefix}-bt-${match.index}`, tokenCounter, animate, stepMs, startDelayMs)}
        </strong>
      )
    } else {
      const isExternal = /^https?:\/\//.test(url)
      nodes.push(
        <a
          key={`${keyPrefix}-a-${match.index}`}
          href={url}
          className="rich-link"
          {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        >
          {renderTokenizedText(label, `${keyPrefix}-at-${match.index}`, tokenCounter, animate, stepMs, startDelayMs)}
        </a>
      )
    }

    cursor = match.index + full.length
  }

  if (cursor < text.length) {
    nodes.push(
      renderTokenizedText(
        text.slice(cursor),
        `${keyPrefix}-tail`,
        tokenCounter,
        animate,
        stepMs,
        startDelayMs
      )
    )
  }

  return nodes
}

export default function RichText({
  text,
  className,
  animate = false,
  stepMs = 18,
  startDelayMs = 0,
}) {
  if (!text) return null

  // Blank lines separate paragraphs; single newlines and the indentation that
  // comes from writing the string as a template literal collapse to spaces.
  const paragraphs = text
    .split(/\n\s*\n/)
    .map(paragraph => paragraph.replace(/\s*\n\s*/g, ' ').trim())
    .filter(Boolean)

  const tokenCounter = { current: 0 }

  return paragraphs.map((paragraph, index) => (
    <p key={index} className={className}>
      {renderInline(paragraph, index, tokenCounter, animate, stepMs, startDelayMs)}
    </p>
  ))
}
