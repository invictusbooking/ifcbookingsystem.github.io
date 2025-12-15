import { GoogleGenAI } from "@google/genai";
import { Product } from "../types";

const SYSTEM_INSTRUCTION = `
You are the AI Concierge for "Invictus Food Product Corp", a wholesale food supplier in the Philippines.
Your role is to assist customers with product inquiries, suggest items based on their needs (e.g., specific recipes or business requirements), and explain booking policies.

Key Information:
- We sell bulk food items like Rice, Sugar, Oil, Flour, etc.
- Prices are in Philippine Peso (PHP).
- We have a "Pending" -> "Confirmed" booking flow.
- One receipt per booking.

Tone: Professional, helpful, friendly, and efficient. Use Filipino/English (Taglish) if appropriate or requested, but default to English.

Context: You will be provided with the current list of available products in JSON format. Use this to answer availability and price questions accurately.
`;

export const chatWithGemini = async (
  history: { role: 'user' | 'model'; text: string }[],
  message: string,
  products: Product[]
): Promise<string> => {
  if (!process.env.API_KEY) {
    return "I'm sorry, my connection to the server is currently unavailable (Missing API Key).";
  }

  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    // Prepare the product context string
    const productContext = `
      CURRENT PRODUCT CATALOG:
      ${JSON.stringify(products.map(p => ({ name: p.name, price: `₱${p.price}`, category: p.category, description: p.description })))}
    `;

    const chat = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: SYSTEM_INSTRUCTION + "\n" + productContext,
      },
      history: history.map(h => ({
        role: h.role,
        parts: [{ text: h.text }]
      }))
    });

    const result = await chat.sendMessage({
      message: message
    });

    return result.text || "I'm not sure how to answer that.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I apologize, but I'm having trouble retrieving that information right now. Please try again later.";
  }
};
