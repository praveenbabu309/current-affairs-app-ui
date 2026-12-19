import { ArrowRight } from 'lucide-react'
import { formatShortDate } from '../../utils/dateUtils'
import { categoryTone, normalizeCategory } from '../../utils/categoryUtils'

export default function NewsCard({ news, onOpen }) {
  const category = normalizeCategory(news.category)
  const summary = news.summary?.trim() || news.content?.trim()?.slice(0, 220) || 'Summary unavailable.'
  return (
    <article className="news-card">
      <button className="news-card-main" onClick={() => onOpen(news)}>
        <div className="news-meta"><span className={`category-badge ${categoryTone(category)}`}>{category}</span><span>{formatShortDate(news.publishedDate)} · {news.source || 'Source unavailable'}</span></div>
        <div className="news-content"><div><h3>{news.title || 'Untitled update'}</h3><p>{summary}</p><span className="source-line">{news.source ? `Source: ${news.source}` : 'Source unavailable'}</span></div><ArrowRight className="news-arrow" size={18} /></div>
      </button>
      <button className="read-more" onClick={() => onOpen(news)}>Read more <ArrowRight size={14} /></button>
    </article>
  )
}
