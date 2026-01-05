import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router-dom'
import { router } from './router.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)

// El main, se debe reemplazar el App.jsx por el RouterProvider y en la Props router = {router} (Esto es, pasarle en la Props router el router) y asegurarse de importarlo.  