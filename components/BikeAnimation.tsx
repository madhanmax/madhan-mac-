import React from 'react';

const BikeAnimation: React.FC = () => {
  return (
    <div className="w-full h-24 overflow-hidden relative border-b border-red-900/30 bg-black/40 backdrop-blur-sm">
      <div className="absolute bottom-0 left-0 w-full h-[2px] bg-red-600/50"></div>
      
      {/* Animated Bike Wrapper */}
      <div className="absolute bottom-2 animate-drive w-24 h-16">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-red-500 w-full h-full drop-shadow-[0_0_10px_rgba(220,38,38,0.5)]">
          <circle cx="5.5" cy="17.5" r="3.5" />
          <circle cx="18.5" cy="17.5" r="3.5" />
          <path d="M15 6h-5a1 1 0 0 0-1 1v3.4" />
          <path d="M5.5 17.5l4-10h6l3.5 10" />
          <path d="M9.5 7.5L5.5 17.5" />
          <path d="M12 17.5V12" />
          <path d="M15 12l3.5 5.5" />
          <path d="M18.5 17.5l-3.5-5.5" />
          <path d="M19 6h1" />
          <path d="M14 6h1" />
        </svg>
        {/* Speed lines */}
        <div className="absolute top-2 -right-4 w-6 h-0.5 bg-zinc-600/50 rounded-full"></div>
        <div className="absolute top-6 -right-8 w-10 h-0.5 bg-zinc-600/50 rounded-full"></div>
      </div>
    </div>
  );
};

export default BikeAnimation;