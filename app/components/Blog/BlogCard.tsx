import { BlogPost } from '@/app/types/blog'
import Link from 'next/link'

interface BlogCardProps {
  post: BlogPost
  featured?: boolean
}

export default function BlogCard({ post, featured = false }: BlogCardProps) {
  return (
    <article className={`group bg-slate-800/50 rounded-xl border border-slate-700 hover:border-cyan-500/50 transition-all duration-300 overflow-hidden ${
      featured ? 'lg:col-span-2' : ''
    }`}>
      <Link href={`/blog/${post.slug}`} className="block">
        {/* Image */}
        {post.image && (
          <div className="relative h-48 bg-slate-700 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 to-blue-600/20 flex items-center justify-center">
              <span className="text-slate-400 text-sm">Featured Image</span>
            </div>
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
          </div>
        )}
        
        {/* Content */}
        <div className="p-6">
          <div className="flex items-center gap-4 mb-3">
            <span className="px-3 py-1 bg-cyan-500/20 text-cyan-400 rounded-full text-sm font-medium">
              {post.category}
            </span>
            {post.featured && (
              <span className="px-3 py-1 bg-yellow-500/20 text-yellow-400 rounded-full text-sm font-medium">
                Featured
              </span>
            )}
          </div>
          
          <h3 className={`font-semibold mb-3 group-hover:text-cyan-400 transition-colors ${
            featured ? 'text-2xl' : 'text-xl'
          }`}>
            {post.title}
          </h3>
          
          <p className="text-slate-400 mb-4 leading-relaxed">
            {post.excerpt}
          </p>
          
          {/* Meta Info */}
          <div className="flex items-center justify-between text-sm text-slate-500">
            <span>{new Date(post.date).toLocaleDateString('id-ID', { 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })}</span>
            <span>{post.readTime}</span>
          </div>
          
          {/* Tags */}
          {post.tags && post.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-4">
              {post.tags.slice(0, 3).map((tag) => (
                <span
                  key={tag}
                  className="px-2 py-1 bg-slate-700/50 rounded text-slate-300 text-xs font-medium"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </Link>
    </article>
  )
}