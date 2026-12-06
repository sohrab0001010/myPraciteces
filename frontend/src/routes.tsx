import React from 'react'
import {createBrowserRouter} from "react-router"
import RootLayout from "./features/users/components/layout/RootLayout"
import Home from "./features/users/pages/Home"
import Login from './features/users/pages/Login'
import Register from './features/users/pages/Register'
import User from './features/users/pages/User'
import AdminLayout from './features/admin/components/layout/AdminLayout'
import Admin from './features/admin/pages/Admin'
import LoginAdmin from './features/admin/pages/LoginAdmin'


const router = createBrowserRouter([
    {
        path:"/",
        element: <RootLayout/>,
        children:[
            {
                index: true,
                element: <Home/>
            },
            {
                path: "login",
                element: <Login/>
            },
            {
                path: "register",
                element: <Register/>
            },
            {
                path: "user-page",
                element: <User/>
            }
        ],
    },

    {
        path:"/admin",
        element:<AdminLayout/>,
        children: [
            {
                index: true,
                element: <Admin/>
            },
            {
                path:"login",
                element: <LoginAdmin/>
            }
        ],
    }
])

export default router