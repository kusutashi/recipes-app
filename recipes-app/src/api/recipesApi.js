const API_URL = 'https://dummyjson.com/recipes'
const LIST_FIELDS = 'name,image,cuisine,difficulty,rating,prepTimeMinutes,cookTimeMinutes'
export const PAGE_SIZE = 12
async function request(url) {
  let response
  try {
    response = await fetch(url)
  } catch {
    throw new Error('Немає з’єднання з сервером.')
  }
  if (response.status === 404) {
    throw new Error('Рецепт не знайдено (помилка 404).')
  }
  if (!response.ok) {
    throw new Error(`Помилка завантаження даних (код ${response.status}).`)
  }
  return response.json()
}
export function getRecipes({ q = '', page = 1 } = {}) {
  const params = new URLSearchParams({
    limit: PAGE_SIZE,
    skip: (page - 1) * PAGE_SIZE,
    select: LIST_FIELDS,
  })
  if (q) {
    params.set('q', q)
    return request(`${API_URL}/search?${params}`)
  }
  return request(`${API_URL}?${params}`)
}
export function getRecipeById(id) {
  return request(`${API_URL}/${id}`)
}
