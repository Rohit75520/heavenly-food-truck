import React from 'react';
import { Route, Routes, useNavigate } from 'react-router-dom';
import Home from './components/pages/Home';
import Login from './components/pages/Login';
import Register from './components/pages/Register';
import Menu from './components/pages/Menu';
import Checkout from './components/pages/Checkout';
import Tracking from './components/pages/Tracking';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import CartSidebar from './components/layout/CartSidebar';
import logoEmblem from './assets/images/logo-emblem.jpg';
import heroTruck from './assets/images/hero-truck.jpg';
import brandRed from './assets/images/brand-banner-red.jpg'; 

function App() {
  const navigate = useNavigate();

  return (
    <div className="App">
      <Navbar />
      <CartSidebar />
      <Routes>
        <Route path="/" element={<Home onViewChange={() => navigate('/menu')} />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/tracking" element={<Tracking />} />
      </Routes>
      <Footer />
    </div>
  );
}

export default App;
