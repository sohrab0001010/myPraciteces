import React from 'react'
import {createBrowserRouter} from "react-router"
import RootLayout from "./feactures/users/components/layout/RootLayout"
import Home from "./feactures/users/pages/Home"


const router = createBrowserRouter([
    {
        path:"/",
        element: <RootLayout/>,
        children:[
            {
                index: true,
                element: <Home/>
            },
        ]
    }
])
