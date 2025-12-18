import React, { useState } from 'react';
import useStore from '../../store';
import { Search } from 'lucide-react';

const MENU_ITEMS = [
  { id: 1, name: 'Smokey BBQ Burger', price: 12.99, category: 'Main', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=500&q=60', desc: 'Brioche bun, cheddar, caramelized onions.' },
  { id: 2, name: 'Spicy Tacos (3pcs)', price: 9.50, category: 'Main', image: 'https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?auto=format&fit=crop&w=500&q=60', desc: 'Corn tortilla, salsa verde, lime.' },
  { id: 3, name: 'Loaded Fries', price: 6.99, category: 'Side', image: 'https://images.unsplash.com/photo-1573080496987-a199f8cd75c5?auto=format&fit=crop&w=500&q=60', desc: 'Topped with bacon, cheese sauce, and chives.' },
  { id: 4, name: 'Churros', price: 5.99, category: 'Dessert', image: 'https://images.unsplash.com/photo-1624371414361-e670edf4898d?auto=format&fit=crop&w=500&q=60', desc: 'Cinnamon sugar with chocolate dip.' },
  { id: 5, name: 'Mango Smoothie', price: 4.99, category: 'Drink', image: 'https://images.unsplash.com/photo-1623065422902-30a2d299bbe4?auto=format&fit=crop&w=500&q=60', desc: 'Fresh mango, yogurt, honey.' },
  { id: 6, name: 'Veggie Wrap', price: 8.50, category: 'Main', image: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=500&q=60', desc: 'Hummus, grilled peppers, spinach.' },
];

const Menu = () => {
  const addToCart = useStore((state) => state.addToCart);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', ...new Set(MENU_ITEMS.map((item) => item.category))];

  const filteredMenuItems = MENU_ITEMS.filter((item) => {
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="p-4 max-w-7xl mx-auto">
      <h2 className="text-3xl font-bold mb-6 text-espresso">Our Menu</h2>

      <div className="flex flex-col md:flex-row justify-between items-center mb-8">
        <div className="relative w-full md:w-1/3 mb-4 md:mb-0">
          <input
            type="text"
            placeholder="Search for food..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border rounded-full focus:outline-none focus:ring-2 focus:ring-chaco-red"
          />
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
        </div>
        <div className="flex flex-wrap justify-center gap-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition transform hover:scale-105 ${
                selectedCategory === category
                  ? 'bg-chaco-red text-white shadow-lg hover:shadow-chaco-red/50'
                  : 'bg-white text-espresso hover:bg-vanilla-cream'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {filteredMenuItems.map((item) => (
          <div key={item.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition duration-300">
            <img src={item.image} alt={item.name} className="w-full h-48 object-cover" />
            <div className="p-5">
              <div className="flex justify-between items-start">
                <h3 className="text-xl font-bold text-slate-900">{item.name}</h3>
                <span className="bg-red-100 text-chaco-red text-xs font-semibold px-2 py-1 rounded">{item.category}</span>
              </div>
              <p className="text-gray-500 text-sm mt-2">{item.desc}</p>
              <div className="flex justify-between items-center mt-4">
                <span className="text-lg font-bold text-slate-900">${item.price.toFixed(2)}</span>
                <button 
                  onClick={() => addToCart(item)}
                  className="bg-chaco-red hover:bg-red-700 text-white px-3 py-1 rounded-lg text-sm font-medium transition transform hover:scale-105 hover:shadow-lg hover:shadow-chaco-red/50"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Menu;