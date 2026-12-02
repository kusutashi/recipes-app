import { createBrowserRouter } from 'react-router'
import MainLayout from './layouts/MainLayout/MainLayout'
import HomePage from './pages/HomePage/HomePage'
import RecipesPage from './pages/RecipesPage/RecipesPage'
import RecipePage from './pages/RecipePage/RecipePage'
import AboutPage from './pages/AboutPage/AboutPage'
import NotFoundPage from './pages/NotFoundPage/NotFoundPage'

export const router = createBrowserRouter([
  {
    path: '/',
    Component: MainLayout,
    children: [
      { index: true, Component: HomePage },
      { path: 'recipes', Component: RecipesPage },
      { path: 'recipes/:id', Component: RecipePage },
      { path: 'about', Component: AboutPage },
      { path: '*', Component: NotFoundPage },
    ],
  },
])
