'use client'

import { BLOG_CATEGORIES } from '@/app/lib/constants'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

interface BlogCategoriesProps {
  activeCategory?: string
}

export default function BlogCategories({ activeCategory }: BlogCategoriesProps) {
  const pathname = usePathname()

  return (
    <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700">
      <h3 className="font-semibold text-lg mb-4 text-cyan-400">Categories</h3>
      <div className="space-y-2">
        <Link
          href="/blog"
          className={`block px-4 py-2 rounded-lg transition-colors ${
            !activeCategory
              ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30'
              : 'text-slate-400 hover:text-cyan-400 hover:bg-slate-700/50'
          }`}
        >
          All Articles
          <span className="float-right text-slate-500">
            {BLOG_CATEGORIES.reduce((acc, cat) => acc + cat.count, 0)}
          </span>
        </Link>
        
        {BLOG_CATEGORIES.map((category) => (
          <Link
            key={category.id}
            href={`/blog/category/${category.id}`}
            className={`block px-4 py-2 rounded-lg transition-colors ${
              activeCategory === category.id
                ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30'
                : 'text-slate-400 hover:text-cyan-400 hover:bg-slate-700/50'
            }`}
          >
            {category.name}
            <span className="float-right text-slate-500">{category.count}</span>
          </Link>
        ))}
      </div>
    </div>
  )
}