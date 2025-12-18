import React from 'react';
import logoEmblem from '../../assets/images/logo-emblem.jpg';

const LoadingScreen = () => {
  return (
    <div className="fixed inset-0 bg-vanilla-cream bg-opacity-75 flex items-center justify-center z-50">
      <div className="flex flex-col items-center">
        <img 
          src={logoEmblem} 
          alt="Loading..." 
          className="w-24 h-24 rounded-full shadow-xl animate-bounce-slow"
        />
        <p className="mt-4 text-espresso font-semibold">Loading...</p>
      </div>
    </div>
  );
};

export default LoadingScreen;
