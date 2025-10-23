import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import { format } from 'date-fns'

export interface Article {
  slug: string
  title: string
  date: string
  excerpt: string
  content: string
  keywords: string[]
  readTime: number
}

const articlesDirectory = path.join(process.cwd(), 'content/articles')

export function getAllArticles(): Article[] {
  try {
    if (!fs.existsSync(articlesDirectory)) {
      return []
    }

    const fileNames = fs.readdirSync(articlesDirectory)
    const articles = fileNames
      .filter(fileName => fileName.endsWith('.md'))
      .map(fileName => {
        const slug = fileName.replace(/\.md$/, '')
        const fullPath = path.join(articlesDirectory, fileName)
        const fileContents = fs.readFileSync(fullPath, 'utf8')
        const { data, content } = matter(fileContents)

        return {
          slug,
          title: data.title,
          date: data.date,
          excerpt: data.excerpt,
          content,
          keywords: data.keywords || [],
          readTime: Math.ceil(content.split(' ').length / 200),
        }
      })
      .sort((a, b) => (new Date(b.date).getTime() - new Date(a.date).getTime()))

    return articles
  } catch (error) {
    console.error('Error reading articles:', error)
    return []
  }
}

export function getArticleBySlug(slug: string): Article | null {
  try {
    const fullPath = path.join(articlesDirectory, `${slug}.md`)

    if (!fs.existsSync(fullPath)) {
      return null
    }

    const fileContents = fs.readFileSync(fullPath, 'utf8')
    const { data, content } = matter(fileContents)

    return {
      slug,
      title: data.title,
      date: data.date,
      excerpt: data.excerpt,
      content,
      keywords: data.keywords || [],
      readTime: Math.ceil(content.split(' ').length / 200),
    }
  } catch (error) {
    console.error(`Error reading article ${slug}:`, error)
    return null
  }
}
