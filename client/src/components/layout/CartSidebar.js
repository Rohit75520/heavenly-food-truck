import React from 'react';
import { useNavigate } from 'react-router-dom';
import { X } from 'lucide-react';
import useStore from '../../store';

const CartSidebar = () => {
  const navigate = useNavigate();
  const cartItems = useStore((state) => state.cartItems);
  const isCartOpen = useStore((state) => state.isCartOpen);
  const toggleCart = useStore((state) => state.toggleCart);
  const updateQuantity = useStore((state) => state.updateQuantity);
  const removeFromCart = useStore((state) => state.removeFromCart);

  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleCheckout = () => {
    toggleCart();
    navigate('/checkout');
  };

  if (!isCartOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50">
      <div className="fixed top-0 right-0 h-full w-full max-w-sm bg-white shadow-xl flex flex-col">
        <div className="flex justify-between items-center p-6 border-b">
          <h2 className="text-2xl font-bold">Your Cart</h2>
          <button onClick={toggleCart} className="p-2 rounded-full hover:bg-gray-100">
            <X size={24} />
          </button>
        </div>

        {cartItems.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center p-6">
            <p className="text-gray-500 mb-4">Your cart is empty.</p>
            <button
              onClick={() => {
                toggleCart();
                navigate('/menu');
              }}
              className="bg-chaco-red text-white px-6 py-2 rounded-lg font-medium transition transform hover:scale-105 hover:shadow-lg hover:shadow-chaco-red/50"
            >
              Start Shopping
            </button>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {cartItems.map((item) => (
                <div key={item.id} className="flex items-center space-x-4">
                  <img src={item.image} alt={item.name} className="w-20 h-20 rounded-lg object-cover" />
                  <div className="flex-1">
                    <h4 className="font-bold">{item.name}</h4>
                    <p className="text-gray-500 text-sm">${item.price.toFixed(2)}</p>
                    <div className="flex items-center space-x-3 mt-2">
                      <button onClick={() => updateQuantity(item.id, -1)} className="bg-gray-200 h-7 w-7 rounded-full hover:bg-gray-300 text-lg">-</button>
                      <span className="font-semibold w-5 text-center">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, 1)} className="bg-gray-200 h-7 w-7 rounded-full hover:bg-gray-300 text-lg">+</button>
                    </div>
                  </div>
                  <button onClick={() => removeFromCart(item.id)} className="text-gray-400 hover:text-red-500">
                    <X size={18} />
                  </button>
                </div>
              ))}
            </div>

            <div className="p-6 border-t">
              <div className="flex justify-between text-xl font-bold mb-4">
                <span>Subtotal</span>
                <span>${total.toFixed(2)}</span>
              </div>
              <button
                onClick={handleCheckout}
                className="w-full bg-midnight-slate text-white py-3 rounded-lg font-bold hover:bg-slate-800 transition transform hover:scale-105 hover:shadow-lg hover:shadow-midnight-slate/50"
              >
                Proceed to Checkout
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default CartSidebar;
