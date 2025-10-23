import Link from 'next/link'
import { getAllArticles } from '@/lib/articles'

export const dynamic = 'force-dynamic'

export default function Home() {
  const articles = getAllArticles()

  return (
    <div className="container">
      <header>
        <h1>🤖 AI for Humans</h1>
        <p>Making AI Simple for Everyone - One Article at a Time</p>
        <p style={{ fontSize: '0.9rem', marginTop: '10px', color: '#888' }}>
          Daily AI news explained as if you're 5 years old
        </p>
      </header>

      <main>
        {articles.length === 0 ? (
          <div style={{ background: 'white', padding: '40px', borderRadius: '15px', textAlign: 'center' }}>
            <h2>Coming Soon! 🎉</h2>
            <p>Our first AI article will be published daily at 10:00 AM.</p>
          </div>
        ) : (
          <div className="articles-grid">
            {articles.map((article) => (
              <Link
                href={`/article/${article.slug}`}
                key={article.slug}
                className="article-card"
              >
                <h2>{article.title}</h2>
                <div className="article-date">{article.date}</div>
                <p className="article-excerpt">{article.excerpt}</p>
              </Link>
            ))}
          </div>
        )}
      </main>

      <footer>
        <p>© 2025 AI for Humans - Making AI accessible to everyone</p>
      </footer>
    </div>
  )
}
