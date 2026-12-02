import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router'
import { getRecipes, PAGE_SIZE } from '../../api/recipesApi'
import RecipeList from '../../components/RecipeList/RecipeList'
import Loader from '../../components/Loader/Loader'
import ErrorMessage from '../../components/ErrorMessage/ErrorMessage'

export default function RecipesPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const q = searchParams.get('q') ?? ''
  const page = Math.max(1, Number(searchParams.get('page')) || 1)

  const [queryInput, setQueryInput] = useState(q)
  const [recipes, setRecipes] = useState([])
  const [total, setTotal] = useState(0)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    setQueryInput(q)
  }, [q])

  useEffect(() => {
    async function loadRecipes() {
      setLoading(true)
      setError('')
      try {
        const data = await getRecipes({ q, page })
        setRecipes(data.recipes)
        setTotal(data.total)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    loadRecipes()
  }, [q, page])

  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE))

  function handleSearchSubmit(e) {
    e.preventDefault()
    const trimmed = queryInput.trim()
    setSearchParams(trimmed ? { q: trimmed } : {})
  }

  function handleResetSearch() {
    setQueryInput('')
    setSearchParams({})
  }

  function handlePageChange(newPage) {
    const params = new URLSearchParams(searchParams)
    if (newPage > 1) {
      params.set('page', newPage)
    } else {
      params.delete('page')
    }
    setSearchParams(params)
  }

  return (
    <div>
      <h1 className="title is-3">Рецепти</h1>

      <form onSubmit={handleSearchSubmit} className="field has-addons mb-4">
        <div className="control is-expanded">
          <input
            className="input"
            type="text"
            placeholder="Пошук за назвою (наприклад: chicken, pasta, pizza)..."
            value={queryInput}
            onChange={(e) => setQueryInput(e.target.value)}
          />
        </div>
        <div className="control">
          <button type="submit" className="button is-warning has-text-weight-semibold">
            Знайти
          </button>
        </div>
        {q && (
          <div className="control">
            <button type="button" className="button is-light" onClick={handleResetSearch}>
              Скинути
            </button>
          </div>
        )}
      </form>

      {loading && <Loader text="Завантажуємо рецепти..." />}
      {error && <ErrorMessage message={error} />}

      {!loading && !error && (
        <>
          <p className="subtitle is-6 has-text-grey mb-4">
            {total === 0
              ? 'Нічого не знайдено'
              : q
                ? `За запитом «${q}» знайдено: ${total}`
                : `Усього рецептів: ${total}`}
          </p>

          {recipes.length > 0 && <RecipeList recipes={recipes} />}

          {totalPages > 1 && (
            <nav className="level mt-5" aria-label="Пагінація">
              <div className="level-left">
                <button
                  className="button"
                  disabled={page <= 1}
                  onClick={() => handlePageChange(page - 1)}
                >
                  ← Попередня
                </button>
              </div>
              <div className="level-item">
                <span className="has-text-weight-semibold">
                  Сторінка {page} з {totalPages}
                </span>
              </div>
              <div className="level-right">
                <button
                  className="button"
                  disabled={page >= totalPages}
                  onClick={() => handlePageChange(page + 1)}
                >
                  Наступна →
                </button>
              </div>
            </nav>
          )}
        </>
      )}
    </div>
  )
}
