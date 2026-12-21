import React from 'react'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import MainLayout from './layout/MainLayout';
import Home from './pages/home/Home';
import Contact from './pages/contact/Contact';
import About from './pages/about/About';
import SignUp from './pages/signup/SignUp';
import Wishlist from './pages/wishlist/Wishlist';
import Basket from './pages/basket/Basket';
import Detail from './pages/detail/Detail';
import Delivery from './components/delivery/Delivery';

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<MainLayout />}>
            <Route index element={<Home />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/about" element={<About />} />
            <Route path="/signup" element={<SignUp />} />
            <Route path="/wishlist" element={<Wishlist />} />
            <Route path="/basket" element={<Basket />} />
            <Route path="/detail/:id" element={<Detail />} />
            <Route path="/delivery" element={<Delivery />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
