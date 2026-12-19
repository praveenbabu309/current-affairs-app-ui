const CATEGORY_MAP = {
  'BANKING & RBI': 'Banking & RBI',
  'BANKING_RBI': 'Banking & RBI',
  'BANKING': 'Banking & RBI',
  'RBI': 'Banking & RBI',
  'ECONOMY': 'Economy & Finance',
  'ECONOMY_FINANCE': 'Economy & Finance',
  'ECONOMY & FINANCE': 'Economy & Finance',
  'FINANCE': 'Economy & Finance',
  'GOVERNMENT': 'Government Schemes',
  'GOVERNMENT_SCHEMES': 'Government Schemes',
  'GOVERNMENT & SCHEMES': 'Government Schemes',
  'GOVERNMENT SCHEMES': 'Government Schemes',
  'NATIONAL': 'National Affairs',
  'NATIONAL_AFFAIRS': 'National Affairs',
  'NATIONAL AFFAIRS': 'National Affairs',
  'INTERNATIONAL_AFFAIRS': 'International Affairs',
  'APPOINTMENTS': 'Appointments',
  'AWARDS': 'Awards',
  'REPORTS_INDEXES': 'Reports & Indexes',
  'SCIENCE_TECHNOLOGY': 'Science & Technology',
  'INSURANCE': 'Insurance',
  'SPORTS': 'Sports',
}

const API_CATEGORY_MAP = {
  'Banking & RBI': 'BANKING_RBI',
  'Economy & Finance': 'ECONOMY_FINANCE',
  'Government Schemes': 'GOVERNMENT_SCHEMES',
  'National Affairs': 'NATIONAL_AFFAIRS',
  'International Affairs': 'INTERNATIONAL_AFFAIRS',
  'Appointments': 'APPOINTMENTS',
  'Awards': 'AWARDS',
  'Reports & Indexes': 'REPORTS_INDEXES',
  'Science & Technology': 'SCIENCE_TECHNOLOGY',
  'Insurance': 'INSURANCE',
  'Sports': 'SPORTS',
}

export function normalizeCategory(category) {
  if (!category) return 'Other'
  const key = String(category).trim().toUpperCase()
  return CATEGORY_MAP[key] || String(category).trim() || 'Other'
}

export function categoryTone(category) {
  const normalized = normalizeCategory(category)
  if (normalized === 'Banking & RBI') return 'banking'
  if (normalized === 'Economy & Finance') return 'economy'
  if (normalized === 'Government Schemes') return 'government'
  if (normalized === 'National Affairs') return 'national'
  if (normalized === 'Appointments') return 'appointments'
  return 'other'
}

export function toApiCategory(category) {
  if (!category) return ''
  const key = String(category).trim().toUpperCase()
  if (API_CATEGORY_MAP[category]) return API_CATEGORY_MAP[category]
  if (CATEGORY_MAP[key] && key.includes('_')) return key
  return API_CATEGORY_MAP[String(category).trim()] || String(category).trim().toUpperCase().replace(/\s*&\s*/g, '_').replace(/\s+/g, '_')
}
