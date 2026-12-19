export function formatPublishedDate(value) {
  if (!value) return 'Date unavailable'
  const date = new Date(value.length === 10 ? `${value}T00:00:00` : value)
  if (Number.isNaN(date.getTime())) return 'Date unavailable'
  return new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }).format(date)
}

export function formatShortDate(value) {
  if (!value) return 'Recently'
  const date = new Date(value.length === 10 ? `${value}T00:00:00` : value)
  if (Number.isNaN(date.getTime())) return 'Recently'
  return new Intl.DateTimeFormat('en-IN', { month: 'short', day: 'numeric' }).format(date)
}

export function sortLatest(items) {
  return [...items].sort((a, b) => {
    const aDate = new Date(a?.publishedDate || a?.createdAt || 0).getTime()
    const bDate = new Date(b?.publishedDate || b?.createdAt || 0).getTime()
    return (Number.isNaN(bDate) ? 0 : bDate) - (Number.isNaN(aDate) ? 0 : aDate)
  })
}
