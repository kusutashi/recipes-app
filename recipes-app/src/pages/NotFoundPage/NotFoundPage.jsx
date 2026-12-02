import { Link, useLocation } from 'react-router'

export default function NotFoundPage() {
  const location = useLocation()

  return (
    <div className="has-text-centered my-6">
      <h1 className="title is-1 has-text-warning">404</h1>
      <p className="title is-4">Сторінку не знайдено</p>
      <p className="subtitle is-6 has-text-grey">
        Адреси <code>{location.pathname}</code> не існує.
      </p>
      <Link to="/" className="button is-warning mt-3">
        На головну
      </Link>
    </div>
  )
}
