import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Login from './pages/Login.jsx'
import Adminpage from './pages/Adminpage.jsx'
import Product from './pages/Product.jsx'
import AuthLayout from './layouts/AuthLayout.jsx'
import MainLayout from './layouts/MainLayout.jsx'
import Medicine from './pages/Medicine.jsx'

const router = createBrowserRouter([
  {
    path: "/",
    element: <AuthLayout />,
    children: [
      { path: "", element: <Login /> }
    ]
  },
  {
    element: <MainLayout />,
    children: [
      { path: "/page", element: <Adminpage /> },
      { path: "/product", element: <Product /> },
      { path: "/medicine", element: <Medicine/>}
    ]
  }
]);


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}/>
  </StrictMode>,
)
