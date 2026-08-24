import { useState } from 'react'
import './App.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './layout/Layout'
import { Apiprovider } from './context/Apicontext'
import { Toggleprovider } from './context/Toggletheme'
import Homes from './pages/Homes'
import All from './pages/All'
import Search from './pages/Search'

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
          path:"All",
          element:<All />
        },
        {
          path:"Search",
          element:<Search />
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
