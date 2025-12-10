import React, { useMemo } from 'react';
import { Wrench, Settings, DollarSign, ArrowRight, Minus, Plus } from 'lucide-react';
import { SparePart, Customer } from '../types';
import { CURRENCY_SYMBOL } from '../constants';

interface StepServiceProps {
  customer: Customer;
  parts: SparePart[];
  labourCost: number;
  advancePayment: number;
  onPartToggle: (id: string) => void;
  onPartQtyChange: (id: string, newQty: number) => void;
  onLabourChange: (val: number) => void;
  onAdvanceChange: (val: number) => void;
  onNext: () => void;
}

const StepService: React.FC<StepServiceProps> = ({
  customer,
  parts,
  labourCost,
  advancePayment,
  onPartToggle,
  onPartQtyChange,
  onLabourChange,
  onAdvanceChange,
  onNext
}) => {
  const partsTotal = useMemo(() => 
    parts.reduce((acc, part) => part.selected ? acc + (part.price * part.quantity) : acc, 0),
    [parts]
  );
  
  const grandTotal = partsTotal + labourCost;
  const remaining = grandTotal - advancePayment;

  return (
    <div className="animate-fade-in space-y-6">
      <div className="flex justify-between items-center border-b border-zinc-800 pb-4">
        <div>
          <h2 className="text-2xl font-bold text-red-500">Service & Parts</h2>
          <p className="text-zinc-400 text-sm">Vehicle: <span className="text-white">{customer.vehicleName}</span></p>
        </div>
        <div className="text-right">
            <span className="block text-xs text-zinc-500">REG NO</span>
            <span className="font-mono text-yellow-500">{customer.vehicleReg}</span>
        </div>
      </div>

      {/* Parts List */}
      <div className="space-y-3 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
        {parts.map((part) => (
          <div 
            key={part.id} 
            className={`flex items-center justify-between p-3 rounded-lg border transition-all ${
              part.selected 
                ? 'bg-red-950/20 border-red-600/50' 
                : 'bg-zinc-900 border-zinc-800 hover:border-zinc-700'
            }`}
          >
            <div className="flex items-center space-x-3 flex-1">
              <input
                type="checkbox"
                checked={part.selected}
                onChange={() => onPartToggle(part.id)}
                className="w-5 h-5 accent-red-600 rounded cursor-pointer"
              />
              <div className="flex-1">
                <p className={`font-medium ${part.selected ? 'text-white' : 'text-zinc-400'}`}>
                  {part.name}
                </p>
                <p className="text-xs text-zinc-500">{CURRENCY_SYMBOL}{part.price} / unit</p>
              </div>
            </div>

            {part.selected && (
              <div className="flex items-center space-x-3">
                <div className="flex items-center bg-black rounded-md border border-zinc-700">
                  <button 
                    onClick={() => onPartQtyChange(part.id, Math.max(1, part.quantity - 1))}
                    className="p-1 hover:bg-zinc-800 text-zinc-300"
                  >
                    <Minus className="w-3 h-3" />
                  </button>
                  <span className="w-8 text-center text-sm font-mono">{part.quantity}</span>
                  <button 
                    onClick={() => onPartQtyChange(part.id, part.quantity + 1)}
                    className="p-1 hover:bg-zinc-800 text-zinc-300"
                  >
                    <Plus className="w-3 h-3" />
                  </button>
                </div>
                <div className="w-16 text-right font-mono text-red-400">
                  {CURRENCY_SYMBOL}{part.price * part.quantity}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Costs Input */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-zinc-900/50 p-4 rounded-xl border border-zinc-800">
        <div>
          <label className="block text-sm text-zinc-400 mb-1">Labour Cost</label>
          <div className="relative">
            <Wrench className="absolute left-3 top-2.5 h-4 w-4 text-zinc-500" />
            <input
              type="number"
              min="0"
              value={labourCost || ''}
              onChange={(e) => onLabourChange(parseFloat(e.target.value) || 0)}
              className="w-full bg-black border border-zinc-700 rounded-lg py-2 pl-9 pr-3 text-white focus:ring-1 focus:ring-red-500 outline-none"
              placeholder="0"
            />
          </div>
        </div>
        <div>
          <label className="block text-sm text-zinc-400 mb-1">Advance Payment</label>
          <div className="relative">
            <DollarSign className="absolute left-3 top-2.5 h-4 w-4 text-zinc-500" />
            <input
              type="number"
              min="0"
              value={advancePayment || ''}
              onChange={(e) => onAdvanceChange(parseFloat(e.target.value) || 0)}
              className="w-full bg-black border border-zinc-700 rounded-lg py-2 pl-9 pr-3 text-white focus:ring-1 focus:ring-green-500 outline-none"
              placeholder="0"
            />
          </div>
        </div>
      </div>

      {/* Totals Summary */}
      <div className="bg-gradient-to-r from-zinc-900 to-black p-4 rounded-xl border-t-2 border-red-600 space-y-2">
        <div className="flex justify-between text-sm text-zinc-400">
          <span>Spare Parts Total</span>
          <span>{CURRENCY_SYMBOL}{partsTotal}</span>
        </div>
        <div className="flex justify-between text-sm text-zinc-400">
          <span>Labour Charges</span>
          <span>{CURRENCY_SYMBOL}{labourCost}</span>
        </div>
        <div className="h-px bg-zinc-800 my-2"></div>
        <div className="flex justify-between text-lg font-bold text-white">
          <span>Grand Total</span>
          <span>{CURRENCY_SYMBOL}{grandTotal}</span>
        </div>
        <div className="flex justify-between text-sm text-green-400">
          <span>Advance Paid</span>
          <span>- {CURRENCY_SYMBOL}{advancePayment}</span>
        </div>
        <div className="flex justify-between text-xl font-bold text-red-500 pt-2 border-t border-zinc-800 mt-2">
          <span>Balance Due</span>
          <span>{CURRENCY_SYMBOL}{remaining}</span>
        </div>
      </div>

      <button
        onClick={onNext}
        className="w-full flex items-center justify-center space-x-2 bg-red-600 hover:bg-red-700 text-white py-4 rounded-lg font-bold text-lg shadow-lg shadow-red-900/50 transition-all transform hover:scale-[1.02] active:scale-95"
      >
        <span>Generate Final Invoice</span>
        <ArrowRight className="w-5 h-5" />
      </button>
    </div>
  );
};

export default StepService;