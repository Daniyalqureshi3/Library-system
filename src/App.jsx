import { useState } from 'react'
import './App.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './layout/layout'
import { Apiprovider } from './context/Apicontext'
import { Toggleprovider } from './context/Toggletheme'
import Homes from './pages/Homes'

function App() {
  const router = createBrowserRouter([
    {
      path:"/",
      element:<Layout />,
      children:[
        {
          index: true,
          element: <Homes/>
        },
        {
          
        }
      ]
    },

  ])

  return (
    <Apiprovider>
      <Toggleprovider>
      <RouterProvider router={router}/>
      </Toggleprovider>
    </Apiprovider>
  )
}

export default App
