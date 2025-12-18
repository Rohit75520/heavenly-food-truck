import React from 'react';
import useNavigateWithLoading from './hooks/useNavigateWithLoading';
import useStore from './store';
import { Route, Routes } from 'react-router-dom';
import Home from './components/pages/Home';
import Login from './components/pages/Login';
import Register from './components/pages/Register';
import Menu from './components/pages/Menu';
import Checkout from './components/pages/Checkout';
import Tracking from './components/pages/Tracking';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import CartSidebar from './components/layout/CartSidebar';
import LoadingScreen from './components/layout/LoadingScreen';

function App() {
  const navigateWithLoading = useNavigateWithLoading();
  const isLoading = useStore((state) => state.isLoading);

  return (
    <div className="App">
      {isLoading && <LoadingScreen />}
      <Navbar />
      <CartSidebar />
      <Routes>
        <Route path="/" element={<Home />} />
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