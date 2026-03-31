import { createClient } from "@supabase/supabase-js";
import dotenv from "dotenv";

dotenv.config();

const supabaseUrl = process.env.SUPABASE_URL || "";
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || "";
const supabase = createClient(supabaseUrl, supabaseServiceKey);

const problems = [
  {
    title: "A+B Problem",
    description: "Calculate the sum of two integers A and B.",
    topic: "Basics",
    difficulty: "Easy",
    time_limit: 1.0,
    memory_limit: 256,
    input_format: "Two integers A and B separated by a space.",
    output_format: "A single integer representing the sum.",
    sample_input: "5 7",
    sample_output: "12"
  },
  {
    title: "Maximum Subarray Sum",
    description: "Given an array of N integers, find the maximum sum of a contiguous subarray.",
    topic: "Dynamic Programming",
    difficulty: "Medium",
    time_limit: 1.0,
    memory_limit: 256,
    input_format: "First line contains N. Second line contains N integers.",
    output_format: "Maximum sum.",
    sample_input: "8\n-1 2 4 -3 5 2 -5 2",
    sample_output: "10"
  },
  {
    title: "Shortest Path in Graph",
    description: "Find the shortest path between node 1 and node N in a weighted graph.",
    topic: "Graphs",
    difficulty: "Hard",
    time_limit: 2.0,
    memory_limit: 512,
    input_format: "N and M (nodes and edges). M lines with u, v, w.",
    output_format: "Shortest distance.",
    sample_input: "3 3\n1 2 5\n2 3 10\n1 3 20",
    sample_output: "15"
  }
];

async function seed() {
  console.log("Starting seed...");
  
  for (const p of problems) {
    const { data: problem, error: pError } = await supabase
      .from('problems')
      .insert([p])
      .select()
      .single();
    
    if (pError) {
      console.error("Error inserting problem:", pError);
      continue;
    }

    const { error: tError } = await supabase
      .from('test_cases')
      .insert([{
        problem_id: problem.id,
        input: p.sample_input,
        expected_output: p.sample_output,
        is_sample: true
      }]);
    
    if (tError) console.error("Error inserting test case:", tError);
  }

  console.log("Seed data inserted successfully.");
}

seed();
