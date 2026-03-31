import React from 'react';
import { TheoryTopic, TheoryLevel } from '../../types/theory';
import { ChevronRight, BookOpen, GraduationCap, Trophy, Zap } from 'lucide-react';
import { clsx } from 'clsx';

interface TheorySidebarProps {
  topics: TheoryTopic[];
  selectedTopicId: string;
  onSelectTopic: (id: string) => void;
  lang?: string;
}

const levelIcons: Record<TheoryLevel, React.ReactNode> = {
  Beginner: <BookOpen className="w-4 h-4" />,
  Intermediate: <Zap className="w-4 h-4" />,
  Advanced: <GraduationCap className="w-4 h-4" />,
  Olympiad: <Trophy className="w-4 h-4" />,
};

const levelColors: Record<TheoryLevel, string> = {
  Beginner: 'text-emerald-500',
  Intermediate: 'text-blue-500',
  Advanced: 'text-purple-500',
  Olympiad: 'text-amber-500',
};

const levelTranslations: any = {
  kk: {
    Beginner: "Жаңадан бастаушы",
    Intermediate: "Орташа",
    Advanced: "Жоғары",
    Olympiad: "Олимпиадалық"
  },
  ru: {
    Beginner: "Начинающий",
    Intermediate: "Средний",
    Advanced: "Продвинутый",
    Olympiad: "Олимпиадный"
  },
  en: {
    Beginner: "Beginner",
    Intermediate: "Intermediate",
    Advanced: "Advanced",
    Olympiad: "Olympiad"
  }
};

export const TheorySidebar: React.FC<TheorySidebarProps> = ({ topics, selectedTopicId, onSelectTopic, lang = 'ru' }) => {
  const levels: TheoryLevel[] = ['Beginner', 'Intermediate', 'Advanced', 'Olympiad'];
  const t = levelTranslations[lang] || levelTranslations['ru'];

  return (
    <div className="w-72 bg-white border-r border-slate-200 h-[calc(100vh-64px)] overflow-y-auto p-4 flex flex-col gap-6">
      {levels.map((level) => {
        const levelTopics = topics.filter((t) => t.level === level);
        if (levelTopics.length === 0) return null;

        return (
          <div key={level} className="flex flex-col gap-2">
            <div className={clsx("flex items-center gap-2 px-2 py-1 font-semibold text-sm uppercase tracking-wider", levelColors[level])}>
              {levelIcons[level]}
              <span>{t[level]}</span>
            </div>
            <div className="flex flex-col gap-1">
              {levelTopics.map((topic) => (
                <button
                  key={topic.id}
                  onClick={() => onSelectTopic(topic.id)}
                  className={clsx(
                    "flex items-center justify-between px-3 py-2 rounded-lg text-sm transition-all text-left",
                    selectedTopicId === topic.id
                      ? "bg-slate-100 text-slate-900 font-medium shadow-sm"
                      : "text-slate-500 hover:bg-slate-50 hover:text-slate-700"
                  )}
                >
                  <span className="truncate">{topic.title}</span>
                  {selectedTopicId === topic.id && <ChevronRight className="w-4 h-4" />}
                </button>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
};
