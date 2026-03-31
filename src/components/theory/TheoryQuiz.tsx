import React from 'react';
import { QuizQuestion } from '../../types/theory';
import { CheckCircle2, XCircle, HelpCircle } from 'lucide-react';
import { clsx } from 'clsx';
import { motion, AnimatePresence } from 'motion/react';

interface TheoryQuizProps {
  questions: QuizQuestion[];
  lang?: string;
}

const quizTranslations: any = {
  kk: {
    mini_quiz: "Мини-квиз",
    check_answer: "Жауапты тексеру"
  },
  ru: {
    mini_quiz: "Мини-квиз",
    check_answer: "Проверить ответ"
  },
  en: {
    mini_quiz: "Mini Quiz",
    check_answer: "Check Answer"
  }
};

export const TheoryQuiz: React.FC<TheoryQuizProps> = ({ questions, lang = 'ru' }) => {
  const t = quizTranslations[lang] || quizTranslations['ru'];
  const [selectedAnswers, setSelectedAnswers] = React.useState<Record<string, number>>({});
  const [showResults, setShowResults] = React.useState<Record<string, boolean>>({});

  const handleSelect = (questionId: string, optionIndex: number) => {
    if (showResults[questionId]) return;
    setSelectedAnswers((prev) => ({ ...prev, [questionId]: optionIndex }));
  };

  const handleCheck = (questionId: string) => {
    if (selectedAnswers[questionId] === undefined) return;
    setShowResults((prev) => ({ ...prev, [questionId]: true }));
  };

  return (
    <div className="flex flex-col gap-8 my-12 p-8 bg-slate-50 rounded-2xl border border-slate-200">
      <div className="flex items-center gap-3 mb-4">
        <div className="p-2 bg-blue-100 text-blue-600 rounded-lg">
          <HelpCircle className="w-6 h-6" />
        </div>
        <h3 className="text-xl font-bold text-slate-900 tracking-tight">{t.mini_quiz}</h3>
      </div>

      {questions.map((q, qIdx) => (
        <div key={q.id} className="flex flex-col gap-4">
          <p className="text-lg font-medium text-slate-800">
            {qIdx + 1}. {q.question}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {q.options.map((option, oIdx) => {
              const isSelected = selectedAnswers[q.id] === oIdx;
              const isCorrect = q.answer === oIdx;
              const isShown = showResults[q.id];

              return (
                <button
                  key={oIdx}
                  onClick={() => handleSelect(q.id, oIdx)}
                  disabled={isShown}
                  className={clsx(
                    "flex items-center justify-between px-4 py-3 rounded-xl border-2 transition-all text-left",
                    !isShown && isSelected && "border-blue-500 bg-blue-50 text-blue-700",
                    !isShown && !isSelected && "border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50 text-slate-600",
                    isShown && isCorrect && "border-emerald-500 bg-emerald-50 text-emerald-700",
                    isShown && isSelected && !isCorrect && "border-rose-500 bg-rose-50 text-rose-700",
                    isShown && !isCorrect && !isSelected && "border-slate-100 bg-slate-50 text-slate-400 opacity-50"
                  )}
                >
                  <span>{option}</span>
                  {isShown && isCorrect && <CheckCircle2 className="w-5 h-5 text-emerald-500" />}
                  {isShown && isSelected && !isCorrect && <XCircle className="w-5 h-5 text-rose-500" />}
                </button>
              );
            })}
          </div>
          <AnimatePresence>
            {!showResults[q.id] && selectedAnswers[q.id] !== undefined && (
              <motion.button
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                onClick={() => handleCheck(q.id)}
                className="self-start px-6 py-2 bg-slate-900 text-white rounded-lg font-medium hover:bg-slate-800 transition-colors shadow-sm"
              >
                {t.check_answer}
              </motion.button>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
};
