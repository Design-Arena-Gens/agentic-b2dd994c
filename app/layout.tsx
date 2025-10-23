import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'AI for Humans - Making AI Simple for Everyone',
  description: 'Daily AI news and breakthroughs explained as if you\'re 5. Making complex AI concepts fun, friendly, and crystal clear.',
  keywords: ['AI', 'Artificial Intelligence', 'Machine Learning', 'AI News', 'AI Explained', 'Simple AI', 'AI for Beginners'],
  authors: [{ name: 'AI for Humans' }],
  openGraph: {
    title: 'AI for Humans - Making AI Simple for Everyone',
    description: 'Daily AI news and breakthroughs explained as if you\'re 5.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
