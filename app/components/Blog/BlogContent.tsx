interface BlogContentProps {
  content: string
}

export default function BlogContent({ content }: BlogContentProps) {
  return (
    <div 
      className="blog-content"
      dangerouslySetInnerHTML={{ __html: content }}
    />
  )
}