import { Link, useLocation, useParams } from 'react-router-dom'

export default function Breadcrumbs() {
  const location = useLocation()
  const parts = location.pathname.split('/').filter(Boolean)

  const trail = parts.map((p, idx) => {
    const href = '/' + parts.slice(0, idx + 1).join('/')
    const label = decodeURIComponent(p)
    return { href, label }
  })

  if (trail.length === 0) return null
  return (
    <nav aria-label="Breadcrumb" className="text-sm">
      <ol className="flex flex-wrap gap-1 text-gray-600">
        <li><Link to="/" className="hover:underline">Home</Link></li>
        {trail.map((t, i) => (
          <li key={t.href} className="flex items-center gap-1">
            <span>/</span>
            {i === trail.length - 1 ? (
              <span className="text-gray-900" aria-current="page">{t.label}</span>
            ) : (
              <Link to={t.href} className="hover:underline">{t.label}</Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}
