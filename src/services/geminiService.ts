import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export function parseGeminiJson(text: string) {
  try {
    let cleaned = text.trim();
    if (cleaned.startsWith('```json')) cleaned = cleaned.substring(7);
    else if (cleaned.startsWith('```')) cleaned = cleaned.substring(3);
    if (cleaned.endsWith('```')) cleaned = cleaned.substring(0, cleaned.length - 3);
    return JSON.parse(cleaned.trim());
  } catch(e) {
    throw new Error("Failed to parse JSON from AI: " + text);
  }
}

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
  return parseGeminiJson(response.text || "{}");
}

export async function generateAiTests(prob: any) {
  const prompt = `You are a competitive programming expert.
      Generate EXACTLY 5 diverse test cases (including edge cases) for this problem.
      Problem Title: ${prob.title}
      Description: ${prob.description}
      Input format: ${prob.input_format}
      Output format: ${prob.output_format}
      Sample Input: ${prob.sample_input}
      Sample Output: ${prob.sample_output}
      
      Return ONLY a JSON array of objects with exactly two string keys: "input" and "expected_output".`;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: { responseMimeType: "application/json" }
  });
  return parseGeminiJson(response.text || "[]");
}

export async function translateProblems(problems: any[], targetLang: string) {
  const translatedProblems = [];
  for (const p of problems) {
    const prompt = `Translate the following programming problem into ${targetLang}. 
    Return ONLY a JSON object with the following fields: title, description, input_format, output_format.
    Keep names, variables, constraints and code segments as they are. 
    Problem:
    Title: ${p.title}
    Description: ${p.description}
    Input Format: ${p.input_format}
    Output Format: ${p.output_format}`;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: { responseMimeType: "application/json" }
    });
    const translated = parseGeminiJson(response.text || '{}');
    translatedProblems.push({
      ...p,
      title: translated.title || p.title,
      description: translated.description || p.description,
      input_format: translated.input_format || p.input_format,
      output_format: translated.output_format || p.output_format,
    });
  }
  return translatedProblems;
}

export async function generateAiAnalysis(userModel: any, stats: any, recommendations: any[], targetLang: string) {
  const prompt = `You are an AI assistant for an adaptive competitive programming platform.
      Analyze the user data and return a JSON object with the following structure:
      {
        "level": "Beginner | Intermediate | Advanced",
        "summary": "2-3 short sentences summarizing their current standing and overall progress",
        "recommendedFocus": "Short phrase describing what they should focus on next (e.g. 'Dynamic Programming', 'Graph Theory')",
        "encouragement": "A short, motivating closing sentence"
      }
      User Data:
      Mastery: ${JSON.stringify(stats?.mastery || {})}
      Submissions: ${JSON.stringify(stats?.submissions || {})}
      Recent Recommendations: ${recommendations?.map((r: any) => r.title).join(', ')}
      Please write all text values in ${targetLang}. Return ONLY valid JSON.`;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: { responseMimeType: "application/json" }
  });
  return parseGeminiJson(response.text || '{}');
}

export async function generateAiRoadmap(userModel: any, stats: any, targetLang: string, goal: string, availableTime: string) {
  const prompt = `You are a top-tier ICPC Coach and intelligent adaptive learning module for a competitive programming platform.
Your task is to build a deeply analytical, 6-month competitive programming roadmap based on the user's data.

Input variables:
- Goal: ${goal || 'ICPC / School Olympiad / Codeforces Rating'}
- Available time: ${availableTime || '10 hours/week'}
- Language: ${userModel?.language || 'C++'}

Student Data:
- Name: ${userModel?.full_name || 'Student'}
- Mastery (0-1): ${JSON.stringify(stats?.mastery || {})}
- Submissions: ${JSON.stringify(stats?.submissions || {})}

🔴 CRITICAL REQUIREMENT:
Your response must be extremely detailed, concrete, and expert-level. No shallow or generic plans.
Analyze weaknesses deeply with CAUSES. 
Provide a robust system of learning, not just topics.
Each week MUST contain tasks with their types, common errors, and micro-strategies.

Return ONLY a strictly structured JSON matching exactly this format:
{
  "trajectory_name": "Adaptive Learning Trajectory",
  "analysis": {
    "deep_insights": "Detailed behavioral and skill analysis from an expert coach perspective. Identify hidden problems.",
    "weak_points_detailed": ["Point 1: Cause -> How to fix", "Point 2: Cause -> How to fix"],
    "strong_points_detailed": ["Point 1: How to leverage", "Point 2: How to leverage"]
  },
  "roadmap": [
    {
      "month": 1,
      "weeks": [
        {
          "week": 1,
          "topics": [
             {
               "name": "Topic Name",
               "reason": "Why learn this now?",
               "skills_acquired": ["Specific skill 1", "Specific skill 2"],
               "task_types": ["e.g. array + prefix sum + range queries"],
               "common_mistakes": ["e.g. incorrect bounds, integer overflow"],
               "strategy": "Micro-strategy for parsing and solving such problems"
             }
          ],
          "tasks_count": 10,
          "difficulty": "easy|medium|hard",
          "focus": "Weekly focus theme"
        }
      ]
    }
  ],
  "error_analysis": [
    { "error_type": "NZEC, WA, or TLE", "how_to_fix": "Concrete steps to debug and fix" }
  ],
  "adaptive_logic": "Explain how the system will change the route if the user is too fast, making many mistakes, skipping, or stuck.",
  "recommendations": ["Actionable ICPC-style piece of advice"],
  "progress_prediction_detailed": {
    "1_month": "Prediction with explanation",
    "3_months": "Prediction with explanation",
    "6_months": "Prediction with explanation"
  }
}

Please write all text in ${targetLang}. Return ONLY valid JSON.`;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: { responseMimeType: "application/json" }
  });
  return parseGeminiJson(response.text || '{}');
}
