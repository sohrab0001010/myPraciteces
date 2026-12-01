import React from 'react'
import { RouterProvider } from 'react-router'
import router from "./routes"

//cannot find module './routes or its correspondingtype declarations

const App = () => {
  return (
    <div>
      <RouterProvider router={router}/>
    </div>
  )
}

export default App
