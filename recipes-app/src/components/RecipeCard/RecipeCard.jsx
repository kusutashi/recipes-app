import { Link } from 'react-router'
import { difficultyLabel } from '../../data/labels'

export default function RecipeCard({ recipe }) {
  const totalTime = recipe.prepTimeMinutes + recipe.cookTimeMinutes

  return (
    <div className="card recipe-card">
      <div className="card-image">
        <figure className="image">
          <img src={recipe.image} alt={recipe.name} loading="lazy" />
        </figure>
      </div>
      <div className="card-content">
        <p className="title is-5 mb-2">{recipe.name}</p>
        <p className="subtitle is-6 has-text-grey mb-3">{recipe.cuisine} кухня</p>
        <div className="tags">
          <span className="tag is-warning is-light">
            {difficultyLabel(recipe.difficulty)}
          </span>
          <span className="tag is-info is-light">⏱ {totalTime} хв</span>
          <span className="tag is-success is-light">⭐ {recipe.rating}</span>
        </div>
      </div>
      <footer className="card-footer">
        <Link to={`/recipes/${recipe.id}`} className="card-footer-item has-text-weight-semibold">
          Детальніше →
        </Link>
      </footer>
    </div>
  )
}
