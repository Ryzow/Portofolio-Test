export interface BlogPost {
  id: string
  slug: string
  title: string
  excerpt: string
  content: string
  date: string
  readTime: string
  category: string
  tags: string[]
  image?: string
  published: boolean
  featured?: boolean
}

export interface BlogCategory {
  id: string
  name: string
  count: number
}