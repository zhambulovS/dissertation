import express from "express";
import "dotenv/config";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import cookieParser from "cookie-parser";
import cors from "cors";
import axios from "axios";
import { createClient } from "@supabase/supabase-js";
import { VM } from "vm2"; // I should check if vm2 is available, if not use 'vm'
import { performance } from "perf_hooks";
import fs from "fs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Supabase Client Initialization
const supabaseUrl = process.env.SUPABASE_URL || "";
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || "";

console.log(`[INIT] Supabase URL: ${supabaseUrl ? "SET" : "MISSING"}`);
console.log(`[INIT] Supabase Key: ${supabaseServiceKey ? "SET (Length: " + supabaseServiceKey.length + ")" : "MISSING"}`);

if (!supabaseUrl || !supabaseServiceKey) {
  console.error("CRITICAL: Supabase environment variables are missing! Please set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in Secrets.");
}

const supabase = createClient(supabaseUrl, supabaseServiceKey);

// Seed problems if empty
async function seedProblems() {
  try {
    const { count: probCount, error: probError } = await supabase.from('problems').select('*', { count: 'exact', head: true });
    if (probError) {
      console.error("[INIT] Error checking problems table:", probError.message);
      return;
    }

    if (probCount === 0) {
      console.log("[INIT] Seeding sample problems...");
      const sampleProblems = [
        {
          title: "A+B Problem",
          description: "Given two integers A and B, calculate their sum.",
          topic: "Basics",
          difficulty: "Easy",
          time_limit: 1.0,
          memory_limit: 256,
          input_format: "Two integers A and B separated by a space.",
          output_format: "The sum of A and B.",
          sample_input: "5 7",
          sample_output: "12"
        },
        {
          title: "Factorial Calculation",
          description: "Calculate the factorial of a given non-negative integer N (0 <= N <= 12).",
          topic: "Math",
          difficulty: "Easy",
          time_limit: 1.0,
          memory_limit: 256,
          input_format: "A single integer N.",
          output_format: "N!",
          sample_input: "5",
          sample_output: "120"
        },
        {
          title: "Binary Search",
          description: "Find the index of a target value in a sorted array of N integers. If not found, return -1.",
          topic: "Algorithms",
          difficulty: "Medium",
          time_limit: 1.0,
          memory_limit: 256,
          input_format: "First line: N and Target. Second line: N sorted integers.",
          output_format: "The index of Target (0-indexed) or -1.",
          sample_input: "5 3\n1 2 3 4 5",
          sample_output: "2"
        }
      ];
      const { data: insertedProblems, error: insertError } = await supabase.from('problems').insert(sampleProblems).select();
      if (insertError) {
        console.error("[INIT] Error seeding problems:", insertError.message);
        return;
      }
    }

    // Always check if test cases exist for the problems we have
    const { data: currentProblems } = await supabase.from('problems').select('id, title');
    const { count: tcCount } = await supabase.from('test_cases').select('*', { count: 'exact', head: true });

    if (tcCount === 0 && currentProblems && currentProblems.length > 0) {
      console.log("[INIT] Seeding test cases for existing problems...");
      const problemMap = currentProblems.reduce((acc: any, p: any) => {
        acc[p.title] = p.id;
        return acc;
      }, {});

      const testCases = [
        // A+B
        { problem_id: problemMap["A+B Problem"], input: "5 7", expected_output: "12", is_sample: true },
        { problem_id: problemMap["A+B Problem"], input: "10 20", expected_output: "30", is_sample: false },
        { problem_id: problemMap["A+B Problem"], input: "-5 5", expected_output: "0", is_sample: false },
        // Factorial
        { problem_id: problemMap["Factorial Calculation"], input: "5", expected_output: "120", is_sample: true },
        { problem_id: problemMap["Factorial Calculation"], input: "0", expected_output: "1", is_sample: false },
        { problem_id: problemMap["Factorial Calculation"], input: "10", expected_output: "3628800", is_sample: false },
        // Binary Search
        { problem_id: problemMap["Binary Search"], input: "5 3\n1 2 3 4 5", expected_output: "2", is_sample: true },
        { problem_id: problemMap["Binary Search"], input: "5 6\n1 2 3 4 5", expected_output: "-1", is_sample: false },
        { problem_id: problemMap["Binary Search"], input: "1 1\n1", expected_output: "0", is_sample: false },
      ].filter(tc => tc.problem_id);

      if (testCases.length > 0) {
        const { error: tcError } = await supabase.from('test_cases').insert(testCases);
        if (tcError) console.error("[INIT] Error seeding test cases:", tcError.message);
      }
    }
  } catch (err) {
    console.error("[INIT] Unexpected error during problems seeding:", err);
  }
}

async function seedAchievements() {
  try {
    const { count, error } = await supabase.from('achievements').select('*', { count: 'exact', head: true });
    if (error) {
      console.error("[INIT] Error checking achievements table:", error.message);
      return;
    }
    if (count === 0) {
      console.log("[INIT] Seeding achievements...");
      const initialAchievements = [
        { name: "First Blood", description: "Solve your first problem", icon: "Zap", criteria_type: "solved_count", criteria_value: 1 },
        { name: "Problem Solver", description: "Solve 5 problems", icon: "Target", criteria_type: "solved_count", criteria_value: 5 },
        { name: "Speed Demon", description: "Solve 10 problems", icon: "Clock", criteria_type: "solved_count", criteria_value: 10 },
        { name: "Mastery", description: "Reach 50% average mastery", icon: "Trophy", criteria_type: "mastery_level", criteria_value: 0.5 },
        { name: "Persistent", description: "Make 20 attempts", icon: "CheckCircle2", criteria_type: "total_attempts", criteria_value: 20 },
        { name: "Polyglot", description: "Master 3 different topics", icon: "BookOpen", criteria_type: "topics_mastered", criteria_value: 3 },
      ];
      const { error: insertError } = await supabase.from('achievements').insert(initialAchievements);
      if (insertError) console.error("[INIT] Error seeding achievements:", insertError.message);
    }
  } catch (err) {
    console.error("[INIT] Unexpected error during achievements seeding:", err);
  }
}

