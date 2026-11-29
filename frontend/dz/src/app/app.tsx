import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { CatalogPage } from '../pages/catalog/ui/catalog-page'
import { ComparePage } from '../pages/compare/ui/compare-page'
import { GuidePage } from '../pages/guide/ui/guide-page'
import { PokemonPage } from '../pages/pokemon/ui/pokemon-page'
import { SearchPage } from '../pages/search/ui/search-page'
import { Layout } from '../widgets/layout/ui/layout'

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { index: true, element: <CatalogPage /> },
      { path: 'search', element: <SearchPage /> },
      { path: 'pokemon/:key', element: <PokemonPage /> },
      { path: 'compare', element: <ComparePage /> },
      { path: 'guide', element: <GuidePage /> },
    ],
  },
], { basename: import.meta.env.BASE_URL })

export function App() {
  return <RouterProvider router={router} />
}
