import {createRoot} from "react-dom/client";
import {createBrowserRouter,RouterProvider} from "react-router-dom";
import App from "./App.jsx";
import "./index.css";
import { StrictMode } from "react";
import Home from "./Home";
import NotFound from "./components/NotFound";
import Dashboard from "./Dashboard";
import Register from "./components/Register";
import PasswordForgot from "./components/PasswordForgot";
import PasswordReset from "./components/PasswordReset";
import Login from "./components/Login";
import Profile from "./components/Profile";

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
        path: "/dashboard",
        element: <Dashboard />
    },
      {
        path: "/register",
        element: <Register />
    },

     {
        path: "/login",
        element: <Login />
    },

      {
        path: "/forgot-password",
        element: <PasswordForgot />
    },
        {
        path: "/reset-password",
        element: <PasswordReset />
    },

       {
        path: "/profile",
        element: <Profile />
    },

]);


createRoot(document.getElementById("root")).render(
    <StrictMode>    
    <RouterProvider router={router} />
    
    </StrictMode>
);