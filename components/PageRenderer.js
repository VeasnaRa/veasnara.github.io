'use client'

import ItemCard from './ItemCard'

export default function PageRenderer({ items, mode, columns, pageName }) {
  if (!items || items.length === 0) {
    return <p className="text-gray-500">No items found.</p>
  }

  // Grid mode - card grid layout
  if (mode === 'grid') {
    const gridCols = {
      1: 'grid-cols-1',
      2: 'md:grid-cols-2',
      3: 'md:grid-cols-2 lg:grid-cols-3',
      4: 'md:grid-cols-2 lg:grid-cols-4'
    }

    return (
      <div className={`grid gap-6 ${gridCols[columns] || gridCols[2]}`}>
        {items.map(item => (
          <ItemCard key={item.slug} item={item} pageName={pageName} mode="grid" />
        ))}
      </div>
    )
  }

  // List mode - vertical stack of horizontal Antigravity cards
  return (
    <div className="grid gap-6">
      {items.map(item => (
        <ItemCard key={item.slug} item={item} pageName={pageName} mode="list" />
      ))}
    </div>
  )
}
