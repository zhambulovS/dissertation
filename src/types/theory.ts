export type TheoryLevel = 'Beginner' | 'Intermediate' | 'Advanced' | 'Olympiad';

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  answer: number; // Index of the correct option
}

export interface TheoryTask {
  id: string;
  title: string;
  difficulty: string;
}

export interface TheoryTopic {
  id: string;
  title: string;
  level: TheoryLevel;
  topicGroup: string;
  content: string; // Markdown
  keyIdeas: string[];
  examples: {
    title: string;
    description: string;
    solution: string;
    code: string;
    explanation: string;
  }[];
  code: string; // Python example
  pseudocode: string;
  complexity: string; // Big O
  quiz: QuizQuestion[];
  tasks: TheoryTask[];
}
