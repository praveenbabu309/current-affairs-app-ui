import { useEffect, useState } from 'react'
import { useLocation, useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, ExternalLink, CalendarDays, Building2 } from 'lucide-react'
import { formatPublishedDate } from '../utils/dateUtils'
import { normalizeCategory } from '../utils/categoryUtils'

export default function NewsDetails() {
  const { id } = useParams()
  const location = useLocation()
  const navigate = useNavigate()
  const [news, setNews] = useState(location.state?.news || null)

  useEffect(() => {
    if (!news && id) {
      const stored = sessionStorage.getItem(`news-${id}`)
      if (stored) setNews(JSON.parse(stored))
    }
  }, [id, news])

  if (!news) return <main className="detail-page"><button className="back-button" onClick={() => navigate(-1)}><ArrowLeft size={18} />Back</button><div className="detail-card"><h1>Article unavailable</h1><p>This article is not available in the current session. Return to the dashboard to select it again.</p></div></main>

  return <main className="detail-page"><button className="back-button" onClick={() => navigate(-1)}><ArrowLeft size={18} />Back to updates</button><article className="detail-card"><div className="detail-category">{normalizeCategory(news.category)}</div><h1>{news.title || 'Untitled update'}</h1><div className="detail-meta"><span><CalendarDays size={15} />{formatPublishedDate(news.publishedDate)}</span><span><Building2 size={15} />{news.source || 'Source unavailable'}</span></div>{news.summary && <section className="summary-block"><h2>Summary</h2><p>{news.summary}</p></section>}<section className="content-block"><h2>Available content</h2><p>{news.content || 'Full article content is unavailable.'}</p></section>{news.url && <a className="original-link" href={news.url} target="_blank" rel="noreferrer">Read original article <ExternalLink size={16} /></a>}</article></main>
}
