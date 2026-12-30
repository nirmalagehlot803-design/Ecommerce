import React from 'react'
import { Routes, Route } from "react-router-dom";
import Home from './Pages/Home';
import Product from './Pages/Product';
import Cart from './Pages/Cart';
import WishList from './Pages/WishList';
import Login from './Pages/Login';
import Navbar from './Components/Navbar';
import ProductDetails from './Pages/ProductDetails';
import About from './Pages/About';
import Contact from './Pages/Contact';
import Footer from './Components/Footer';
import Profile from './Pages/Profile';
import Billing from './Pages/Billing';




const App = () => {
  return (
    <>
      
        
    <Navbar />
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/product' element={<Product />}/>
      <Route
        path="/product/:id"
        element={<ProductDetails />}
      />
      <Route path="/cart" element={<Cart />} />
      <Route path="/wishList" element={<WishList />} />
      <Route path='/about' element={<About/>}/>
      <Route path="/contact" element={<Contact />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/billing" element={<Billing />} />
    </Routes>
    <Footer/>
    </>
  )
}

export default App
