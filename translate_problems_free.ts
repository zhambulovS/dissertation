import { createClient } from '@supabase/supabase-js';
import fs from 'fs';
import dotenv from 'dotenv';
import { problemTranslations } from './src/data/problemTranslations';

dotenv.config();

const supabase = createClient(process.env.SUPABASE_URL!, process.env.SUPABASE_ANON_KEY!);

async function translateText(text: string, targetLang: string): Promise<string> {
  if (!text) return text;
  try {
    const res = await fetch(`https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=${targetLang}&dt=t&q=${encodeURIComponent(text)}`);
    const data = await res.json();
    return data[0].map((item: any) => item[0]).join('');
  } catch (e) {
    console.error('Translation error:', e);
    return text;
  }
}

async function main() {
  const { data: problems } = await supabase.from('problems').select('*').neq('topic', 'NEWS_UPDATE');
  
  const newTranslations: any = { ...problemTranslations };
  let added = 0;

  for (const p of problems || []) {
    if (!newTranslations[p.title]) {
      console.log(`Translating: ${p.title}`);
      
      const ruTitle = await translateText(p.title, 'ru');
      const ruDesc = await translateText(p.description, 'ru');
      const ruInput = await translateText(p.input_format, 'ru');
      const ruOutput = await translateText(p.output_format, 'ru');

      const kkTitle = await translateText(p.title, 'kk');
      const kkDesc = await translateText(p.description, 'kk');
      const kkInput = await translateText(p.input_format, 'kk');
      const kkOutput = await translateText(p.output_format, 'kk');

      newTranslations[p.title] = {
        ru: {
          title: ruTitle,
          description: ruDesc,
          input_format: ruInput,
          output_format: ruOutput
        },
        kk: {
          title: kkTitle,
          description: kkDesc,
          input_format: kkInput,
          output_format: kkOutput
        }
      };
      
      added++;
      console.log(`Successfully translated: ${p.title}`);
      
      // Save after each translation
      const fileContent = `export const problemTranslations: Record<string, Record<string, any>> = ${JSON.stringify(newTranslations, null, 2)};\n`;
      fs.writeFileSync('./src/data/problemTranslations.ts', fileContent);
      
      // Sleep to avoid rate limiting
      await new Promise(resolve => setTimeout(resolve, 500));
    }
  }

  console.log(`Finished. Added ${added} new translations.`);
}

main();
