import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'M. Sastra Abdi Mubaroq - Frontend Developer',
  description: 'Portfolio of M. Sastra Abdi Mubaroq - Professional Frontend Developer specializing in Next.js and modern web technologies',
  keywords: 'frontend developer, nextjs, react, portfolio',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="id" className="scroll-smooth">
      <body className={`${inter.className} bg-slate-900 text-white`}>
        {children}
      </body>
    </html>
  )
}