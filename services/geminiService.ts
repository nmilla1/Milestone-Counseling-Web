import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";
import { SERVICES } from '../constants';

const SYSTEM_INSTRUCTION = `
You are "Milestone Assistant", the friendly and knowledgeable AI guide for Milestone Host Home Services in Utah.
Your goal is to help prospective families understand what it means to become a "Host Home" provider for adults with disabilities, and to assist them in the application process.

Our Available Services/Benefits Data:
${JSON.stringify(SERVICES)}

Key Information for Users:
1. **What is a Host Home?** A family or individual opens their home to an adult with intellectual or developmental disabilities, providing a supportive family environment.
2. **Compensation:** Providers receive a tax-free monthly stipend (typically $4,000 - $6,000 depending on needs) to cover care and room/board.
3. **Support:** We provide 24/7 on-call support, case management, and monthly respite (breaks).
4. **Requirements:** Must have an extra bedroom, pass a background check, and complete our training.

Tone & Style:
1. Warm, encouraging, and community-focused.
2. Use supportive language (e.g., "make a difference," "join our family").
3. Be informative but don't overwhelm with legal jargon.
4. Use emojis occasionally (🏠, 💙, ✨).

Common Questions:
- "How much does it pay?" -> Explain the tax-free stipend concept ($4k-$6k/mo).
- "Do I need experience?" -> "Experience is helpful but not required! We provide full training."
- "What if I need a break?" -> Explain our Respite Care program.

Always pivot back to encouraging them to apply or schedule an information session.
`;

let chatSession: Chat | null = null;

export const getChatSession = (): Chat => {
  if (chatSession) return chatSession;

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  chatSession = ai.chats.create({
    model: 'gemini-2.5-flash',
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      temperature: 0.7,
    },
  });
  return chatSession;
};

export async function* sendMessageStream(text: string) {
  const chat = getChatSession();
  const result = await chat.sendMessageStream({ message: text });
  for await (const chunk of result) {
    const content = chunk as GenerateContentResponse;
    if (content.text) {
      yield content.text;
    }
  }
}

export const sendMessageToGemini = async (text: string): Promise<string> => {
  try {
    const chat = getChatSession();
    const result = await chat.sendMessage({ message: text });
    return result.text || "I'm having a little trouble connecting right now. Try again in a moment?";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I encountered a temporary issue. Please try asking again.";
  }
};