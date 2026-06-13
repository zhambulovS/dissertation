import { createClient } from '@supabase/supabase-js';
import fs from 'fs';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';
import { problemTranslations } from './src/data/problemTranslations';

dotenv.config();

const supabase = createClient(process.env.SUPABASE_URL!, process.env.SUPABASE_ANON_KEY!);
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

async function main() {
  const { data: problems } = await supabase.from('problems').select('*').neq('topic', 'NEWS_UPDATE');
  
  const newTranslations: any = { ...problemTranslations };
  let added = 0;

  for (const p of problems || []) {
    if (!newTranslations[p.title]) {
      console.log(`Translating: ${p.title}`);
      
      const prompt = `
Translate the following competitive programming problem into Russian and Kazakh.
Return ONLY a valid JSON object with the following structure:
{
  "ru": {
    "title": "...",
    "description": "...",
    "input_format": "...",
    "output_format": "..."
  },
  "kk": {
    "title": "...",
    "description": "...",
    "input_format": "...",
    "output_format": "..."
  }
}

Original Problem:
Title: ${p.title}
Description: ${p.description}
Input Format: ${p.input_format}
Output Format: ${p.output_format}
`;

      try {
        const response = await ai.models.generateContent({
          model: 'gemini-2.5-flash',
          contents: prompt,
          config: {
            responseMimeType: "application/json",
          }
        });
        
        const text = response.text;
        if (text) {
          const parsed = JSON.parse(text);
          newTranslations[p.title] = parsed;
          added++;
          console.log(`Successfully translated: ${p.title}`);
        }
      } catch (e) {
        console.error(`Failed to translate ${p.title}:`, e);
      }
    }
  }

  if (added > 0) {
    const fileContent = `export const problemTranslations: Record<string, Record<string, any>> = ${JSON.stringify(newTranslations, null, 2)};\n`;
    fs.writeFileSync('./src/data/problemTranslations.ts', fileContent);
    console.log(`Updated problemTranslations.ts with ${added} new translations.`);
  } else {
    console.log('No new translations needed.');
  }
}

main();
