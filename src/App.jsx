import { useEffect, useState } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import Dashboard from './pages/Dashboard'
import NewsDetails from './pages/NewsDetails'
import './App.css'

export default function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('civics-theme') || 'light')

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('civics-theme', theme)
  }, [theme])

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard theme={theme} onThemeToggle={() => setTheme((value) => value === 'light' ? 'dark' : 'light')} />} />
        <Route path="/news/:id" element={<NewsDetails />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
