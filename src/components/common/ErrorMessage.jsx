import { AlertCircle, RefreshCw } from 'lucide-react'

export default function ErrorMessage({ message, onRetry }) {
  return (
    <div className="state-card error-card" role="alert">
      <AlertCircle size={22} />
      <div><strong>Couldn’t load updates</strong><p>{message}</p></div>
      {onRetry && <button className="icon-button" onClick={onRetry} aria-label="Retry"><RefreshCw size={18} /></button>}
    </div>
  )
}
