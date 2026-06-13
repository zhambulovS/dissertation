-- Run this in your Supabase SQL Editor

-- Users table
CREATE TABLE users (
  id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  username TEXT UNIQUE NOT NULL,
  password TEXT NOT NULL,
  full_name TEXT,
  email TEXT UNIQUE,
  grade INTEGER,
  language TEXT,
  olympiad_experience TEXT,
  role TEXT DEFAULT 'student',
  avatar_url TEXT,
  bg_url TEXT,
  bio TEXT,
  location TEXT,
  website TEXT,
  github_url TEXT,
  linkedin_url TEXT,
  school TEXT,
  phone TEXT,
  birthday DATE,
  preferred_language TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Achievements table
CREATE TABLE achievements (
  id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  name TEXT NOT NULL,
  description TEXT,
  icon TEXT,
  criteria_type TEXT, -- e.g., 'solved_count', 'mastery_level'
  criteria_value REAL
);

-- User achievements table
CREATE TABLE user_achievements (
  id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  user_id BIGINT REFERENCES users(id),
  achievement_id BIGINT REFERENCES achievements(id),
  earned_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, achievement_id)
);

-- Problems table
CREATE TABLE problems (
  id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  title TEXT NOT NULL,
  description TEXT,
  topic TEXT,
  difficulty TEXT,
  time_limit REAL,
  memory_limit INTEGER,
  input_format TEXT,
  output_format TEXT,
  sample_input TEXT,
  sample_output TEXT,
  created_by BIGINT REFERENCES users(id)
);

-- Test cases table
CREATE TABLE test_cases (
  id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  problem_id BIGINT REFERENCES problems(id),
  input TEXT,
  expected_output TEXT,
  is_sample BOOLEAN DEFAULT FALSE
);

-- Submissions table
CREATE TABLE submissions (
  id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  user_id BIGINT REFERENCES users(id),
  problem_id BIGINT REFERENCES problems(id),
  code TEXT,
  language_id INTEGER,
  status TEXT,
  execution_time REAL,
  memory_usage INTEGER,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Student models table
CREATE TABLE student_models (
  id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  user_id BIGINT REFERENCES users(id),
  topic TEXT,
  mastery_coefficient REAL DEFAULT 0.0,
  problems_solved INTEGER DEFAULT 0,
  total_attempts INTEGER DEFAULT 0,
  UNIQUE(user_id, topic)
);

-- Recommendations table
CREATE TABLE recommendations (
  id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  user_id BIGINT REFERENCES users(id),
  problem_id BIGINT REFERENCES problems(id),
  reason TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- User Roadmaps table
CREATE TABLE user_roadmaps (
  id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  user_id BIGINT REFERENCES users(id) UNIQUE,
  roadmap_data JSONB NOT NULL,
  goal TEXT,
  available_time TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
