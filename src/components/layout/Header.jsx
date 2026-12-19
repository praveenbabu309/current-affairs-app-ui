import { Menu, Search } from 'lucide-react'
import ThemeToggle from '../common/ThemeToggle'

export default function Header({ theme, onThemeToggle, onMenu, search, onSearch }) {
  const date = new Intl.DateTimeFormat('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(new Date())
  return <header className="top-header"><button className="mobile-menu" onClick={onMenu} aria-label="Open navigation"><Menu size={21} /></button><div className="study-desk"><span>Study desk</span><strong>{date}</strong></div><div className="header-actions"><label className="search-box"><Search size={17} /><input value={search} onChange={(e) => onSearch(e.target.value)} placeholder="Search current affairs…" /></label><ThemeToggle theme={theme} onToggle={onThemeToggle} /><div className="profile"><div className="avatar">EA</div><div><strong>Exam workspace</strong><span>Current affairs</span></div></div></div></header>
}
