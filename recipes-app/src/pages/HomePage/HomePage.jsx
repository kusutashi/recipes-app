import { Link } from 'react-router'

export default function HomePage() {
  return (
    <section className="hero is-warning is-light is-medium" style={{ borderRadius: '16px' }}>
      <div className="hero-body">
        <p className="title is-2">Ласкаво просимо до «Книги рецептів»</p>
        <p className="subtitle is-5 mt-3">
          Шукайте страви різних кухонь світу, переглядайте інгредієнти та готуйте за покроковими інструкціями.
        </p>
        <Link to="/recipes" className="button is-warning is-medium has-text-weight-semibold mt-3">
          Переглянути рецепти 
        </Link>
      </div>
    </section>
  )
}
