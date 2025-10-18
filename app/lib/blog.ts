import { BlogPost } from "../types/blog"


export const blogPosts: BlogPost[] = [
  {
    id: '1',
    slug: 'getting-started-with-nextjs-14',
    title: 'Getting Started with Next.js 14: New Features and Best Practices',
    excerpt: 'Learn about the latest features in Next.js 14 including the App Router, Server Components, and enhanced performance optimizations.',
    content: `
      <h2>Introduction to Next.js 14</h2>
      <p>Next.js 14 brings exciting new features that revolutionize how we build React applications. The introduction of the App Router and Server Components has changed the development landscape.</p>
      
      <h3>Key Features</h3>
      <ul>
        <li><strong>App Router:</strong> New file-based routing system with improved performance</li>
        <li><strong>Server Components:</strong> Render components on the server for better SEO and performance</li>
        <li><strong>Enhanced Caching:</strong> Improved caching strategies for faster page loads</li>
        <li><strong>Metadata API:</strong> Simplified SEO management</li>
      </ul>
      
      <h3>Getting Started</h3>
      <p>To start a new Next.js 14 project, run:</p>
      
      <pre><code>npx create-next-app@latest my-app</code></pre>
      
      <p>This will set up a new project with the latest features and best practices.</p>
      
      <h3>Best Practices</h3>
      <p>When working with Next.js 14, consider these best practices:</p>
      <ol>
        <li>Use Server Components for static content</li>
        <li>Implement Client Components for interactive elements</li>
        <li>Leverage the Metadata API for SEO</li>
        <li>Utilize the new loading and error states</li>
      </ol>
      
      <p>Next.js 14 represents a significant step forward in React framework development, offering improved performance and developer experience.</p>
    `,
    date: '2024-01-15',
    readTime: '8 min read',
    category: 'nextjs',
    tags: ['nextjs', 'react', 'framework'],
    image: '/images/blog/nextjs-14.jpg',
    published: true,
    featured: true
  },
  {
    id: '2',
    slug: 'mastering-tailwind-css',
    title: 'Mastering Tailwind CSS: Advanced Techniques and Tips',
    excerpt: 'Discover advanced Tailwind CSS techniques including custom configurations, plugin development, and performance optimization strategies.',
    content: `
      <h2>Advanced Tailwind CSS Techniques</h2>
      <p>Tailwind CSS has become the go-to utility-first CSS framework for modern web development. Let's explore some advanced techniques.</p>
      
      <h3>Custom Configuration</h3>
      <p>Extend Tailwind's default configuration to match your design system:</p>
      
      <pre><code>// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f0f9ff',
          500: '#0ea5e9',
          900: '#0c4a6e',
        }
      }
    }
  }
}</code></pre>
      
      <h3>Component Extraction</h3>
      <p>Use @apply to create component classes from utility classes:</p>
      
      <pre><code>.btn-primary {
  @apply bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded;
}</code></pre>
      
      <h3>Performance Optimization</h3>
      <p>Purge unused styles in production to minimize CSS bundle size.</p>
    `,
    date: '2024-01-12',
    readTime: '6 min read',
    category: 'tailwind',
    tags: ['tailwind', 'css', 'styling'],
    image: '/images/blog/tailwind-css.jpg',
    published: true,
    featured: true
  },
  {
    id: '3',
    slug: 'api-integration-best-practices',
    title: 'API Integration Best Practices in React Applications',
    excerpt: 'Learn how to efficiently fetch and manage data in React applications using modern libraries and patterns.',
    content: `
      <h2>API Integration Best Practices</h2>
      <p>Proper API integration is crucial for building scalable and maintainable React applications.</p>
      
      <h3>Data Fetching Libraries</h3>
      <p>Consider using modern data fetching libraries:</p>
      <ul>
        <li><strong>SWR:</strong> React hooks for data fetching</li>
        <li><strong>React Query:</strong> Powerful asynchronous state management</li>
        <li><strong>Axios:</strong> Promise-based HTTP client</li>
      </ul>
      
      <h3>Error Handling</h3>
      <p>Implement comprehensive error handling:</p>
      
      <pre><code>const { data, error, isLoading } = useSWR('/api/data', fetcher, {
  onError: (error) => {
    console.error('API Error:', error);
    // Handle error appropriately
  }
});</code></pre>
      
      <h3>Caching Strategies</h3>
      <p>Implement proper caching to improve performance and user experience.</p>
    `,
    date: '2024-01-10',
    readTime: '7 min read',
    category: 'react',
    tags: ['react', 'api', 'data-fetching'],
    image: '/images/blog/api-integration.jpg',
    published: true,
    featured: false
  },
  {
    id: '4',
    slug: 'typescript-for-react-developers',
    title: 'TypeScript for React Developers: From Beginner to Advanced',
    excerpt: 'A comprehensive guide to using TypeScript with React, covering basic types to advanced patterns and best practices.',
    content: `...`,
    date: '2024-01-08',
    readTime: '10 min read',
    category: 'typescript',
    tags: ['typescript', 'react', 'type-safety'],
    published: true,
    featured: false
  },
  {
    id: '5',
    slug: 'modern-javascript-features',
    title: 'Modern JavaScript Features Every Developer Should Know',
    excerpt: 'Explore the latest JavaScript features including ES2023 updates, async/await patterns, and modern syntax improvements.',
    content: `...`,
    date: '2024-01-05',
    readTime: '9 min read',
    category: 'javascript',
    tags: ['javascript', 'es6', 'modern-js'],
    published: true,
    featured: true
  }
]

export function getBlogPosts(): BlogPost[] {
  return blogPosts.filter(post => post.published)
}

export function getFeaturedPosts(): BlogPost[] {
  return blogPosts.filter(post => post.published && post.featured)
}

export function getPostsByCategory(category: string): BlogPost[] {
  return blogPosts.filter(post => post.published && post.category === category)
}

export function getPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find(post => post.slug === slug && post.published)
}

export function getRelatedPosts(currentPost: BlogPost, limit: number = 3): BlogPost[] {
  return blogPosts
    .filter(post => 
      post.id !== currentPost.id && 
      post.published &&
      (post.category === currentPost.category || 
       post.tags.some(tag => currentPost.tags.includes(tag)))
    )
    .slice(0, limit)
}