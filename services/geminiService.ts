import { GoogleGenAI } from "@google/genai";
import { BillingDetails } from '../types';

const getClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    console.warn("API_KEY not found in environment variables");
    return null;
  }
  return new GoogleGenAI({ apiKey });
};

export const generateInvoiceNote = async (billing: BillingDetails): Promise<string> => {
  const ai = getClient();
  if (!ai) return "Thank you for choosing Madhan Mac Bike Service! Ride safely.";

  const partsList = billing.parts
    .filter(p => p.selected)
    .map(p => `${p.name} (x${p.quantity})`)
    .join(', ');

  const prompt = `
    You are an assistant for a bike service center named "Madhan Mac Bike Service".
    Generate a very short, friendly, and professional WhatsApp message note (max 2 sentences).
    
    Context:
    - Customer: ${billing.customer.name}
    - Vehicle: ${billing.customer.vehicleName}
    - Work Done: Replaced ${partsList}
    - Total Bill: ₹${billing.grandTotal}
    
    The message should thank the customer and include one quick safety tip relevant to the parts changed (e.g., if brakes changed, mention breaking in; if oil changed, mention smoothness).
    Do not use hashtags.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    return response.text.trim();
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Thank you for visiting Madhan Mac Bike Service! We appreciate your business.";
  }
};