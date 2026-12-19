import { Newspaper } from 'lucide-react'
export default function EmptyState({ title = 'No updates found', message = 'Try another category or search term.' }) {
  return <div className="state-card empty-card"><div className="empty-icon"><Newspaper size={24} /></div><strong>{title}</strong><p>{message}</p></div>
}
