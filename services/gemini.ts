
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getReadingSummary = async (dayInfo: { 
  day: number; 
  oldTestament: string; 
  psalms: string; 
  newTestament: string; 
}) => {
  const prompt = `
    Resuma a leitura bíblica do dia ${dayInfo.day} de forma inspiradora e concisa.
    As leituras são:
    - Antigo Testamento: ${dayInfo.oldTestament}
    - Salmos: ${dayInfo.psalms}
    - Novo Testamento: ${dayInfo.newTestament}

    Forneça um parágrafo de resumo geral e uma "Mensagem Chave" de uma frase.
    Responda em Português.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        temperature: 0.7,
        topP: 0.9,
      }
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Não foi possível gerar um resumo no momento. Tente novamente mais tarde.";
  }
};
