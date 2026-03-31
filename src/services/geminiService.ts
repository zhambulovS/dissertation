import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function generateProblemDescription(topic: string, difficulty: string) {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Generate a competitive programming problem description for the topic "${topic}" with difficulty "${difficulty}". 
    Include:
    1. Title
    2. Problem Statement
    3. Input Format
    4. Output Format
    5. Sample Input
    6. Sample Output
    7. Constraints
    Return as JSON.`,
    config: {
      responseMimeType: "application/json"
    }
  });
  return JSON.parse(response.text || "{}");
}
