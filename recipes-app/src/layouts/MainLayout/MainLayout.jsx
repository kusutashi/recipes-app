import { NavLink, Outlet, ScrollRestoration } from 'react-router'

function navLinkClass({ isActive }) {
  return isActive ? 'navbar-item is-active has-text-weight-semibold' : 'navbar-item'
}

export default function MainLayout() {
  return (
    <div className="app-wrapper">
      <nav className="navbar is-warning" role="navigation" aria-label="main navigation">
        <div className="container">
          <div className="navbar-brand">
            <NavLink to="/" className="navbar-item has-text-weight-bold is-size-5">
              Книга рецептів
            </NavLink>
          </div>
          <div className="navbar-menu is-active">
            <div className="navbar-start">
              <NavLink to="/" end className={navLinkClass}>
                Головна
              </NavLink>
              <NavLink to="/recipes" className={navLinkClass}>
                Рецепти
              </NavLink>
              <NavLink to="/about" className={navLinkClass}>
                Про проєкт
              </NavLink>
            </div>
          </div>
        </div>
      </nav>

      <main className="section app-main">
        <div className="container">
          <Outlet />
        </div>
      </main>

      <footer className="footer py-5">
        <div className="content has-text-centered">
          <p>
            <strong>Книга рецептів</strong>
          </p>
        </div>
      </footer>

      <ScrollRestoration />
    </div>
  )
}