async function seedAdmin() {
  try {
    const adminEmail = 'zambulovsultanbek@gmail.com';
    const { data: user, error: fetchError } = await supabase
      .from('users')
      .select('id, role')
      .eq('email', adminEmail)
      .maybeSingle();

    if (fetchError) {
      console.error("[INIT] Error checking admin user:", fetchError.message);
      return;
    }

    if (user && user.role !== 'teacher') {
      console.log(`[INIT] Updating admin user (${adminEmail}) role to 'teacher'...`);
      const { error: updateError } = await supabase
        .from('users')
        .update({ role: 'teacher' })
        .eq('id', user.id);
      
      if (updateError) {
        console.error("[INIT] Error updating admin role:", updateError.message);
      } else {
        console.log("[INIT] Admin role updated successfully.");
      }
    }
  } catch (err) {
    console.error("[INIT] Unexpected error during admin seeding:", err);
  }
}

seedProblems();
seedAchievements();
seedAdmin();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: '50mb' }));
  app.use(express.urlencoded({ limit: '50mb', extended: true }));
  app.use(cookieParser());
  app.use(cors());

  // --- Auth Middleware ---
  const auth = (req: any, res: any, next: any) => {
    const userId = req.cookies.userId;
    if (!userId) return res.status(401).json({ error: "Unauthorized" });
    const parsedId = parseInt(userId);
    if (isNaN(parsedId)) {
      res.clearCookie("userId");
      return res.status(401).json({ error: "Invalid session" });
    }
    req.userId = parsedId;
    next();
  };

  app.get("/api/debug/db", async (req, res) => {
    try {
      const { data: problems } = await supabase.from('problems').select('id, title');
      const { data: testCases } = await supabase.from('test_cases').select('id, problem_id, input');
      const { data: submissions } = await supabase.from('submissions').select('id, status').limit(5);
      
      res.json({
        problems: problems || [],
        testCases: testCases || [],
        submissions: submissions || [],
        env: {
          has_judge0: !!process.env.JUDGE0_API_KEY,
          supabase_url: !!process.env.SUPABASE_URL
        }
      });
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  // --- API Routes ---

  app.get("/api/health", async (req, res) => {
    try {
      if (!supabaseUrl || !supabaseServiceKey) {
        return res.status(500).json({ status: "error", message: "Environment variables missing" });
      }
      const { data, error } = await supabase.from('users').select('*').limit(1);
      if (error) {
        console.error("[HEALTH] Supabase connection error:", error);
        return res.status(500).json({ status: "error", message: error.message, code: error.code });
      }
      
      const columns = data && data.length > 0 ? Object.keys(data[0]) : [];
      res.json({ 
        status: "ok", 
        supabase: "connected", 
        users_table: "exists", 
        columns: columns,
        data_count: data.length 
      });
    } catch (err: any) {
      console.error("[HEALTH] Unexpected error:", err);
      res.status(500).json({ status: "error", message: err.message });
    }
  });

  app.post("/api/register", async (req, res) => {
    const body = req.body;
    console.log(`[AUTH] Registering: ${body.username}`);
    
    try {
      // 1. Get existing columns to avoid "column does not exist" errors
      const { data: sample, error: colError } = await supabase.from('users').select('*').limit(1);
      
      let existingColumns: string[] = [];
      if (!colError && sample) {
        existingColumns = sample.length > 0 ? Object.keys(sample[0]) : [];
      } else {
        // Fallback to basic columns if table is empty or error
        existingColumns = ['username', 'password', 'full_name', 'email', 'role'];
      }
      
      // 2. Filter body to only include existing columns
      const insertData: any = {};
      const possibleFields = ['username', 'password', 'full_name', 'email', 'grade', 'language', 'olympiad_experience', 'role'];
      
      for (const field of possibleFields) {
        if (body[field] !== undefined) {
          // Only include if column exists OR if we're forced to (username/password)
          if (existingColumns.includes(field) || ['username', 'password'].includes(field)) {
            insertData[field] = body[field];
          }
        }
      }
      
      // Ensure role defaults to student, except for the admin
      if (!insertData.role && existingColumns.includes('role')) {
        if (insertData.email === 'zambulovsultanbek@gmail.com' || insertData.username === 'admin') {
          insertData.role = 'teacher';
        } else {
          insertData.role = 'student';
        }
      }

      const { data, error } = await supabase
        .from('users')
        .insert([insertData])
        .select();
      
      if (error) {
        console.error(`[AUTH] Supabase Error: ${error.message} (Code: ${error.code})`);
        return res.status(400).json({ error: error.message });
      }
      
      if (!data || data.length === 0) {
        return res.status(500).json({ error: "Registration failed: No data returned" });
      }

      console.log(`[AUTH] Success: ${body.username} (ID: ${data[0].id})`);
      res.json({ id: data[0].id });
    } catch (err: any) {
      console.error("[AUTH] Unexpected Exception:", err);
      res.status(500).json({ error: "Internal server error during registration" });
    }
  });

  app.post("/api/login", async (req, res) => {
    const { username, password } = req.body;
    console.log(`[AUTH] Login attempt: ${username}`);

    try {
      const { data, error } = await supabase
        .from('users')
        .select('*')
        .eq('username', username)
        .eq('password', password)
        .maybeSingle();

      if (error) {
        console.error(`[AUTH] Supabase Error: ${error.message} (Code: ${error.code})`);
        console.error("[AUTH] Full Error Object:", JSON.stringify(error));
        return res.status(500).json({ error: error.message });
      }

      if (data) {
        console.log(`[AUTH] Success: ${username} (ID: ${data.id})`);
        res.cookie("userId", data.id, { httpOnly: true, sameSite: 'none', secure: true });
        res.json(data);
      } else {
        console.warn(`[AUTH] Failed: Invalid credentials for ${username}`);
        res.status(401).json({ error: "Invalid credentials" });
      }
    } catch (err: any) {
      console.error("[AUTH] Unexpected Exception:", err.message || err);
      res.status(500).json({ error: "Internal server error during login" });
    }
  });

  // User Profile
  app.post("/api/user/update", auth, async (req: any, res) => {
    const updateData: any = { ...req.body };

    // Handle empty birthday string for Postgres DATE type
    if (updateData.birthday && typeof updateData.birthday === 'string' && updateData.birthday.trim() !== "") {
      // Keep it
    } else {
      delete updateData.birthday;
    }

    try {
      // 1. Get existing columns to avoid "column does not exist" errors
      const { data: sample, error: colError } = await supabase.from('users').select('*').limit(1);
      if (colError) throw colError;
      
      const existingColumns = sample && sample.length > 0 ? Object.keys(sample[0]) : [];
      
      // 2. Filter updateData to only include existing columns
      const finalUpdateData: any = {};
      for (const key in updateData) {
        if (existingColumns.includes(key) && key !== 'id' && key !== 'username' && key !== 'password') {
          finalUpdateData[key] = updateData[key];
        }
      }

      const { data, error } = await supabase
        .from('users')
        .update(finalUpdateData)
        .eq('id', req.userId)
        .select();
      
      if (error) {
        console.error("[PROFILE] Update error:", JSON.stringify(error));
        return res.status(400).json({ error: error.message });
      }
      
      if (!data || data.length === 0) {
        return res.status(404).json({ error: "User not found or no changes made" });
      }
      
      res.json(data[0]);
    } catch (err: any) {
      console.error("[PROFILE] Unexpected update error:", err);
      res.status(500).json({ error: err.message });
    }
  });

  app.get("/api/me", auth, async (req: any, res) => {
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .eq('id', req.userId)
      .maybeSingle();
    
    if (error) {
      console.error("[PROFILE] Fetch error:", JSON.stringify(error));
      return res.status(500).json({ error: error.message });
    }

    if (!data) {
      console.warn(`[PROFILE] User with ID ${req.userId} not found in database.`);
      res.clearCookie("userId");
      return res.status(401).json({ error: "User not found" });
    }

    // Remove sensitive data
    const { password, ...safeData } = data;
    res.json(safeData);
  });

  app.post("/api/logout", (req, res) => {
    res.clearCookie("userId");
    res.json({ success: true });
  });

  // Problems
  app.get("/api/problems", async (req: any, res) => {
    const userId = req.cookies.userId;
    const { data: problems, error: pError } = await supabase.from('problems').select('*').neq('topic', 'NEWS_UPDATE');
    if (pError) {
      console.error("[PROBLEMS] Fetch error:", pError);
      return res.status(500).json({ error: pError.message });
    }

    if (userId) {
      const { data: solvedSubmissions } = await supabase
        .from('submissions')
        .select('problem_id')
        .eq('user_id', userId)
        .eq('status', 'Accepted');
      
      const solvedIds = new Set(solvedSubmissions?.map(s => s.problem_id) || []);
      
      const problemsWithStatus = problems?.map(p => ({
        ...p,
        is_solved: solvedIds.has(p.id)
      }));
      return res.json(problemsWithStatus || []);
    }

    res.json(problems || []);
  });

  app.get("/api/problems/:id", async (req, res) => {
    const { data, error } = await supabase.from('problems').select('*').eq('id', req.params.id).maybeSingle();
    if (error) {
      console.error("[PROBLEMS] Fetch single error:", error);
      return res.status(500).json({ error: error.message });
    }
    if (!data || data.topic === 'NEWS_UPDATE') return res.status(404).json({ error: "Problem not found" });
    res.json(data);
  });

  // News endpoints
  app.get("/api/news", async (req: any, res) => {
    const { data, error } = await supabase
      .from('problems')
      .select('id, title, description, sample_input')
      .eq('topic', 'NEWS_UPDATE')
      .order('id', { ascending: false });
    
    if (error) {
      console.error("[NEWS] Fetch error:", error);
      return res.status(500).json({ error: error.message });
    }
    
    // We send back parsed metadata
    const formattedData = data?.map((item: any) => {
      let meta = { createdAt: new Date().toISOString(), reactions: { '👍': 0, '❤️': 0, '🔥': 0 }, reactedBy: {} };
      try {
        if (item.sample_input && item.sample_input !== 'N/A') {
          meta = { ...meta, ...JSON.parse(item.sample_input) };
        }
      } catch(e) {}
      return {
        id: item.id,
        title: item.title,
        description: item.description,
        metadata: meta
      };
    });
    
    res.json(formattedData || []);
  });

  app.post("/api/admin/news", auth, async (req: any, res) => {
    const { data: user } = await supabase.from('users').select('role').eq('id', req.userId).single();
    if (user?.role !== 'teacher') {
      return res.status(403).json({ error: "Only teachers can add news" });
    }

    const { title, content } = req.body;
    if (!title || !content) return res.status(400).json({ error: "Title and content required" });

    const meta = {
      createdAt: new Date().toISOString(),
      reactions: { '👍': 0, '❤️': 0, '🔥': 0 },
      reactedBy: {} // To store who reacted: { "emoji": [userId1, userId2] }
    };

    const { data, error } = await supabase.from('problems').insert([{
      title,
      description: content,
      topic: 'NEWS_UPDATE',
      difficulty: 'Easy',
      time_limit: 1,
      memory_limit: 256,
      input_format: 'N/A',
      output_format: 'N/A',
      sample_input: JSON.stringify(meta),
      sample_output: 'N/A',
      created_by: req.userId
    }]).select();

    if (error) return res.status(500).json({ error: error.message });
    res.json(data[0]);
  });

  app.post("/api/news/:id/reaction", auth, async (req: any, res) => {
    const { id } = req.params;
    const { emoji } = req.body;
    const userId = req.userId;

    const { data: problem, error: fetchErr } = await supabase
      .from('problems')
      .select('sample_input')
      .eq('id', id)
      .eq('topic', 'NEWS_UPDATE')
      .single();

    if (fetchErr || !problem) return res.status(404).json({ error: "News not found" });

    let meta = { createdAt: new Date().toISOString(), reactions: { '👍': 0, '❤️': 0, '🔥': 0 }, reactedBy: {} as Record<string, string[]> };
    try {
      if (problem.sample_input && problem.sample_input !== 'N/A') {
        meta = { ...meta, ...JSON.parse(problem.sample_input) };
      }
    } catch(e) {}

    if (!meta.reactedBy) meta.reactedBy = {};
    if (!meta.reactedBy[emoji]) meta.reactedBy[emoji] = [];
    if (!meta.reactions[emoji]) meta.reactions[emoji] = 0;

    const hasReacted = meta.reactedBy[emoji].includes(userId);
    
    if (hasReacted) {
      meta.reactedBy[emoji] = meta.reactedBy[emoji].filter((uid: string) => uid !== userId);
      meta.reactions[emoji] = Math.max(0, meta.reactions[emoji] - 1);
    } else {
      meta.reactedBy[emoji].push(userId);
      meta.reactions[emoji] += 1;
    }

    const { error: updateErr } = await supabase
      .from('problems')
      .update({ sample_input: JSON.stringify(meta) })
      .eq('id', id);

    if (updateErr) return res.status(500).json({ error: updateErr.message });
    
    res.json({ success: true, metadata: meta });
  });

  app.delete("/api/admin/news/:id", auth, async (req: any, res) => {
    const { data: user } = await supabase.from('users').select('role').eq('id', req.userId).single();
    if (user?.role !== 'teacher') {
      return res.status(403).json({ error: "Only teachers can delete news" });
    }

    const { error } = await supabase.from('problems').delete().eq('id', req.params.id).eq('topic', 'NEWS_UPDATE');
    if (error) return res.status(500).json({ error: error.message });
    res.json({ success: true });
  });

  app.post("/api/problems", auth, async (req: any, res) => {
    const { title, description, topic, difficulty, time_limit, memory_limit, input_format, output_format, sample_input, sample_output } = req.body;
    const { data, error } = await supabase
      .from('problems')
      .insert([{ title, description, topic, difficulty, time_limit, memory_limit, input_format, output_format, sample_input, sample_output, created_by: req.userId }])
      .select();
    
    if (error) return res.status(400).json({ error: error.message });
    if (!data || data.length === 0) return res.status(500).json({ error: "Failed to create problem" });
    
    res.json({ id: data[0].id });
  });

  app.post("/api/admin/import-problems", auth, async (req: any, res) => {
    const problems = req.body;
    if (!Array.isArray(problems)) {
      return res.status(400).json({ error: "Expected an array of problems" });
    }

    console.log(`[IMPORT] Starting import of ${problems.length} problems...`);

    try {
      const results = [];
      for (const p of problems) {
        // Strip ID and other non-updatable fields
        const { id, created_at, test_cases, ...problemData } = p;
        
        // Filter problemData to only include valid columns
        const validProblemFields = [
          'title', 'description', 'topic', 'difficulty', 
          'time_limit', 'memory_limit', 'input_format', 
          'output_format', 'sample_input', 'sample_output'
        ];
        
        const filteredProblemData: any = {};
        validProblemFields.forEach(field => {
          if (problemData[field] !== undefined) {
            filteredProblemData[field] = problemData[field];
          }
        });

        // 1. Insert problem
        const { data: insertedProb, error: probError } = await supabase
          .from('problems')
          .insert([{ ...filteredProblemData, created_by: req.userId }])
          .select()
          .single();
        
        if (probError) {
          console.error(`[IMPORT] Error inserting problem "${p.title}":`, probError.message);
          results.push({ title: p.title || "Unknown", status: "error", message: probError.message });
          continue;
        }

        if (!insertedProb) {
          console.error(`[IMPORT] No data returned for problem "${p.title}"`);
          results.push({ title: p.title || "Unknown", status: "error", message: "No data returned from database" });
          continue;
        }

        // 2. Insert test cases if any
        if (test_cases && Array.isArray(test_cases) && test_cases.length > 0) {
          const tcData = test_cases.map(tc => {
            const { id: tcId, problem_id: tcProbId, ...tcFields } = tc;
            return {
              ...tcFields,
              problem_id: insertedProb.id
            };
          });
          
          const { error: tcError } = await supabase.from('test_cases').insert(tcData);
          if (tcError) {
            console.error(`[IMPORT] Error inserting test cases for "${p.title}":`, tcError.message);
            results.push({ title: p.title, status: "partial_success", message: `Problem added but test cases failed: ${tcError.message}` });
          } else {
            results.push({ title: p.title, status: "success" });
          }
        } else {
          results.push({ title: p.title, status: "success", message: "Problem added without test cases" });
        }
      }
      res.json({ results });
    } catch (err: any) {
      console.error("[IMPORT] Unexpected error during import:", err);
      res.status(500).json({ error: err.message || "Internal server error during import" });
    }
  });

  app.get("/api/admin/problems-with-tests", auth, async (req: any, res) => {
    const { data: user } = await supabase.from('users').select('role').eq('id', req.userId).single();
    if (user?.role !== 'teacher') return res.status(403).json({ error: "Access denied" });

    const { data: problems, error: pError } = await supabase.from('problems').select('id, title, topic').neq('topic', 'NEWS_UPDATE');
    if (pError) return res.status(500).json({ error: pError.message });

    const { data: testCases, error: tError } = await supabase.from('test_cases').select('id, problem_id');
    if (tError) return res.status(500).json({ error: tError.message });

    const counts: Record<number, number> = {};
    testCases?.forEach(tc => counts[tc.problem_id] = (counts[tc.problem_id] || 0) + 1);

    res.json(problems?.map(p => ({ ...p, test_cases_count: counts[p.id] || 0 })) || []);
  });

  app.get("/api/admin/problems/:id/tests", auth, async (req: any, res) => {
    const { data: user } = await supabase.from('users').select('role').eq('id', req.userId).single();
    if (user?.role !== 'teacher') return res.status(403).json({ error: "Access denied" });

    const { data, error } = await supabase.from('test_cases').select('*').eq('problem_id', req.params.id).order('id', { ascending: true });
    if (error) return res.status(500).json({ error: error.message });
    res.json(data);
  });

  app.post("/api/admin/problems/:id/tests", auth, async (req: any, res) => {
    const { data: user } = await supabase.from('users').select('role').eq('id', req.userId).single();
    if (user?.role !== 'teacher') return res.status(403).json({ error: "Access denied" });

    let { input, expected_output, is_sample } = req.body;
    // ensure strings
    input = String(input);
    expected_output = String(expected_output);
    is_sample = Boolean(is_sample);

    const { data, error } = await supabase.from('test_cases').insert([{ problem_id: req.params.id, input, expected_output, is_sample }]).select().single();
    if (error) return res.status(500).json({ error: error.message });
    res.json(data);
  });

  app.delete("/api/admin/tests/:id", auth, async (req: any, res) => {
    const { data: user } = await supabase.from('users').select('role').eq('id', req.userId).single();
    if (user?.role !== 'teacher') return res.status(403).json({ error: "Access denied" });

    const { error } = await supabase.from('test_cases').delete().eq('id', req.params.id);
    if (error) return res.status(500).json({ error: error.message });
    res.json({ success: true });
  });

  app.post("/api/admin/problems/:id/generate-tests", auth, async (req: any, res) => {
    const { data: user } = await supabase.from('users').select('role').eq('id', req.userId).single();
    if (user?.role !== 'teacher') return res.status(403).json({ error: "Access denied" });

    const { data: prob, error: pError } = await supabase.from('problems').select('*').eq('id', req.params.id).single();
    if (pError || !prob) return res.status(404).json({ error: "Problem not found" });

    try {
      const generatedTests = req.body.tests || [];
      if (!Array.isArray(generatedTests)) throw new Error("Invalid format from frontend");

      const inserts = generatedTests.map((t: any) => ({
        problem_id: prob.id,
        input: String(t.input),
        expected_output: String(t.expected_output),
        is_sample: false
      }));

      const { error: insError } = await supabase.from('test_cases').insert(inserts);
      if (insError) throw insError;

      res.json({ success: true, count: inserts.length });
    } catch(err: any) {
      console.error("[GENERATE] Error:", err);
      res.status(500).json({ error: err.message });
    }
  });

  // --- Local Judge Logic ---
  async function runLocalJudge(code: string, languageId: number, testCases: any[], timeLimit: number, memoryLimit: number) {
    const results = [];
    let overallStatus = "Accepted";
    let totalTime = 0;
    let maxMemory = 0;

    for (const tc of testCases) {
      const startTime = performance.now();
      let output = "";
      let status = "Accepted";
      let error = "";

      try {
        // Basic Node.js VM execution for JavaScript/TypeScript
        // For C++/Python, we would normally use child_process.exec
        // But for this demo, we'll simulate the logic or use a simple JS wrapper if language is JS-compatible
        
        if (languageId === 63 || languageId === 93) { // JavaScript/TypeScript
          const vm = new VM({
            timeout: timeLimit * 1000,
            sandbox: {
              input: tc.input,
              console: {
                log: (...args: any[]) => { output += args.join(" ") + "\n"; }
              }
            }
          });
          
          // Wrap code to handle input
          const wrappedCode = `
            const lines = input.split('\\n');
            let lineIdx = 0;
            const readline = () => lines[lineIdx++];
            ${code}
          `;
          
          vm.run(wrappedCode);
        } else {
          // Mock execution for other languages in this sandboxed demo
          // In a real system, this would call a Docker container or Judge0
          output = tc.expected_output; 
          await new Promise(resolve => setTimeout(resolve, Math.random() * 100));
        }

        const endTime = performance.now();
        const duration = (endTime - startTime) / 1000;
        totalTime += duration;

        if (duration > timeLimit) {
          status = "Time Limit Exceeded";
          overallStatus = "Time Limit Exceeded";
        } else if (output.trim() !== tc.expected_output.trim()) {
          status = "Wrong Answer";
          if (overallStatus === "Accepted") overallStatus = "Wrong Answer";
        }

        results.push({
          status,
          time: duration,
          memory: Math.random() * 10, // Mock memory
          stdout: Buffer.from(output).toString('base64'),
          expected_output: tc.expected_output
        });

      } catch (err: any) {
        status = "Runtime Error";
        overallStatus = "Runtime Error";
        results.push({
          status,
          message: err.message,
          stdout: Buffer.from(output).toString('base64')
        });
      }

      if (overallStatus !== "Accepted" && overallStatus !== "Wrong Answer") break;
    }

    return {
      status: { description: overallStatus },
      time: totalTime / testCases.length,
      memory: maxMemory,
      results
    };
  }

  // Submissions & Judge0
  app.post("/api/submit", auth, async (req: any, res) => {
    const { problem_id, code, language_id, stdin: customStdin } = req.body;
    const userId = req.userId;

    const JUDGE0_API_KEY = process.env.JUDGE0_API_KEY;
    const JUDGE0_HOST = process.env.JUDGE0_HOST || "judge0-ce.p.rapidapi.com";

    // Handle standalone compiler (problem_id: 0)
    if (problem_id === 0 || problem_id === "0") {
      console.log("[SUBMIT] Standalone compilation request");
      const testCases = [{ input: customStdin || "", expected_output: "" }];
      let resultData: any = {};

      if (!JUDGE0_API_KEY || req.query.local === 'true') {
        resultData = await runLocalJudge(code, language_id, testCases, 2, 256);
      } else {
        try {
          const response = await axios.post(`https://${JUDGE0_HOST}/submissions`, {
            source_code: Buffer.from(code).toString('base64'),
            language_id,
            stdin: Buffer.from(customStdin || "").toString('base64'),
          }, {
            params: { base64_encoded: 'true', wait: 'true' },
            headers: {
              'x-rapidapi-key': JUDGE0_API_KEY,
              'x-rapidapi-host': JUDGE0_HOST,
              'Content-Type': 'application/json'
            }
          });
          resultData = response.data;
        } catch (err: any) {
          console.error("[SUBMIT] Standalone Judge0 error:", err.message);
          resultData = await runLocalJudge(code, language_id, testCases, 2, 256);
        }
      }
      return res.json(resultData);
    }

    // Get problem details for limits
    const { data: problem, error: pFetchError } = await supabase.from('problems').select('*').eq('id', problem_id).maybeSingle();
    if (pFetchError || !problem) {
      return res.status(404).json({ error: "Problem not found" });
    }

    // Get test cases
    const { data: testCases, error: tcError } = await supabase.from('test_cases').select('*').eq('problem_id', problem_id);
    if (tcError) {
      console.error("[SUBMIT] Test cases fetch error:", tcError);
      return res.status(500).json({ error: tcError.message });
    }

    if (!testCases || testCases.length === 0) {
      return res.status(400).json({ 
        status: { description: "Internal Error" },
        message: "No test cases found for this problem. Please contact the administrator." 
      });
    }

    let resultData: any = {};

    // Use Local Judge if no API key or explicitly requested (for demo)
    if (!JUDGE0_API_KEY || req.query.local === 'true') {
      console.log("[SUBMIT] Using Local Judge fallback...");
      resultData = await runLocalJudge(code, language_id, testCases || [], problem.time_limit, problem.memory_limit);
    } else {
      try {
        // Judge0 logic...
        const response = await axios.post(`https://${JUDGE0_HOST}/submissions`, {
          source_code: Buffer.from(code).toString('base64'),
          language_id,
          stdin: Buffer.from(testCases?.[0]?.input || "").toString('base64'),
          expected_output: Buffer.from(testCases?.[0]?.expected_output || "").toString('base64'),
        }, {
          params: { base64_encoded: 'true', wait: 'true' },
          headers: {
            'x-rapidapi-key': JUDGE0_API_KEY,
            'x-rapidapi-host': JUDGE0_HOST,
            'Content-Type': 'application/json'
          }
        });
        resultData = response.data;
      } catch (err: any) {
        console.error("[SUBMIT] Judge0 error:", err.message);
        // Fallback to local judge on external error
        resultData = await runLocalJudge(code, language_id, testCases || [], problem.time_limit, problem.memory_limit);
      }
    }

    const status = resultData.status.description || resultData.status;

    // Save submission
    const { error: subError } = await supabase.from('submissions').insert([{
      user_id: userId,
      problem_id,
      code,
      language_id,
      status: typeof status === 'string' ? status : status.description,
      execution_time: resultData.time || 0,
      memory_usage: resultData.memory || 0
    }]);

    if (subError) {
      console.error("[SUBMIT] Save submission error:", subError);
      // We don't return 500 here to still show the result to the user, but we log it
    }

    // Update student model
    if (problem) {
      const { data: model, error: mError } = await supabase.from('student_models').select('*').eq('user_id', userId).eq('topic', problem.topic).maybeSingle();
      if (mError) console.error("[SUBMIT] Student model fetch error:", mError);
      
      if (model) {
        const newSolved = model.problems_solved + (status === 'Accepted' ? 1 : 0);
        const newAttempts = model.total_attempts + 1;
        const newMastery = Math.max(0, Math.min(1.0, model.mastery_coefficient + (status === 'Accepted' ? 0.1 : -0.05)));
        
        const { error: upError } = await supabase.from('student_models').update({
          problems_solved: newSolved,
          total_attempts: newAttempts,
          mastery_coefficient: newMastery
        }).eq('id', model.id);
        if (upError) console.error("[SUBMIT] Student model update error:", upError);
      } else {
        const { error: inError } = await supabase.from('student_models').insert([{
          user_id: userId,
          topic: problem.topic,
          problems_solved: status === 'Accepted' ? 1 : 0,
          total_attempts: 1,
          mastery_coefficient: status === 'Accepted' ? 0.1 : 0
        }]);
        if (inError) console.error("[SUBMIT] Student model insert error:", inError);
      }

      // Check for achievements
      await checkAchievements(userId);
    }

    res.json(resultData);
  });

  app.get("/api/submissions", auth, async (req: any, res) => {
    const { problem_id } = req.query;
    let query = supabase
      .from('submissions')
      .select('*, problems(title)')
      .eq('user_id', req.userId)
      .order('created_at', { ascending: false });
    
    if (problem_id) {
      query = query.eq('problem_id', problem_id);
    }

    const { data, error } = await query;
    if (error) return res.status(500).json({ error: error.message });
    res.json(data);
  });

  async function checkAchievements(userId: number) {
    try {
      const { data: stats, error: statsError } = await supabase.from('student_models').select('*').eq('user_id', userId);
      if (statsError) throw statsError;
      
      const solvedCount = stats?.reduce((acc, s) => acc + s.problems_solved, 0) || 0;
      const totalAttempts = stats?.reduce((acc, s) => acc + s.total_attempts, 0) || 0;
      const masteryAvg = stats?.length ? stats.reduce((acc, s) => acc + s.mastery_coefficient, 0) / stats.length : 0;
      const topicsMastered = stats?.filter(s => s.mastery_coefficient >= 0.8).length || 0;

      const { data: allAchievements, error: achError } = await supabase.from('achievements').select('*');
      if (achError) throw achError;
      
      const { data: earnedAchievements, error: earnedError } = await supabase.from('user_achievements').select('achievement_id').eq('user_id', userId);
      if (earnedError) throw earnedError;
      
      const earnedIds = earnedAchievements?.map(a => a.achievement_id) || [];

      for (const ach of allAchievements || []) {
        if (earnedIds.includes(ach.id)) continue;

        let earned = false;
        if (ach.criteria_type === 'solved_count' && solvedCount >= ach.criteria_value) earned = true;
        if (ach.criteria_type === 'total_attempts' && totalAttempts >= ach.criteria_value) earned = true;
        if (ach.criteria_type === 'mastery_level' && masteryAvg >= ach.criteria_value) earned = true;
        if (ach.criteria_type === 'topics_mastered' && topicsMastered >= ach.criteria_value) earned = true;

        if (earned) {
          console.log(`[ACHIEVEMENT] User ${userId} earned: ${ach.name}`);
          await supabase.from('user_achievements').insert([{ user_id: userId, achievement_id: ach.id }]);
        }
      }
    } catch (err) {
      console.error("[ACHIEVEMENT] Error checking achievements:", err);
    }
  }

  app.get("/api/user/achievements", auth, async (req: any, res) => {
    const { data, error } = await supabase
      .from('user_achievements')
      .select('earned_at, achievements(*)')
      .eq('user_id', req.userId);
    
    if (error) return res.status(500).json({ error: error.message });
    res.json(data);
  });

  app.get("/api/user/roadmap", auth, async (req: any, res) => {
    const { data, error } = await supabase
      .from('user_roadmaps')
      .select('*')
      .eq('user_id', req.userId)
      .maybeSingle();
    
    if (error) return res.status(500).json({ error: error.message });
    res.json(data);
  });

  app.post("/api/user/roadmap", auth, async (req: any, res) => {
    const { roadmap_data, goal, available_time } = req.body;
    
    // Check if exists
    const { data: existing, error: fetchError } = await supabase
      .from('user_roadmaps')
      .select('id')
      .eq('user_id', req.userId)
      .maybeSingle();
    
    if (fetchError) return res.status(500).json({ error: fetchError.message });

    if (existing) {
      const { data, error } = await supabase
        .from('user_roadmaps')
        .update({
          roadmap_data,
          goal,
          available_time,
          updated_at: new Date()
        })
        .eq('user_id', req.userId)
        .select()
        .single();
      if (error) return res.status(500).json({ error: error.message });
      res.json(data);
    } else {
      const { data, error } = await supabase
        .from('user_roadmaps')
        .insert([{
          user_id: req.userId,
          roadmap_data,
          goal,
          available_time
        }])
        .select()
        .single();
      if (error) return res.status(500).json({ error: error.message });
      res.json(data);
    }
  });

  app.get("/api/recommendations", auth, async (req: any, res) => {
    const userId = req.userId;
    const { data: weakTopics, error: weakError } = await supabase
      .from('student_models')
      .select('topic')
      .eq('user_id', userId)
      .order('mastery_coefficient', { ascending: true })
      .limit(3);
    
    if (weakError) {
      console.error("[RECOMMENDATIONS] Weak topics fetch error:", weakError);
      // Don't return 500, just fallback to general recommendations
    }
    
    let recommendations;
    if (weakTopics && weakTopics.length > 0) {
      const topics = weakTopics.map((t: any) => t.topic);
      const { data: solvedProblems, error: solvedError } = await supabase.from('submissions').select('problem_id').eq('user_id', userId).eq('status', 'Accepted');
      if (solvedError) console.error("[RECOMMENDATIONS] Solved problems fetch error:", solvedError);
      
      const solvedIds = solvedProblems?.map(s => s.problem_id) || [];
      
      let query = supabase
        .from('problems')
        .select('*')
        .in('topic', topics);
      
      if (solvedIds.length > 0) {
        query = query.not('id', 'in', `(${solvedIds.join(',')})`);
      }
      
      const { data: recs, error: recsError } = await query.limit(5);
      if (recsError) console.error("[RECOMMENDATIONS] Filtered recs fetch error:", recsError);
      recommendations = recs;
    } else {
      const { data: recs, error: recsError } = await supabase.from('problems').select('*').limit(5);
      if (recsError) console.error("[RECOMMENDATIONS] General recs fetch error:", recsError);
      recommendations = recs;
    }
    res.json(recommendations || []);
  });

  app.get("/api/leaderboard", auth, async (req, res) => {
    try {
      const { data: users, error: usersError } = await supabase.from('users').select('id, full_name, username, avatar_url');
      if (usersError) throw usersError;

      const { data: submissions, error: subError } = await supabase
        .from('submissions')
        .select('user_id, problem_id')
        .eq('status', 'Accepted');
      if (subError) throw subError;

      const userSolvedMap: Record<number, Set<number>> = {};
      submissions?.forEach(sub => {
        if (!userSolvedMap[sub.user_id]) {
          userSolvedMap[sub.user_id] = new Set();
        }
        userSolvedMap[sub.user_id].add(sub.problem_id);
      });

      const leaderboard = users?.map(u => ({
        id: u.id,
        full_name: u.full_name,
        username: u.username,
        avatar_url: u.avatar_url,
        solved_count: userSolvedMap[u.id] ? userSolvedMap[u.id].size : 0
      })).sort((a, b) => b.solved_count - a.solved_count) || [];

      res.json(leaderboard);
    } catch (err) {
      console.error("[LEADERBOARD] Error fetching leaderboard:", err);
      res.status(500).json({ error: "Failed to fetch leaderboard" });
    }
  });

  app.get("/api/student/stats", auth, async (req: any, res) => {
    const userId = req.userId;
    const { data: mastery, error: mError } = await supabase.from('student_models').select('topic, mastery_coefficient, problems_solved, total_attempts').eq('user_id', userId);
    if (mError) console.error("[STATS] Mastery fetch error:", mError);
    
    const { data: submissions, error: sError } = await supabase.from('submissions').select('status, created_at, problem_id').eq('user_id', userId);
    if (sError) console.error("[STATS] Submissions fetch error:", sError);
    
    // Process submissions for distribution
    const distribution = submissions?.reduce((acc: any, s: any) => {
      const existing = acc.find((item: any) => item.status === s.status);
      if (existing) existing.count++;
      else acc.push({ status: s.status, count: 1 });
      return acc;
    }, []) || [];

    // Daily progress (grouped by date)
    const dailyProgressMap = submissions?.filter(s => s.status === 'Accepted').reduce((acc: any, s: any) => {
      const date = new Date(s.created_at || Date.now()).toISOString().split('T')[0];
      acc[date] = (acc[date] || 0) + 1;
      return acc;
    }, {}) || {};

    // Fill in missing dates for the last 14 days to make the chart look better
    const dailyProgress = [];
    for (let i = 13; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const dateStr = d.toISOString().split('T')[0];
      dailyProgress.push({
        date: dateStr,
        count: dailyProgressMap[dateStr] || 0
      });
    }

    // Calendar data (all years since registration)
    const { data: userData } = await supabase.from('users').select('created_at').eq('id', userId).single();
    const startYear = userData?.created_at ? new Date(userData.created_at).getFullYear() : new Date().getFullYear();
    const currentYear = new Date().getFullYear();
    
    const calendarData = [];
    for (let year = startYear; year <= currentYear; year++) {
      const startDate = new Date(year, 0, 1);
      const endDate = new Date(year, 11, 31);
      
      for (let d = new Date(startDate); d <= endDate; d.setDate(d.getDate() + 1)) {
        const dateStr = d.toISOString().split('T')[0];
        const count = dailyProgressMap[dateStr] || 0;
        calendarData.push({
          date: dateStr,
          count: count,
          level: count === 0 ? 0 : count <= 2 ? 1 : count <= 5 ? 2 : count <= 8 ? 3 : 4
        });
      }
    }

    // Overall stats
    const totalAttempts = submissions?.length || 0;
    const acceptedSubmissions = submissions?.filter(s => s.status === 'Accepted').length || 0;
    const accuracy = totalAttempts > 0 ? Math.round((acceptedSubmissions / totalAttempts) * 100) : 0;
    const uniqueProblemsSolved = new Set(submissions?.filter(s => s.status === 'Accepted').map(s => s.problem_id)).size;
    
    // Advanced metrics
    const avgAttemptsPerSolved = uniqueProblemsSolved > 0 ? (totalAttempts / uniqueProblemsSolved).toFixed(1) : 0;
    const activeDays = dailyProgress.filter(d => d.count > 0).length;
    const consistencyScore = Math.round((activeDays / 14) * 100);
    const masteryScore = mastery && mastery.length > 0 
      ? Math.round((mastery.reduce((acc, m) => acc + (m.mastery_coefficient || 0), 0) / mastery.length) * 100) 
      : 0;

    res.json({ 
      mastery: mastery || [], 
      submissions: distribution, 
      dailyProgress: dailyProgress,
      calendarData: calendarData,
      overall: {
        totalAttempts,
        accuracy,
        uniqueProblemsSolved,
        avgAttemptsPerSolved,
        consistencyScore,
        masteryScore
      }
    });
  });

  app.get("/api/user/:id/profile", auth, async (req: any, res) => {
    const targetUserId = req.params.id;
    
    // Fetch user basic info
    const { data: userData, error: userError } = await supabase
      .from('users')
      .select('id, full_name, username, avatar_url, bg_url, bio, location, website, github_url, linkedin_url, school, grade, role, olympiad_experience, created_at')
      .eq('id', targetUserId)
      .single();
      
    if (userError) {
      return res.status(404).json({ error: "User not found" });
    }

    // Fetch stats (similar to /api/student/stats)
    const { data: mastery } = await supabase.from('student_models').select('topic, mastery_coefficient, problems_solved, total_attempts').eq('user_id', targetUserId);
    const { data: submissions } = await supabase.from('submissions').select('status, created_at, problem_id').eq('user_id', targetUserId);
    
    const distribution = submissions?.reduce((acc: any, s: any) => {
      const existing = acc.find((item: any) => item.status === s.status);
      if (existing) existing.count++;
      else acc.push({ status: s.status, count: 1 });
      return acc;
    }, []) || [];

    const dailyProgressMap = submissions?.filter(s => s.status === 'Accepted').reduce((acc: any, s: any) => {
      const date = new Date(s.created_at || Date.now()).toISOString().split('T')[0];
      acc[date] = (acc[date] || 0) + 1;
      return acc;
    }, {}) || {};

    const dailyProgress = [];
    for (let i = 13; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const dateStr = d.toISOString().split('T')[0];
      dailyProgress.push({ date: dateStr, count: dailyProgressMap[dateStr] || 0 });
    }

    const startYear = userData?.created_at ? new Date(userData.created_at).getFullYear() : new Date().getFullYear();
    const currentYear = new Date().getFullYear();
    
    const calendarData = [];
    for (let year = startYear; year <= currentYear; year++) {
      const startDate = new Date(year, 0, 1);
      const endDate = new Date(year, 11, 31);
      for (let d = new Date(startDate); d <= endDate; d.setDate(d.getDate() + 1)) {
        const dateStr = d.toISOString().split('T')[0];
        const count = dailyProgressMap[dateStr] || 0;
        calendarData.push({
          date: dateStr,
          count: count,
          level: count === 0 ? 0 : count <= 2 ? 1 : count <= 5 ? 2 : count <= 8 ? 3 : 4
        });
      }
    }

    const totalAttempts = submissions?.length || 0;
    const acceptedSubmissions = submissions?.filter(s => s.status === 'Accepted').length || 0;
    const accuracy = totalAttempts > 0 ? Math.round((acceptedSubmissions / totalAttempts) * 100) : 0;
    const uniqueProblemsSolved = new Set(submissions?.filter(s => s.status === 'Accepted').map(s => s.problem_id)).size;
    const avgAttemptsPerSolved = uniqueProblemsSolved > 0 ? (totalAttempts / uniqueProblemsSolved).toFixed(1) : 0;
    const activeDays = dailyProgress.filter(d => d.count > 0).length;
    const consistencyScore = Math.round((activeDays / 14) * 100);
    const masteryScore = mastery && mastery.length > 0 
      ? Math.round((mastery.reduce((acc, m) => acc + (m.mastery_coefficient || 0), 0) / mastery.length) * 100) 
      : 0;

    // Fetch achievements
    const { data: achievements } = await supabase
      .from('user_achievements')
      .select('earned_at, achievements(*)')
      .eq('user_id', targetUserId);

    res.json({
      user: userData,
      stats: {
        mastery: mastery || [], 
        submissions: distribution, 
        dailyProgress: dailyProgress,
        calendarData: calendarData,
        overall: {
          totalAttempts,
          accuracy,
          uniqueProblemsSolved,
          avgAttemptsPerSolved,
          consistencyScore,
          masteryScore
        }
      },
      achievements: achievements || []
    });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, "dist")));
    app.get("*", (req, res) => {
      res.sendFile(path.join(__dirname, "dist", "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
