import React from 'react';
import useNavigateWithLoading from '../../hooks/useNavigateWithLoading';
import { ShoppingCart, User as UserIcon, LogOut } from 'lucide-react';
import useStore from '../../store';
import logoEmblem from '../../assets/images/logo-emblem.jpg';

const Navbar = () => {
  const navigateWithLoading = useNavigateWithLoading();
  const user = useStore((state) => state.user);
  const logout = useStore((state) => state.logout);
  const cartItems = useStore((state) => state.cartItems);
  const toggleCart = useStore((state) => state.toggleCart);

  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  const handleLogout = () => {
    logout();
    navigateWithLoading('/');
  };

  return (
    <nav className="sticky top-0 z-50 bg-midnight-slate text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-24 items-center">
          
          
          <div
            className="flex items-center cursor-pointer group"
            onClick={() => navigateWithLoading('/')}
          >
            <img 
              src={logoEmblem} 
              alt="Heavenly Pure Logo" 
              className="h-16 w-16 rounded-full border-2 border-chaco-red mr-3 shadow-sm group-hover:scale-105 transition-transform" 
            />
            <span className="font-bold text-2xl tracking-tight text-white flex flex-col leading-none">
              <span>Heavenly Pure</span>
              <span className="text-chaco-red text-xs font-bold uppercase tracking-widest mt-1">
                Chaco & Chico
              </span>
            </span>
          </div>

          <div className="flex items-center space-x-6">
            <div
              className="relative cursor-pointer"
              onClick={toggleCart}
            >
              <ShoppingCart className="h-7 w-7 text-white hover:text-chaco-red transition" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-3 bg-chaco-red text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center border-2 border-white">
                  {cartCount}
                </span>
              )}
            </div>

            {user ? (
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <UserIcon className="h-6 w-6 text-white" />
                  <span className="font-medium text-white">{user.name}</span>
                </div>
                <button
                  onClick={handleLogout}
                  className="flex items-center space-x-2 px-4 py-2 border border-transparent text-sm font-medium rounded-md text-chaco-red bg-red-100 hover:bg-red-200 transition transform hover:scale-105 hover:shadow-lg hover:shadow-chaco-red/50"
                >
                  <LogOut className="h-5 w-5" />
                  <span>Logout</span>
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-4">
                <button
                  onClick={() => navigateWithLoading('/login')}
                  className="text-white font-medium hover:text-chaco-red transition"
                >
                  Sign In
                </button>
                <button
                  onClick={() => navigateWithLoading('/register')}
                  className="px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-chaco-red hover:bg-red-800 transition transform hover:scale-105 hover:shadow-lg hover:shadow-chaco-red/50"
                >
                  Sign Up
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;