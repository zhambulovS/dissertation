import React from 'react';
import { TheoryTopic } from '../../types/theory';
import ReactMarkdown from 'react-markdown';
import { TheoryCodeBlock } from './TheoryCodeBlock';
import { TheoryQuiz } from './TheoryQuiz';
import { Clock, BarChart3, Terminal, Lightbulb, PlayCircle, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

interface TheoryContentProps {
  topic: TheoryTopic;
  lang?: string;
  onSolveTask?: (task: { id: string; title: string; difficulty: string }, topic: TheoryTopic) => void;
}

const theoryTranslations: any = {
  kk: {
    complexity: "Күрделілігі",
    time_to_learn: "~15 мин оқуға",
    key_ideas: "Негізгі идеялар",
    pseudocode: "Псевдокод",
    implementation: "Іске асыру",
    examples: "Мысал есептер",
    condition: "Шарты",
    solution: "Шешімі",
    explanation: "Түсіндірме",
    ready_to_practice: "Білімді бекітуге дайынсыз ба?",
    we_selected_tasks: "Біз осы тақырыпқа арнайы есептер таңдадық.",
    solve_all: "Тақырыптың барлық есептерін шешу",
  },
  ru: {
    complexity: "Сложность",
    time_to_learn: "~15 мин на изучение",
    key_ideas: "Ключевые идеи",
    pseudocode: "Псевдокод",
    implementation: "Реализация",
    examples: "Примеры задач",
    condition: "Условие",
    solution: "Решение",
    explanation: "Объяснение",
    ready_to_practice: "Готовы закрепить знания?",
    we_selected_tasks: "Мы подобрали задачи специально для этой темы.",
    solve_all: "Решить все задачи темы",
  },
  en: {
    complexity: "Complexity",
    time_to_learn: "~15 min to learn",
    key_ideas: "Key Ideas",
    pseudocode: "Pseudocode",
    implementation: "Implementation",
    examples: "Example Problems",
    condition: "Condition",
    solution: "Solution",
    explanation: "Explanation",
    ready_to_practice: "Ready to practice?",
    we_selected_tasks: "We have selected tasks specifically for this topic.",
    solve_all: "Solve all topic tasks",
  }
};

const levelTranslations: any = {
  kk: {
    Beginner: "Жаңадан бастаушы",
    Intermediate: "Орташа",
    Advanced: "Жоғары",
    Olympiad: "Олимпиадалық",
    Easy: "Оңай",
    Medium: "Орташа",
    Hard: "Қиын"
  },
  ru: {
    Beginner: "Начинающий",
    Intermediate: "Средний",
    Advanced: "Продвинутый",
    Olympiad: "Олимпиадный",
    Easy: "Легкий",
    Medium: "Средний",
    Hard: "Сложный"
  },
  en: {
    Beginner: "Beginner",
    Intermediate: "Intermediate",
    Advanced: "Advanced",
    Olympiad: "Olympiad",
    Easy: "Easy",
    Medium: "Medium",
    Hard: "Hard"
  }
};

export const TheoryContent: React.FC<TheoryContentProps> = ({ topic, lang = 'ru', onSolveTask }) => {
  const t = theoryTranslations[lang] || theoryTranslations['ru'];
  const l = levelTranslations[lang] || levelTranslations['ru'];

  return (
    <motion.div
      key={topic.id}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="max-w-4xl mx-auto py-12 px-8 flex flex-col gap-12"
    >
      {/* Header */}
      <header className="flex flex-col gap-4 border-b border-slate-100 pb-8">
        <div className="flex items-center gap-2 text-sm font-medium text-slate-500 uppercase tracking-wider">
          <span>{topic.topicGroup}</span>
          <span className="text-slate-300">/</span>
          <span className="text-blue-600">{l[topic.level] || topic.level}</span>
        </div>
        <h1 className="text-5xl font-black text-slate-900 tracking-tight leading-tight">{topic.title}</h1>
        <div className="flex flex-wrap gap-6 mt-4">
          <div className="flex items-center gap-2 text-slate-600 bg-slate-50 px-3 py-1.5 rounded-full border border-slate-200">
            <BarChart3 className="w-4 h-4 text-blue-500" />
            <span className="text-sm font-medium">{t.complexity}: {topic.complexity}</span>
          </div>
          <div className="flex items-center gap-2 text-slate-600 bg-slate-50 px-3 py-1.5 rounded-full border border-slate-200">
            <Clock className="w-4 h-4 text-emerald-500" />
            <span className="text-sm font-medium">{t.time_to_learn}</span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <section className="prose prose-slate prose-lg max-w-none prose-headings:font-bold prose-headings:tracking-tight prose-a:text-blue-600 prose-code:text-rose-600 prose-code:bg-rose-50 prose-code:px-1 prose-code:rounded prose-code:before:content-none prose-code:after:content-none">
        <ReactMarkdown>{topic.content}</ReactMarkdown>
      </section>

      {/* Key Ideas */}
      <section className="bg-blue-50/50 rounded-3xl p-8 border border-blue-100">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-blue-100 text-blue-600 rounded-xl">
            <Lightbulb className="w-6 h-6" />
          </div>
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">{t.key_ideas}</h2>
        </div>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {topic.keyIdeas.map((idea, idx) => (
            <li key={idx} className="flex items-start gap-3 text-slate-700 bg-white p-4 rounded-2xl border border-blue-100 shadow-sm">
              <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0" />
              <span className="text-base leading-relaxed">{idea}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Pseudocode */}
      <section className="flex flex-col gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-slate-100 text-slate-600 rounded-xl">
            <Terminal className="w-6 h-6" />
          </div>
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">{t.pseudocode}</h2>
        </div>
        <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 font-mono text-sm text-slate-700 whitespace-pre-wrap leading-relaxed">
          {topic.pseudocode}
        </div>
      </section>

      {/* Code Example */}
      <section className="flex flex-col gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-indigo-100 text-indigo-600 rounded-xl">
            <PlayCircle className="w-6 h-6" />
          </div>
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">{t.implementation}</h2>
        </div>
        <TheoryCodeBlock code={topic.code} />
      </section>

      {/* Examples */}
      <section className="flex flex-col gap-8">
        <h2 className="text-3xl font-bold text-slate-900 tracking-tight">{t.examples}</h2>
        {topic.examples.map((example, idx) => (
          <div key={idx} className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow">
            <div className="bg-slate-50 px-8 py-4 border-b border-slate-200">
              <h3 className="text-xl font-bold text-slate-900">{example.title}</h3>
            </div>
            <div className="p-8 flex flex-col gap-6">
              <div className="flex flex-col gap-2">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">{t.condition}</span>
                <p className="text-slate-700 text-lg leading-relaxed">{example.description}</p>
              </div>
              <div className="flex flex-col gap-2">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">{t.solution}</span>
                <p className="text-slate-700 text-lg leading-relaxed">{example.solution}</p>
              </div>
              <TheoryCodeBlock code={example.code} title={t.solution} />
              <div className="bg-emerald-50 p-6 rounded-2xl border border-emerald-100">
                <p className="text-emerald-800 leading-relaxed">
                  <span className="font-bold">{t.explanation}:</span> {example.explanation}
                </p>
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* Quiz */}
      <TheoryQuiz questions={topic.quiz} lang={lang} />

      {/* Footer / Tasks */}
      <footer className="flex flex-col items-center gap-8 py-12 border-t border-slate-100 mt-12">
        <div className="text-center flex flex-col gap-2">
          <h2 className="text-3xl font-bold text-slate-900 tracking-tight">{t.ready_to_practice}</h2>
          <p className="text-slate-500 text-lg">{t.we_selected_tasks}</p>
        </div>
        <div className="flex flex-wrap justify-center gap-4">
          {topic.tasks.map((task) => (
            <button
              key={task.id}
              onClick={() => onSolveTask?.(task, topic)}
              className="group flex items-center gap-4 bg-white border border-slate-200 px-6 py-4 rounded-2xl hover:border-blue-500 hover:bg-blue-50 transition-all text-left shadow-sm"
            >
              <div className="flex flex-col">
                <span className="text-sm font-bold text-slate-400 uppercase tracking-widest">{l[task.difficulty] || task.difficulty}</span>
                <span className="text-lg font-bold text-slate-900 group-hover:text-blue-600 transition-colors">{task.title}</span>
              </div>
              <ArrowRight className="w-5 h-5 text-slate-300 group-hover:text-blue-500 group-hover:translate-x-1 transition-all" />
            </button>
          ))}
        </div>
        <button 
          onClick={() => {
            if (topic.tasks.length > 0) {
              onSolveTask?.(topic.tasks[0], topic);
            }
          }}
          className="mt-4 px-12 py-4 bg-blue-600 text-white rounded-2xl font-bold text-xl hover:bg-blue-700 transition-all shadow-lg shadow-blue-200 hover:scale-105 active:scale-95"
        >
          {t.solve_all}
        </button>
      </footer>
    </motion.div>
  );
};
