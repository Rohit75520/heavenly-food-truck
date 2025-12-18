import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Truck, ChefHat, User, CheckCircle, Phone, Star } from 'lucide-react';
import useStore from '../../store';

const Tracking = () => {
  const navigate = useNavigate();
  const orderDetails = useStore((state) => state.orderDetails);

  const [statusStep, setStatusStep] = useState(1);
  const [partner, setPartner] = useState(null);

  useEffect(() => {
    if (!orderDetails) {
      navigate('/');
      return;
    }

    const timers = [];
    timers.push(setTimeout(() => setStatusStep(2), 3000)); // Preparing
    timers.push(setTimeout(() => {
      setStatusStep(3); // Assigned
      setPartner({ name: "Mike Ross", vehicle: "Scooter (AP-02-1234)", rating: 4.8, image: "https://i.pravatar.cc/150?u=mike" });
    }, 8000));
    timers.push(setTimeout(() => setStatusStep(4), 15000)); // Out for delivery
    
    return () => timers.forEach(t => clearTimeout(t));
  }, [orderDetails, navigate]);

  if (!orderDetails) {
    return null; // or a loading spinner
  }

  const steps = [
    { step: 1, label: "Order Placed", icon: CheckCircle },
    { step: 2, label: "Preparing", icon: ChefHat },
    { step: 3, label: "Partner Assigned", icon: User },
    { step: 4, label: "Out for Delivery", icon: Truck },
  ];

  return (
    <div className="p-4 max-w-4xl mx-auto min-h-screen">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2 bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-3xl font-bold mb-2">Track Your Order</h2>
          <p className="text-gray-500 mb-8">Order ID: #TRUCK-{Math.floor(Math.random() * 10000)}</p>

          <div className="relative mb-12">
            <div className="absolute top-1/2 left-0 w-full h-1 bg-gray-200"></div>
            <div 
              className="absolute top-1/2 left-0 h-1 bg-vintage-gold transition-all duration-1000"
              style={{ width: `${((statusStep - 1) / (steps.length - 1)) * 100}%` }}
            ></div>
            <div className="relative flex justify-between items-start">
              {steps.map((s) => {
                const isActive = statusStep >= s.step;
                return (
                  <div key={s.step} className="flex flex-col items-center text-center w-24">
                    <div className={`h-12 w-12 rounded-full flex items-center justify-center border-2 transition-colors ${isActive ? 'bg-vintage-gold border-vintage-gold text-white' : 'bg-white border-gray-300 text-gray-400'}`}>
                      <s.icon size={24} />
                    </div>
                    <span className={`text-xs mt-2 font-medium ${isActive ? 'text-vintage-gold' : 'text-gray-500'}`}>{s.label}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {statusStep >= 3 && partner ? (
            <div className="bg-vanilla-cream border border-slate-200 rounded-lg p-4 flex items-center animate-fade-in-up">
              <img src={partner.image} alt={partner.name} className="w-16 h-16 rounded-full object-cover mr-4" />
              <div className="flex-1">
                <h4 className="font-bold text-espresso">Your Delivery Partner</h4>
                <p className="text-sm text-espresso">{partner.name} • {partner.vehicle}</p>
                <div className="flex items-center text-sm text-vintage-gold mt-1">
                  <Star size={16} className="mr-1" />
                  <span>{partner.rating} Rating</span>
                </div>
              </div>
              <button className="bg-chaco-red text-white p-3 rounded-full hover:bg-red-600 transition transform hover:scale-105 hover:shadow-lg hover:shadow-chaco-red/50">
                <Phone size={20} />
              </button>
            </div>
          ) : (
            <div className="bg-gray-50 border border-dashed border-gray-300 rounded-lg p-6 text-center text-gray-500 italic">
              {statusStep < 3 ? "Looking for a delivery partner near you..." : "Partner assigned!"}
            </div>
          )}
        </div>

        <div className="space-y-8">
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
            <img src="https://www.google.com/maps/d/u/0/thumbnail?mid=1-252-Gk1f5S3-3Z2-20BA2j5F0Y&hl=en" alt="Map" className="w-full h-48 object-cover" />
            <div className="p-6">
              <h3 className="font-bold mb-2">Delivery Address</h3>
              <p className="text-gray-600">{orderDetails.address}</p>
            </div>
          </div>
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h3 className="font-bold mb-4">Order Summary</h3>
            <p className="text-gray-600"><span className="font-semibold">Payment:</span> {orderDetails.paymentMethod.toUpperCase()}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Tracking;