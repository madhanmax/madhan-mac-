import React from 'react';
import { User, Phone, Bike, FileText, ArrowRight } from 'lucide-react';
import { Customer } from '../types';

interface StepCustomerProps {
  customer: Customer;
  onChange: (field: keyof Customer, value: string) => void;
  onNext: () => void;
}

const StepCustomer: React.FC<StepCustomerProps> = ({ customer, onChange, onNext }) => {
  const isFormValid = customer.name && customer.mobile && customer.vehicleName && customer.vehicleReg;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isFormValid) onNext();
  };

  return (
    <div className="animate-fade-in space-y-6">
      <h2 className="text-2xl font-bold text-red-500 border-l-4 border-red-500 pl-3">
        Customer Details
      </h2>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Name */}
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <User className="h-5 w-5 text-zinc-500" />
          </div>
          <input
            type="text"
            required
            value={customer.name}
            onChange={(e) => onChange('name', e.target.value)}
            className="w-full bg-zinc-900 border border-zinc-700 rounded-lg py-3 pl-10 pr-3 text-zinc-100 focus:outline-none focus:ring-2 focus:ring-red-600 focus:border-transparent transition-all"
            placeholder="Customer Name"
          />
        </div>

        {/* Mobile */}
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Phone className="h-5 w-5 text-zinc-500" />
          </div>
          <input
            type="tel"
            required
            value={customer.mobile}
            onChange={(e) => onChange('mobile', e.target.value)}
            className="w-full bg-zinc-900 border border-zinc-700 rounded-lg py-3 pl-10 pr-3 text-zinc-100 focus:outline-none focus:ring-2 focus:ring-red-600 focus:border-transparent transition-all"
            placeholder="Mobile Number (e.g. 9876543210)"
            pattern="[0-9]{10}"
          />
        </div>

        {/* Vehicle Name */}
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Bike className="h-5 w-5 text-zinc-500" />
          </div>
          <input
            type="text"
            required
            value={customer.vehicleName}
            onChange={(e) => onChange('vehicleName', e.target.value)}
            className="w-full bg-zinc-900 border border-zinc-700 rounded-lg py-3 pl-10 pr-3 text-zinc-100 focus:outline-none focus:ring-2 focus:ring-red-600 focus:border-transparent transition-all"
            placeholder="Vehicle Model (e.g. Splendor Plus)"
          />
        </div>

        {/* Vehicle Reg */}
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <FileText className="h-5 w-5 text-zinc-500" />
          </div>
          <input
            type="text"
            required
            value={customer.vehicleReg}
            onChange={(e) => onChange('vehicleReg', e.target.value)}
            className="w-full bg-zinc-900 border border-zinc-700 rounded-lg py-3 pl-10 pr-3 text-zinc-100 focus:outline-none focus:ring-2 focus:ring-red-600 focus:border-transparent transition-all"
            placeholder="Registration No (e.g. TN-01-AB-1234)"
          />
        </div>

        <button
          type="submit"
          disabled={!isFormValid}
          className={`w-full flex items-center justify-center space-x-2 py-4 rounded-lg font-bold text-lg transition-all transform hover:scale-[1.02] active:scale-95 ${
            isFormValid
              ? 'bg-red-600 hover:bg-red-700 text-white shadow-lg shadow-red-900/50'
              : 'bg-zinc-800 text-zinc-500 cursor-not-allowed'
          }`}
        >
          <span>Continue to Service</span>
          <ArrowRight className="w-5 h-5" />
        </button>
      </form>
    </div>
  );
};

export default StepCustomer;