import RecipeCard from '../RecipeCard/RecipeCard'

export default function RecipeList({ recipes }) {
  return (
    <div className="columns is-multiline">
      {recipes.map((recipe) => (
        <div key={recipe.id} className="column is-12-mobile is-6-tablet is-4-desktop is-3-widescreen">
          <RecipeCard recipe={recipe} />
        </div>
      ))}
    </div>
  )
}
