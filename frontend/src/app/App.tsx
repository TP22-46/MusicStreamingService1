import { createBrowserRouter, RouterProvider } from 'react-router-dom'

import { MenuPage } from '@/pages/menu-page'
import { Layout } from '@/app/layout'

import './App.css'

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [{ path: '/', element: <MenuPage /> }],
  },
])

export function App() {
  return <RouterProvider router={router} />
}

export default App
