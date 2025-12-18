import React from 'react';
import { Truck, MapPin, CheckCircle } from 'lucide-react'; 

const Home = ({ onViewChange }) => {
  const categories = [
    { name: 'Burgers', icon: '🍔', img: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=500&q=60' },
    { name: 'Tacos', icon: '🌮', img: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=500&q=60' },
    { name: 'Drinks', icon: '🥤', img: 'https://images.unsplash.com/photo-1497534446932-c925b458314e?auto=format&fit=crop&w=500&q=60' },
    { name: 'Desserts', icon: '🍩', img: 'https://images.unsplash.com/photo-1551024601-569d6f455e95?auto=format&fit=crop&w=500&q=60' },
  ];

  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <div className="relative h-[500px] w-full bg-slate-900 flex items-center justify-center overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1600&q=80" 
          alt="Food Background" 
          className="absolute inset-0 w-full h-full object-cover opacity-40"
        />
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <span className="text-orange-500 font-bold tracking-wider text-sm uppercase mb-2 block">The Best Food Truck in Town</span>
          <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 leading-tight">
            Taste the <span className="text-orange-500">Heavenly</span> Tastes.
          </h1>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Gourmet street food delivered to your door in minutes. Fresh ingredients, bold flavors, and live tracking.
          </p>
          <button 
            onClick={() => onViewChange('menu')}
            className="bg-orange-600 hover:bg-orange-700 text-white font-bold py-4 px-10 rounded-full text-lg transition transform hover:scale-105 shadow-xl"
          >
            Order Now
          </button>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center p-6 border border-gray-100 rounded-xl hover:shadow-lg transition">
            <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-orange-600">
              <Truck size={32} />
            </div>
            <h3 className="text-xl font-bold mb-2">Super Fast Delivery</h3>
            <p className="text-gray-500">Hot food delivered to your doorstep within 30 minutes or less.</p>
          </div>
          <div className="text-center p-6 border border-gray-100 rounded-xl hover:shadow-lg transition">
            <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-orange-600">
              <MapPin size={32} />
            </div>
            <h3 className="text-xl font-bold mb-2">Live Tracking</h3>
            <p className="text-gray-500">Track your delivery partner in real-time from the kitchen to you.</p>
          </div>
          <div className="text-center p-6 border border-gray-100 rounded-xl hover:shadow-lg transition">
            <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-orange-600">
              <CheckCircle size={32} />
            </div>
            <h3 className="text-xl font-bold mb-2">Hygiene Promise</h3>
            <p className="text-gray-500">We follow strict safety protocols to ensure 100% safe food.</p>
          </div>
        </div>
      </div>

      {/* Categories Grid */}
      <div className="py-12 max-w-7xl mx-auto px-4">
        <h2 className="text-3xl font-bold mb-8 text-slate-800">Explore by Category</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {categories.map((cat, idx) => (
            <div 
              key={idx} 
              onClick={() => onViewChange('menu')}
              className="group relative h-40 rounded-2xl overflow-hidden cursor-pointer shadow-md hover:shadow-xl transition"
            >
              <img src={cat.img} alt={cat.name} className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition duration-500" />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition"></div>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
                <span className="text-3xl mb-1">{cat.icon}</span>
                <span className="font-bold text-xl">{cat.name}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Promo Banner */}
      <div className="max-w-7xl mx-auto px-4 mb-12">
        <div className="bg-gradient-to-r from-orange-500 to-red-600 rounded-2xl p-8 md:p-12 text-white flex flex-col md:flex-row items-center justify-between shadow-2xl relative overflow-hidden">
          {/* Decorative Circle */}
          <div className="absolute -top-20 -right-20 w-64 h-64 bg-white/10 rounded-full"></div>
          
          <div className="z-10 mb-6 md:mb-0">
            <h2 className="text-3xl md:text-4xl font-bold mb-2">First time here?</h2>
            <p className="text-orange-100 text-lg">Get 50% OFF on your first order with code <span className="font-mono bg-white/20 px-2 py-1 rounded font-bold">TRUCK50</span></p>
          </div>
          <button 
             onClick={() => onViewChange('menu')}
             className="z-10 bg-white text-orange-600 px-8 py-3 rounded-full font-bold shadow-lg hover:bg-gray-100 transition"
          >
            Claim Offer
          </button>
        </div>
      </div>
    </div>
  );
};

export default Home;