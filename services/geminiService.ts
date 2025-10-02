
import { GoogleGenAI } from "@google/genai";
import { CustomGpt } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable is not set.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function generateContent(gpt: CustomGpt, userPrompt: string, grade: number): Promise<string> {
  try {
    const fullPrompt = `For a grade ${grade} student, please respond to the following request: "${userPrompt}"`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: fullPrompt,
      config: {
        systemInstruction: gpt.systemInstruction,
        temperature: 0.7,
        topP: 1.0,
      },
    });
    
    return response.text;
  } catch (error) {
    console.error("Error generating content from Gemini API:", error);
    if (error instanceof Error) {
        return `Failed to get response from AI. Details: ${error.message}`;
    }
    return "An unexpected error occurred while contacting the AI."
  }
}
