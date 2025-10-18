'use client'

import { useState } from 'react'

interface BlogSearchProps {
  onSearch: (query: string) => void
  placeholder?: string
}

export default function BlogSearch({ 
  onSearch, 
  placeholder = "Search articles..." 
}: BlogSearchProps) {
  const [query, setQuery] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSearch(query)
  }

  return (
    <form onSubmit={handleSubmit} className="relative max-w-md">
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={placeholder}
        className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-colors pl-12"
      />
      <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400">
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      </div>
      <button
        type="submit"
        className="absolute right-2 top-1/2 transform -translate-y-1/2 px-3 py-1 bg-cyan-500 text-white rounded text-sm font-medium hover:bg-cyan-600 transition-colors"
      >
        Search
      </button>
    </form>
  )
}