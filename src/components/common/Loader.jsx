export default function Loader({ compact = false }) {
  if (compact) return <div className="loading-line" aria-label="Loading" />
  return (
    <div className="grid gap-4">
      {[1, 2, 3].map((item) => (
        <div className="skeleton-card" key={item}><div className="sk-line short" /><div className="sk-line" /><div className="sk-line wide" /></div>
      ))}
    </div>
  )
}
