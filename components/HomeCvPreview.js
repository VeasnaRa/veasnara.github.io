'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowRight, Download, FileText } from 'lucide-react'
import LanguageDropdown from './LanguageDropdown'

export default function HomeCvPreview({ versions = [], contactLinks }) {
  const [activeCode, setActiveCode] = useState(versions[0]?.code)

  if (versions.length === 0) return null

  const current = versions.find(v => v.code === activeCode) || versions[0]
  const fallbackPdf = current.pdf ? null : versions.find(v => v.pdf)
  const pdfHref = current.pdf || fallbackPdf?.pdf || null
  const cvHref = current.code && current.code !== 'en' ? `/cv?lang=${current.code}` : '/cv'

  return (
    <div className="rounded-3xl border border-slate-200/90 dark:border-slate-800 bg-white/80 dark:bg-slate-900/75 backdrop-blur-md p-6 md:p-10 shadow-sm space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200/80 dark:border-slate-800 pb-6">
        <div className="space-y-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 dark:border-slate-700 bg-slate-50/90 dark:bg-slate-800/80 px-3 py-1 text-xs font-medium text-slate-600 dark:text-slate-300">
            <FileText className="h-3.5 w-3.5" />
            Curriculum Vitae · {current.label}
          </span>
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
            {current.heading}
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <LanguageDropdown
            versions={versions}
            activeCode={current.code}
            onSelect={setActiveCode}
          />

          {pdfHref && (
            <a
              href={pdfHref}
              download
              className="inline-flex items-center gap-2 rounded-full border border-slate-300 dark:border-slate-700 bg-white/90 dark:bg-slate-800/80 px-4 py-2 text-xs font-semibold text-slate-800 dark:text-slate-200 hover:border-slate-500 dark:hover:border-slate-500 transition-colors"
            >
              <Download className="h-3.5 w-3.5" />
              {current.downloadLabel}
            </a>
          )}

          <Link
            href={cvHref}
            className="inline-flex items-center gap-2 rounded-full bg-slate-900 dark:bg-white text-white dark:text-slate-950 px-4 py-2 text-xs font-semibold hover:opacity-90 transition-opacity"
          >
            {current.openLabel}
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>

      <div className="cv-content prose max-w-none">{current.node}</div>

      <div className="pt-6 border-t border-slate-200/80 dark:border-slate-800 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            {current.contactLabel}
          </p>
          {contactLinks}
        </div>

        <Link
          href={cvHref}
          className="group inline-flex items-center justify-between gap-4 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50/90 dark:bg-slate-800/70 px-5 py-3.5 hover:border-slate-400 dark:hover:border-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all"
        >
          <div>
            <p className="text-sm font-bold text-slate-900 dark:text-white">
              {current.fullCvTitle}
            </p>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              {current.fullCvSubtitle}
            </p>
          </div>
          <ArrowRight className="h-4 w-4 text-slate-600 dark:text-slate-300 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
    </div>
  )
}
