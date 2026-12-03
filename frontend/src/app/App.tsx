import { createBrowserRouter, RouterProvider } from 'react-router-dom'

import { LoginPage } from '@/pages/login-page'
import { RegisterPage } from '@/pages/register-page'
import { MenuPage } from '@/pages/menu-page'
import { MyOrdersPage } from '@/pages/my-orders-page'
import { TrackOrderPage } from '@/pages/tracker-order-page'

import { Layout } from '@/app/layout'

import { ProtectedRoute } from './protected-route'

import './App.css'


const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: '/', element: <MenuPage /> },
      { path: '/track', element: <TrackOrderPage/> },
      { path: '/login', element: <LoginPage /> },
      { path: '/register', element: <RegisterPage /> },
      {
        element: <ProtectedRoute/>,
        children: [{ path: '/my-orders', element: <MyOrdersPage/> }]
      }
    ],
  },
])

export function App() {
  return <RouterProvider router={router} />
}

export default App
