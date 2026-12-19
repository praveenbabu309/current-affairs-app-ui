import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Download, Newspaper, Landmark, Clock3, Flame, ChevronDown } from 'lucide-react'
import Sidebar from '../components/layout/Sidebar'
import Header from '../components/layout/Header'
import DashboardLayout from '../components/layout/DashboardLayout'
import StatsCard from '../components/dashboard/StatsCard'
import CategoryFilter from '../components/dashboard/CategoryFilter'
import NewsCard from '../components/dashboard/NewsCard'
import Loader from '../components/common/Loader'
import ErrorMessage from '../components/common/ErrorMessage'
import EmptyState from '../components/common/EmptyState'
import { useNews } from '../hooks/useNews'
import { newsService } from '../services/newsService'
import { normalizeCategory } from '../utils/categoryUtils'
import { sortLatest } from '../utils/dateUtils'

export default function Dashboard({ theme, onThemeToggle }) {
  const navigate = useNavigate()
  const newsApi = useNews('today')
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [searchInput, setSearchInput] = useState('')
  const [visibleCount, setVisibleCount] = useState(5)
  const [toast, setToast] = useState('')
  const [todayCount, setTodayCount] = useState(null)

  useEffect(() => {
    const timer = setTimeout(() => newsApi.setKeyword(searchInput), 400)
    return () => clearTimeout(timer)
  }, [searchInput])

  useEffect(() => {
    newsService.getToday().then(setTodayCount).catch(() => setTodayCount(null))
  }, [])

  useEffect(() => setVisibleCount(5), [newsApi.news, newsApi.category, newsApi.keyword, newsApi.mode])

  const sortedNews = useMemo(() => sortLatest(newsApi.news), [newsApi.news])
  const visibleNews = sortedNews.slice(0, visibleCount)
  const availableCategories = useMemo(() => [...new Set(newsApi.news.map((item) => normalizeCategory(item.category)).filter(Boolean))], [newsApi.news])

  const bankingCount = sortedNews.filter((item) => normalizeCategory(item.category) === 'Banking & RBI').length
  const wordCount = sortedNews.reduce((total, item) => total + ((item.content || item.summary || '').trim().split(/\s+/).filter(Boolean).length), 0)
  const readingMinutes = wordCount ? Math.max(1, Math.ceil(wordCount / 200)) : null

  const handleFetch = async () => {
    const success = await newsApi.fetchLatest()
    if (success) {
      setToast('Latest bank-exam updates fetched successfully')
      setTimeout(() => setToast(''), 3500)
      newsService.getToday().then(setTodayCount).catch(() => setTodayCount(null))
    }
  }

  const openNews = (news) => {
    sessionStorage.setItem(`news-${news.id}`, JSON.stringify(news))
    navigate(`/news/${news.id || 'detail'}`, { state: { news } })
  }

  const setMode = (mode) => { newsApi.setMode(mode); newsApi.setCategory('All'); newsApi.setKeyword(''); setSearchInput('') }
  const setCategory = (value) => { newsApi.setCategory(value); newsApi.setKeyword(''); setSearchInput('') }

  const heading = newsApi.keyword ? 'Search results' : newsApi.category !== 'All' ? newsApi.category : newsApi.mode === 'today' ? "Today's current affairs" : newsApi.mode === 'yesterday' ? "Yesterday's current affairs" : newsApi.mode === 'week' ? 'Last 7 days' : 'Last 30 days'

  return <DashboardLayout
    sidebar={<Sidebar mode={newsApi.mode} category={newsApi.category} onModeChange={setMode} onCategoryChange={setCategory} open={sidebarOpen} onClose={() => setSidebarOpen(false)} />}
    header={<Header theme={theme} onThemeToggle={onThemeToggle} onMenu={() => setSidebarOpen(true)} search={searchInput} onSearch={setSearchInput} />}
  >
    {sidebarOpen && <button className="sidebar-overlay" onClick={() => setSidebarOpen(false)} aria-label="Close navigation" />}
    <section className="dashboard-heading"><div><p className="eyebrow">Your daily briefing</p><h1>{heading}</h1><p>{newsApi.keyword ? `Matching “${newsApi.keyword}”` : 'The important updates, organised for your exam preparation.'}</p></div><button className="fetch-button" onClick={handleFetch} disabled={newsApi.fetching}><Download size={18} />{newsApi.fetching ? 'Fetching…' : 'Fetch latest updates'}</button></section>

    <section className="stats-grid" aria-label="Dashboard statistics">
      <StatsCard icon={Newspaper} label="Today's updates" value={todayCount === null ? '—' : todayCount} detail="actual API count" tone="blue" />
      <StatsCard icon={Landmark} label="Banking & RBI" value={bankingCount} detail="in current results" tone="green" />
      <StatsCard icon={Clock3} label="Reading time" value={readingMinutes ? `${readingMinutes} min` : '—'} detail="estimated from content" tone="amber" />
      <StatsCard icon={Flame} label="Weekly streak" value="No data" detail="tracking unavailable" tone="purple" />
    </section>

    <section className="updates-section">
      <div className="updates-heading"><div><h2>Latest updates</h2><p>{newsApi.category === 'All' ? 'Curated for banking and competitive exams' : `Showing ${newsApi.category}`}</p></div><div className="sort-label">Sorted by latest <ChevronDown size={15} /></div></div>
      <CategoryFilter active={newsApi.category} onChange={setCategory} availableCategories={availableCategories} />
      {newsApi.loading ? <Loader /> : newsApi.error ? <ErrorMessage message={newsApi.error} onRetry={() => newsApi.load()} /> : visibleNews.length ? <div className="news-list">{visibleNews.map((item) => <NewsCard key={item.id || item.url || item.title} news={item} onOpen={openNews} />)}</div> : <EmptyState />}
      {!newsApi.loading && !newsApi.error && visibleNews.length > 0 && visibleCount < sortedNews.length && <button className="load-more" onClick={() => setVisibleCount((count) => count + 5)}>Load more updates <ChevronDown size={16} /></button>}
    </section>

    {toast && <div className="toast" role="status">{toast}</div>}
  </DashboardLayout>
}
