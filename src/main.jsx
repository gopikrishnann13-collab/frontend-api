import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './index.css'
import './App.css'
import Home from './Home.jsx'
import Navbar from './Navbar.jsx'
import Products from './Products.jsx'
import Cart from './Cart.jsx'
import Contact from './Contact.jsx'
import ProductDetails from "./ProductDetails"
import Login from './Login.jsx'
import AddProduct from './AddProduct.jsx'
import { CartProvider } from "./context/CartContext"

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <CartProvider>
    <BrowserRouter>
    <Navbar />
    <Routes>
      <Route path='/' element={<Home />} />
      <Route path='/products' element={<Products />} />
      <Route path="/products/:id" element={<ProductDetails />} />
      <Route path='/cart' element={<Cart />} />
      <Route path='contact' element={<Contact/>} />
      <Route path="/login" element={<Login />} />
      <Route path="/add-product" element={<AddProduct />} />
    </Routes>
    </BrowserRouter>
    </CartProvider>
  </StrictMode>,
)
