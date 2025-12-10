import React from 'react';
import { Wrench } from 'lucide-react';
import { WORKSHOP_NAME } from '../constants';

const Header: React.FC = () => {
  return (
    <header className="bg-gradient-to-r from-red-900 to-black p-4 shadow-lg sticky top-0 z-50 border-b border-red-700">
      <div className="max-w-4xl mx-auto flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-red-600 rounded-full shadow-[0_0_15px_rgba(220,38,38,0.6)]">
            <Wrench className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl md:text-2xl font-bold text-white tracking-wide uppercase">
              {WORKSHOP_NAME}
            </h1>
            <p className="text-xs text-red-200 tracking-wider">Professional Bike Care</p>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;