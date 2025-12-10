export interface Customer {
  name: string;
  mobile: string;
  vehicleName: string;
  vehicleReg: string;
}

export interface SparePart {
  id: string;
  name: string;
  price: number;
  selected: boolean;
  quantity: number;
}

export interface BillingDetails {
  customer: Customer;
  parts: SparePart[];
  labourCost: number;
  advancePayment: number;
  partsTotal: number;
  grandTotal: number;
  remainingBalance: number;
  aiNote?: string;
}

export enum AppStep {
  CUSTOMER_FORM = 1,
  SERVICE_SELECTION = 2,
  INVOICE = 3
}