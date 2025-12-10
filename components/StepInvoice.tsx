import React, { useState, useEffect } from 'react';
import { Printer, Send, CheckCircle, Sparkles, Loader2 } from 'lucide-react';
import { BillingDetails } from '../types';
import { CURRENCY_SYMBOL, WORKSHOP_PHONE, WORKSHOP_NAME } from '../constants';
import { generateInvoiceNote } from '../services/geminiService';

interface StepInvoiceProps {
  data: BillingDetails;
  onReset: () => void;
}

const StepInvoice: React.FC<StepInvoiceProps> = ({ data, onReset }) => {
  const [aiNote, setAiNote] = useState<string>('');
  const [loadingAi, setLoadingAi] = useState(false);

  useEffect(() => {
    const fetchAiNote = async () => {
      if (process.env.API_KEY) {
        setLoadingAi(true);
        const note = await generateInvoiceNote(data);
        setAiNote(note);
        setLoadingAi(false);
      }
    };
    fetchAiNote();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handlePrint = () => {
    window.print();
  };

  const handleWhatsApp = () => {
    // Construct WhatsApp message
    const partsList = data.parts
      .filter(p => p.selected)
      .map(p => `- ${p.name} (x${p.quantity}): ${CURRENCY_SYMBOL}${p.price * p.quantity}`)
      .join('%0a');

    const message = `*${WORKSHOP_NAME} - Service Invoice*
    %0a--------------------------------
    %0a*Customer:* ${data.customer.name}
    %0a*Vehicle:* ${data.customer.vehicleName} (${data.customer.vehicleReg})
    %0a--------------------------------
    %0a*Parts Replaced:*
    %0a${partsList}
    %0a--------------------------------
    %0a*Labour Cost:* ${CURRENCY_SYMBOL}${data.labourCost}
    %0a*Grand Total:* ${CURRENCY_SYMBOL}${data.grandTotal}
    %0a*Advance:* ${CURRENCY_SYMBOL}${data.advancePayment}
    %0a*Balance Due:* ${CURRENCY_SYMBOL}${data.remainingBalance}
    %0a--------------------------------
    %0a${aiNote ? `_${aiNote}_` : ''}
    %0a--------------------------------
    %0aThank you for your visit!`;

    const url = `https://wa.me/91${data.customer.mobile}?text=${message}`;
    window.open(url, '_blank');
  };

  return (
    <div className="animate-fade-in pb-10">
      <div className="bg-white text-black p-6 rounded-t-xl shadow-2xl relative overflow-hidden" id="invoice-area">
        {/* Header Badge */}
        <div className="absolute top-0 right-0 bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-bl-lg uppercase">
          Final Invoice
        </div>

        <div className="text-center border-b-2 border-red-600 pb-4 mb-4">
          <h1 className="text-3xl font-bold text-red-700 uppercase tracking-tighter">{WORKSHOP_NAME}</h1>
          <p className="text-gray-500 text-sm">Professional Two-Wheeler Service Center</p>
          <p className="text-gray-500 text-sm">Support: +{WORKSHOP_PHONE}</p>
        </div>

        <div className="grid grid-cols-2 gap-4 text-sm mb-6">
          <div>
            <p className="font-bold text-gray-500">BILLED TO</p>
            <p className="font-bold text-lg">{data.customer.name}</p>
            <p>{data.customer.mobile}</p>
          </div>
          <div className="text-right">
            <p className="font-bold text-gray-500">VEHICLE DETAILS</p>
            <p className="font-bold">{data.customer.vehicleName}</p>
            <p className="uppercase font-mono bg-gray-100 inline-block px-2 py-0.5 rounded mt-1">
              {data.customer.vehicleReg}
            </p>
          </div>
        </div>

        <table className="w-full text-sm mb-6">
          <thead className="bg-gray-100 border-b-2 border-gray-300">
            <tr>
              <th className="text-left py-2 px-2">Item / Service</th>
              <th className="text-center py-2 px-2">Qty</th>
              <th className="text-right py-2 px-2">Cost</th>
            </tr>
          </thead>
          <tbody>
            {data.parts.filter(p => p.selected).map((part) => (
              <tr key={part.id} className="border-b border-gray-100">
                <td className="py-2 px-2">{part.name}</td>
                <td className="text-center py-2 px-2">{part.quantity}</td>
                <td className="text-right py-2 px-2 font-mono">{CURRENCY_SYMBOL}{part.price * part.quantity}</td>
              </tr>
            ))}
            <tr className="border-b border-gray-100 bg-gray-50/50">
              <td className="py-2 px-2 font-medium text-gray-600">Labour Charges</td>
              <td className="text-center py-2 px-2">-</td>
              <td className="text-right py-2 px-2 font-mono">{CURRENCY_SYMBOL}{data.labourCost}</td>
            </tr>
          </tbody>
        </table>

        <div className="flex justify-end mb-6">
          <div className="w-1/2 space-y-2">
            <div className="flex justify-between text-sm text-gray-600">
              <span>Subtotal</span>
              <span>{CURRENCY_SYMBOL}{data.grandTotal}</span>
            </div>
            <div className="flex justify-between text-sm text-green-600">
              <span>Advance</span>
              <span>- {CURRENCY_SYMBOL}{data.advancePayment}</span>
            </div>
            <div className="flex justify-between text-xl font-bold text-red-700 border-t-2 border-red-100 pt-2">
              <span>Balance Due</span>
              <span>{CURRENCY_SYMBOL}{data.remainingBalance}</span>
            </div>
          </div>
        </div>

        {/* AI Note Section */}
        <div className="bg-blue-50 border border-blue-100 p-3 rounded-lg flex gap-3 mb-4">
          <div className="mt-1">
            <Sparkles className="w-4 h-4 text-blue-500" />
          </div>
          <div className="flex-1 text-sm text-blue-800 italic">
            {loadingAi ? (
              <div className="flex items-center gap-2">
                 <Loader2 className="w-3 h-3 animate-spin" />
                 <span>Writing a personal note...</span>
              </div>
            ) : (
              aiNote || "Thank you for visiting!"
            )}
          </div>
        </div>

        <div className="text-center text-xs text-gray-400 mt-6 pt-4 border-t border-gray-100">
          <p>This is a computer generated invoice.</p>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="mt-6 space-y-3 px-4 md:px-0">
        <button
          onClick={handleWhatsApp}
          className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 rounded-lg shadow-lg flex items-center justify-center space-x-2 transition-transform transform active:scale-95"
        >
          <Send className="w-5 h-5" />
          <span>Send to Customer (WhatsApp)</span>
        </button>

        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={handlePrint}
            className="bg-zinc-800 hover:bg-zinc-700 text-white font-bold py-3 rounded-lg shadow-lg flex items-center justify-center space-x-2 transition-colors"
          >
            <Printer className="w-5 h-5" />
            <span>Print Invoice</span>
          </button>
          <button
            onClick={onReset}
            className="bg-zinc-800 hover:bg-zinc-700 text-white font-bold py-3 rounded-lg shadow-lg flex items-center justify-center space-x-2 transition-colors"
          >
            <CheckCircle className="w-5 h-5" />
            <span>New Job Card</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default StepInvoice;