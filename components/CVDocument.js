'use client'

import { useEffect, useState } from 'react'
import { Download, Printer } from 'lucide-react'
import LanguageDropdown from './LanguageDropdown'

/**
 * Toolbar + body of the CV page.
 *
 * `versions` is an array of { code, label, pdf, node }. Every version is
 * rendered on the server and shipped with the page, so switching language is
 * instant and works on a fully static export. The language dropdown only appears
 * when there is more than one version.
 */
export default function CVDocument({ versions = [], showPrint = true }) {
  const [activeCode, setActiveCode] = useState(versions[0]?.code)

  useEffect(() => {
    const lang = new URLSearchParams(window.location.search).get('lang')
    if (lang && versions.some(v => v.code === lang)) {
      setActiveCode(lang)
    }
  }, [versions])

  if (versions.length === 0) return null

  const current = versions.find(version => version.code === activeCode) || versions[0]

  // Offer the PDF of the language being read. If that one has no PDF yet, fall
  // back to any other language's PDF rather than hiding the button entirely —
  // and say which language it is.
  const fallback = current.pdf ? null : versions.find(version => version.pdf)
  const download = current.pdf
    ? { href: current.pdf, label: 'Download PDF' }
    : fallback
      ? { href: fallback.pdf, label: `Download PDF (${fallback.label})` }
      : null

  return (
    <>
      <div className="cv-toolbar print:hidden">
        {versions.length > 1 ? (
          <LanguageDropdown
            versions={versions}
            activeCode={current.code}
            onSelect={setActiveCode}
            align="left"
          />
        ) : (
          <span />
        )}

        <div className="cv-actions">
          {download && (
            <a
              href={download.href}
              download
              className="inline-flex items-center gap-2 rounded-full bg-slate-900 dark:bg-white text-white dark:text-slate-950 px-4 py-2 text-xs font-semibold hover:opacity-90 transition-opacity"
            >
              <Download className="h-3.5 w-3.5" />
              {download.label}
            </a>
          )}
          {showPrint && (
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 rounded-full border border-slate-300 dark:border-slate-700 bg-white/90 dark:bg-slate-800/80 px-4 py-2 text-xs font-semibold text-slate-800 dark:text-slate-200 hover:border-slate-500 dark:hover:border-slate-500 transition-colors cursor-pointer"
            >
              <Printer className="h-3.5 w-3.5" />
              Print
            </button>
          )}
        </div>
      </div>

      <div className="cv-content prose max-w-none">{current.node}</div>
    </>
  )
}
