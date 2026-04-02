import {createRoot} from "react-dom/client";
import {createBrowserRouter,RouterProvider} from "react-router-dom";
import App from "./App.jsx";
import "./index.css";
import { StrictMode } from "react";
import Home from "./Home";
import NotFound from "./components/NotFound";

const router = createBrowserRouter([
    {
        path: "/",
        element: <App />
    },
 {
        path: "/home",
        element: <Home />
    },
     {
        path: "*",
        element: <NotFound />
    },
     {
        path: "/dashboard/:id",
        element: <Dashboard />
    },
      {
        path: "/login",
        element: <Login />
    },

]);


createRoot(document.getElementById("root")).render(
    <StrictMode>    
    <RouterProvider router={router} />
    
    </StrictMode>
);