import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getArticleBySlug, getAllArticles } from '@/lib/articles'
import { marked } from 'marked'
import type { Metadata } from 'next'

export const dynamic = 'force-dynamic'

type Props = {
  params: { slug: string }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const article = getArticleBySlug(params.slug)

  if (!article) {
    return {
      title: 'Article Not Found',
    }
  }

  return {
    title: `${article.title} - AI for Humans`,
    description: article.excerpt,
    keywords: article.keywords,
    openGraph: {
      title: article.title,
      description: article.excerpt,
      type: 'article',
      publishedTime: article.date,
    },
  }
}

export async function generateStaticParams() {
  const articles = getAllArticles()
  return articles.map((article) => ({
    slug: article.slug,
  }))
}

export default function ArticlePage({ params }: Props) {
  const article = getArticleBySlug(params.slug)

  if (!article) {
    notFound()
  }

  const contentHtml = marked(article.content)

  return (
    <div className="container">
      <Link href="/" className="back-link">
        ← Back to All Articles
      </Link>

      <article className="article-content">
        <h1>{article.title}</h1>
        <div className="meta">
          <span>{article.date}</span> • <span>{article.readTime} min read</span>
        </div>
        <div
          className="content"
          dangerouslySetInnerHTML={{ __html: contentHtml }}
        />
      </article>

      <footer>
        <p>© 2025 AI for Humans - Making AI accessible to everyone</p>
      </footer>
    </div>
  )
}
