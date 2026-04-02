import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
//import{ createBrowserRouter, createRoutesFromElements, Route, RouterProvider,
 //} from 'react-router-dom'

import './index.css'
import App from './App.jsx'
import Home from "./Home.jsx"
  import {Route, Routes} from "react-router"
  //import { HelmetProvider } from 'react-helmet-async'


<Routes>
<Route path="/" element={<App />}>
  <Route path="/home" element={<Home />} />
</Route>







</Routes>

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
