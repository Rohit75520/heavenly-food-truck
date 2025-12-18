import React from 'react';
import { ChefHat } from 'lucide-react';

const Footer = () => (
  <footer className="bg-slate-900 text-slate-300 py-10 mt-12">
    <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
      <div>
        <h3 className="text-white text-xl font-bold mb-4 flex items-center">
          <ChefHat className="mr-2 text-orange-500"/> Heavenly Food
        </h3>
        <p className="text-sm">Bringing street food culture directly to your doorstep with premium tracking and delivery.</p>
      </div>
      <div>
        <h4 className="text-white font-semibold mb-4">Quick Links</h4>
        <ul className="space-y-2 text-sm">
          <li className="hover:text-orange-500 cursor-pointer">About Us</li>
          <li className="hover:text-orange-500 cursor-pointer">Careers</li>
          <li className="hover:text-orange-500 cursor-pointer">Become a Partner</li>
        </ul>
      </div>
      <div>
        <h4 className="text-white font-semibold mb-4">Legal</h4>
        <ul className="space-y-2 text-sm">
          <li className="hover:text-orange-500 cursor-pointer">Terms & Conditions</li>
          <li className="hover:text-orange-500 cursor-pointer">Privacy Policy</li>
          <li className="hover:text-orange-500 cursor-pointer">Cookie Policy</li>
        </ul>
      </div>
      <div>
        <h4 className="text-white font-semibold mb-4">Contact</h4>
        <p className="text-sm mb-2">support@urbanbites.com</p>
        <p className="text-sm">+1 (555) 123-4567</p>
      </div>
    </div>
    <div className="border-t border-slate-800 mt-8 pt-8 text-center text-xs">
      &copy; 2024 Heavenly Food Truck. All rights reserved.
    </div>
  </footer>
);

export default Footer;
