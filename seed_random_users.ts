import { createClient } from "@supabase/supabase-js";
import dotenv from "dotenv";

dotenv.config();

const supabaseUrl = process.env.SUPABASE_URL || "";
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || "";
const supabase = createClient(supabaseUrl, supabaseServiceKey);

const firstNames = ["Sultanbek", "Ali", "Zhan", "Aruzhan", "Amina", "Nursultan", "Bauyrzhan", "Dinara", "Kuanysh", "Alisher", "Madina", "Bekzat", "Aisulu", "Serik", "Aibek", "Arman", "Zarina", "Kamila", "Ruslan", "Timur"];
const lastNames = ["Zhakupov", "Kim", "Ospanov", "Kusainov", "Nurgaliyev", "Tolegenov", "Smailov", "Bolatov", "Urazakov", "Serikov", "Iskakov", "Yermekov", "Akhmetov", "Sarsenov", "Sadykov"];

function getRandomName() {
  const first = firstNames[Math.floor(Math.random() * firstNames.length)];
  const last = lastNames[Math.floor(Math.random() * lastNames.length)];
  return `${first} ${last}`;
}

async function run() {
  console.log("Fetching problems...");
  const { data: problems } = await supabase.from('problems').select('id, topic, difficulty');
  if (!problems || problems.length === 0) {
    console.error("No problems found.");
    return;
  }
  const problemIds = problems.map(p => p.id);
  const topics = [...new Set(problems.map(p => p.topic))];

  console.log("Generating 50 random users...");

  for (let i = 0; i < 50; i++) {
    const fullName = getRandomName();
    const username = `user_${i}_${Math.random().toString(36).substring(7)}`;
    const email = `${username}@example.com`;

    const { data: user, error: userError } = await supabase.from("users").insert({
      username,
      password: "password123",
      full_name: fullName,
      email,
      role: "student",
      grade: Math.floor(Math.random() * 4) + 8, // 8-11
    }).select().single();

    if (userError) {
      console.error("Error creating user:", userError);
      continue;
    }

    const userId = user.id;

    // Submissions
    const numSubmissions = Math.floor(Math.random() * 20) + 5; // 5 to 24 submissions
    const submissions = [];
    const solvedSet = new Set();
    const topicSolveCount: Record<string, number> = {};
    const topicAttemptCount: Record<string, number> = {};

    for (let j = 0; j < numSubmissions; j++) {
      const problem = problems[Math.floor(Math.random() * problems.length)];
      const isAccepted = Math.random() > 0.3; // 70% chance of success
      
      const created_at = new Date();
      created_at.setDate(created_at.getDate() - Math.floor(Math.random() * 30)); // past 30 days

      submissions.push({
        user_id: userId,
        problem_id: problem.id,
        code: "// random code",
        language_id: 54, // C++
        status: isAccepted ? "Accepted" : "Wrong Answer",
        execution_time: Math.random() * 2,
        memory_usage: Math.floor(Math.random() * 10 + 5),
        created_at: created_at.toISOString()
      });

      if (!topicAttemptCount[problem.topic]) topicAttemptCount[problem.topic] = 0;
      topicAttemptCount[problem.topic]++;

      if (isAccepted && !solvedSet.has(problem.id)) {
        solvedSet.add(problem.id);
        if (!topicSolveCount[problem.topic]) topicSolveCount[problem.topic] = 0;
        topicSolveCount[problem.topic]++;
      }
    }

    const { error: subError } = await supabase.from("submissions").insert(submissions);
    if (subError) console.error("Error inserting submissions:", subError);

    // Student models
    const models = topics.map(t => {
      const solved = topicSolveCount[t] || 0;
      const attempts = topicAttemptCount[t] || 0;
      const mastery = attempts === 0 ? 0 : Math.min(1, solved / attempts + 0.1);
      return {
        user_id: userId,
        topic: t,
        mastery_coefficient: mastery,
        problems_solved: solved,
        total_attempts: attempts
      };
    }).filter(m => m.total_attempts > 0);

    if (models.length > 0) {
      const { error: modError } = await supabase.from("student_models").upsert(models, { onConflict: 'user_id,topic' });
      if (modError) console.error("Error inserting models:", modError);
    }
    
    console.log(`Created user ${i + 1}/50: ${username} with ${submissions.length} submissions.`);
  }

  console.log("Done generating statistics users.");
}

run();
