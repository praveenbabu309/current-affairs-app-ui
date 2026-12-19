import api from './api'
import { toApiCategory } from '../utils/categoryUtils'

const normalizeList = (value) => Array.isArray(value) ? value : []

export const newsService = {
  fetchBankExam: () => api.post('/api/news/fetch/bank-exam'),
  getToday: async () => normalizeList((await api.get('/api/news/bank-exam/today')).data),
  getYesterday: async () => normalizeList((await api.get('/api/news/bank-exam/yesterday')).data),
  getWeek: async () => normalizeList((await api.get('/api/news/bank-exam/week')).data),
  getMonth: async () => normalizeList((await api.get('/api/news/bank-exam/month')).data),
  getByCategory: async (category) => {
    const apiCategory = toApiCategory(category)
    return normalizeList((await api.get(`/api/news/bank-exam/category/${encodeURIComponent(apiCategory)}`)).data)
  },
  search: async (keyword) => normalizeList((await api.get('/api/news/bank-exam/search', { params: { keyword } })).data),
}
