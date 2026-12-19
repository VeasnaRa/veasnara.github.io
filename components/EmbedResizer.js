'use client'

import { useEffect } from 'react'

function applyHeightToMatchingIframe(id, height, sourceWindow) {
  const iframes = document.querySelectorAll('.prose iframe')
  for (const iframe of iframes) {
    let matches = Boolean(sourceWindow && iframe.contentWindow === sourceWindow)
    if (!matches && id) {
      try {
        const parsed = new URL(iframe.src, window.location.href)
        matches = parsed.searchParams.get('embed') === id
      } catch {
        matches = iframe.src.includes(`embed=${id}`)
      }
    }
    if (matches) {
      iframe.style.height = `${Math.ceil(height)}px`
      iframe.setAttribute('scrolling', 'no')
    }
  }
}

export default function EmbedResizer() {
  useEffect(() => {
    const cached = window.__embedHeights
    if (cached && typeof cached === 'object') {
      for (const [id, height] of Object.entries(cached)) {
        if (typeof height === 'number') {
          applyHeightToMatchingIframe(id, height, null)
        }
      }
    }

    const handleMessage = (event) => {
      const data = event.data
      if (!data || data.type !== 'embed-height' || typeof data.height !== 'number') {
        return
      }
      if (data.id) {
        window.__embedHeights = window.__embedHeights || {}
        window.__embedHeights[data.id] = Math.ceil(data.height)
      }
      applyHeightToMatchingIframe(data.id, data.height, event.source)
    }

    window.addEventListener('message', handleMessage)
    return () => window.removeEventListener('message', handleMessage)
  }, [])

  return null
}
