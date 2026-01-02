import { GoogleGenAI } from "@google/genai";
import { OperationType } from '../types';

export const getGeminiFeedback = async (
  score: number,
  total: number,
  operation: OperationType,
  number: number
): Promise<string> => {
  if (!process.env.API_KEY) {
    return "Syabas! Teruskan usaha anda!";
  }

  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const opName = operation === OperationType.ADDITION ? "Tambah" : "Tolak";
    
    const prompt = `
      Anda seorang guru matematik sekolah rendah yang ceria dan penyayang.
      Seorang murid baru sahaja menamatkan kuiz Sifir ${opName} nombor ${number}.
      Markah mereka ialah ${score} daripada ${total}.
      
      Berikan satu komen pendek (maksimum 20 patah perkataan) dalam Bahasa Melayu untuk memberi semangat atau mengucapkan tahniah.
      Gunakan bahasa yang mudah difahami kanak-kanak dan sertakan emoji yang sesuai.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });

    return response.text?.trim() || "Tahniah! Anda hebat!";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Syabas! Teruskan usaha anda untuk menjadi lebih hebat!";
  }
};