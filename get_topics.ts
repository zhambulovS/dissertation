import { createClient } from '@supabase/supabase-js';
import fs from 'fs';
import dotenv from 'dotenv';
dotenv.config();

const supabase = createClient(process.env.SUPABASE_URL!, process.env.SUPABASE_ANON_KEY!);

async function main() {
  const { data } = await supabase.from('problems').select('topic');
  const topics = [...new Set(data?.map(p => p.topic))];
  console.log(topics);
}

main();
