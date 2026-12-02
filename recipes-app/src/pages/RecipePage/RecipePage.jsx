import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router'
import { getRecipeById } from '../../api/recipesApi'
import { difficultyLabel } from '../../data/labels'
import Loader from '../../components/Loader/Loader'
import ErrorMessage from '../../components/ErrorMessage/ErrorMessage'

export default function RecipePage() {
  const { id } = useParams()
  const navigate = useNavigate()

  const [recipe, setRecipe] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function loadRecipe() {
      setLoading(true)
      setError('')
      try {
        const data = await getRecipeById(id)
        setRecipe(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    loadRecipe()
  }, [id])

  if (loading) return <Loader text="Завантажуємо рецепт..." />

  if (error) {
    return (
      <div>
        <ErrorMessage message={error} />
        <button className="button mt-3" onClick={() => navigate(-1)}>
          ← Назад
        </button>
      </div>
    )
  }

  const totalTime = recipe.prepTimeMinutes + recipe.cookTimeMinutes

  return (
    <div>
      <nav className="breadcrumb mb-4" aria-label="breadcrumbs">
        <ul>
          <li>
            <Link to="/">Головна</Link>
          </li>
          <li>
            <Link to="/recipes">Рецепти</Link>
          </li>
          <li className="is-active">
            <a href="#top" aria-current="page">
              {recipe.name}
            </a>
          </li>
        </ul>
      </nav>

      <button className="button is-light mb-4" onClick={() => navigate(-1)}>
        ← Назад
      </button>

      <div className="columns is-variable is-6">
        <div className="column is-5">
          <figure className="image">
            <img
              src={recipe.image}
              alt={recipe.name}
              style={{ borderRadius: '14px', objectFit: 'cover' }}
            />
          </figure>
        </div>

        <div className="column is-7">
          <h1 className="title is-2">{recipe.name}</h1>
          <p className="subtitle is-5 has-text-grey">{recipe.cuisine} кухня</p>

          <div className="tags are-medium mb-4">
            <span className="tag is-warning is-light">
              Складність: {difficultyLabel(recipe.difficulty)}
            </span>
            <span className="tag is-info is-light">⏱ Час: {totalTime} хв</span>
            <span className="tag is-success is-light">
              ⭐ {recipe.rating} ({recipe.reviewCount} відгуків)
            </span>
            <span className="tag is-link is-light">🍽 Порцій: {recipe.servings}</span>
            <span className="tag is-danger is-light">🔥 {recipe.caloriesPerServing} ккал / порція</span>
          </div>

          <div className="content box">
            <h2 className="title is-4">Інгредієнти</h2>
            <ul>
              {recipe.ingredients.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="content box">
            <h2 className="title is-4">Кроки приготування</h2>
            <ol>
              {recipe.instructions.map((step, idx) => (
                <li key={idx} className="mb-2">
                  {step}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </div>
  )
}
