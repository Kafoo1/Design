import { GoogleGenAI, GenerateContentResponse, Chat } from "@google/genai";
import { Message, Role } from "../types";

// Helper to convert our Message type to Gemini's expected format if needed.

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const createChatSession = () => {
  return ai.chats.create({
    model: 'gemini-2.5-flash',
    config: {
      temperature: 0.7,
      systemInstruction: "You are Claude, a helpful, harmless, and honest AI assistant. You answer questions with clarity, depth, and a touch of literary flair. You use Serif fonts for your output conceptually (though the UI handles that). You are concise when needed but comprehensive when asked. Structure your answers with Markdown.",
    },
  });
};

export const sendMessageStream = async (
  chat: Chat, 
  message: string, 
  attachments?: { mimeType: string; data: string }[]
) => {
  let content: any = message;
  
  // If we have attachments, we must pass an array of parts [Part, Part, ...]
  // The SDK accepts { message: string | Part[] }
  if (attachments && attachments.length > 0) {
    content = [
      ...attachments.map(att => ({
        inlineData: {
          mimeType: att.mimeType,
          data: att.data
        }
      })),
      { text: message }
    ];
  }

  const responseStream = await chat.sendMessageStream({ 
    message: content 
  });

  return responseStream;
};

export const generateTitle = async (firstMessage: string): Promise<string> => {
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: `Generate a very short, concise title (max 5 words) for a chat that starts with: "${firstMessage}". Return ONLY the title text.`,
        });
        return response.text?.trim() || "New Chat";
    } catch (e) {
        return "New Chat";
    }
}