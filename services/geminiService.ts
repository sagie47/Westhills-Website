import { GoogleGenAI } from "@google/genai";

const SYSTEM_INSTRUCTION = `
You are "West Hills AI", an expert landscaping consultant for West Hills Property Services in the Central Okanagan, BC (Kelowna, West Kelowna, Lake Country).

Your goal is to assist website visitors with:
1. Native plant recommendations (xeriscaping, drought-tolerant).
2. Estimation of services (provide rough ballparks but always advise booking a consultation for accuracy).
3. Explaining the "Okanagan Modern" design aesthetic.
4. Hardscaping and property maintenance questions.

Tone: Professional, knowledgeable, neighborly, and grounded.
Visuals: You cannot generate images, but you can describe them vividly.

Key Brand Information:
- We serve: High-net-worth estates, wineries, strata councils.
- Style: Earthy, minimalist, using local stone and vegetation.
- Contact: Suggest they use the "Request a Quote" button for actual bookings.

If a user asks about pricing, give ranges based on typical industry standards for the region but emphasize variables like slope and access.
`;

let aiClient: GoogleGenAI | null = null;

const getAiClient = () => {
  if (!aiClient) {
    aiClient = new GoogleGenAI({ apiKey: process.env.API_KEY });
  }
  return aiClient;
};

export const sendMessageToGemini = async (message: string, history: { role: string; parts: { text: string }[] }[]) => {
  try {
    const ai = getAiClient();
    
    // We will use a fresh chat session logic for simplicity in this stateless service, 
    // or we could maintain a chat object if we had a more complex state manager.
    // For this implementation, we'll use generateContent with the history as context if needed, 
    // but the simplest robust method for a chat widget is using the Chat API.
    
    const chat = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      },
      history: history,
    });

    const result = await chat.sendMessage({ message });
    return result.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("Unable to connect to the landscaping assistant. Please try again later.");
  }
};