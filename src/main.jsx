import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from "react-router-dom"
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import './styles/claymorphism.css'

import App from './App.jsx'
import UserLogin from './pages/UserLogin.jsx'
import UserRegistration from './pages/UserRegistration.jsx'
import Dashboard from './pages/Dashboard.jsx'
import ContentLibrary from './pages/ContentLibrary.jsx'

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { path: "/", element: <Dashboard /> },
      { path: "/library", element: <ContentLibrary /> },
      { path: "/login", element: <UserLogin /> },
      { path: "/registration", element: <UserRegistration /> }
    ]
  }
], {
  future: {
    v7_startTransition: true,
    v7_relativeSplatPath: true,
  }
})

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} future={{ v7_startTransition: true }} />
  </StrictMode>,
)
