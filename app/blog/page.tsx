'use client'

import { getBlogPosts, getFeaturedPosts } from '../lib/blog'
import BlogSearch from '../components/Blog/BlogSearch'
import BlogCard from '../components/Blog/BlogCard'
import Pagination from '../components/UI/Pagination'
import BlogCategories from '../components/Blog/BlogCategories'

export default function BlogPage() {
  const posts = getBlogPosts()
  const featuredPosts = getFeaturedPosts()
  const regularPosts = posts.filter(post => !post.featured)

  return (
    <div className="min-h-screen pt-32 pb-20">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl font-bold mb-6">
            Blog & <span className="text-cyan-400">Articles</span>
          </h1>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            Sharing knowledge about web development, best practices, and the latest technologies 
            in the frontend ecosystem.
          </p>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Search */}
            <div className="mb-8">
              <BlogSearch onSearch={(query) => console.log('Search:', query)} />
            </div>

            {/* Featured Posts */}
            {featuredPosts.length > 0 && (
              <section className="mb-12">
                <h2 className="text-2xl font-bold mb-6 text-cyan-400">Featured Articles</h2>
                <div className="grid lg:grid-cols-2 gap-6">
                  {featuredPosts.map((post) => (
                    <BlogCard key={post.id} post={post} featured />
                  ))}
                </div>
              </section>
            )}

            {/* All Posts */}
            <section>
              <h2 className="text-2xl font-bold mb-6">All Articles</h2>
              <div className="grid md:grid-cols-2 gap-6">
                {regularPosts.map((post) => (
                  <BlogCard key={post.id} post={post} />
                ))}
              </div>
            </section>

            {/* Pagination */}
            <Pagination currentPage={1} totalPages={3} basePath="/blog" />
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="space-y-6 sticky top-32">
              <BlogCategories />
              
              {/* Newsletter Signup */}
              <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700">
                <h3 className="font-semibold text-lg mb-3 text-cyan-400">Stay Updated</h3>
                <p className="text-slate-400 text-sm mb-4">
                  Get the latest articles and updates delivered to your inbox.
                </p>
                <form className="space-y-3">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-sm focus:outline-none focus:border-cyan-500"
                  />
                  <button
                    type="submit"
                    className="w-full px-4 py-2 bg-cyan-500 text-white rounded-lg text-sm font-medium hover:bg-cyan-600 transition-colors"
                  >
                    Subscribe
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}