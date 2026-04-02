import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import{ createBrowserRouter, createRoutesFromElements, Route, RouterProvider,BrowserRouter,
 } from 'react-router-dom'

import './index.css'
import App from './App.jsx'
import Home from "./Home.jsx"
 // import {BrowserRouter, Route, Routes} from "react-router"
  //import { HelmetProvider } from 'react-helmet-async'



const router = createBrowserRouter([
   {
    path: "/",
    element: <App />,
    loader: dashboardLoader,
    // Prevents re-running the loader if the user clicks a link to /dashboard again
    shouldRevalidate: () => false, 
  },
  {
    path: "/home",
    element: <Home />,
    loader: dashboardLoader,
    // Prevents re-running the loader if the user clicks a link to /dashboard again
    shouldRevalidate: () => false, 
  },
]);

/*
createRoot(document.getElementById('root')).render(
  <StrictMode>
  

    <RouterProvider router={router} />
    
  </StrictMode>,
)

*/
