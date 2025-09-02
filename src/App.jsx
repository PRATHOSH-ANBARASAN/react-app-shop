
import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from 'react-router-dom'
import './App.css'
import Navbar from './components/Navbar'
import NavbarLayout from './components/NavbarLayout'
import Home from './Pages/Home'
import MyCarts from './Pages/MyCarts'
import Favorites from './Pages/Favorites'
import Notfound from './Pages/Notfound'
import Login from './Pages/Login'
import Register from './Pages/Register'
import ProductData from './components/ProductData'
import Payment from './Pages/Payment'

function App() {
  const routers=createBrowserRouter(createRoutesFromElements(
    <Route path='/' element={<NavbarLayout/>} >
      <Route path='' index element={<Home/>}/>
      <Route path='/mycarts' element={<MyCarts/>} />
      <Route path='/favorites' element={<Favorites/>} />
      <Route path='/product/:id' element={<ProductData/>} />
      <Route path='/payment' element={<Payment/>} />
      <Route path='/login' element={<Login/>} />
      <Route path='/register' element={<Register/>} />
      <Route path='*' element={<Notfound/>} />
    </Route>
  ))

  return (
    <RouterProvider router={routers}/>
  )
}

export default App
