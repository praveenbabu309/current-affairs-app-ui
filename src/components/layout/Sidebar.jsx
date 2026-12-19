import { CalendarDays, ChevronDown, Layers3, Landmark, Building2, LandmarkIcon, UserRoundCheck, X, BellRing } from 'lucide-react'

const periodItems = [
  ['today', 'Today', CalendarDays], ['yesterday', 'Yesterday', ChevronDown], ['week', 'Last 7 days', ChevronDown], ['month', 'Last 30 days', CalendarDays],
]
const categoryItems = [
  ['Banking & RBI', 'Banking & RBI', Landmark], ['Economy & Finance', 'Economy & Finance', Layers3], ['Government Schemes', 'Government schemes', Building2], ['National Affairs', 'National affairs', LandmarkIcon], ['Appointments', 'Appointments', UserRoundCheck],
]

export default function Sidebar({ mode, category, onModeChange, onCategoryChange, open, onClose }) {
  return (
    <aside className={`sidebar ${open ? 'sidebar-open' : ''}`}>
      <div className="brand-row"><div className="brand"><div className="brand-mark">C</div><div><strong>Civics</strong><span>Current affairs</span></div></div><button className="sidebar-close" onClick={onClose} aria-label="Close navigation"><X size={20} /></button></div>
      <nav className="side-nav" aria-label="Main navigation">
        <p className="nav-label">Study desk</p>
        {periodItems.map(([key, label, Icon]) => <button key={key} className={`nav-item ${mode === key && category === 'All' ? 'active' : ''}`} onClick={() => { onModeChange(key); onCategoryChange('All') }}><Icon size={17} /><span>{label}</span></button>)}
        <p className="nav-label categories-label">Categories</p>
        {categoryItems.map(([value, label, Icon]) => <button key={value} className={`nav-item category-item ${category === value ? 'active' : ''}`} onClick={() => onCategoryChange(value)}><span className={`category-dot dot-${value === 'Banking & RBI' ? 'blue' : value === 'Economy & Finance' ? 'green' : value === 'Government Schemes' ? 'orange' : value === 'National Affairs' ? 'purple' : 'red'}`} /><span>{label}</span></button>)}
        <button className="view-all" onClick={() => onCategoryChange('All')}>View all categories</button>
      </nav>
      <div className="revision-card"><div className="revision-icon"><BellRing size={17} /></div><div><strong>Daily revision</strong><p>Build a consistent study habit, one update at a time.</p></div></div>
    </aside>
  )
}
