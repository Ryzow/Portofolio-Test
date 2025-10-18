import BlogCard from '@/app/components/Blog/BlogCard'
import BlogContent from '@/app/components/Blog/BlogContent'
import ShareButtons from '@/app/components/UI/ShareButton'
import { getPostBySlug, getRelatedPosts } from '@/app/lib/blog'
import { Metadata } from 'next'
import { notFound } from 'next/navigation'
interface BlogPostPageProps {
  params: {
    slug: string
  }
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const post = getPostBySlug(params.slug)
  
  if (!post) {
    return {
      title: 'Post Not Found',
    }
  }

  return {
    title: `${post.title} - M. Sastra Abdi Mubaroq`,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: 'article',
      publishedTime: post.date,
    },
  }
}

export default function BlogPostPage({ params }: BlogPostPageProps) {
  const post = getPostBySlug(params.slug)
  const relatedPosts = post ? getRelatedPosts(post) : []

  if (!post) {
    notFound()
  }

  return (
    <div className="min-h-screen pt-32 pb-20">
      <div className="container-custom max-w-4xl">
        {/* Article Header */}
        <header className="text-center mb-12">
          <div className="flex justify-center gap-3 mb-6">
            <span className="px-4 py-2 bg-cyan-500/20 text-cyan-400 rounded-full text-sm font-medium">
              {post.category}
            </span>
            {post.featured && (
              <span className="px-4 py-2 bg-yellow-500/20 text-yellow-400 rounded-full text-sm font-medium">
                Featured
              </span>
            )}
          </div>
          
          <h1 className="text-4xl sm:text-5xl font-bold mb-6 leading-tight">
            {post.title}
          </h1>
          
          <p className="text-xl text-slate-400 mb-8 max-w-2xl mx-auto leading-relaxed">
            {post.excerpt}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 text-slate-500 text-sm">
            <time dateTime={post.date}>
              {new Date(post.date).toLocaleDateString('id-ID', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              })}
            </time>
            <span>•</span>
            <span>{post.readTime}</span>
            <span>•</span>
            <ShareButtons title={post.title} url={`/blog/${post.slug}`} />
          </div>
        </header>

        {/* Featured Image */}
        {post.image && (
          <div className="relative h-64 sm:h-80 bg-slate-800 rounded-xl mb-12 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 to-blue-600/20 flex items-center justify-center">
              <span className="text-slate-400">Featured Image: {post.title}</span>
            </div>
          </div>
        )}

        {/* Article Content */}
        <article className="prose prose-lg prose-invert max-w-none mb-16">
          <BlogContent content={post.content} />
        </article>

        {/* Tags */}
        {post.tags && post.tags.length > 0 && (
          <div className="flex flex-wrap gap-3 mb-12">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="px-4 py-2 bg-slate-800 text-slate-300 rounded-lg text-sm font-medium border border-slate-700"
              >
                #{tag}
              </span>
            ))}
          </div>
        )}

        {/* Related Posts */}
        {relatedPosts.length > 0 && (
          <section className="border-t border-slate-800 pt-12">
            <h2 className="text-2xl font-bold mb-8 text-cyan-400">Related Articles</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {relatedPosts.map((post) => (
                <BlogCard key={post.id} post={post} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  )
}