'use client'

import Link from 'next/link'
import { Calendar, ArrowRight, ExternalLink, Github } from 'lucide-react'

export default function ItemCard({ item, pageName, mode = 'list' }) {
  const tags = Array.isArray(item.tags)
    ? item.tags.slice(0, 3)
    : typeof item.tags === 'string' && item.tags
      ? item.tags.split(',').map(t => t.trim()).slice(0, 3)
      : []

  // Horizontal Antigravity-styled box (used on /projects list mode and Home Projects section)
  if (mode === 'list') {
    return (
      <Link href={`/${pageName}/${item.slug}`} className="block group">
        <article className="ag-card relative overflow-hidden rounded-3xl border border-slate-200/90 dark:border-slate-800 bg-white/85 dark:bg-slate-900/75 backdrop-blur-md shadow-sm hover:shadow-xl hover:border-slate-300 dark:hover:border-slate-600 hover:-translate-y-0.5 transition-all duration-300">
          <div className="grid md:grid-cols-[220px_1fr]">
            {item.thumbnail && (
              <div className={`relative w-full h-48 md:h-full min-h-[180px] ${item.thumbnailFit === 'contain' ? 'bg-white p-5 flex items-center justify-center' : 'bg-white dark:bg-slate-800/90'} border-b md:border-b-0 md:border-r border-slate-100 dark:border-slate-800 overflow-hidden`}>
                <img
                  src={item.thumbnail}
                  alt={item.title}
                  className={`w-full h-full ${item.thumbnailFit === 'contain' ? 'object-contain' : 'object-cover'} group-hover:scale-105 transition-transform duration-500 ease-out`}
                />
              </div>
            )}

            <div className={`p-6 md:p-7 flex flex-col justify-between gap-4 ${!item.thumbnail ? 'md:col-span-2' : ''}`}>
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-3 flex-wrap">
                  {item.date ? (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 dark:border-slate-700 bg-slate-50/90 dark:bg-slate-800/80 px-3 py-1 text-xs font-medium text-slate-600 dark:text-slate-300">
                      <Calendar className="h-3.5 w-3.5 text-slate-500 dark:text-slate-400" />
                      <time>{item.date}</time>
                    </span>
                  ) : (
                    <span className="inline-flex items-center rounded-full border border-slate-200 dark:border-slate-700 bg-slate-50/90 dark:bg-slate-800/80 px-3 py-1 text-xs font-medium text-slate-600 dark:text-slate-300 capitalize">
                      {pageName}
                    </span>
                  )}

                  <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-900 dark:bg-white text-white dark:text-slate-950 px-3.5 py-1.5 text-xs font-semibold opacity-90 group-hover:opacity-100 transition-all">
                    Explore
                    <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </div>

                <h3 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-white tracking-tight group-hover:text-blue-700 dark:group-hover:text-sky-300 transition-colors">
                  {item.title}
                </h3>

                {(item.excerpt || item.description) && (
                  <p className="text-sm md:text-[15px] text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-2">
                    {item.excerpt || item.description}
                  </p>
                )}
              </div>

              {(tags.length > 0 || item.tech) && (
                <div className="pt-3 border-t border-slate-100 dark:border-slate-800/90 flex flex-wrap items-center gap-2">
                  {tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="inline-flex items-center rounded-full bg-slate-100/90 dark:bg-slate-800 px-2.5 py-0.5 text-xs font-medium text-slate-600 dark:text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                  {item.tech && (
                    <span className="text-xs text-slate-500 dark:text-slate-400 italic ml-auto">
                      {item.tech}
                    </span>
                  )}
                </div>
              )}
            </div>
          </div>
        </article>
      </Link>
    )
  }

  // Grid style Antigravity card
  return (
    <article className="ag-card group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-slate-200/90 dark:border-slate-800 bg-white/85 dark:bg-slate-900/75 backdrop-blur-md shadow-sm hover:shadow-xl hover:border-slate-300 dark:hover:border-slate-600 hover:-translate-y-0.5 transition-all duration-300">
      <Link href={`/${pageName}/${item.slug}`} className="block flex-1">
        {item.thumbnail && (
          <div className="relative w-full h-44 bg-white dark:bg-slate-800/90 border-b border-slate-100 dark:border-slate-800 overflow-hidden">
            <img
              src={item.thumbnail}
              alt={item.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
            />
          </div>
        )}

        <div className="p-5 space-y-3">
          {item.date && (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 dark:border-slate-700 bg-slate-50/90 dark:bg-slate-800/80 px-2.5 py-0.5 text-xs font-medium text-slate-600 dark:text-slate-300">
              <Calendar className="h-3 w-3" />
              <time>{item.date}</time>
            </span>
          )}

          <h2 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-blue-700 dark:group-hover:text-sky-300 transition-colors line-clamp-2">
            {item.title}
          </h2>

          {(item.description || item.excerpt) && (
            <p className="text-sm text-slate-600 dark:text-slate-300 line-clamp-2">
              {item.description || item.excerpt}
            </p>
          )}

          {item.tech && (
            <p className="text-xs text-slate-500 dark:text-slate-400 italic">{item.tech}</p>
          )}
        </div>
      </Link>

      {(item.demo || item.github) && (
        <div className="px-5 pb-5 pt-3 border-t border-slate-100 dark:border-slate-800 flex gap-2">
          {item.demo && (
            <a
              href={item.demo}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-slate-900 dark:bg-white text-white dark:text-slate-950 hover:opacity-90 transition-opacity text-xs font-semibold"
            >
              <ExternalLink className="h-3 w-3" />
              Demo
            </a>
          )}
          {item.github && (
            <a
              href={item.github}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-xs font-semibold"
            >
              <Github className="h-3 w-3" />
              Code
            </a>
          )}
        </div>
      )}
    </article>
  )
}
