import { createClient } from "@supabase/supabase-js";
import "dotenv/config";

const supabaseUrl = process.env.SUPABASE_URL || "";
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || "";
const supabase = createClient(supabaseUrl, supabaseServiceKey);

async function seedAprilNews() {
  const content = `Сәуір айындағы жаңартулар:

1. Жүйенің тұрақтылығы жақсартылды және қателер түзетілді.
2. Жаңа тапсырмалар қосылды (бүйірлік мәзірден жаңа тақырыптарды көруге болады).
3. Бейімделген оқыту траекториясы (AIMentor) интерфейсіндегі қателіктер жөнделіп, диагностика процесі нақтырақ болды.
4. Олимпиадалық бағдарламалауға арналған жаңа турнирлер кестесі дайындалуда.

Пайдаланушылардың ұсыныстары негізінде платформа әрі қарай дамитын болады! Барлықтарыңызға сәттілік тілейміз.`;

  const meta = {
    createdAt: new Date('2026-04-30T10:00:00Z').toISOString(),
    reactions: { '👍': 0, '❤️': 0, '🔥': 0 }
  };

  const { data, error } = await supabase.from('problems').insert([{
    title: 'Сәуір айындағы маңызды жаңартулар',
    description: content,
    topic: 'NEWS_UPDATE',
    difficulty: 'Easy',
    time_limit: 1,
    memory_limit: 256,
    input_format: 'N/A',
    output_format: 'N/A',
    sample_input: JSON.stringify(meta),
    sample_output: 'N/A',
    created_by: null // we can leave it null or 1
  }]);

  if (error) {
    console.error("Error inserting news:", error);
  } else {
    console.log("April news seeded successfully.");
  }
}

seedAprilNews();
