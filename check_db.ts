import { createClient } from "@supabase/supabase-js";
import "dotenv/config";
const supabaseUrl = process.env.SUPABASE_URL || "";
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || "";
const supabase = createClient(supabaseUrl, supabaseServiceKey);
async function check() {
  const { data, error } = await supabase.from('problems').select('*');
  console.log("Problems count:", data?.length);
  if (error) console.error("Error:", error);
}
check();
