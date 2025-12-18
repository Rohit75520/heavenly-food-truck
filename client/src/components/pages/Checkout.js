import React, { useState } from 'react';
import useNavigateWithLoading from '../../hooks/useNavigateWithLoading';
import { User, CreditCard, ArrowLeft } from 'lucide-react';
import useStore from '../../store';
const Checkout = () => {
  const navigateWithLoading = useNavigateWithLoading();
  const cartItems = useStore((state) => state.cartItems);
  const placeOrder = useStore((state) => state.placeOrder);
  
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    paymentMethod: 'upi',
  });

  const { name, phone, address, paymentMethod } = formData;

  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const onChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleNext = (e) => {
    e.preventDefault();
    setStep(2);
  };

  const handleBack = () => {
    setStep(1);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    placeOrder(formData);
    navigateWithLoading('/tracking');
  };

  return (
    <div className="p-4 max-w-2xl mx-auto min-h-screen">
      <div className="bg-white p-6 rounded-lg shadow-md">
        {step === 1 && (
          <form onSubmit={handleNext}>
            <h3 className="text-lg font-semibold mb-4 flex items-center"><User className="mr-2 h-5 w-5"/> Delivery Details</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                <input required name="name" type="text" value={name} onChange={onChange} className="w-full p-2 border rounded-md focus:ring-2 focus:ring-chaco-red outline-none" placeholder="John Doe" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                <input required name="phone" type="tel" value={phone} onChange={onChange} className="w-full p-2 border rounded-md focus:ring-2 focus:ring-chaco-red outline-none" placeholder="+1 234 567 890" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Delivery Address</label>
                <textarea required name="address" rows="3" value={address} onChange={onChange} className="w-full p-2 border rounded-md focus:ring-2 focus:ring-chaco-red outline-none" placeholder="Street, Apt, City..."></textarea>
              </div>
            </div>
            <button type="submit" className="mt-6 w-full bg-orange-500 text-white py-3 rounded-lg font-bold hover:bg-orange-600 transition shadow-lg transform hover:scale-105 hover:shadow-2xl hover:shadow-orange-400/75">
              Proceed to Payment
            </button>
          </form>
        )}

        {step === 2 && (
          <form onSubmit={handleSubmit}>
            <button onClick={handleBack} className="mb-4 flex items-center text-sm text-gray-600 hover:text-gray-900">
              <ArrowLeft size={16} className="mr-1" />
              Back to details
            </button>
            <h3 className="text-lg font-semibold mb-4 flex items-center"><CreditCard className="mr-2 h-5 w-5"/> Payment Method</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className={`border p-4 rounded-lg cursor-pointer flex items-center transition ${paymentMethod === 'upi' ? 'border-chaco-red bg-red-50 ring-1 ring-chaco-red' : 'hover:bg-gray-50'}`}>
                <input type="radio" name="paymentMethod" value="upi" checked={paymentMethod === 'upi'} onChange={onChange} className="mr-3 h-5 w-5 text-chaco-red focus:ring-chaco-red" />
                <div>
                  <span className="font-bold block">UPI</span>
                  <span className="text-xs text-gray-500">GPay, PhonePe, Paytm</span>
                </div>
              </label>
              <label className={`border p-4 rounded-lg cursor-pointer flex items-center transition ${paymentMethod === 'cod' ? 'border-chaco-red bg-red-50 ring-1 ring-chaco-red' : 'hover:bg-gray-50'}`}>
                <input type="radio" name="paymentMethod" value="cod" checked={paymentMethod === 'cod'} onChange={onChange} className="mr-3 h-5 w-5 text-orange-600 focus:ring-orange-500" />
                <div>
                  <span className="font-bold block">Cash on Delivery</span>
                  <span className="text-xs text-gray-500">Pay when food arrives</span>
                </div>
              </label>
            </div>
            <button type="submit" className="mt-6 w-full bg-orange-500 text-white py-3 rounded-lg font-bold hover:bg-orange-600 transition shadow-lg transform hover:scale-105 hover:shadow-2xl hover:shadow-orange-400/75">
              Place Order (${total.toFixed(2)})
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default Checkout;