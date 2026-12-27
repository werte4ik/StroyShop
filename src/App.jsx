import { useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import './App.css'
import MainPage from './Pages/MainPage'
import SiteLayout from './Pages/Outlet'
import Catalog from './Pages/Catalog'
import ProductPage from './Pages/ProductPage'

function App() {
  const [search, setSearch] = useState("")

  return (
    <>
      <Routes>
        <Route element = {<SiteLayout search={search} setSearch={setSearch}/>}>
          <Route path = "/" element = {<MainPage/>}/>
          <Route path = "/catalog/:category" element = {<Catalog/>}/>
          <Route path = "/product/:productId" element = {<ProductPage/>}/>
          <Route path = "/search" element = {<Catalog items = {search}/>}/>
        </Route>
      </Routes>
    </>
  )
}

export default App
