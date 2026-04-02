import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import{ createBrowserRouter, createRoutesFromElements, Route, RouterProvider,
 } from 'react-router-dom'

import './index.css'
import App from './App.jsx'
import Home from "./Home.jsx"
import { HelmetProvider } from 'react-helmet-async'

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<App />}>
      <Route index element={<Home />} />
        <Route path="/home" element={<Home />} />
    </Route>
  )
);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <HelmetProvider>  

    <RouterProvider router={router} />
    </HelmetProvider>
  </StrictMode>,
)


