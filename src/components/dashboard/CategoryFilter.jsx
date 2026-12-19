import { normalizeCategory } from '../../utils/categoryUtils'

const tabs = ['All', 'Banking & RBI', 'Economy & Finance', 'Government Schemes', 'National Affairs', 'Appointments', 'Other']

export default function CategoryFilter({ active, onChange, availableCategories = [] }) {
  const extras = availableCategories.map(normalizeCategory).filter((value) => value && !tabs.includes(value) && value !== 'All')
  const items = [...tabs, ...extras.filter((value, index, all) => all.indexOf(value) === index)]
  return <div className="category-tabs" role="tablist">{items.map((item) => <button key={item} role="tab" aria-selected={active === item} className={active === item ? 'active' : ''} onClick={() => onChange(item)}>{item === 'All' ? 'All news' : item}</button>)}</div>
}
