
import { GoogleGenAI, Type } from "@google/genai";
import { ZodiacSign, HoroscopeData } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const fetchHoroscope = async (sign: ZodiacSign): Promise<HoroscopeData> => {
  const date = new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
  
  const prompt = `You are a world-class astrologer and cosmic guide. 
  Generate a deeply insightful daily horoscope for the zodiac sign ${sign} for today, ${date}. 
  Provide specific, poetic, and encouraging advice. 
  The planetary insight should mention a specific planet or celestial body currently affecting the sign.`;

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          summary: { type: Type.STRING, description: "A general summary of the day's energy." },
          love: { type: Type.STRING, description: "Guidance regarding relationships and self-love." },
          career: { type: Type.STRING, description: "Advice for work, finance, and productivity." },
          mood: { type: Type.STRING, description: "A one or two-word mood for the day." },
          luckyNumber: { type: Type.NUMBER, description: "A lucky number between 1 and 100." },
          luckyColor: { type: Type.STRING, description: "A color that brings luck today." },
          planetaryInsight: { type: Type.STRING, description: "Celestial or planetary movement impact." }
        },
        required: ["summary", "love", "career", "mood", "luckyNumber", "luckyColor", "planetaryInsight"]
      }
    }
  });

  try {
    const data = JSON.parse(response.text || '{}');
    return data as HoroscopeData;
  } catch (error) {
    console.error("Failed to parse horoscope JSON:", error);
    throw new Error("The stars are cloudy. Please try again.");
  }
};
