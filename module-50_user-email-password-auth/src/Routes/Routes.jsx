import { createBrowserRouter } from "react-router-dom";
import App from "../App";
import Root from "../components/Root/Root";
import Home from "../components/Home/Home";
import Register from "../components/Register/Register";
import Login from "../components/Login/Login";
import HeroRegister from "../components/HeroRegister/HeroRegister";

export const router = createBrowserRouter([
    {
        path: '/',
        element: <Root/>,
        children: [
            {
                path: '/',
                element: <Home/>
            },
            {
                path: '/login',
                element: <Login/>
            },
            {
                path: '/register',
                element: <Register/>
            },
            {
                path: '/heroRegister',
                element: <HeroRegister/>
            }
        ]
    }
])