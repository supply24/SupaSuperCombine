import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import{ createBrowserRouter, createRoutesFromElements, Route, RouterProvider,BrowserRouter,
 } from 'react-router-dom'

import './index.css'
import App from './App.jsx'
import Home from "./Home.jsx"
 // import {BrowserRouter, Route, Routes} from "react-router"
  //import { HelmetProvider } from 'react-helmet-async'

<BrowserRouter>
<Routes>
<Route index element={<App />}/>
  <Route path="home" element={<Home />} />








</Routes>
</BrowserRouter>

/*
const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<App />}>
  
        <Route path="/home" element={<Home />} />
    </Route>
  )
);
*/

/*
createRoot(document.getElementById('root')).render(
  <StrictMode>
  

    <RouterProvider router={router} />
    
  </StrictMode>,
)

*/
