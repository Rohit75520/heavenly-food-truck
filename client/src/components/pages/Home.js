// Home.js

import React from 'react';
import { useNavigate } from 'react-router-dom'; 
import { Truck, MapPin, CheckCircle } from 'lucide-react'; 

// IMPORT ASSETS
// Note: Check if these paths match your folder structure. 
// If your Home.js is in 'src/components/Home/', this path is correct.
const heroTruck = 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1600&q=80';
import logoEmblem from '../../assets/images/logo-emblem.jpg';
const brandRed = 'https://images.unsplash.com/photo-1606787366850-de6330128214?auto=format&fit=crop&w=1600&q=80';

const Home = () => {
  const navigate = useNavigate();

  // Updated categories to match the "Heavenly Pure" (Sweet & Spicy) theme
  const categories = [
    { name: 'Choco Specials', icon: '🍫', img: 'https://images.unsplash.com/photo-1511381939415-e44015466834?auto=format&fit=crop&w=500&q=60' },
    { name: 'Spicy Kebabs', icon: '🍢', img: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=500&q=60' },
    { name: 'Hot Cocoa', icon: '☕', img: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=500&q=60' },
    { name: 'Desserts', icon: '🍩', img: 'https://images.unsplash.com/photo-1551024601-569d6f455e95?auto=format&fit=crop&w=500&q=60' },
  ];

  return (
    <div className="animate-fade-in">
      {/* --- HERO SECTION --- */}
      <div className="relative h-[600px] w-full bg-midnight-slate flex items-center justify-center overflow-hidden">
        
        {/* Background Image: YOUR TRUCK */}
        <img 
          src={heroTruck} 
          alt="Heavenly Food Truck" 
          className="absolute inset-0 w-full h-full object-cover opacity-60"
        />
        
        {/* Gradient Overlay (Makes text readable) */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent"></div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-10">
          
          {/* Bouncing Logo Emblem */}
          <img 
            src={logoEmblem} 
            alt="Logo" 
            className="w-24 h-24 rounded-full mx-auto mb-6 border-4 border-white/20 shadow-xl animate-bounce-slow"
          />

          <span className="text-vintage-gold font-bold tracking-wider text-sm uppercase mb-2 block drop-shadow-md">
            Est. 2024 • Authentic Street Food
          </span>
          
          <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 leading-tight drop-shadow-lg">
            Heavenly <span className="text-vintage-gold">Taste</span>,<br/> Pure <span className="text-vintage-gold">Delight</span>.
          </h1>
          
          <p className="text-xl text-gray-200 mb-8 max-w-2xl mx-auto drop-shadow-md font-medium">
            Experience the finest Chaco & Chico flavors right from our vintage truck to your plate.
          </p>
          
          <button 
            onClick={() => navigate('/menu')}
            className="bg-chaco-red hover:bg-red-700 text-white font-bold py-4 px-10 rounded-full text-lg transition transform hover:scale-105 shadow-xl hover:shadow-2xl hover:shadow-chaco-red/75"
          >
            Order Now
          </button>
        </div>
      </div>

      {/* --- FEATURES SECTION --- */}
      <div className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center p-6 border border-gray-100 rounded-xl hover:shadow-lg transition">
            <div className="bg-vanilla-cream w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-chaco-red">
              <Truck size={32} />
            </div>
            <h3 className="text-xl font-bold mb-2">Super Fast Delivery</h3>
            <p className="text-gray-500">Hot food delivered to your doorstep within 30 minutes or less.</p>
          </div>
          <div className="text-center p-6 border border-gray-100 rounded-xl hover:shadow-lg transition">
            <div className="bg-vanilla-cream w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-chaco-red">
              <MapPin size={32} />
            </div>
            <h3 className="text-xl font-bold mb-2">Live Tracking</h3>
            <p className="text-gray-500">Track your delivery partner in real-time from the kitchen to you.</p>
          </div>
          <div className="text-center p-6 border border-gray-100 rounded-xl hover:shadow-lg transition">
            <div className="bg-vanilla-cream w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-chaco-red">
              <CheckCircle size={32} />
            </div>
            <h3 className="text-xl font-bold mb-2">Hygiene Promise</h3>
            <p className="text-gray-500">We follow strict safety protocols to ensure 100% safe food.</p>
          </div>
        </div>
      </div>

      {/* --- CATEGORIES GRID --- */}
      <div className="py-12 max-w-7xl mx-auto px-4">
        <h2 className="text-3xl font-bold mb-8 text-espresso">Explore our World</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {categories.map((cat, idx) => (
            <div 
              key={idx} 
              onClick={() => navigate('/menu')}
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

      {/* --- PROMO BANNER --- */}
      <div className="max-w-7xl mx-auto px-4 mb-12">
        <div className="relative rounded-2xl overflow-hidden shadow-2xl h-64 flex items-center bg-gradient-to-r from-chaco-red to-red-800">
            {/* Background Image: YOUR RED BRAND BANNER */}
            <img src={brandRed} className="absolute inset-0 w-full h-full object-cover" alt="Brand Pattern" />
            
            {/* Dark Overlay so text is readable */}
            <div className="absolute inset-0 bg-black/40"></div>

            <div className="relative z-10 p-8 md:p-12 w-full flex flex-col md:flex-row items-center justify-between">
                <div className="text-white text-center md:text-left">
                    <h2 className="text-3xl md:text-4xl font-bold mb-2 drop-shadow-md">Grand Opening Offer</h2>
                    <p className="text-lg opacity-90">Get 50% OFF on your first Chaco & Chico order!</p>
                </div>
                <button 
                    onClick={() => navigate('/menu')}
                    className="mt-6 md:mt-0 bg-white text-chaco-red px-8 py-3 rounded-full font-bold shadow-lg hover:bg-gray-100 transition transform hover:scale-105 hover:shadow-2xl hover:shadow-chaco-red/75"
                >
                    Order Now
                </button>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Home;