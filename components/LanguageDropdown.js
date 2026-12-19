'use client'

import { useEffect, useRef, useState } from 'react'
import { Check, ChevronDown, Languages } from 'lucide-react'

export default function LanguageDropdown({
  versions = [],
  activeCode,
  onSelect,
  align = 'right',
}) {
  const [menuOpen, setMenuOpen] = useState(false)
  const dropdownRef = useRef(null)

  useEffect(() => {
    if (!menuOpen) return

    const handleOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setMenuOpen(false)
      }
    }

    const handleEscape = (e) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }

    document.addEventListener('mousedown', handleOutside)
    document.addEventListener('keydown', handleEscape)
    return () => {
      document.removeEventListener('mousedown', handleOutside)
      document.removeEventListener('keydown', handleEscape)
    }
  }, [menuOpen])

  if (versions.length <= 1) return null

  const current = versions.find(v => v.code === activeCode) || versions[0]
  const menuPositionClass = align === 'left' ? 'left-0' : 'right-0'

  return (
    <div ref={dropdownRef} className="relative">
      <button
        type="button"
        onClick={() => setMenuOpen(prev => !prev)}
        aria-expanded={menuOpen}
        aria-haspopup="listbox"
        aria-label="Select CV language"
        className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 dark:border-slate-700 bg-white/90 dark:bg-slate-800/85 px-3.5 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-slate-500 dark:hover:border-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
      >
        <Languages className="h-4 w-4 text-slate-600 dark:text-slate-300" />
        <span>{current.code.toUpperCase()}</span>
        <ChevronDown className={`h-3.5 w-3.5 text-slate-500 transition-transform duration-200 ${menuOpen ? 'rotate-180' : ''}`} />
      </button>

      {menuOpen && (
        <div
          role="listbox"
          aria-label="CV languages"
          className={`absolute ${menuPositionClass} mt-2 w-40 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md shadow-lg p-1.5 z-30`}
        >
          {versions.map(version => {
            const isActive = version.code === current.code
            return (
              <button
                key={version.code}
                type="button"
                role="option"
                aria-selected={isActive}
                onClick={() => {
                  onSelect(version.code)
                  setMenuOpen(false)
                }}
                className={`w-full flex items-center justify-between gap-2 rounded-xl px-3 py-2 text-xs font-medium transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-950'
                    : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                <span>{version.label}</span>
                <span className="inline-flex items-center gap-1 opacity-75">
                  {version.code.toUpperCase()}
                  {isActive && <Check className="h-3 w-3" />}
                </span>
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}
