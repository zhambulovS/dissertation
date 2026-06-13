import { createClient } from "@supabase/supabase-js";
import dotenv from "dotenv";

dotenv.config();

const supabaseUrl = process.env.SUPABASE_URL || "";
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || "";
const supabase = createClient(supabaseUrl, supabaseServiceKey);

async function removeDuplicates() {
  console.log("Fetching users...");
  const { data: users, error } = await supabase
    .from('users')
    .select('id, full_name, username')
    .order('id', { ascending: true }); // Keep the oldest user if duplicated

  if (error || !users) {
    console.error("Error fetching users:", error);
    return;
  }

  const seenNames = new Set<string>();
  const usersToDelete: number[] = [];

  for (const user of users) {
    // Only process random users or users with full names
    if (!user.full_name) continue;

    if (seenNames.has(user.full_name)) {
      usersToDelete.push(user.id);
      console.log(`Found duplicate: ${user.full_name} (ID: ${user.id}, Username: ${user.username})`);
    } else {
      seenNames.add(user.full_name);
    }
  }

  console.log(`\nTotal duplicate users to delete: ${usersToDelete.length}`);

  if (usersToDelete.length > 0) {
    // Supabase has restrictions on batch deleting large amounts or foreign key constraints. 
    // Since there are no CASCADE constraints in the schema, we must delete child records manually.
    console.log("Deleting related submissions...");
    await supabase.from('submissions').delete().in('user_id', usersToDelete);
    
    console.log("Deleting related student models...");
    await supabase.from('student_models').delete().in('user_id', usersToDelete);
    
    console.log("Deleting related achievements...");
    await supabase.from('user_achievements').delete().in('user_id', usersToDelete);
    
    console.log("Deleting related recommendations...");
    await supabase.from('recommendations').delete().in('user_id', usersToDelete);

    console.log("Deleting duplicate users...");
    const { error: deleteError } = await supabase.from('users').delete().in('id', usersToDelete);
    if (deleteError) {
      console.error("Error deleting users:", deleteError);
    } else {
      console.log(`Successfully deleted ${usersToDelete.length} duplicate users.`);
    }
  } else {
    console.log("No duplicate users found.");
  }

  console.log("Done.");
}

removeDuplicates();
