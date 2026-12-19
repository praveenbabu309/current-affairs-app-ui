export default function DashboardLayout({ sidebar, header, children }) {
  return <div className="app-shell">{sidebar}<main className="main-column">{header}<div className="dashboard-content">{children}</div></main></div>
}
