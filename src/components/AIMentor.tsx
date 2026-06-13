import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { BrainCircuit, Loader2, Calendar, Target, Clock, ArrowRight, BookOpen, AlertTriangle } from 'lucide-react';
import Markdown from 'react-markdown';
import { motion, AnimatePresence } from 'framer-motion';
import { generateAiRoadmap } from '../services/geminiService';

export const AIMentor = ({ user, stats, lang, translations }: { user: any, stats: any, lang: string, translations: any }) => {
  const t = translations[lang] || translations['en'];
  const [loading, setLoading] = useState(false);
  const [isTesting, setIsTesting] = useState(true);
  const [roadmap, setRoadmap] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  const [goal, setGoal] = useState("ICPC / Олимпиады");
  const [availableTime, setAvailableTime] = useState("10 часов в неделю");

  const i18n = {
    ru: {
      title: "Адаптивная обучающая траектория",
      desc: "Персонализированный план подготовки к олимпиадному программированию на 6 месяцев, адаптирующийся под ваши результаты и цели.",
      params: "Входное анкетирование",
      diagnosing: "Запуск первичного диагностического теста и анализ истории решений...",
      done_diagnosing: "Диагностика завершена. Пожалуйста, ответьте на вопросы ниже.",
      goal_label: "Ваша главная цель",
      goal_placeholder: "Например: ICPC, Финал РК, Codeforces Оранжевый",
      time_label: "Свободное время",
      time_placeholder: "Например: 10 часов в неделю",
      generate: "Завершить тест и создать план",
      generating: "Выполнение входного теста и системный анализ...",
      level: "Текущий уровень:",
      analysis: "Системный анализ",
      recommendations: "Рекомендации",
      roadmap: "Roadmap на 6 месяцев",
      month: "Месяц",
      week: "Неделя",
      focus: "Фокус:",
      tasks: "задач",
      weak_points: "Слабые стороны (нужно подтянуть)",
      strong_points: "Сильные стороны",
      prediction: "Прогноз прогресса",
      months_1: "Через 1 месяц",
      months_3: "Через 3 месяца",
      months_6: "Через 6 месяцев"
    },
    en: {
      title: "Adaptive Learning Trajectory",
      desc: "A personalized 6-month competitive programming roadmap adapted to your results and goals.",
      params: "Initial Diagnostic Survey",
      diagnosing: "Running initial diagnostic tests and analyzing history...",
      done_diagnosing: "Diagnostics complete. Please answer the questions below.",
      goal_label: "Your main goal",
      goal_placeholder: "e.g. ICPC, National Final, Codeforces Master",
      time_label: "Available time",
      time_placeholder: "e.g. 10 hours per week",
      generate: "Complete Test & Generate Roadmap",
      generating: "Running diagnostic tests and generating track...",
      level: "Current Level:",
      analysis: "System Analysis",
      recommendations: "Recommendations",
      roadmap: "6-Month Roadmap",
      month: "Month",
      week: "Week",
      focus: "Focus:",
      tasks: "tasks",
      weak_points: "Weak points (needs practice)",
      strong_points: "Strong points",
      prediction: "Progress Prediction",
      months_1: "In 1 month",
      months_3: "In 3 months",
      months_6: "In 6 months"
    },
    kk: {
      title: "Бейімделген оқыту траекториясы",
      desc: "Олимпиадалық бағдарламалауға арналған 6 айлық жеке дайындық жоспары.",
      params: "Сұрақнама және бастапқы тестілеу",
      diagnosing: "Бастапқы диагностикалық тестілеуді іске қосу және шешімдер тарихын талдау...",
      done_diagnosing: "Диагностика аяқталды. Төмендегі сұрақтарға жауап беріңіз.",
      goal_label: "Сіздің негізгі мақсатыңыз",
      goal_placeholder: "Мысалы: ICPC, Ұлттық финал",
      time_label: "Бос уақытыңыз",
      time_placeholder: "Мысалы: аптасына 10 сағат",
      generate: "Тестті аяқтап, жоспар құру",
      generating: "Бастапқы тест өтуде және траектория құрылуда...",
      level: "Ағымдағы деңгей:",
      analysis: "Жүйелік талдау",
      recommendations: "Ұсыныстар",
      roadmap: "6 айлық Roadmap",
      month: "Ай",
      week: "Апта",
      focus: "Фокус:",
      tasks: "есеп",
      weak_points: "Әлсіз тұстарыңыз (күшейту керек)",
      strong_points: "Күшті тұстарыңыз",
      prediction: "Прогресс болжамы",
      months_1: "1 айдан кейін",
      months_3: "3 айдан кейін",
      months_6: "6 айдан кейін"
    }
  };

  const text = i18n[lang as keyof typeof i18n] || i18n['en'];

  useEffect(() => {
    const loadRoadmap = async () => {
      if (!user?.id) return;
      
      // Try DB first
      try {
        const res = await axios.get('/api/user/roadmap');
        if (res.data) {
          setRoadmap(res.data.roadmap_data);
          setGoal(res.data.goal || "");
          setAvailableTime(res.data.available_time || "");
          localStorage.setItem(`roadmap_${user.id}`, JSON.stringify(res.data.roadmap_data));
          setIsTesting(false);
          return;
        }
      } catch (err) {
        console.error("Failed to load roadmap from DB", err);
      }

      // Fallback to localStorage
      const saved = localStorage.getItem(`roadmap_${user.id}`);
      if (saved) {
        try {
          setRoadmap(JSON.parse(saved));
          setIsTesting(false);
          return;
        } catch(e) {}
      }
      
      // If no roadmap, show survey with delay
      setIsTesting(true);
      const timer = setTimeout(() => setIsTesting(false), 1500);
      return () => clearTimeout(timer);
    };

    loadRoadmap();
  }, [user?.id]);

  const handleGenerate = async () => {
    setLoading(true);
    setError(null);
    try {
      const parsed = await generateAiRoadmap(user, stats, lang, goal, availableTime);
      setRoadmap(parsed);
      
      if (user?.id) {
        // Save to DB
        await axios.post('/api/user/roadmap', {
          roadmap_data: parsed,
          goal,
          available_time: availableTime
        });
        localStorage.setItem(`roadmap_${user.id}`, JSON.stringify(parsed));
      }
    } catch (err: any) {
      console.error(err);
      setError(err.message || "An error occurred.");
    } finally {
      setLoading(false);
    }
  };

  const handleReset = async () => {
    if (!window.confirm(lang === 'ru' ? 'Вы уверены, что хотите сбросить текущий путь и перегенерировать его?' : lang === 'kk' ? 'Сіз ағымдағы жолды өшіріп, қайта құрғыңыз келе ме?' : 'Are you sure you want to reset the current roadmap?')) return;
    
    setRoadmap(null);
    if (user?.id) {
      localStorage.removeItem(`roadmap_${user.id}`);
      // In a real app we might want to delete from DB or just leave it until next save
    }
  };

  return (
    <div className="space-y-8 max-w-5xl mx-auto pb-12">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h2 className="text-3xl font-bold text-[var(--text-main)] mb-2 flex items-center gap-3">
            <BrainCircuit className="text-accent" />
            {text.title}
          </h2>
          <p className="text-[var(--text-muted)] max-w-2xl">
            {text.desc}
          </p>
        </div>
      </header>

      {!roadmap && (
        <div className="bg-[var(--bg-card)] border border-[var(--border)] rounded-2xl p-6 shadow-xl relative overflow-hidden">
          {isTesting ? (
            <div className="flex flex-col items-center justify-center py-12 space-y-4">
              <Loader2 className="animate-spin text-accent" size={40} />
              <p className="text-sm font-medium text-[var(--text-main)] animate-pulse">{text.diagnosing}</p>
            </div>
          ) : (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <div className="mb-6 p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-xl flex items-center gap-3 text-emerald-600 dark:text-emerald-400">
                <BrainCircuit size={20} />
                <span className="text-sm font-medium">{text.done_diagnosing}</span>
              </div>
              <h3 className="text-lg font-bold text-[var(--text-main)] mb-4">{text.params}</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-[var(--text-muted)] flex items-center gap-2">
                    <Target size={16} /> {text.goal_label}
                  </label>
                  <input 
                    type="text" 
                    value={goal}
                    onChange={(e) => setGoal(e.target.value)}
                    placeholder={text.goal_placeholder}
                    className="w-full bg-[var(--input-bg)] border border-[var(--border)] text-[var(--text-main)] rounded-xl px-4 py-3 focus:outline-none focus:border-accent/50 transition-colors"
                    disabled={loading}
                  />
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-bold text-[var(--text-muted)] flex items-center gap-2">
                    <Clock size={16} /> {text.time_label}
                  </label>
                  <input 
                    type="text" 
                    value={availableTime}
                    onChange={(e) => setAvailableTime(e.target.value)}
                    placeholder={text.time_placeholder}
                    className="w-full bg-[var(--input-bg)] border border-[var(--border)] text-[var(--text-main)] rounded-xl px-4 py-3 focus:outline-none focus:border-accent/50 transition-colors"
                    disabled={loading}
                  />
                </div>
              </div>

              {error && (
                <div className="mb-6 p-4 bg-rose-500/10 text-rose-500 rounded-xl border border-rose-500/20 text-sm">
                  {error}
                </div>
              )}

              <button 
                onClick={handleGenerate}
                disabled={loading || !goal.trim() || !availableTime.trim()}
                className="w-full flex items-center justify-center gap-3 bg-accent text-black font-bold py-4 rounded-xl hover:bg-accent/90 transition-all disabled:opacity-50"
              >
                {loading ? (
                  <><Loader2 className="animate-spin" size={20} /> {text.generating}</>
                ) : (
                  <><BrainCircuit size={20} /> {text.generate}</>
                )}
              </button>
            </motion.div>
          )}
        </div>
      )}

      {loading && roadmap && (
        <div className="flex justify-center p-12">
          <Loader2 className="animate-spin text-accent" size={32} />
        </div>
      )}

      {roadmap && !loading && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 bg-[var(--bg-card)] border border-[var(--border)] rounded-2xl p-6 shadow-xl space-y-6">
              <h3 className="text-xl font-bold text-accent flex items-center gap-3 border-b border-[var(--border)] pb-4">
                <Target size={24} /> 
                {roadmap.trajectory_name || text.title}
              </h3>
              
              <div className="space-y-4">
                <h4 className="text-sm font-bold text-[var(--text-muted)] uppercase tracking-wider">{text.analysis}</h4>
                <div className="text-[var(--text-main)] text-sm prose prose-invert max-w-none leading-relaxed">
                  <Markdown>{typeof roadmap.analysis === 'string' ? roadmap.analysis : (roadmap.analysis?.deep_insights || "")}</Markdown>
                </div>
              </div>

              {roadmap.adaptive_logic && (
                <div className="p-4 bg-accent/5 border border-accent/20 rounded-xl">
                  <h4 className="text-sm font-bold text-accent mb-2">Адаптивная логика системы</h4>
                  <p className="text-[var(--text-main)] text-sm leading-relaxed">{roadmap.adaptive_logic}</p>
                </div>
              )}
            </div>

            <div className="space-y-6">
              <div className="bg-[var(--bg-card)] border border-[var(--border)] rounded-2xl p-6 shadow-xl space-y-4 h-full">
                <div>
                  <h4 className="text-sm font-bold text-emerald-500 mb-3">{text.strong_points}</h4>
                  <ul className="space-y-2">
                    {(roadmap.analysis?.strong_points_detailed || roadmap.strong_points)?.map((p: string, i: number) => (
                      <li key={i} className="text-sm text-[var(--text-main)] flex items-start gap-2">
                        <ArrowRight size={14} className="text-emerald-500 mt-1 flex-shrink-0" />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="pt-4 border-t border-[var(--border)]">
                  <h4 className="text-sm font-bold text-rose-500 mb-3">{text.weak_points}</h4>
                  <ul className="space-y-2">
                    {(roadmap.analysis?.weak_points_detailed || roadmap.weak_points)?.map((p: string, i: number) => (
                      <li key={i} className="text-sm text-[var(--text-main)] flex items-start gap-2">
                        <AlertTriangle size={14} className="text-rose-500 mt-1 flex-shrink-0" />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {roadmap.error_analysis && roadmap.error_analysis.length > 0 && (
            <div className="bg-[var(--bg-card)] border border-[var(--border)] rounded-2xl p-6 shadow-xl">
              <h3 className="text-lg font-bold text-[var(--text-main)] mb-6 flex items-center gap-2">
                <AlertTriangle size={20} className="text-rose-500" /> Разбор частых ошибок
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {roadmap.error_analysis.map((err: any, i: number) => (
                  <div key={i} className="p-4 bg-[var(--input-bg)] border border-[var(--border)] rounded-xl">
                    <h4 className="font-bold text-rose-400 mb-2">{err.error_type}</h4>
                    <p className="text-sm text-[var(--text-main)] text-opacity-90">{err.how_to_fix}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="bg-[var(--bg-card)] border border-[var(--border)] rounded-2xl p-6 shadow-xl">
            <h3 className="text-xl font-bold text-[var(--text-main)] mb-6 flex items-center gap-2">
              <Calendar size={24} className="text-accent" /> {text.roadmap}
            </h3>
            
            <div className="space-y-12">
              {roadmap.roadmap?.map((monthPlan: any, i: number) => (
                <div key={i} className="relative pl-6 md:pl-0">
                  <div className="absolute left-0 top-0 bottom-0 w-px bg-[var(--border)] md:hidden" />
                  
                  <h4 className="text-xl font-bold text-[var(--text-main)] mb-6 md:bg-[var(--border)]/30 md:px-4 md:py-2 md:rounded-xl md:inline-block relative">
                    <div className="absolute w-3 h-3 bg-accent rounded-full -left-[1.35rem] top-2 md:hidden shadow-[0_0_10px_rgba(var(--accent-rgb),0.5)]" />
                    {text.month} {monthPlan.month}
                  </h4>
                  
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {monthPlan.weeks?.map((weekPlan: any, j: number) => (
                      <div key={j} className="bg-[var(--input-bg)] border border-[var(--border)] rounded-xl p-6 flex flex-col hover:border-accent/30 transition-colors shadow-sm">
                        <div className="flex justify-between items-start mb-4">
                          <div className="text-sm font-bold text-[var(--text-muted)] uppercase tracking-wider">
                            {text.week} {weekPlan.week}: <span className="text-[var(--text-main)] normal-case">{weekPlan.focus}</span>
                          </div>
                          <span className={`text-[10px] px-2 py-1 rounded bg-[var(--bg-main)] font-bold uppercase tracking-wider ${
                            weekPlan.difficulty === 'hard' ? 'text-rose-500' :
                            weekPlan.difficulty === 'medium' ? 'text-amber-500' : 'text-emerald-500'
                          }`}>
                            {weekPlan.difficulty} • {weekPlan.tasks_count} задач
                          </span>
                        </div>
                        
                        <div className="flex-1 space-y-6">
                          {weekPlan.topics?.map((topic: any, k: number) => (
                            <div key={k} className="space-y-3">
                              <h5 className="font-bold text-accent text-lg">{topic.name || topic}</h5>
                              
                              {typeof topic === 'object' && (
                                <div className="space-y-3 text-sm">
                                  {topic.reason && <p className="text-[var(--text-main)]"><span className="text-[var(--text-muted)] font-medium">Зачем: </span>{topic.reason}</p>}
                                  {topic.skills_acquired && (
                                    <div>
                                      <span className="text-[var(--text-muted)] font-medium">Навыки: </span>
                                      <span className="text-[var(--text-main)]">{topic.skills_acquired.join(', ')}</span>
                                    </div>
                                  )}
                                  {topic.task_types && (
                                    <div>
                                      <span className="text-[var(--text-muted)] font-medium">Типы задач: </span>
                                      <span className="text-amber-400 font-mono text-[11px]">{topic.task_types.join(' | ')}</span>
                                    </div>
                                  )}
                                  {topic.common_mistakes && (
                                    <div>
                                      <span className="text-[var(--text-muted)] font-medium">Частые ошибки: </span>
                                      <span className="text-rose-400">{topic.common_mistakes.join(', ')}</span>
                                    </div>
                                  )}
                                  {topic.strategy && (
                                    <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-lg text-emerald-400">
                                      <span className="font-bold">Стратегия:</span> {topic.strategy}
                                    </div>
                                  )}
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="md:col-span-1 bg-[var(--bg-card)] border border-[var(--border)] rounded-2xl p-6 shadow-xl flex flex-col h-full">
               <h3 className="text-sm font-bold text-accent uppercase tracking-wider mb-4 flex items-center gap-2">
                 <BookOpen size={16} />
                 {text.recommendations}
               </h3>
               <ul className="space-y-3 text-sm text-[var(--text-main)]">
                 {roadmap.recommendations?.map((r: string, i: number) => (
                   <li key={i} className="flex items-start gap-2">
                     <ArrowRight size={16} className="text-accent flex-shrink-0 mt-0.5" />
                     <span className="opacity-90">{r}</span>
                   </li>
                 ))}
               </ul>
            </div>
            
            <div className="md:col-span-3 bg-[var(--bg-card)] border border-[var(--border)] rounded-2xl p-6 shadow-xl">
               <h3 className="text-lg font-bold text-[var(--text-main)] mb-6 flex items-center gap-2">
                 <Target size={20} className="text-accent" />
                 {text.prediction}
               </h3>
               <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                 <div className="space-y-2">
                   <div className="text-xs font-bold text-[var(--text-muted)] uppercase tracking-wider">{text.months_1}</div>
                   <div className="p-4 bg-[var(--input-bg)] border border-[var(--border)] rounded-xl text-[13px] text-[var(--text-main)] leading-relaxed h-full">
                     {roadmap.progress_prediction_detailed?.["1_month"] || roadmap.progress_prediction?.["1_month"]}
                   </div>
                 </div>
                 <div className="space-y-2">
                   <div className="text-xs font-bold text-[var(--text-muted)] uppercase tracking-wider">{text.months_3}</div>
                   <div className="p-4 bg-[var(--input-bg)] border border-[var(--border)] rounded-xl text-[13px] text-[var(--text-main)] leading-relaxed h-full">
                     {roadmap.progress_prediction_detailed?.["3_months"] || roadmap.progress_prediction?.["3_months"]}
                   </div>
                 </div>
                 <div className="space-y-2">
                   <div className="text-xs font-bold text-[var(--text-muted)] uppercase tracking-wider">{text.months_6}</div>
                   <div className="p-4 bg-accent/5 border border-accent/20 rounded-xl text-[13px] text-[var(--text-main)] leading-relaxed h-full font-medium">
                     {roadmap.progress_prediction_detailed?.["6_months"] || roadmap.progress_prediction?.["6_months"]}
                   </div>
                 </div>
               </div>
            </div>
          </div>
          
          <div className="flex justify-center pt-8 pb-4">
            <button
              onClick={handleReset}
              className="px-6 py-3 border border-[var(--border)] rounded-xl text-sm font-bold text-[var(--text-main)] hover:bg-[var(--input-bg)] hover:text-accent transition-colors"
            >
              {lang === 'ru' ? 'Заполнить и сгенерировать заново' : lang === 'kk' ? 'Қайта құру' : 'Re-generate Roadmap'}
            </button>
          </div>

        </motion.div>
      )}

    </div>
  );
};
