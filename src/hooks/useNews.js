import { useCallback, useEffect, useRef, useState } from 'react'
import { newsService } from '../services/newsService'

export function useNews(initialMode = 'today') {
  const [mode, setMode] = useState(initialMode)
  const [category, setCategory] = useState('All')
  const [keyword, setKeyword] = useState('')
  const [news, setNews] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [fetching, setFetching] = useState(false)
  const activeRequest = useRef(0)

  const load = useCallback(async (nextMode = mode, nextCategory = category, nextKeyword = keyword) => {
    const requestId = ++activeRequest.current
    setLoading(true)
    setError('')
    try {
      let result
      if (nextKeyword.trim()) result = await newsService.search(nextKeyword.trim())
      else if (nextCategory !== 'All') result = await newsService.getByCategory(nextCategory)
      else if (nextMode === 'yesterday') result = await newsService.getYesterday()
      else if (nextMode === 'week') result = await newsService.getWeek()
      else if (nextMode === 'month') result = await newsService.getMonth()
      else result = await newsService.getToday()
      if (requestId === activeRequest.current) setNews(result)
    } catch (err) {
      if (requestId === activeRequest.current) {
        setNews([])
        setError(err.message)
      }
    } finally {
      if (requestId === activeRequest.current) setLoading(false)
    }
  }, [mode, category, keyword])

  useEffect(() => { load() }, [load])

  const fetchLatest = useCallback(async () => {
    if (fetching) return
    setFetching(true)
    setError('')
    try {
      await newsService.fetchBankExam()
      await load(mode, category, keyword)
      return true
    } catch (err) {
      setError(err.message)
      return false
    } finally {
      setFetching(false)
    }
  }, [fetching, load, mode, category, keyword])

  return { mode, setMode, category, setCategory, keyword, setKeyword, news, loading, error, fetching, load, fetchLatest }
}
