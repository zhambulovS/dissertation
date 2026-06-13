import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { BrainCircuit, Play, CheckCircle2, XCircle, Clock, Settings, ArrowLeft, Trash2, Plus } from 'lucide-react';
import { generateAiTests } from '../services/geminiService';

export const TestCasesAdmin = ({ lang, translations }: { lang: string, translations: any }) => {
  const t = translations[lang] || translations['en'];
  const [problems, setProblems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [generatingFor, setGeneratingFor] = useState<number | null>(null);
  const [results, setResults] = useState<Record<number, { success?: boolean, count?: number, error?: string }>>({});
  const [managingProblem, setManagingProblem] = useState<any | null>(null);

  useEffect(() => {
    if (!managingProblem) {
      fetchProblems();
    }
  }, [managingProblem]);

  const fetchProblems = async () => {
    setLoading(true);
    try {
      const res = await axios.get('/api/admin/problems-with-tests', { withCredentials: true });
      setProblems(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleGenerate = async (id: number) => {
    setGeneratingFor(id);
    try {
      // 1. Fetch problem details for the prompt
      const probRes = await axios.get(`/api/problems/${id}`);
      const prob = probRes.data;
      if (!prob) throw new Error("Problem not found");

      // 2. Generate with AI via frontend
      const generatedTests = await generateAiTests(prob);
      if (!Array.isArray(generatedTests)) throw new Error("Invalid format from AI");

      // 3. Save to backend
      const res = await axios.post(`/api/admin/problems/${id}/generate-tests`, { tests: generatedTests }, { withCredentials: true });
      setResults(prev => ({ ...prev, [id]: { success: true, count: res.data.count } }));
      
      // Update count locally
      setProblems(prev => prev.map(p => 
        p.id === id ? { ...p, test_cases_count: p.test_cases_count + res.data.count } : p
      ));
    } catch (err: any) {
      setResults(prev => ({ ...prev, [id]: { success: false, error: err.response?.data?.error || err.message } }));
    } finally {
      setGeneratingFor(null);
    }
  };

  if (managingProblem) {
    return (
      <TestManager 
        problem={managingProblem} 
        onBack={() => setManagingProblem(null)} 
        lang={lang} 
      />
    );
  }

  return (
    <div className="space-y-8 max-w-5xl">
      <header>
        <h2 className="text-3xl font-bold text-[var(--text-main)] mb-2 flex items-center gap-3">
          <BrainCircuit className="text-accent" />
          {t.admin_tests || "Test Generator"}
        </h2>
        <p className="text-[var(--text-muted)]">
          {lang === 'ru' ? 'Управление тестами и автоматическая генерация (ИИ) для задач.' 
            : lang === 'kk' ? 'Есептер үшін тестерді басқару және ЖИ көмегімен генерациялау.'
            : 'Manage test cases and generate automatically with AI.'}
        </p>
      </header>

      <div className="bg-[var(--bg-card)] border border-[var(--border)] rounded-2xl overflow-hidden shadow-xl">
        {loading ? (
          <div className="flex justify-center py-12">
            <div className="w-8 h-8 border-2 border-accent border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[var(--border)]/50 border-b border-[var(--border)]">
                  <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)] w-16 text-center">ID</th>
                  <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">{t.title}</th>
                  <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">{t.topic}</th>
                  <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)] text-center">{t.test_cases_count || "Tests"}</th>
                  <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)] text-right">{t.action}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border)]">
                {problems.map((problem) => (
                  <tr key={problem.id} className="hover:bg-accent/5 transition-all group">
                    <td className="px-6 py-5 text-center">
                      <span className="text-xs font-mono text-[var(--text-muted)]">{problem.id}</span>
                    </td>
                    <td className="px-6 py-5">
                      <p className="text-sm font-semibold text-[var(--text-main)]">{problem.title}</p>
                      {results[problem.id] && (
                        <div className="mt-1">
                          {results[problem.id].success ? (
                            <span className="text-[10px] text-emerald-500 flex items-center gap-1">
                              <CheckCircle2 size={12} /> +{results[problem.id].count} {lang === 'ru' ? 'сгенерировано' : 'added via AI'}
                            </span>
                          ) : (
                            <span className="text-[10px] text-rose-500 flex items-center gap-1">
                              <XCircle size={12} /> {results[problem.id].error}
                            </span>
                          )}
                        </div>
                      )}
                    </td>
                    <td className="px-6 py-5">
                      <span className="px-2 py-1 bg-[var(--border)] rounded text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                        {problem.topic}
                      </span>
                    </td>
                    <td className="px-6 py-5 text-center">
                      <span className={`inline-flex items-center justify-center px-2.5 py-1 rounded-full text-xs font-bold ${
                        problem.test_cases_count === 0 ? 'bg-rose-500/10 text-rose-500' : 
                        problem.test_cases_count < 3 ? 'bg-amber-500/10 text-amber-500' : 'bg-emerald-500/10 text-emerald-500'
                      }`}>
                        {problem.test_cases_count}
                      </span>
                    </td>
                    <td className="px-6 py-5 text-right flex items-center justify-end gap-2">
                       <button
                        onClick={() => handleGenerate(problem.id)}
                        disabled={generatingFor === problem.id}
                        className="inline-flex items-center gap-2 px-3 py-1.5 bg-accent/10 border border-accent/20 hover:bg-accent hover:text-black text-accent disabled:opacity-50 disabled:hover:bg-accent/10 disabled:hover:text-accent rounded-lg text-xs font-bold transition-all"
                      >
                        {generatingFor === problem.id ? (
                          <><Clock className="animate-spin" size={14} /> AI</>
                        ) : (
                          <><Play size={14} /> AI</>
                        )}
                      </button>
                      <button
                        onClick={() => setManagingProblem(problem)}
                        className="inline-flex items-center gap-2 px-3 py-1.5 bg-[var(--border)] hover:bg-[var(--text-main)] hover:text-[var(--bg-main)] text-[var(--text-muted)] rounded-lg text-xs font-bold transition-all"
                      >
                        <Settings size={14} /> {lang === 'ru' ? 'Вручную' : lang === 'kk' ? 'Қолмен' : 'Manage'}
                      </button>
                    </td>
                  </tr>
                ))}
                {problems.length === 0 && (
                  <tr>
                    <td colSpan={5} className="p-8 text-center text-[var(--text-muted)]">
                      {lang === 'ru' ? 'Нет задач' : lang === 'kk' ? 'Есептер жоқ' : 'No problems'}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

const TestManager = ({ problem, onBack, lang }: { problem: any, onBack: () => void, lang: string }) => {
  const [tests, setTests] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [newTest, setNewTest] = useState({ input: '', expected_output: '', is_sample: false });
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchTests();
  }, []);

  const fetchTests = async () => {
    setLoading(true);
    try {
      const res = await axios.get(`/api/admin/problems/${problem.id}/tests`, { withCredentials: true });
      setTests(res.data);
    } catch (err: any) {
      setError(err.response?.data?.error || err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async () => {
    if (!newTest.input.trim() || !newTest.expected_output.trim()) {
      setError(lang === 'ru' ? 'Заполните оба поля' : 'Fill all fields');
      return;
    }
    setSubmitting(true);
    setError(null);
    try {
      const res = await axios.post(`/api/admin/problems/${problem.id}/tests`, newTest, { withCredentials: true });
      setTests([...tests, res.data]);
      setNewTest({ input: '', expected_output: '', is_sample: false });
    } catch (err: any) {
      setError(err.response?.data?.error || err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (testId: number) => {
    if (!confirm(lang === 'ru' ? 'Удалить этот тест?' : 'Delete this test?')) return;
    try {
      await axios.delete(`/api/admin/tests/${testId}`, { withCredentials: true });
      setTests(tests.filter(t => t.id !== testId));
    } catch (err: any) {
      setError(err.response?.data?.error || err.message);
    }
  };

  return (
    <div className="space-y-6 max-w-4xl">
       <button 
        onClick={onBack}
        className="flex items-center gap-2 text-[var(--text-muted)] hover:text-[var(--text-main)] transition-colors mb-4"
      >
        <ArrowLeft size={20} />
        <span className="font-medium">{lang === 'ru' ? 'Назад к списку' : lang === 'kk' ? 'Артқа қайту' : 'Back to list'}</span>
      </button>

      <header>
        <h2 className="text-2xl font-bold text-[var(--text-main)]">{problem.title}</h2>
        <p className="text-[var(--text-muted)] text-sm">
          {lang === 'ru' ? 'Управление тестами для задачи' : 'Manage test cases for problem'} ID {problem.id}
        </p>
      </header>

      {error && (
        <div className="p-4 bg-rose-500/10 border border-rose-500/20 rounded-xl flex items-center gap-3 text-rose-500 text-sm">
          <XCircle size={18} />
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 gap-4">
        {loading ? (
          <div className="flex justify-center py-8"><div className="w-6 h-6 border-2 border-accent border-t-transparent rounded-full animate-spin"></div></div>
        ) : (
          tests.map((test, index) => (
            <div key={test.id} className="p-5 bg-[var(--bg-card)] border border-[var(--border)] rounded-2xl flex flex-col gap-4 relative group">
              <div className="flex justify-between items-center">
                <h4 className="text-[var(--text-main)] font-bold text-sm">
                  {lang === 'ru' ? 'Тест' : 'Test Case'} #{index + 1}
                </h4>
                <div className="flex items-center gap-3">
                  {test.is_sample && (
                    <span className="px-2 py-1 bg-accent/20 text-accent rounded text-[10px] font-bold uppercase tracking-wider">
                      SAMPLE
                    </span>
                  )}
                  <button onClick={() => handleDelete(test.id)} className="text-[var(--text-muted)] hover:text-rose-500 transition-colors p-1">
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">Input</div>
                  <pre className="p-3 bg-[var(--input-bg)] border border-[var(--border)] rounded-lg text-xs font-mono text-[var(--text-main)] overflow-x-auto">{test.input}</pre>
                </div>
                <div className="space-y-1">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">Expected Output</div>
                  <pre className="p-3 bg-[var(--input-bg)] border border-[var(--border)] rounded-lg text-xs font-mono text-[var(--text-main)] overflow-x-auto">{test.expected_output}</pre>
                </div>
              </div>
            </div>
          ))
        )}
        {!loading && tests.length === 0 && (
          <div className="p-8 text-center text-[var(--text-muted)] border border-[var(--border)] border-dashed rounded-2xl">
            {lang === 'ru' ? 'Тестов пока нет' : 'No tests yet'}
          </div>
        )}
      </div>

      <div className="p-6 bg-[var(--bg-card)] border border-accent/30 rounded-2xl shadow-xl space-y-4">
        <h3 className="text-lg font-bold text-[var(--text-main)]">{lang === 'ru' ? 'Добавить новый тест' : 'Add New Test'}</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)] ml-1">Input</label>
            <textarea 
              value={newTest.input}
              onChange={(e) => setNewTest({...newTest, input: e.target.value})}
              className="w-full h-32 bg-[var(--input-bg)] border border-[var(--border)] rounded-xl p-3 font-mono text-xs text-[var(--text-main)] focus:outline-none focus:border-accent/50 resize-none"
              placeholder="e.g. 5 7"
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)] ml-1">Expected Output</label>
            <textarea 
              value={newTest.expected_output}
              onChange={(e) => setNewTest({...newTest, expected_output: e.target.value})}
              className="w-full h-32 bg-[var(--input-bg)] border border-[var(--border)] rounded-xl p-3 font-mono text-xs text-[var(--text-main)] focus:outline-none focus:border-accent/50 resize-none"
              placeholder="e.g. 12"
            />
          </div>
        </div>
        <div className="flex items-center justify-between pt-2">
          <label className="flex items-center gap-2 cursor-pointer group">
            <input 
              type="checkbox" 
              checked={newTest.is_sample}
              onChange={(e) => setNewTest({...newTest, is_sample: e.target.checked})}
              className="w-4 h-4 rounded border-[var(--border)] text-accent focus:ring-accent bg-[var(--input-bg)]"
            />
            <span className="text-sm font-medium text-[var(--text-muted)] group-hover:text-[var(--text-main)] transition-colors">
              {lang === 'ru' ? 'Показывать как пример (Sample)' : 'Show as Sample Test'}
            </span>
          </label>
          <button 
            onClick={handleCreate}
            disabled={submitting}
            className="px-6 py-2 bg-accent text-black hover:bg-accent/80 font-bold rounded-xl transition-all disabled:opacity-50 flex items-center gap-2"
          >
            {submitting ? <Clock className="animate-spin" size={16} /> : <Plus size={16} />}
            {lang === 'ru' ? 'Добавить' : 'Add Test'}
          </button>
        </div>
      </div>
    </div>
  );
};
