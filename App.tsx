import React, { useState, useCallback } from 'react';
import Header from './components/Header';
import BikeAnimation from './components/BikeAnimation';
import StepCustomer from './components/StepCustomer';
import StepService from './components/StepService';
import StepInvoice from './components/StepInvoice';
import { Customer, SparePart, AppStep, BillingDetails } from './types';
import { INITIAL_PARTS } from './constants';

const App: React.FC = () => {
  const [step, setStep] = useState<AppStep>(AppStep.CUSTOMER_FORM);
  
  // State: Customer
  const [customer, setCustomer] = useState<Customer>({
    name: '',
    mobile: '',
    vehicleName: '',
    vehicleReg: ''
  });

  // State: Parts & Service
  const [parts, setParts] = useState<SparePart[]>(INITIAL_PARTS);
  const [labourCost, setLabourCost] = useState<number>(0);
  const [advancePayment, setAdvancePayment] = useState<number>(0);

  // Handlers
  const handleCustomerChange = (field: keyof Customer, value: string) => {
    setCustomer(prev => ({ ...prev, [field]: value }));
  };

  const handlePartToggle = (id: string) => {
    setParts(prev => prev.map(p => 
      p.id === id ? { ...p, selected: !p.selected } : p
    ));
  };

  const handlePartQtyChange = (id: string, newQty: number) => {
    setParts(prev => prev.map(p => 
      p.id === id ? { ...p, quantity: newQty } : p
    ));
  };

  const calculateBilling = useCallback((): BillingDetails => {
    const partsTotal = parts.reduce((acc, part) => 
      part.selected ? acc + (part.price * part.quantity) : acc, 0
    );
    const grandTotal = partsTotal + labourCost;
    
    return {
      customer,
      parts,
      labourCost,
      advancePayment,
      partsTotal,
      grandTotal,
      remainingBalance: grandTotal - advancePayment
    };
  }, [customer, parts, labourCost, advancePayment]);

  const handleReset = () => {
    setStep(AppStep.CUSTOMER_FORM);
    setCustomer({ name: '', mobile: '', vehicleName: '', vehicleReg: '' });
    setParts(INITIAL_PARTS);
    setLabourCost(0);
    setAdvancePayment(0);
  };

  return (
    <div className="min-h-screen bg-black text-zinc-100 flex flex-col font-sans">
      <Header />
      
      {/* Visual Header Animation */}
      <BikeAnimation />

      <main className="flex-1 w-full max-w-lg mx-auto p-4 pb-20">
        {step === AppStep.CUSTOMER_FORM && (
          <StepCustomer 
            customer={customer} 
            onChange={handleCustomerChange}
            onNext={() => setStep(AppStep.SERVICE_SELECTION)}
          />
        )}

        {step === AppStep.SERVICE_SELECTION && (
          <StepService 
            customer={customer}
            parts={parts}
            labourCost={labourCost}
            advancePayment={advancePayment}
            onPartToggle={handlePartToggle}
            onPartQtyChange={handlePartQtyChange}
            onLabourChange={setLabourCost}
            onAdvanceChange={setAdvancePayment}
            onNext={() => setStep(AppStep.INVOICE)}
          />
        )}

        {step === AppStep.INVOICE && (
          <StepInvoice 
            data={calculateBilling()} 
            onReset={handleReset}
          />
        )}
      </main>

      {/* Footer / Copyright */}
      <footer className="text-center py-4 text-xs text-zinc-600 bg-zinc-950 border-t border-zinc-900">
        &copy; {new Date().getFullYear()} Madhan Mac Bike Service. All rights reserved.
      </footer>
    </div>
  );
};

export default App;