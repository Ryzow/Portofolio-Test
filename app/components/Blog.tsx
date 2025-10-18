import Link from 'next/link'

export default function Blog() {
  const blogPosts = [
    {
      title: "Getting Started with Next.js 14",
      excerpt: "Learn the new features and best practices in Next.js 14",
      date: "2024-01-15",
      readTime: "5 min read",
      category: "Next.js"
    },
    {
      title: "Mastering Tailwind CSS",
      excerpt: "Advanced techniques and tips for using Tailwind CSS effectively",
      date: "2024-01-10",
      readTime: "7 min read",
      category: "CSS"
    },
    {
      title: "API Integration Best Practices",
      excerpt: "How to efficiently fetch and manage data in React applications",
      date: "2024-01-05",
      readTime: "6 min read",
      category: "React"
    }
  ]

  return (
    <section id="blog" className="section-padding bg-slate-800/50">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Latest <span className="text-cyan-400">Blog</span> Posts
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Sharing knowledge and insights about frontend development, 
            modern technologies, and best practices.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {blogPosts.map((post, index) => (
            <Link
              key={index}
              href="/blog"
              className="bg-slate-800/50 rounded-xl p-6 border border-slate-700 hover:border-cyan-500/50 transition-all duration-300 group block"
            >
              <div className="mb-4">
                <span className="inline-block px-3 py-1 bg-cyan-500/20 text-cyan-400 rounded-full text-sm font-medium">
                  {post.category}
                </span>
              </div>
              
              <h3 className="text-xl font-semibold mb-3 group-hover:text-cyan-400 transition-colors">
                {post.title}
              </h3>
              
              <p className="text-slate-400 mb-4 leading-relaxed">
                {post.excerpt}
              </p>
              
              <div className="flex justify-between items-center text-sm text-slate-500">
                <span>{post.date}</span>
                <span>{post.readTime}</span>
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            href="/blog"
            className="inline-flex items-center px-6 py-3 border border-slate-600 rounded-lg font-semibold hover:bg-slate-800 transition-colors group"
          >
            Read All Articles
            <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
          </Link>
        </div>
      </div>
    </section>
  )
}