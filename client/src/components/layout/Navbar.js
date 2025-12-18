import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ChefHat, ShoppingCart, User as UserIcon, LogOut } from 'lucide-react';
import useStore from '../../store';

const Navbar = () => {
  const navigate = useNavigate();
  const user = useStore((state) => state.user);
  const logout = useStore((state) => state.logout);
  const cartItems = useStore((state) => state.cartItems);
  const toggleCart = useStore((state) => state.toggleCart);

  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <div
            className="flex items-center cursor-pointer"
            onClick={() => navigate('/')}
          >
            <ChefHat className="h-10 w-10 text-orange-500 mr-2" />
            <span className="font-bold text-2xl tracking-tight text-slate-900">
              Heavenly <span className="text-orange-500">Food</span>
            </span>
          </div>

          <div className="flex items-center space-x-6">
            <div
              className="relative cursor-pointer"
              onClick={toggleCart}
            >
              <ShoppingCart className="h-7 w-7 text-gray-600 hover:text-orange-500 transition" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-3 bg-orange-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center border-2 border-white">
                  {cartCount}
                </span>
              )}
            </div>

            {user ? (
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <UserIcon className="h-6 w-6 text-gray-600" />
                  <span className="font-medium text-gray-700">{user.name}</span>
                </div>
                <button
                  onClick={handleLogout}
                  className="flex items-center space-x-2 px-4 py-2 border border-transparent text-sm font-medium rounded-md text-orange-600 bg-orange-100 hover:bg-orange-200"
                >
                  <LogOut className="h-5 w-5" />
                  <span>Logout</span>
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-4">
                <button
                  onClick={() => navigate('/login')}
                  className="text-gray-600 font-medium hover:text-orange-500 transition"
                >
                  Sign In
                </button>
                <button
                  onClick={() => navigate('/register')}
                  className="px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-orange-600 hover:bg-orange-700"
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