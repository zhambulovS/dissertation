/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo } from 'react';
import { 
  LayoutDashboard, 
  BookOpen, 
  Code2, 
  Settings, 
  LogOut, 
  User, 
  ChevronRight, 
  Trophy, 
  Target, 
  Zap,
  BarChart3,
  Search,
  Filter,
  CheckCircle2,
  XCircle,
  Clock,
  Play,
  Camera,
  Globe,
  Github,
  Linkedin,
  MapPin,
  Phone,
  Calendar,
  GraduationCap,
  TrendingUp,
  TrendingDown,
  BrainCircuit,
  Sparkles,
  AlertCircle,
  ArrowLeft
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  RadarChart, 
  PolarGrid, 
  PolarAngleAxis, 
  PolarRadiusAxis, 
  Radar,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar
} from 'recharts';
import CodeMirror from '@uiw/react-codemirror';
import { cpp } from '@codemirror/lang-cpp';
import { python } from '@codemirror/lang-python';
import axios from 'axios';
import { translateProblems, generateAiAnalysis } from './services/geminiService';
axios.defaults.withCredentials = true;
import { ActivityCalendar } from 'react-activity-calendar';
import Markdown from 'react-markdown';
import { problemTranslations } from './data/problemTranslations';

import { TheoryPage } from './pages/TheoryPage';
import { theoryTopics as theoryTopicsRu } from './data/theoryData';
import { TestCasesAdmin } from './components/TestCasesAdmin';
import { AIMentor } from './components/AIMentor';

// --- Types ---
interface User {
  id: number;
  username: string;
  full_name: string;
  role: 'student' | 'teacher';
  grade?: number;
  avatar_url?: string;
  bg_url?: string;
  bio?: string;
  location?: string;
  website?: string;
  github_url?: string;
  linkedin_url?: string;
  school?: string;
  phone?: string;
  birthday?: string;
  preferred_language?: string;
  olympiad_experience?: string;
}

const translations: any = {
  kk: {
    dashboard: "Басты бет",
    leaderboard: "Рейтинг",
    problems: "Есептер",
    compiler: "Компилятор",
    stats: "Статистика",
    mentor: "Траектория",
    profile: "Профиль",
    logout: "Шығу",
    welcome: "Қош келдіңіз",
    today_plan: "Бүгінгі оқу жоспарыңыз дайын.",
    recommendations: "Бүгінгі ұсыныстар",
    performance: "Көрсеткіштер",
    solved: "Шешілді",
    accuracy: "Дәлдік",
    appearance: "Сыртқы түрі",
    language: "Тіл",
    rank: "Рейтинг",
    mastery: "Меңгеру деңгейі",
    achievements: "Жетістіктер",
    view_profile: "Профильді көру",
    search: "Іздеу...",
    theory: "Теория",
    solve: "Шешу",
    solved_action: "Шешілді",
    not_solved_action: "Шешілмеді",
    status: "Күйі",
    title: "Атауы",
    topic: "Тақырып",
    difficulty: "Қиындығы",
    action: "Әрекет",
    run_code: "Кодты жіберу",
    executing: "Орындалуда...",
    input: "Кіріс деректері",
    output: "Нәтиже",
    all: "Барлығы",
    easy: "Оңай",
    medium: "Орташа",
    hard: "Қиын",
    mastery_progress: "Меңгеру прогресі",
    quick_stats: "Қысқаша статистика",
    total_attempts: "Барлық талпыныстар",
    global_rank: "Әлемдік рейтинг",
    solved_dynamics: "Шешілген есептер динамикасы",
    activity_calendar: "Белсенділік күнтізбесі",
    solved_all_time: "барлық уақытта шешілді",
    solved_last_year: "соңғы жылда шешілді",
    solved_last_month: "соңғы айда шешілді",
    streak_max: "қатарынан макс.",
    streak_last_year: "соңғы жылда қатарынан",
    streak_last_month: "соңғы айда қатарынан",
    submission_dist: "Тапсырыстар күйінің үлесі",
    edit_profile: "Профильді өңдеу",
    avatar_url: "Аватар сілтемесі",
    bg_url: "Фон сілтемесі",
    bio: "Өзіңіз туралы",
    location: "Орналасқан жері",
    website: "Веб-сайт",
    github: "GitHub",
    linkedin: "LinkedIn",
    school: "Мектеп/Университет",
    phone: "Телефон",
    birthday: "Туған күні",
    preferred_language: "Бағдарламалау тілі",
    olympiad_experience: "Олимпиадалық тәжірибе",
    save: "Сақтау",
    login: "Кіру",
    register: "Тіркелу",
    sign_in: "Кіру",
    create_account: "Тіркелгі жасау",
    username: "Пайдаланушы аты",
    password: "Құпия сөз",
    full_name: "Толық аты-жөні",
    email: "Электрондық пошта",
    next_gen: "Информатикадан дайындықтың жаңа буыны.",
    initializing: "СИСТЕМА_ІСКЕ_ҚОСЫЛУДА...",
    expand_sidebar: "Бүйірлік тақтаны ашу (Ctrl+B)",
    cancel: "Болдырмау",
    test_cases: "Тест жағдайлары",
    time: "Уақыт",
    memory: "Жад",
    expected: "Күтілетін",
    actual: "Нақты",
    passed: "Өтті",
    wrong_answer: "Қате жауап",
    time_limit_exceeded: "Уақыт шегінен асты",
    compilation_error: "Компиляция қатесі",
    runtime_error: "Орындалу қатесі",
    memory_limit_exceeded: "Жад шегінен асты",
    failed: "Сәтсіз",
    problem_statement: "Есептің шарты",
    input_format: "Кіріс форматы",
    output_format: "Шығыс форматы",
    sample_input: "Мысал кіріс",
    sample_output: "Мысал шығыс",
    import: "Импорт",
    import_problems: "Есептерді импорттау",
    import_desc: "Есептер мен тесттерді JSON форматында жүктеңіз.",
    paste_json: "JSON кодын осында қойыңыз",
    import_btn: "Импорттауды бастау",
    import_results: "Импорт нәтижелері",
    import_success: "Сәтті қосылды",
    import_error: "Қате",
    error: "Қате:",
    translate_all: "Барлығын аудару (AI)",
    translate_task: "Есепті аудару",
    translating: "Аудару...",
    admin_tests: "Тест генераторы",
    generate: "AI Генерациялау",
    generating: "Генерациялануда...",
    test_cases_count: "Тест саны",
    submission_history: "Шешімдер тарихы",
    no_submissions: "Сіз әлі шешім жіберген жоқсыз",
    settings: "Баптаулар",
    about_me: "Мен туралы",
    not_specified: "Көрсетілмеген",
    profile_updated: "Профиль сәтті жаңартылды!",
    translation_failed: "Аударма сәтсіз аяқталды. API кілтін тексеріңіз немесе кейінірек қайталаңыз.",
    update_failed: "Жаңарту сәтсіз аяқталды:",
    login_failed: "Кіру сәтсіз аяқталды:",
    registration_success: "Тіркелу сәтті аяқталды, жүйеге кіріңіз.",
    registration_failed: "Тіркелу сәтсіз аяқталды:",
    problems_desc: "Информатика есептерінің жинағын зерттеңіз.",
    compiler_desc: "Алгоритмдеріңізді оқшауланған ортада тексеріңіз.",
    stats_desc: "Оқу үлгеріміңіздің толық талдауы.",
    problems_solved: "есеп шығарылды",
    no_mastery_data: "Әзірге шеберлік деректері жоқ. Есептерді шығаруды бастаңыз!",
    no_achievements: "Әзірге жетістіктер жоқ. Шығаруды жалғастырыңыз!",
    grade: "Сынып",
    na: "Көрсетілмеген",
    enter_input: "Енгізуді осында жазыңыз...",
    run_code_results: "Нәтижелерді көру үшін кодты іске қосыңыз...",
    no_output: "Ешқандай нәтиже шықпады.",
    placeholder_bio: "Өзіңіз туралы айтып беріңіз...",
    placeholder_school: "НЗМ, РФММ, т.б.",
    placeholder_location: "Алматы, Қазақстан",
    placeholder_lang: "C++, Python, т.б.",
    placeholder_exp: "Олимпиадалық тәжірибеңізді сипаттаңыз..."
  },
  ru: {
    dashboard: "Главная",
    leaderboard: "Рейтинг",
    problems: "Задачи",
    compiler: "Компилятор",
    stats: "Статистика",
    mentor: "Траектория",
    profile: "Профиль",
    logout: "Выйти",
    welcome: "Добро пожаловать",
    today_plan: "Ваш план обучения на сегодня готов.",
    recommendations: "Рекомендации на сегодня",
    performance: "Производительность",
    solved: "Решено",
    accuracy: "Точность",
    appearance: "Внешний вид",
    language: "Язык",
    rank: "Рейтинг",
    mastery: "Уровень владения",
    achievements: "Достижения",
    view_profile: "Профиль",
    search: "Поиск...",
    theory: "Теория",
    solve: "Решить",
    solved_action: "Решено",
    not_solved_action: "Не решено",
    status: "Статус",
    title: "Название",
    topic: "Тема",
    difficulty: "Сложность",
    action: "Действие",
    run_code: "Запустить",
    executing: "Выполнение...",
    input: "Входные данные",
    output: "Консоль",
    all: "Все",
    easy: "Легко",
    medium: "Средне",
    hard: "Сложно",
    mastery_progress: "Прогресс владения",
    quick_stats: "Краткая статистика",
    total_attempts: "Всего попыток",
    global_rank: "Мировой рейтинг",
    solved_dynamics: "Динамика решенных задач",
    activity_calendar: "Календарь активности",
    solved_all_time: "задач решено за всё время",
    solved_last_year: "задач решено за последний год",
    solved_last_month: "задачи решено за последний месяц",
    streak_max: "дней подряд макс.",
    streak_last_year: "дней подряд за последний год",
    streak_last_month: "день подряд за последний месяц",
    submission_dist: "Распределение статусов",
    edit_profile: "Редактировать профиль",
    avatar_url: "Ссылка на аватар",
    bg_url: "Ссылка на фон",
    bio: "О себе",
    location: "Местоположение",
    website: "Веб-сайт",
    github: "GitHub",
    linkedin: "LinkedIn",
    school: "Школа/Университет",
    phone: "Телефон",
    birthday: "Дата рождения",
    preferred_language: "Язык программирования",
    olympiad_experience: "Олимпийский опыт",
    save: "Сохранить",
    login: "Вход",
    register: "Регистрация",
    sign_in: "Войти",
    create_account: "Создать аккаунт",
    username: "Имя пользователя",
    password: "Пароль",
    full_name: "Полное имя",
    email: "Электронная почта",
    next_gen: "Новое поколение подготовки по информатике.",
    initializing: "СИСТЕМА_ИНИЦИАЛИЗИРУЕТСЯ...",
    expand_sidebar: "Развернуть боковую панель (Ctrl+B)",
    cancel: "Отмена",
    test_cases: "Тест-кейсы",
    time: "Время",
    memory: "Память",
    expected: "Ожидалось",
    actual: "Получено",
    passed: "Пройден",
    wrong_answer: "Неверный ответ",
    time_limit_exceeded: "Превышен лимит времени",
    compilation_error: "Ошибка компиляции",
    runtime_error: "Ошибка выполнения",
    memory_limit_exceeded: "Превышен лимит памяти",
    failed: "Ошибка",
    problem_statement: "Условие задачи",
    input_format: "Формат входных данных",
    output_format: "Формат выходных данных",
    sample_input: "Пример ввода",
    sample_output: "Пример вывода",
    import: "Импорт",
    import_problems: "Импорт задач",
    import_desc: "Загрузите задачи и тесты в формате JSON.",
    paste_json: "Вставьте JSON код здесь",
    import_btn: "Начать импорт",
    import_results: "Результаты импорта",
    import_success: "Успешно добавлено",
    import_error: "Ошибка",
    error: "Ошибка:",
    translate_all: "Перевести всё (AI)",
    translate_task: "Перевести задачу",
    translating: "Перевод...",
    admin_tests: "Генератор тестов",
    generate: "Сгенерировать AI",
    generating: "Генерация...",
    test_cases_count: "Кол-во тестов",
    submission_history: "История решений",
    no_submissions: "Вы еще не отправляли решений",
    settings: "Настройки",
    about_me: "Обо мне",
    not_specified: "Не указано",
    profile_updated: "Профиль успешно обновлен!",
    translation_failed: "Ошибка перевода. Проверьте API ключ или попробуйте позже.",
    update_failed: "Ошибка обновления:",
    login_failed: "Ошибка входа:",
    registration_success: "Регистрация успешна, пожалуйста, войдите.",
    registration_failed: "Ошибка регистрации:",
    problems_desc: "Изучите нашу коллекцию задач по информатике.",
    compiler_desc: "Тестируйте свои алгоритмы в изолированной среде.",
    stats_desc: "Подробный анализ вашего прогресса в обучении.",
    problems_solved: "задач решено",
    no_mastery_data: "Пока нет данных о мастерстве. Начните решать задачи!",
    no_achievements: "Пока нет достижений. Продолжайте решать!",
    grade: "Класс",
    na: "Н/Д",
    enter_input: "Введите данные здесь...",
    run_code_results: "Запустите код, чтобы увидеть результаты...",
    no_output: "Нет вывода.",
    placeholder_bio: "Расскажите о себе...",
    placeholder_school: "НИШ, РФМШ и т.д.",
    placeholder_location: "Алматы, Казахстан",
    placeholder_lang: "C++, Python и т.д.",
    placeholder_exp: "Опишите свой олимпиадный опыт..."
  },
  en: {
    dashboard: "Dashboard",
    leaderboard: "Leaderboard",
    problems: "Problems",
    compiler: "Compiler",
    stats: "Statistics",
    mentor: "Trajectory",
    profile: "Profile",
    logout: "Logout",
    welcome: "Welcome",
    today_plan: "Your learning plan for today is ready.",
    recommendations: "Today's Recommendations",
    performance: "Performance",
    solved: "Solved",
    accuracy: "Accuracy",
    appearance: "Appearance",
    language: "Language",
    rank: "Rank",
    mastery: "Mastery Level",
    achievements: "Achievements",
    view_profile: "View Profile",
    search: "Search...",
    theory: "Theory",
    solve: "Solve",
    solved_action: "Solved",
    not_solved_action: "Not solved",
    status: "Status",
    title: "Title",
    topic: "Topic",
    difficulty: "Difficulty",
    action: "Action",
    run_code: "Run Code",
    executing: "Executing...",
    input: "Input",
    output: "Output",
    all: "All",
    easy: "Easy",
    medium: "Medium",
    hard: "Hard",
    mastery_progress: "Mastery Progress",
    quick_stats: "Quick Stats",
    total_attempts: "Total Attempts",
    global_rank: "Global Rank",
    solved_dynamics: "Solved Problems Dynamics",
    activity_calendar: "Activity Calendar",
    solved_all_time: "solved all time",
    solved_last_year: "solved last year",
    solved_last_month: "solved last month",
    streak_max: "max streak",
    streak_last_year: "streak last year",
    streak_last_month: "streak last month",
    submission_dist: "Submission Status Distribution",
    edit_profile: "Edit Profile",
    avatar_url: "Avatar URL",
    bg_url: "Background URL",
    bio: "Bio",
    location: "Location",
    website: "Website",
    github: "GitHub",
    linkedin: "LinkedIn",
    school: "School/University",
    phone: "Phone",
    birthday: "Birthday",
    preferred_language: "Programming Language",
    olympiad_experience: "Olympiad Experience",
    save: "Save",
    login: "Login",
    register: "Register",
    sign_in: "Sign In",
    create_account: "Create Account",
    username: "Username",
    password: "Password",
    full_name: "Full Name",
    email: "Email",
    next_gen: "Next generation of informatics preparation.",
    initializing: "SYSTEM_INITIALIZING...",
    expand_sidebar: "Expand Sidebar (Ctrl+B)",
    cancel: "Cancel",
    test_cases: "Test Cases",
    time: "Time",
    memory: "Memory",
    expected: "Expected",
    actual: "Actual",
    passed: "Passed",
    wrong_answer: "Wrong Answer",
    time_limit_exceeded: "Time Limit Exceeded",
    compilation_error: "Compilation Error",
    runtime_error: "Runtime Error",
    memory_limit_exceeded: "Memory Limit Exceeded",
    failed: "Failed",
    problem_statement: "Problem Statement",
    input_format: "Input Format",
    output_format: "Output Format",
    sample_input: "Sample Input",
    sample_output: "Sample Output",
    import: "Import",
    import_problems: "Import Problems",
    import_desc: "Upload problems and tests in JSON format.",
    paste_json: "Paste JSON code here",
    import_btn: "Start Import",
    import_results: "Import Results",
    import_success: "Successfully added",
    import_error: "Error",
    error: "Error:",
    translate_all: "Translate All (AI)",
    translate_task: "Translate Task",
    translating: "Translating...",
    admin_tests: "Test Generator",
    generate: "Generate via AI",
    generating: "Generating...",
    test_cases_count: "Test Cases Count",
    submission_history: "Submission History",
    no_submissions: "You haven't submitted any solutions yet",
    settings: "Settings",
    about_me: "About Me",
    not_specified: "Not specified",
    profile_updated: "Profile updated successfully!",
    translation_failed: "Translation failed. Please check your API key or try again later.",
    update_failed: "Update failed:",
    login_failed: "Login failed:",
    registration_success: "Registration successful, please login.",
    registration_failed: "Registration failed:",
    problems_desc: "Explore our collection of informatics problems.",
    compiler_desc: "Test your algorithms in a sandboxed environment.",
    stats_desc: "Detailed breakdown of your learning progress.",
    problems_solved: "problems solved",
    no_mastery_data: "No mastery data yet. Start solving problems!",
    no_achievements: "No achievements earned yet. Keep solving!",
    grade: "Grade",
    na: "N/A",
    enter_input: "Enter input here...",
    run_code_results: "Run your code to see results here...",
    no_output: "No output produced.",
    placeholder_bio: "Tell us about yourself...",
    placeholder_school: "NIS, RFMSH, etc.",
    placeholder_location: "Almaty, Kazakhstan",
    placeholder_lang: "C++, Python, etc.",
    placeholder_exp: "Describe your olympiad experience..."
  }
};

interface Problem {
  id: number;
  title: string;
  description: string;
  topic: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  time_limit: number;
  memory_limit: number;
  input_format: string;
  output_format: string;
  sample_input: string;
  sample_output: string;
  is_solved?: boolean;
}

// --- Components ---

const Navbar = ({ user, onLogout, activeTab, setActiveTab, lang, isCollapsed, onToggle }: { user: User | null, onLogout: () => void, activeTab: string, setActiveTab: (t: string) => void, lang: string, isCollapsed: boolean, onToggle: () => void }) => {
  const t = translations[lang];
  return (
    <nav className={`fixed left-0 top-0 h-screen ${isCollapsed ? 'w-16' : 'w-64'} bg-[var(--bg-nav)]/80 backdrop-blur-xl border-r border-[var(--border)] flex flex-col p-3 z-50 transition-all duration-500 ease-in-out`}>
      <div className={`flex items-center ${isCollapsed ? 'justify-center' : 'justify-between'} mb-12 px-1`}>
        <div className="flex items-center gap-3 overflow-hidden">
          <div className="w-10 h-10 bg-accent rounded-xl flex-shrink-0 flex items-center justify-center shadow-accent transition-transform duration-500 hover:scale-110">
            <Zap className="text-black w-6 h-6 fill-current" />
          </div>
          {!isCollapsed && (
            <motion.h1 
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-2xl font-bold tracking-tight text-[var(--text-main)] whitespace-nowrap"
            >
              OlympAI
            </motion.h1>
          )}
        </div>
        {!isCollapsed && (
          <button onClick={onToggle} className="p-2 hover:bg-[var(--border)] rounded-lg text-[var(--text-muted)] hover:text-[var(--text-main)] transition-all">
            <ChevronRight className="rotate-180" size={20} />
          </button>
        )}
      </div>

      <div className="flex-1 space-y-2">
        <NavItem icon={<LayoutDashboard size={20} />} label={t.dashboard} active={activeTab === 'dashboard'} onClick={() => setActiveTab('dashboard')} isCollapsed={isCollapsed} />
        <NavItem icon={<Trophy size={20} />} label={t.leaderboard} active={activeTab === 'leaderboard'} onClick={() => setActiveTab('leaderboard')} isCollapsed={isCollapsed} />
        <NavItem icon={<BookOpen size={20} />} label={t.problems} active={activeTab === 'problems'} onClick={() => setActiveTab('problems')} isCollapsed={isCollapsed} />
        <NavItem icon={<GraduationCap size={20} />} label={t.theory} active={activeTab === 'theory'} onClick={() => setActiveTab('theory')} isCollapsed={isCollapsed} />
        <NavItem icon={<Code2 size={20} />} label={t.compiler} active={activeTab === 'compiler'} onClick={() => setActiveTab('compiler')} isCollapsed={isCollapsed} />
        <NavItem icon={<BarChart3 size={20} />} label={t.stats} active={activeTab === 'stats'} onClick={() => setActiveTab('stats')} isCollapsed={isCollapsed} />
        <NavItem icon={<BrainCircuit size={20} />} label={t.mentor} active={activeTab === 'mentor'} onClick={() => setActiveTab('mentor')} isCollapsed={isCollapsed} />
        {user?.role === 'teacher' && (
          <>
            <NavItem icon={<Settings size={20} />} label={t.import} active={activeTab === 'import'} onClick={() => setActiveTab('import')} isCollapsed={isCollapsed} />
            <NavItem icon={<BrainCircuit size={20} />} label={t.admin_tests} active={activeTab === 'admin_tests'} onClick={() => setActiveTab('admin_tests')} isCollapsed={isCollapsed} />
          </>
        )}
      </div>

      <div className="pt-6 border-t border-[var(--border)] space-y-4">
        {isCollapsed && (
          <button 
            onClick={onToggle}
            className="w-full flex items-center justify-center p-2 text-[var(--text-muted)] hover:text-accent transition-colors"
            title={t.expand_sidebar}
          >
            <ChevronRight size={20} />
          </button>
        )}
        <button 
          onClick={() => setActiveTab('profile')}
          className={`w-full flex items-center gap-3 px-3 py-3 rounded-xl transition-all ${
            activeTab === 'profile' ? 'bg-[var(--border)] text-[var(--text-main)]' : 'text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-[var(--border)]'
          }`}
        >
          <div className="w-8 h-8 rounded-full bg-accent/20 flex-shrink-0 flex items-center justify-center overflow-hidden border border-accent/20">
            {user?.avatar_url ? (
              <img src={user.avatar_url} alt="Avatar" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            ) : (
              <User size={16} className="text-accent" />
            )}
          </div>
          {!isCollapsed && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex-1 text-left overflow-hidden"
            >
              <p className="text-sm font-medium truncate text-[var(--text-main)]">{user?.full_name}</p>
              <p className="text-[10px] text-[var(--text-muted)] uppercase tracking-wider">{t.view_profile}</p>
            </motion.div>
          )}
        </button>
        <button 
          onClick={onLogout}
          className={`w-full flex items-center ${isCollapsed ? 'justify-center' : 'gap-3'} px-3 py-3 text-rose-500/60 hover:text-rose-500 hover:bg-rose-500/5 rounded-xl transition-all`}
        >
          <LogOut size={20} className="flex-shrink-0" />
          {!isCollapsed && <span className="text-sm font-medium">{t.logout}</span>}
        </button>
      </div>
    </nav>
  );
};

const NavItem = ({ icon, label, active, onClick, isCollapsed }: { icon: React.ReactNode, label: string, active?: boolean, onClick: () => void, isCollapsed: boolean }) => (
  <button 
    onClick={onClick}
    className={`w-full flex items-center ${isCollapsed ? 'justify-center' : 'gap-3'} px-3 py-3 rounded-xl transition-all duration-300 group relative ${
      active ? 'bg-accent text-black shadow-accent' : 'text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-[var(--border)]'
    }`}
    title={isCollapsed ? label : undefined}
  >
    <span className={`flex-shrink-0 transition-transform duration-300 ${active ? 'text-black' : 'group-hover:text-accent group-hover:scale-110'}`}>{icon}</span>
    {!isCollapsed && (
      <motion.span 
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        className="text-sm font-medium whitespace-nowrap"
      >
        {label}
      </motion.span>
    )}
    {isCollapsed && active && (
      <div className="absolute left-0 w-1 h-6 bg-black rounded-r-full" />
    )}
  </button>
);

const AIAssistantWidget = ({ user, stats, recommendations, lang }: { user: User | null, stats: any, recommendations: Problem[], lang: string }) => {
  const [analysis, setAnalysis] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Only generate if we have stats and haven't generated yet
    if (!stats || analysis || loading || error) return;

    const generateAnalysis = async () => {
      setLoading(true);
      setError(null);
      try {
        const targetLang = lang === 'ru' ? 'Russian' : lang === 'kk' ? 'Kazakh' : 'English';
        const parsed = await generateAiAnalysis(user, stats, recommendations, targetLang);
        setAnalysis(parsed);
      } catch (err: any) {
        console.error(err);
        setError(err.message || "An error occurred.");
      } finally {
        setLoading(false);
      }
    };

    generateAnalysis();
  }, [stats, recommendations, lang, user]);

  if (loading) {
    return (
      <div className="bg-[var(--bg-card)] border border-[var(--border)] p-6 rounded-2xl flex flex-col items-center justify-center py-12 space-y-4">
        <div className="relative">
          <div className="w-12 h-12 border-4 border-accent/30 rounded-full"></div>
          <div className="w-12 h-12 border-4 border-accent border-t-transparent rounded-full animate-spin absolute top-0 left-0"></div>
          <Sparkles className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-accent w-5 h-5 animate-pulse" />
        </div>
        <p className="text-sm font-medium text-[var(--text-muted)] animate-pulse">
          {lang === 'ru' ? 'AI анализирует ваш прогресс...' : lang === 'kk' ? 'AI сіздің прогресіңізді талдауда...' : 'AI is analyzing your progress...'}
        </p>
      </div>
    );
  }

  if (error) {
    return null; // Hide widget if error occurs to keep dashboard clean
  }

  if (!analysis) return null;

  return (
    <div className="bg-[var(--bg-card)] border border-[var(--border)] p-6 rounded-2xl space-y-6 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-accent/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none" />
      
      <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 relative z-10">
        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center border border-accent/20">
              <BrainCircuit className="text-accent w-5 h-5" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-[var(--text-main)]">
                {lang === 'ru' ? 'AI План Обучения' : lang === 'kk' ? 'AI Оқу Жоспары' : 'AI Learning Path'}
              </h3>
              <div className="flex items-center gap-2 mt-1">
                <span className="px-2.5 py-0.5 rounded-full bg-[var(--border)] text-[10px] font-bold uppercase tracking-wider text-[var(--text-main)]">
                  {analysis.level}
                </span>
              </div>
            </div>
          </div>
          <p className="text-sm text-[var(--text-muted)] max-w-2xl mt-2 leading-relaxed">
            {analysis.summary}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 relative z-10">
        <div className="bg-emerald-500/5 border border-emerald-500/10 p-4 rounded-xl space-y-3">
          <div className="flex items-center gap-2 text-emerald-500 font-medium text-sm">
            <TrendingUp size={16} />
            {lang === 'ru' ? 'Сильные стороны' : lang === 'kk' ? 'Мықты тұстары' : 'Strengths'}
          </div>
          <div className="flex flex-wrap gap-2">
            {analysis.strengths?.length > 0 ? analysis.strengths.map((s: string, i: number) => (
              <span key={i} className="px-2.5 py-1 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 rounded-lg text-xs font-medium">
                {s}
              </span>
            )) : (
              <span className="text-xs text-[var(--text-muted)]">-</span>
            )}
          </div>
        </div>

        <div className="bg-rose-500/5 border border-rose-500/10 p-4 rounded-xl space-y-3">
          <div className="flex items-center gap-2 text-rose-500 font-medium text-sm">
            <TrendingDown size={16} />
            {lang === 'ru' ? 'Зоны роста' : lang === 'kk' ? 'Өсу аймақтары' : 'Areas for Growth'}
          </div>
          <div className="flex flex-wrap gap-2">
            {analysis.weaknesses?.length > 0 ? analysis.weaknesses.map((w: string, i: number) => (
              <span key={i} className="px-2.5 py-1 bg-rose-500/10 text-rose-600 dark:text-rose-400 rounded-lg text-xs font-medium">
                {w}
              </span>
            )) : (
              <span className="text-xs text-[var(--text-muted)]">-</span>
            )}
          </div>
        </div>
      </div>

      <div className="bg-blue-500/5 border border-blue-500/10 p-4 rounded-xl relative z-10">
        <div className="flex items-start gap-3">
          <div className="mt-0.5">
            <BookOpen className="text-blue-500 w-5 h-5" />
          </div>
          <div>
            <h4 className="text-sm font-medium text-blue-600 dark:text-blue-400 mb-1">
              {lang === 'ru' ? 'Что изучать дальше?' : lang === 'kk' ? 'Келесі не оқу керек?' : 'What to study next?'}
            </h4>
            <p className="text-sm text-[var(--text-main)]">
              {analysis.study_next}
            </p>
          </div>
        </div>
      </div>

      {analysis.recommended_problems?.length > 0 && (
        <div className="space-y-3 relative z-10">
          <h4 className="text-sm font-semibold text-[var(--text-main)] flex items-center gap-2">
            <Target className="text-accent w-4 h-4" />
            {lang === 'ru' ? 'Рекомендуемые задачи' : lang === 'kk' ? 'Ұсынылатын есептер' : 'Recommended Problems'}
          </h4>
          <div className="grid grid-cols-1 gap-3">
            {analysis.recommended_problems.map((p: any, i: number) => (
              <div key={i} className="bg-[var(--bg-main)] border border-[var(--border)] p-4 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 group">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${
                      p.difficulty === 'Easy' || p.difficulty === 'Оңай' || p.difficulty === 'Легко' ? 'bg-emerald-500/10 text-emerald-500' :
                      p.difficulty === 'Medium' || p.difficulty === 'Орташа' || p.difficulty === 'Средне' ? 'bg-amber-500/10 text-amber-500' :
                      'bg-rose-500/10 text-rose-500'
                    }`}>
                      {p.difficulty}
                    </span>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">{p.topic}</span>
                  </div>
                  <h5 className="text-sm font-medium text-[var(--text-main)]">{p.title}</h5>
                  <p className="text-xs text-[var(--text-muted)]">{p.reason}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

const NewsWidget = ({ user, lang }: { user: User | null, lang: string }) => {
  const t = translations[lang];
  const [news, setNews] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ title: '', content: '' });

  useEffect(() => {
    fetchNews();
  }, []);

  const fetchNews = async () => {
    try {
      const res = await axios.get('/api/news');
      setNews(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddNews = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await axios.post('/api/admin/news', formData);
      setFormData({ title: '', content: '' });
      setShowForm(false);
      fetchNews();
    } catch (err) {
      console.error(err);
      alert(t.error);
    }
  };

  const handleDeleteNews = async (id: number) => {
    try {
      await axios.delete(`/api/admin/news/${id}`);
      fetchNews();
    } catch (err) {
      console.error(err);
      alert(t.error);
    }
  };

  const handleReaction = async (id: number, emoji: string) => {
    if (!user) return alert(lang === 'ru' ? 'Сначала войдите в систему!' : lang === 'kk' ? 'Алдымен жүйеге кіріңіз!' : 'Please login first!');
    try {
      const res = await axios.post(`/api/news/${id}/reaction`, { emoji });
      setNews(news.map(n => n.id === id ? { ...n, metadata: res.data.metadata } : n));
    } catch (err) {
      console.error(err);
    }
  };

  const formatDate = (isoString: string) => {
    try {
      return new Intl.DateTimeFormat(lang === 'ru' ? 'ru-RU' : lang === 'kk' ? 'kk-KZ' : 'en-US', {
        year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit'
      }).format(new Date(isoString));
    } catch(e) { return isoString; }
  };

  return (
    <div className="bg-[var(--bg-card)] border border-[var(--border)] p-6 rounded-2xl space-y-6">
      <div className="flex items-center justify-between border-b border-[var(--border)] pb-4">
        <div>
          <h3 className="text-xl font-bold text-[var(--text-main)] flex items-center gap-2">
            <Globe className="text-accent w-5 h-5" />
            {t.news || (lang === 'ru' ? 'Новости и обновления' : lang === 'kk' ? 'Жаңалықтар мен жаңартулар' : 'News & Updates')}
          </h3>
          <p className="text-sm text-[var(--text-muted)] mt-1">
            {lang === 'ru' ? 'Последние события нашей платформы' : lang === 'kk' ? 'Платформамыздың соңғы оқиғалары' : 'Latest updates from our platform'}
          </p>
        </div>
        {user?.role === 'teacher' && (
          <button 
            onClick={() => setShowForm(!showForm)}
            className="px-4 py-2 bg-accent text-black font-bold rounded-xl text-sm transition-colors hover:brightness-110 flex items-center gap-2"
          >
            {showForm ? t.cancel : (t.add_news || (lang === 'ru' ? 'Добавить новость' : lang === 'kk' ? 'Жаңалық қосу' : 'Add News'))}
          </button>
        )}
      </div>

      {showForm && user?.role === 'teacher' && (
        <form onSubmit={handleAddNews} className="space-y-4 bg-[var(--bg-main)] p-5 rounded-2xl border border-[var(--border)]">
          <div>
            <input 
              type="text" 
              placeholder={t.news_title || (lang === 'ru' ? 'Заголовок' : lang === 'kk' ? 'Тақырыбы' : 'Title')}
              value={formData.title}
              onChange={e => setFormData({...formData, title: e.target.value})}
              className="w-full bg-[var(--bg-card)] border border-[var(--border)] text-[var(--text-main)] px-4 py-3 rounded-xl focus:outline-none focus:border-accent"
              required
            />
          </div>
          <div>
            <textarea 
              placeholder={t.news_content || (lang === 'ru' ? 'Содержание' : lang === 'kk' ? 'Мазмұны' : 'Content')}
              value={formData.content}
              onChange={e => setFormData({...formData, content: e.target.value})}
              className="w-full bg-[var(--bg-card)] border border-[var(--border)] text-[var(--text-main)] px-4 py-3 rounded-xl focus:outline-none focus:border-accent min-h-[120px]"
              required
            />
          </div>
          <button type="submit" className="w-full py-3 bg-accent text-black font-bold rounded-xl hover:brightness-110 transition-colors">
            {t.save}
          </button>
        </form>
      )}

      {loading ? (
        <div className="flex justify-center py-12">
          <div className="w-10 h-10 border-2 border-accent border-t-transparent rounded-full animate-spin"></div>
        </div>
      ) : news.length > 0 ? (
        <div className="space-y-6">
          {news.map((item) => {
            const meta = item.metadata || { createdAt: '', reactions: {} };
            const dateStr = meta.createdAt ? formatDate(meta.createdAt) : '';
            const reactions = meta.reactions || {};
            const reactedBy = meta.reactedBy || {};

            return (
              <div key={item.id} className="bg-[var(--bg-main)] border border-[var(--border)] p-6 rounded-2xl relative group hover:border-[var(--border)]/80 transition-colors shadow-sm">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-4 gap-2">
                  <h4 className="text-xl font-bold text-[var(--text-main)] leading-tight">{item.title}</h4>
                  {dateStr && <span className="text-xs text-[var(--text-muted)] font-mono whitespace-nowrap bg-[var(--bg-card)] px-3 py-1 rounded-full border border-[var(--border)]">{dateStr}</span>}
                </div>
                
                <p className="text-sm text-[var(--text-main)] whitespace-pre-wrap leading-relaxed opacity-90">{item.description}</p>
                
                <div className="mt-6 flex items-center gap-3 pt-4 border-t border-[var(--border)]/50">
                  {['👍', '❤️', '🔥'].map(emoji => {
                    const hasReacted = user && reactedBy[emoji]?.includes(user.id);
                    return (
                      <button 
                        key={emoji}
                        onClick={() => handleReaction(item.id, emoji)}
                        className={`flex items-center gap-2 px-3 py-1.5 rounded-xl text-sm font-bold transition-all shadow-sm ${
                          hasReacted ? 'bg-accent/20 text-accent border border-accent/40 scale-105' : 'bg-[var(--bg-card)] border border-[var(--border)] hover:border-accent/40 text-[var(--text-main)] opacity-80 hover:opacity-100'
                        }`}
                      >
                        <span className="text-base">{emoji}</span>
                        <span>{reactions[emoji] || 0}</span>
                      </button>
                    );
                  })}
                </div>

                {user?.role === 'teacher' && (
                  <button 
                    onClick={() => handleDeleteNews(item.id)}
                    className="absolute -top-3 -right-3 text-rose-500 opacity-0 group-hover:opacity-100 transition-all p-2 bg-[var(--bg-card)] border border-rose-500/30 shadow-lg hover:bg-rose-500 hover:text-white rounded-full scale-90 hover:scale-100"
                    title={t.delete || (lang === 'ru' ? 'Удалить' : lang === 'kk' ? 'Жою' : 'Delete')}
                  >
                    <XCircle size={18} />
                  </button>
                )}
              </div>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-12 bg-[var(--bg-main)] rounded-2xl border border-[var(--border)] border-dashed">
          <Globe className="w-12 h-12 mx-auto text-[var(--text-muted)] mb-3 opacity-50" />
          <p className="text-sm font-medium text-[var(--text-muted)]">
            {lang === 'ru' ? 'Пока нет новостей. Загляните позже!' : lang === 'kk' ? 'Әзірге жаңалықтар жоқ. Кейінірек тексеріңіз!' : 'No news yet. Check back later!'}
          </p>
        </div>
      )}
    </div>
  );
};

const LeaderboardPage = ({ lang, onUserClick }: { lang: string, onUserClick: (id: string) => void }) => {
  const t = translations[lang];
  const [leaderboard, setLeaderboard] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchLeaderboard();
  }, []);

  const fetchLeaderboard = async () => {
    try {
      const res = await axios.get('/api/leaderboard');
      setLeaderboard(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      <header>
        <h2 className="text-3xl font-bold text-[var(--text-main)] mb-2">{t.leaderboard}</h2>
        <p className="text-[var(--text-muted)]">
          {lang === 'ru' ? 'Рейтинг пользователей по количеству решенных задач' : lang === 'kk' ? 'Шешілген есептер саны бойынша пайдаланушылар рейтингі' : 'User ranking by number of solved problems'}
        </p>
      </header>

      <div className="bg-[var(--bg-card)] border border-[var(--border)] rounded-2xl overflow-hidden">
        {loading ? (
          <div className="flex justify-center py-12">
            <div className="w-8 h-8 border-2 border-accent border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[var(--border)] bg-[var(--bg-main)]">
                  <th className="p-4 text-sm font-semibold text-[var(--text-muted)] w-16 text-center">#</th>
                  <th className="p-4 text-sm font-semibold text-[var(--text-muted)]">{t.profile}</th>
                  <th className="p-4 text-sm font-semibold text-[var(--text-muted)] text-right">{t.solved || (lang === 'ru' ? 'Решено' : lang === 'kk' ? 'Шешілді' : 'Solved')}</th>
                </tr>
              </thead>
              <tbody>
                {leaderboard.map((user, index) => (
                  <motion.tr 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    key={user.id} 
                    onClick={() => onUserClick(user.id)}
                    className="border-b border-[var(--border)] last:border-0 hover:bg-[var(--bg-main)] transition-colors cursor-pointer"
                  >
                    <td className="p-4 text-center font-mono text-[var(--text-muted)]">
                      {index === 0 ? <span className="text-yellow-500 text-xl">🥇</span> :
                       index === 1 ? <span className="text-gray-400 text-xl">🥈</span> :
                       index === 2 ? <span className="text-amber-600 text-xl">🥉</span> :
                       index + 1}
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-[var(--border)] overflow-hidden flex-shrink-0">
                          {user.avatar_url ? (
                            <img src={user.avatar_url} alt={user.username} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center bg-accent/20 text-accent font-bold">
                              {user.full_name?.charAt(0) || user.username?.charAt(0)}
                            </div>
                          )}
                        </div>
                        <div>
                          <div className="font-medium text-[var(--text-main)]">{user.full_name}</div>
                          <div className="text-xs text-[var(--text-muted)]">@{user.username}</div>
                        </div>
                      </div>
                    </td>
                    <td className="p-4 text-right">
                      <span className="inline-flex items-center justify-center px-3 py-1 rounded-full bg-accent/10 text-accent font-bold">
                        {user.solved_count}
                      </span>
                    </td>
                  </motion.tr>
                ))}
                {leaderboard.length === 0 && (
                  <tr>
                    <td colSpan={3} className="p-8 text-center text-[var(--text-muted)]">
                      {lang === 'ru' ? 'Нет данных' : lang === 'kk' ? 'Деректер жоқ' : 'No data'}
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

const Dashboard = ({ user, recommendations, stats, lang }: { user: User | null, recommendations: Problem[], stats: any, lang: string }) => {
  const t = translations[lang];

  const getTranslatedProblem = (p: Problem) => {
    if (lang === 'en') return p;
    const translation = problemTranslations[p.title]?.[lang];
    if (translation) {
      return { ...p, ...translation };
    }
    return p;
  };

  const translatedRecommendations = (recommendations || []).map(getTranslatedProblem);

  return (
    <div className="space-y-8">
      <header>
        <h2 className="text-3xl font-bold text-[var(--text-main)] mb-2">{t.welcome}, {user?.full_name.split(' ')[0]}!</h2>
        <p className="text-[var(--text-muted)]">{t.today_plan}</p>
      </header>

      {/* <AIAssistantWidget user={user} stats={stats} recommendations={translatedRecommendations} lang={lang} /> */}
      <NewsWidget user={user} lang={lang} />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Daily Recommendations */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-semibold text-[var(--text-main)] flex items-center gap-2">
              <Target className="text-accent" size={20} />
              {t.recommendations}
            </h3>
          </div>
          <div className="grid grid-cols-1 gap-4">
            {translatedRecommendations.map((problem) => (
              <motion.div 
                key={problem.id}
                whileHover={{ x: 4 }}
                className="bg-[var(--bg-card)] border border-[var(--border)] p-6 rounded-2xl flex items-center justify-between group cursor-pointer"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-3">
                    <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${
                      problem.difficulty === 'Easy' ? 'bg-emerald-500/10 text-emerald-500' :
                      problem.difficulty === 'Medium' ? 'bg-amber-500/10 text-amber-500' :
                      'bg-rose-500/10 text-rose-500'
                    }`}>
                      {problem.difficulty === 'Easy' ? t.easy : problem.difficulty === 'Medium' ? t.medium : t.hard}
                    </span>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">{problem.topic}</span>
                  </div>
                  <h4 className="text-lg font-medium text-[var(--text-main)] group-hover:text-accent transition-colors">{problem.title}</h4>
                </div>
                <ChevronRight className="text-[var(--text-muted)] group-hover:text-accent transition-colors" />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Quick Stats */}
        <div className="space-y-6">
          <h3 className="text-xl font-semibold text-[var(--text-main)] flex items-center gap-2">
            <Trophy className="text-amber-500" size={20} />
            {t.performance}
          </h3>
          <div className="bg-[var(--bg-card)] border border-[var(--border)] p-6 rounded-2xl space-y-8">
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="80%" data={stats?.mastery || []}>
                  <PolarGrid stroke="var(--border)" />
                  <PolarAngleAxis dataKey="topic" tick={{ fill: 'var(--text-muted)', fontSize: 10 }} />
                  <Radar
                    name="Mastery"
                    dataKey="mastery_coefficient"
                    stroke="var(--accent)"
                    fill="var(--accent)"
                    fillOpacity={0.3}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-[var(--border)] rounded-xl text-center">
                <p className="text-xs text-[var(--text-muted)] uppercase tracking-wider mb-1">{t.solved}</p>
                <p className="text-2xl font-bold text-[var(--text-main)]">
                  {stats?.submissions?.find((s: any) => s.status === 'Accepted')?.count || 0}
                </p>
              </div>
              <div className="p-4 bg-[var(--border)] rounded-xl text-center">
                <p className="text-xs text-[var(--text-muted)] uppercase tracking-wider mb-1">{t.accuracy}</p>
                <p className="text-2xl font-bold text-[var(--text-main)]">
                  {Math.round((stats?.submissions?.find((s: any) => s.status === 'Accepted')?.count || 0) / 
                  (stats?.submissions?.reduce((acc: number, s: any) => acc + s.count, 0) || 1) * 100)}%
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const ProblemList = ({ problems, onSelect, lang }: { problems: Problem[], onSelect: (p: Problem) => void, lang: string }) => {
  const t = translations[lang];
  const [filter, setFilter] = useState('');
  const [difficulty, setDifficulty] = useState('All');

  const getTranslatedProblem = (p: Problem) => {
    if (lang === 'en') return p;
    const translation = problemTranslations[p.title]?.[lang];
    if (translation) {
      return { ...p, ...translation };
    }
    return p;
  };

  const translatedProblems = (problems || []).map(getTranslatedProblem);

  const filtered = translatedProblems.filter(p => 
    ((p.title || '').toLowerCase().includes(filter.toLowerCase()) || (p.topic || '').toLowerCase().includes(filter.toLowerCase())) &&
    (difficulty === 'All' || p.difficulty === difficulty)
  );

  return (
    <div className="space-y-8">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-[var(--text-main)] mb-2">{t.problems}</h2>
          <p className="text-[var(--text-muted)]">{t.problems_desc}</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" size={18} />
            <input 
              type="text" 
              placeholder={t.search} 
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="bg-[var(--bg-card)] border border-[var(--border)] rounded-xl pl-10 pr-4 py-2.5 text-sm text-[var(--text-main)] focus:outline-none focus:border-accent/50 w-64"
            />
          </div>
          <div className="flex bg-[var(--bg-card)] border border-[var(--border)] rounded-xl p-1">
            {['All', 'Easy', 'Medium', 'Hard'].map((d) => (
              <button
                key={d}
                onClick={() => setDifficulty(d)}
                className={`px-4 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  difficulty === d ? 'bg-accent text-black' : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'
                }`}
              >
                {d === 'All' ? t.all : d === 'Easy' ? t.easy : d === 'Medium' ? t.medium : t.hard}
              </button>
            ))}
          </div>
        </div>
      </header>

      <div className="bg-[var(--bg-card)] border border-[var(--border)] rounded-2xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[var(--border)]/50 border-b border-[var(--border)]">
                <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)] w-16 text-center">#</th>
                <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">{t.title}</th>
                <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">{t.topic}</th>
                <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">{t.difficulty}</th>
                <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)] text-right">{t.action}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border)]">
              {filtered.map((problem, idx) => (
                <tr 
                  key={problem.id} 
                  onClick={() => onSelect(problem)}
                  className="hover:bg-accent/5 transition-all group cursor-pointer"
                >
                  <td className="px-6 py-5 text-center">
                    <span className="text-xs font-mono text-[var(--text-muted)]">{idx + 1}</span>
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-3">
                      <div className={`w-2 h-2 rounded-full ${
                        problem.difficulty === 'Easy' ? 'bg-emerald-500' :
                        problem.difficulty === 'Medium' ? 'bg-amber-500' :
                        'bg-rose-500'
                      }`} />
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-semibold text-[var(--text-main)] group-hover:text-accent transition-colors">{problem.title}</p>
                        {problem.is_solved && (
                          <CheckCircle2 size={14} className="text-emerald-500" />
                        )}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <span className="px-2 py-1 bg-[var(--border)] rounded text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                      {problem.topic}
                    </span>
                  </td>
                  <td className="px-6 py-5">
                    <span className={`text-[10px] font-bold uppercase tracking-wider ${
                      problem.difficulty === 'Easy' ? 'text-emerald-500' :
                      problem.difficulty === 'Medium' ? 'text-amber-500' :
                      'text-rose-500'
                    }`}>
                      {problem.difficulty === 'Easy' ? t.easy : problem.difficulty === 'Medium' ? t.medium : t.hard}
                    </span>
                  </td>
                  <td className="px-6 py-5 text-right">
                    {problem.is_solved ? (
                      <span className="text-xs font-bold text-emerald-500 bg-emerald-500/10 px-3 py-1.5 rounded-lg">
                        {t.solved_action}
                      </span>
                    ) : (
                      <span className="text-xs font-bold text-rose-500 bg-rose-500/10 px-3 py-1.5 rounded-lg">
                        {t.not_solved_action}
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

const ProblemDetail = ({ problem, onBack, lang, theme, onSolved }: { problem: Problem, onBack: () => void, lang: string, theme: string, onSolved?: () => void }) => {
  const t = translations[lang];
  const [code, setCode] = useState('// Write your solution here\n');
  const [language, setLanguage] = useState('cpp');
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [activeTab, setActiveTab] = useState<'statement' | 'history'>('statement');
  const [history, setHistory] = useState<any[]>([]);

  const getTranslatedProblem = (p: Problem) => {
    if (lang === 'en') return p;
    const translation = problemTranslations[p.title]?.[lang];
    if (translation) {
      return { ...p, ...translation };
    }
    return p;
  };

  const currentProblem = getTranslatedProblem(problem);

  useEffect(() => {
    if (activeTab === 'history') {
      fetchHistory();
    }
  }, [activeTab]);

  const fetchHistory = async () => {
    try {
      const res = await axios.get(`/api/submissions?problem_id=${problem.id}`);
      setHistory(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleSubmit = async () => {
    setSubmitting(true);
    try {
      const res = await axios.post('/api/submit', {
        problem_id: problem.id,
        code,
        language_id: language === 'cpp' ? 54 : 71 // Judge0 IDs for C++ and Python
      });
      setResult(res.data);
      if (res.data.status === 'Accepted' || res.data.status?.description === 'Accepted') {
        fetchHistory();
        if (onSolved) onSolved();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="h-full flex flex-col gap-6">
      <header className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button onClick={onBack} className="p-2 hover:bg-[var(--border)] rounded-xl text-[var(--text-muted)] hover:text-[var(--text-main)] transition-all">
            <ChevronRight className="rotate-180" size={20} />
          </button>
          <div>
            <h2 className="text-2xl font-bold text-[var(--text-main)]">{currentProblem.title}</h2>
            <div className="flex items-center gap-3 mt-1">
              <span className="text-xs text-[var(--text-muted)]">{currentProblem.topic}</span>
              <span className="w-1 h-1 rounded-full bg-[var(--border)]" />
              <span className="text-xs text-[var(--text-muted)]">{currentProblem.difficulty === 'Easy' ? t.easy : currentProblem.difficulty === 'Medium' ? t.medium : t.hard}</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 px-3 py-1.5 bg-[var(--border)] rounded-lg border border-[var(--border)]">
            <Clock size={14} className="text-[var(--text-muted)]" />
            <span className="text-xs text-[var(--text-muted)]">{currentProblem.time_limit}s</span>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 bg-[var(--border)] rounded-lg border border-[var(--border)]">
            <Zap size={14} className="text-[var(--text-muted)]" />
            <span className="text-xs text-[var(--text-muted)]">{currentProblem.memory_limit}MB</span>
          </div>
        </div>
      </header>

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-6 overflow-hidden">
        {/* Left: Description or History */}
        <div className="bg-[var(--bg-card)] border border-[var(--border)] rounded-2xl flex flex-col overflow-hidden shadow-xl">
          <div className="flex border-b border-[var(--border)] bg-[var(--border)]/30">
            <button 
              onClick={() => setActiveTab('statement')}
              className={`px-6 py-3 text-xs font-bold transition-all border-b-2 ${activeTab === 'statement' ? 'border-accent text-accent' : 'border-transparent text-[var(--text-muted)] hover:text-[var(--text-main)]'}`}
            >
              {t.problem_statement}
            </button>
            <button 
              onClick={() => setActiveTab('history')}
              className={`px-6 py-3 text-xs font-bold transition-all border-b-2 ${activeTab === 'history' ? 'border-accent text-accent' : 'border-transparent text-[var(--text-muted)] hover:text-[var(--text-main)]'}`}
            >
              {t.submission_history}
            </button>
          </div>

          <div className="flex-1 overflow-y-auto custom-scrollbar p-8">
            {activeTab === 'statement' ? (
              <div className={`prose ${theme === 'light' ? '' : 'prose-invert'} max-w-none space-y-8`}>
                <section>
                  <h3 className="text-lg font-bold text-[var(--text-main)] mb-4 flex items-center gap-2">
                    <div className="w-1 h-6 bg-accent rounded-full" />
                    {t.problem_statement}
                  </h3>
                  <p className="text-[var(--text-muted)] leading-relaxed whitespace-pre-wrap text-sm">{currentProblem.description}</p>
                </section>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <section className="bg-[var(--border)]/30 p-4 rounded-xl border border-[var(--border)]">
                    <h3 className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)] mb-2">{t.input_format}</h3>
                    <p className="text-xs text-[var(--text-main)] leading-relaxed">{currentProblem.input_format}</p>
                  </section>
                  <section className="bg-[var(--border)]/30 p-4 rounded-xl border border-[var(--border)]">
                    <h3 className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)] mb-2">{t.output_format}</h3>
                    <p className="text-xs text-[var(--text-main)] leading-relaxed">{currentProblem.output_format}</p>
                  </section>
                </div>

                <div className="space-y-6">
                  <section>
                    <h3 className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)] mb-2">{t.sample_input}</h3>
                    <pre className="bg-[var(--input-bg)] p-4 rounded-xl text-accent font-mono text-xs border border-[var(--border)]">{currentProblem.sample_input}</pre>
                  </section>

                  <section>
                    <h3 className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)] mb-2">{t.sample_output}</h3>
                    <pre className="bg-[var(--input-bg)] p-4 rounded-xl text-accent font-mono text-xs border border-[var(--border)]">{currentProblem.sample_output}</pre>
                  </section>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                {history.length === 0 ? (
                  <div className="text-center py-12">
                    <Clock size={48} className="mx-auto text-[var(--text-muted)] opacity-20 mb-4" />
                    <p className="text-[var(--text-muted)]">{t.no_submissions}</p>
                  </div>
                ) : (
                  history.map((sub) => (
                    <div key={sub.id} className="bg-[var(--border)]/30 border border-[var(--border)] rounded-xl p-4 flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${sub.status === 'Accepted' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-rose-500/10 text-rose-500'}`}>
                          {sub.status === 'Accepted' ? <CheckCircle2 size={20} /> : <XCircle size={20} />}
                        </div>
                        <div>
                          <p className={`text-sm font-bold ${sub.status === 'Accepted' ? 'text-emerald-500' : 'text-rose-500'}`}>{sub.status}</p>
                          <div className="flex items-center gap-3 mt-1 text-[10px] text-[var(--text-muted)]">
                            <span className="flex items-center gap-1"><Clock size={12} /> {new Date(sub.created_at).toLocaleString()}</span>
                            <span className="flex items-center gap-1"><Code2 size={12} /> {sub.language_id === 54 ? 'C++' : 'Python'}</span>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-xs font-mono text-[var(--text-main)]">{sub.execution_time.toFixed(3)}s</p>
                        <p className="text-[10px] text-[var(--text-muted)] uppercase tracking-wider">{sub.memory_usage.toFixed(1)}MB</p>
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>
        </div>

        {/* Right: Editor & Results */}
        <div className="flex flex-col gap-6 overflow-hidden">
          <div className="bg-[var(--bg-card)] border border-[var(--border)] rounded-2xl flex-1 overflow-hidden flex flex-col shadow-xl">
            <div className="bg-[var(--border)]/50 px-6 py-3 flex items-center justify-between border-b border-[var(--border)]">
              <div className="flex items-center gap-4">
                <div className="flex bg-[var(--input-bg)] rounded-lg p-1 border border-[var(--border)]">
                  <button 
                    onClick={() => setLanguage('cpp')}
                    className={`px-3 py-1 rounded-md text-[10px] font-bold transition-all ${language === 'cpp' ? 'bg-accent text-black' : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'}`}
                  >
                    C++ 17
                  </button>
                  <button 
                    onClick={() => setLanguage('python')}
                    className={`px-3 py-1 rounded-md text-[10px] font-bold transition-all ${language === 'python' ? 'bg-accent text-black' : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'}`}
                  >
                    Python 3
                  </button>
                </div>
              </div>
              <button 
                onClick={handleSubmit}
                disabled={submitting}
                className="flex items-center gap-2 px-6 py-2 bg-accent hover:bg-accent/80 disabled:opacity-50 text-black rounded-xl text-xs font-bold transition-all shadow-lg shadow-accent/20 active:scale-95"
              >
                {submitting ? <Clock className="animate-spin" size={14} /> : <Play size={14} />}
                {submitting ? t.executing : t.run_code}
              </button>
            </div>
            <div className="flex-1 overflow-hidden">
              <CodeMirror
                value={code}
                height="100%"
                theme={theme === 'light' ? 'light' : 'dark'}
                extensions={[language === 'cpp' ? cpp() : python()]}
                onChange={(value) => setCode(value)}
                className="text-sm h-full"
              />
            </div>
          </div>

          {/* Result Panel */}
          <AnimatePresence>
            {result && (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-[var(--bg-card)] border border-[var(--border)] rounded-2xl p-6 shadow-2xl overflow-y-auto max-h-[40%] custom-scrollbar"
              >
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">{t.output}</h3>
                  <div className={`flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold ${
                    (result.status === 'Accepted' || result.status?.description === 'Accepted') ? 'bg-emerald-500/10 text-emerald-500' : 'bg-rose-500/10 text-rose-500'
                  }`}>
                    {(result.status === 'Accepted' || result.status?.description === 'Accepted') ? <CheckCircle2 size={14} /> : <XCircle size={14} />}
                    {translateStatus(result.status, lang)}
                  </div>
                </div>

                {result.results ? (
                  <div className="space-y-3">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)] mb-2">{t.test_cases}</p>
                    {result.results.map((res: any, idx: number) => (
                      <div key={idx} className="bg-[var(--border)]/30 border border-[var(--border)] rounded-xl p-4 flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold ${
                            res.status === 'Accepted' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-rose-500/10 text-rose-500'
                          }`}>
                            {idx + 1}
                          </div>
                          <div>
                            <p className={`text-xs font-bold ${res.status === 'Accepted' ? 'text-emerald-500' : 'text-rose-500'}`}>
                              {translateStatus(res.status, lang)}
                            </p>
                            <div className="flex items-center gap-3 mt-1">
                              <span className="text-[10px] text-[var(--text-muted)] flex items-center gap-1">
                                <Clock size={10} /> {res.time?.toFixed(3)}s
                              </span>
                              <span className="text-[10px] text-[var(--text-muted)] flex items-center gap-1">
                                <Zap size={10} /> {res.memory?.toFixed(1)}MB
                              </span>
                            </div>
                          </div>
                        </div>
                        {res.status !== 'Accepted' && res.stdout && (
                          <div className="text-right">
                            <p className="text-[8px] text-[var(--text-muted)] uppercase mb-1">{t.actual}</p>
                            <pre className="text-[10px] font-mono text-rose-400 bg-black/20 px-2 py-1 rounded">{atob(res.stdout).slice(0, 20)}...</pre>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="space-y-4">
                    {result.message && (
                      <p className="text-xs text-[var(--text-muted)] font-mono bg-[var(--input-bg)] p-4 rounded-xl border border-[var(--border)]">{result.message}</p>
                    )}
                    {result.stdout && (
                      <div className="space-y-2">
                        <p className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">{t.output}:</p>
                        <pre className="bg-[var(--input-bg)] p-4 rounded-xl text-[var(--text-main)] font-mono text-xs border border-[var(--border)] overflow-x-auto">{atob(result.stdout)}</pre>
                      </div>
                    )}
                    {result.stderr && (
                      <div className="space-y-2">
                        <p className="text-[10px] font-bold uppercase tracking-wider text-rose-400">{t.error}</p>
                        <pre className="bg-rose-500/5 p-4 rounded-xl text-rose-400 font-mono text-xs border border-rose-500/20 overflow-x-auto">{atob(result.stderr)}</pre>
                      </div>
                    )}
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

const ProblemImport = ({ lang }: { lang: string }) => {
  const t = translations[lang];
  const [json, setJson] = useState('');
  const [results, setResults] = useState<any[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [translating, setTranslating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleTranslateAll = async () => {
    if (!json.trim()) return;
    setTranslating(true);
    setError(null);
    try {
      const problems = JSON.parse(json);
      if (!Array.isArray(problems)) throw new Error("Expected an array of problems");

      const targetLang = lang === 'ru' ? 'Russian' : lang === 'kk' ? 'Kazakh' : 'English';
      const translated = await translateProblems(problems, targetLang);

      setJson(JSON.stringify(translated, null, 2));
    } catch (err: any) {
      setError("Translation failed: " + (err.message || 'An error occurred'));
    } finally {
      setTranslating(false);
    }
  };

  const handleImport = async () => {
    setLoading(true);
    setError(null);
    setResults(null);
    try {
      const parsed = JSON.parse(json);
      const res = await axios.post('/api/admin/import-problems', parsed);
      setResults(res.data.results);
    } catch (err: any) {
      setError(err.message || 'Invalid JSON');
    } finally {
      setLoading(false);
    }
  };

  const sampleJson = `[
  {
    "title": "A+B Problem",
    "description": "Given two integers A and B, calculate their sum.",
    "topic": "Basics",
    "difficulty": "Easy",
    "time_limit": 1.0,
    "memory_limit": 256,
    "input_format": "Two integers A and B separated by a space.",
    "output_format": "The sum of A and B.",
    "sample_input": "5 7",
    "sample_output": "12",
    "test_cases": [
      { "input": "5 7", "expected_output": "12", "is_sample": true },
      { "input": "10 20", "expected_output": "30", "is_sample": false }
    ]
  }
]`;

  return (
    <div className="space-y-8 max-w-4xl">
      <header>
        <h2 className="text-3xl font-bold text-[var(--text-main)] mb-2">{t.import_problems}</h2>
        <p className="text-[var(--text-muted)]">{t.import_desc}</p>
      </header>

      <div className="bg-[var(--bg-card)] border border-[var(--border)] rounded-2xl p-8 shadow-xl space-y-6">
        <div className="space-y-2">
          <label className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">{t.paste_json}</label>
          <textarea 
            value={json}
            onChange={(e) => setJson(e.target.value)}
            placeholder={sampleJson}
            className="w-full h-96 bg-[var(--input-bg)] border border-[var(--border)] rounded-xl p-4 font-mono text-xs text-accent focus:outline-none focus:border-accent/50 resize-none"
          />
        </div>

        {error && (
          <div className="p-4 bg-rose-500/10 border border-rose-500/20 rounded-xl flex items-center gap-3 text-rose-500 text-sm">
            <XCircle size={18} />
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <button 
            onClick={handleTranslateAll}
            disabled={translating || !json.trim() || lang === 'en'}
            className="py-4 bg-accent/10 border border-accent/20 text-accent hover:bg-accent hover:text-black disabled:opacity-50 rounded-xl font-bold transition-all flex items-center justify-center gap-2"
          >
            {translating ? <Clock className="animate-spin" size={18} /> : <Globe size={18} />}
            {translating ? t.translating : t.translate_all}
          </button>
          <button 
            onClick={handleImport}
            disabled={loading || !json.trim()}
            className="py-4 bg-accent hover:bg-accent/80 disabled:opacity-50 text-black rounded-xl font-bold transition-all shadow-lg shadow-accent/20 flex items-center justify-center gap-2"
          >
            {loading ? <Clock className="animate-spin" size={18} /> : <Play size={18} />}
            {t.import_btn}
          </button>
        </div>
      </div>

      {results && (
        <div className="bg-[var(--bg-card)] border border-[var(--border)] rounded-2xl p-8 shadow-xl space-y-4">
          <h3 className="text-xl font-semibold text-[var(--text-main)]">{t.import_results}</h3>
          <div className="space-y-2">
            {results.map((res, idx) => (
              <div key={idx} className="flex items-center justify-between p-4 bg-[var(--border)]/30 rounded-xl border border-[var(--border)]">
                <div className="flex items-center gap-3">
                  {res.status === 'success' ? <CheckCircle2 className="text-emerald-500" size={18} /> : <XCircle className="text-rose-500" size={18} />}
                  <span className="text-sm font-medium text-[var(--text-main)]">{res.title}</span>
                </div>
                <span className={`text-[10px] font-bold uppercase tracking-wider ${res.status === 'success' ? 'text-emerald-500' : 'text-rose-500'}`}>
                  {res.status === 'success' ? t.import_success : t.import_error}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

const Profile = ({ user, stats, theme, onThemeChange, lang, onLangChange, onUpdateUser, isCurrentUser = true, achievements = null, onBack }: { user: User | null, stats: any, theme: string, onThemeChange: (t: string) => void, lang: string, onLangChange: (l: string) => void, onUpdateUser: (data: any) => void, isCurrentUser?: boolean, achievements?: any[] | null, onBack?: () => void }) => {
  const t = translations[lang];
  const [editMode, setEditMode] = useState(false);
  const [editData, setEditData] = useState({ 
    full_name: '',
    avatar_url: '', 
    bg_url: '',
    bio: '',
    location: '',
    website: '',
    github_url: '',
    linkedin_url: '',
    school: '',
    phone: '',
    birthday: '',
    preferred_language: '',
    olympiad_experience: ''
  });
  const [earnedAchievements, setEarnedAchievements] = useState<any[]>(achievements || []);
  const [selectedYear, setSelectedYear] = useState<number>(new Date().getFullYear());

  useEffect(() => {
    if (achievements) {
      setEarnedAchievements(achievements);
    }
  }, [achievements]);

  const calendarYears = useMemo(() => {
    if (!stats?.calendarData) return [new Date().getFullYear()];
    const years = new Set<number>();
    stats.calendarData.forEach((d: any) => {
      years.add(new Date(d.date).getFullYear());
    });
    const sortedYears = Array.from(years).sort((a, b) => b - a);
    return sortedYears.length > 0 ? sortedYears : [new Date().getFullYear()];
  }, [stats?.calendarData]);

  const filteredCalendarData = useMemo(() => {
    if (!stats?.calendarData) return [];
    return stats.calendarData.filter((d: any) => new Date(d.date).getFullYear() === selectedYear);
  }, [stats?.calendarData, selectedYear]);

  const maxStreak = useMemo(() => {
    let max = 0;
    let current = 0;
    filteredCalendarData.forEach((d: any) => {
      if (d.count > 0) {
        current++;
        if (current > max) max = current;
      } else {
        current = 0;
      }
    });
    return max;
  }, [filteredCalendarData]);

  useEffect(() => {
    if (user) {
      setEditData({
        full_name: user.full_name || '',
        avatar_url: user.avatar_url || '',
        bg_url: user.bg_url || '',
        bio: user.bio || '',
        location: user.location || '',
        website: user.website || '',
        github_url: user.github_url || '',
        linkedin_url: user.linkedin_url || '',
        school: user.school || '',
        phone: user.phone || '',
        birthday: user.birthday || '',
        preferred_language: user.preferred_language || '',
        olympiad_experience: user.olympiad_experience || ''
      });
      if (isCurrentUser && !achievements) {
        fetchAchievements();
      }
    }
  }, [user, isCurrentUser, achievements]);

  const fetchAchievements = async () => {
    try {
      const res = await axios.get('/api/user/achievements');
      setEarnedAchievements(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleSave = async () => {
    await onUpdateUser(editData);
    setEditMode(false);
  };

  const solvedCount = stats?.submissions?.find((s: any) => s.status === 'Accepted')?.count || 0;
  const totalAttempts = stats?.submissions?.reduce((acc: number, s: any) => acc + s.count, 0) || 0;

  const getIcon = (name: string) => {
    switch(name) {
      case 'Zap': return <Zap size={20} />;
      case 'Target': return <Target size={20} />;
      case 'Clock': return <Clock size={20} />;
      case 'Trophy': return <Trophy size={20} />;
      case 'CheckCircle2': return <CheckCircle2 size={20} />;
      case 'BookOpen': return <BookOpen size={20} />;
      default: return <Trophy size={20} />;
    }
  };

  return (
    <div className="space-y-8 pb-20">
      {!isCurrentUser && onBack && (
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-[var(--text-muted)] hover:text-[var(--text-main)] transition-colors mb-4"
        >
          <ArrowLeft size={20} />
          <span>{lang === 'ru' ? 'Назад к рейтингу' : lang === 'kk' ? 'Рейтингке қайту' : 'Back to Leaderboard'}</span>
        </button>
      )}
      <header className="relative h-64 rounded-3xl overflow-hidden group shadow-2xl">
        <img 
          src={user?.bg_url || "https://picsum.photos/seed/olympai/1200/400"} 
          alt="Background" 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-main)] via-transparent to-black/20" />
        {isCurrentUser && (
          <button 
            onClick={() => setEditMode(true)}
            className="absolute bottom-6 right-6 px-5 py-2.5 bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl text-xs font-bold text-white hover:bg-white/20 transition-all flex items-center gap-2 shadow-lg group/bgbtn"
          >
            <Camera size={16} className="group-hover/bgbtn:scale-110 transition-transform" />
            <span className="hidden sm:inline">{t.edit_profile}</span>
          </button>
        )}
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 -mt-24 relative z-10 px-4 md:px-8">
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-[var(--bg-card)] border border-[var(--border)] p-8 rounded-3xl text-center shadow-xl relative group/avatar">
            <div className="w-32 h-32 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-6 border-4 border-[var(--bg-card)] overflow-hidden shadow-accent relative">
              {user?.avatar_url ? (
                <img src={user.avatar_url} alt="Avatar" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              ) : (
                <User size={64} className="text-accent" />
              )}
              {isCurrentUser && (
                <button 
                  onClick={() => setEditMode(true)}
                  className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover/avatar:opacity-100 transition-all cursor-pointer"
                  title={t.edit_profile}
                >
                  <Camera size={24} className="text-white" />
                </button>
              )}
              {/* Mobile fallback for avatar edit */}
              {isCurrentUser && (
                <button 
                  onClick={() => setEditMode(true)}
                  className="absolute bottom-0 right-0 p-2 bg-accent text-black rounded-full shadow-lg md:hidden"
                >
                  <Camera size={14} />
                </button>
              )}
            </div>
            <h3 className="text-2xl font-bold text-[var(--text-main)]">{user?.full_name}</h3>
            <p className="text-[var(--text-muted)] text-sm mb-6">@{user?.username}</p>
            
            {user?.bio && (
              <p className="text-sm text-[var(--text-muted)] mb-6 italic">"{user.bio}"</p>
            )}

            <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
              <span className="px-3 py-1 bg-accent/10 text-accent text-[10px] font-bold uppercase tracking-wider rounded-full">
                {t.grade} {user?.grade || t.na}
              </span>
              <span className="px-3 py-1 bg-[var(--border)] text-[var(--text-muted)] text-[10px] font-bold uppercase tracking-wider rounded-full">
                {user?.role}
              </span>
              {user?.location && (
                <span className="px-3 py-1 bg-[var(--border)] text-[var(--text-muted)] text-[10px] font-bold uppercase tracking-wider rounded-full">
                  {user.location}
                </span>
              )}
            </div>

            <div className="grid grid-cols-2 gap-4 pt-6 border-t border-[var(--border)]">
              <div className="text-center">
                <p className="text-xl font-bold text-[var(--text-main)]">{solvedCount}</p>
                <p className="text-[10px] text-[var(--text-muted)] uppercase tracking-wider">{t.solved}</p>
              </div>
              <div className="text-center">
                <p className="text-xl font-bold text-[var(--text-main)]">#{stats?.rank || 1}</p>
                <p className="text-[10px] text-[var(--text-muted)] uppercase tracking-wider">{t.rank}</p>
              </div>
            </div>
          </div>

          {isCurrentUser && (
            <div className="bg-[var(--bg-card)] border border-[var(--border)] p-8 rounded-3xl space-y-6">
              <h4 className="text-sm font-bold uppercase tracking-wider text-[var(--text-muted)]">{t.settings}</h4>
              <div className="space-y-6">
                <div>
                  <label className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)] mb-3 block">{t.language}</label>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { id: 'en', label: 'English' },
                      { id: 'kk', label: 'Қазақша' },
                      { id: 'ru', label: 'Русский' }
                    ].map((l) => (
                      <button
                        key={l.id}
                        onClick={() => onLangChange(l.id)}
                        className={`p-3 rounded-xl border transition-all text-xs font-bold ${
                          lang === l.id ? 'bg-accent text-black border-accent' : 'bg-[var(--border)] border-transparent text-[var(--text-muted)] hover:bg-[var(--border)]'
                        }`}
                      >
                        {l.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)] mb-3 block">{t.appearance}</label>
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      { id: 'dark', label: 'Dark', color: '#10b981' },
                      { id: 'bluedark', label: 'Blue', color: '#3b82f6' },
                      { id: 'gray', label: 'Gray', color: '#a1a1aa' },
                      { id: 'light', label: 'Light', color: '#0ea5e9' }
                    ].map((t) => (
                      <button
                        key={t.id}
                        onClick={() => onThemeChange(t.id)}
                        className={`p-3 rounded-xl border transition-all flex items-center gap-3 ${
                          theme === t.id ? 'bg-[var(--border)] border-accent' : 'bg-[var(--border)] border-transparent hover:bg-[var(--border)]'
                        }`}
                      >
                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: t.color }} />
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">{t.label}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="lg:col-span-2 space-y-8">
          <AnimatePresence>
            {editMode && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-[var(--bg-card)] border border-accent/20 p-8 rounded-3xl space-y-8 shadow-2xl"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-accent rounded-xl flex items-center justify-center">
                      <Settings className="text-black" size={20} />
                    </div>
                    <h4 className="text-xl font-bold text-[var(--text-main)]">{t.edit_profile}</h4>
                  </div>
                  <button onClick={() => setEditMode(false)} className="p-2 hover:bg-[var(--border)] rounded-full text-[var(--text-muted)] hover:text-[var(--text-main)] transition-all">
                    <XCircle size={24} />
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)] ml-1">{t.full_name}</label>
                      <input 
                        type="text" 
                        value={editData.full_name}
                        onChange={(e) => setEditData({...editData, full_name: e.target.value})}
                        className="w-full bg-[var(--input-bg)] border border-[var(--border)] rounded-xl px-4 py-3 text-sm text-[var(--text-main)] focus:outline-none focus:border-accent/50 transition-all"
                        placeholder="John Doe"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)] ml-1">{t.avatar_url}</label>
                      <input 
                        type="text" 
                        value={editData.avatar_url}
                        onChange={(e) => setEditData({...editData, avatar_url: e.target.value})}
                        className="w-full bg-[var(--input-bg)] border border-[var(--border)] rounded-xl px-4 py-3 text-sm text-[var(--text-main)] focus:outline-none focus:border-accent/50 transition-all"
                        placeholder="https://..."
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)] ml-1">{t.bg_url}</label>
                      <input 
                        type="text" 
                        value={editData.bg_url}
                        onChange={(e) => setEditData({...editData, bg_url: e.target.value})}
                        className="w-full bg-[var(--input-bg)] border border-[var(--border)] rounded-xl px-4 py-3 text-sm text-[var(--text-main)] focus:outline-none focus:border-accent/50 transition-all"
                        placeholder="https://..."
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)] ml-1">{t.bio}</label>
                      <textarea 
                        value={editData.bio}
                        onChange={(e) => setEditData({...editData, bio: e.target.value})}
                        className="w-full bg-[var(--input-bg)] border border-[var(--border)] rounded-xl px-4 py-3 text-sm text-[var(--text-main)] focus:outline-none focus:border-accent/50 h-32 resize-none transition-all"
                        placeholder={t.placeholder_bio}
                      />
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)] ml-1">{t.school}</label>
                      <input 
                        type="text" 
                        value={editData.school}
                        onChange={(e) => setEditData({...editData, school: e.target.value})}
                        className="w-full bg-[var(--input-bg)] border border-[var(--border)] rounded-xl px-4 py-3 text-sm text-[var(--text-main)] focus:outline-none focus:border-accent/50 transition-all"
                        placeholder={t.placeholder_school}
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)] ml-1">{t.location}</label>
                      <input 
                        type="text" 
                        value={editData.location}
                        onChange={(e) => setEditData({...editData, location: e.target.value})}
                        className="w-full bg-[var(--input-bg)] border border-[var(--border)] rounded-xl px-4 py-3 text-sm text-[var(--text-main)] focus:outline-none focus:border-accent/50 transition-all"
                        placeholder={t.placeholder_location}
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)] ml-1">{t.birthday}</label>
                      <input 
                        type="date" 
                        value={editData.birthday}
                        onChange={(e) => setEditData({...editData, birthday: e.target.value})}
                        className="w-full bg-[var(--input-bg)] border border-[var(--border)] rounded-xl px-4 py-3 text-sm text-[var(--text-main)] focus:outline-none focus:border-accent/50 transition-all"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)] ml-1">{t.phone}</label>
                      <input 
                        type="text" 
                        value={editData.phone}
                        onChange={(e) => setEditData({...editData, phone: e.target.value})}
                        className="w-full bg-[var(--input-bg)] border border-[var(--border)] rounded-xl px-4 py-3 text-sm text-[var(--text-main)] focus:outline-none focus:border-accent/50 transition-all"
                        placeholder="+7..."
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)] ml-1">{t.website}</label>
                      <input 
                        type="text" 
                        value={editData.website}
                        onChange={(e) => setEditData({...editData, website: e.target.value})}
                        className="w-full bg-[var(--input-bg)] border border-[var(--border)] rounded-xl px-4 py-3 text-sm text-[var(--text-main)] focus:outline-none focus:border-accent/50 transition-all"
                        placeholder="https://example.com"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)] ml-1">{t.preferred_language}</label>
                    <input 
                      type="text" 
                      value={editData.preferred_language}
                      onChange={(e) => setEditData({...editData, preferred_language: e.target.value})}
                      className="w-full bg-[var(--input-bg)] border border-[var(--border)] rounded-xl px-4 py-3 text-sm text-[var(--text-main)] focus:outline-none focus:border-accent/50 transition-all"
                      placeholder={t.placeholder_lang}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)] ml-1">{t.github}</label>
                    <input 
                      type="text" 
                      value={editData.github_url}
                      onChange={(e) => setEditData({...editData, github_url: e.target.value})}
                      className="w-full bg-[var(--input-bg)] border border-[var(--border)] rounded-xl px-4 py-3 text-sm text-[var(--text-main)] focus:outline-none focus:border-accent/50 transition-all"
                      placeholder="github.com/username"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)] ml-1">{t.linkedin}</label>
                    <input 
                      type="text" 
                      value={editData.linkedin_url}
                      onChange={(e) => setEditData({...editData, linkedin_url: e.target.value})}
                      className="w-full bg-[var(--input-bg)] border border-[var(--border)] rounded-xl px-4 py-3 text-sm text-[var(--text-main)] focus:outline-none focus:border-accent/50 transition-all"
                      placeholder="linkedin.com/in/username"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)] ml-1">{t.olympiad_experience}</label>
                  <textarea 
                    value={editData.olympiad_experience}
                    onChange={(e) => setEditData({...editData, olympiad_experience: e.target.value})}
                    className="w-full bg-[var(--input-bg)] border border-[var(--border)] rounded-xl px-4 py-3 text-sm text-[var(--text-main)] focus:outline-none focus:border-accent/50 h-32 resize-none transition-all"
                    placeholder={t.placeholder_exp}
                  />
                </div>

                <div className="flex justify-end gap-4 pt-6 border-t border-[var(--border)]">
                  <button onClick={() => setEditMode(false)} className="px-6 py-3 text-sm font-bold text-[var(--text-muted)] hover:text-[var(--text-main)] transition-all">{t.cancel}</button>
                  <button onClick={handleSave} className="px-10 py-4 bg-accent text-black rounded-2xl text-sm font-bold shadow-xl shadow-accent/20 transition-all hover:scale-105 active:scale-95">{t.save}</button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="bg-[var(--bg-card)] border border-[var(--border)] p-8 rounded-3xl shadow-xl space-y-8">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-bold uppercase tracking-wider text-[var(--text-muted)]">{t.about_me}</h4>
              {isCurrentUser && (
                <button onClick={() => setEditMode(true)} className="p-2 hover:bg-[var(--border)] rounded-xl text-accent transition-all">
                  <Settings size={18} />
                </button>
              )}
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[var(--border)] flex items-center justify-center text-accent">
                    <GraduationCap size={20} />
                  </div>
                  <div>
                    <p className="text-[10px] text-[var(--text-muted)] uppercase tracking-wider">{t.school}</p>
                    <p className="text-sm font-medium text-[var(--text-main)]">{user?.school || t.not_specified}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[var(--border)] flex items-center justify-center text-accent">
                    <Calendar size={20} />
                  </div>
                  <div>
                    <p className="text-[10px] text-[var(--text-muted)] uppercase tracking-wider">{t.birthday}</p>
                    <p className="text-sm font-medium text-[var(--text-main)]">{user?.birthday || t.not_specified}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[var(--border)] flex items-center justify-center text-accent">
                    <Phone size={20} />
                  </div>
                  <div>
                    <p className="text-[10px] text-[var(--text-muted)] uppercase tracking-wider">{t.phone}</p>
                    <p className="text-sm font-medium text-[var(--text-main)]">{user?.phone || t.not_specified}</p>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[var(--border)] flex items-center justify-center text-accent">
                    <Code2 size={20} />
                  </div>
                  <div>
                    <p className="text-[10px] text-[var(--text-muted)] uppercase tracking-wider">{t.preferred_language}</p>
                    <p className="text-sm font-medium text-[var(--text-main)]">{user?.preferred_language || t.not_specified}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[var(--border)] flex items-center justify-center text-accent">
                    <Globe size={20} />
                  </div>
                  <div>
                    <p className="text-[10px] text-[var(--text-muted)] uppercase tracking-wider">{t.website}</p>
                    {user?.website ? (
                      <a href={user.website} target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-accent hover:underline">{user.website}</a>
                    ) : (
                      <p className="text-sm font-medium text-[var(--text-main)]">{t.not_specified}</p>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  {user?.github_url && (
                    <a href={`https://${user.github_url.replace('https://', '')}`} target="_blank" rel="noopener noreferrer" className="text-[var(--text-muted)] hover:text-accent transition-all">
                      <Github size={20} />
                    </a>
                  )}
                  {user?.linkedin_url && (
                    <a href={`https://${user.linkedin_url.replace('https://', '')}`} target="_blank" rel="noopener noreferrer" className="text-[var(--text-muted)] hover:text-accent transition-all">
                      <Linkedin size={20} />
                    </a>
                  )}
                </div>
              </div>
            </div>

            {user?.olympiad_experience && (
              <div className="pt-8 border-t border-[var(--border)]">
                <p className="text-[10px] text-[var(--text-muted)] uppercase tracking-wider mb-3">{t.olympiad_experience}</p>
                <p className="text-sm text-[var(--text-muted)] leading-relaxed">{user.olympiad_experience}</p>
              </div>
            )}
          </div>

          <div className="bg-[var(--bg-card)] border border-[var(--border)] p-8 rounded-3xl shadow-xl space-y-8">
            <div className="flex items-center justify-between mb-8">
              <h4 className="text-sm font-bold uppercase tracking-wider text-[var(--text-muted)]">{t.activity_calendar}</h4>
              <select 
                value={selectedYear}
                onChange={(e) => setSelectedYear(Number(e.target.value))}
                className="bg-[var(--input-bg)] border border-[var(--border)] rounded-xl px-4 py-2 text-sm text-[var(--text-main)] focus:outline-none focus:border-accent/50 transition-all cursor-pointer"
              >
                {calendarYears.map(year => (
                  <option key={year} value={year}>{year}</option>
                ))}
              </select>
            </div>
            <div className="flex justify-center overflow-x-auto pb-4">
              {filteredCalendarData && filteredCalendarData.length > 0 ? (
                <ActivityCalendar 
                  data={filteredCalendarData} 
                  theme={{
                    light: ['var(--border)', 'rgba(var(--accent-rgb), 0.2)', 'rgba(var(--accent-rgb), 0.5)', 'rgba(var(--accent-rgb), 0.8)', 'var(--accent)'],
                    dark: ['var(--border)', 'rgba(var(--accent-rgb), 0.2)', 'rgba(var(--accent-rgb), 0.5)', 'rgba(var(--accent-rgb), 0.8)', 'var(--accent)']
                  }}
                  colorScheme={theme === 'light' ? 'light' : 'dark'}
                  labels={{
                    months: [
                      lang === 'ru' ? 'Янв' : lang === 'kk' ? 'Қаң' : 'Jan',
                      lang === 'ru' ? 'Фев' : lang === 'kk' ? 'Ақп' : 'Feb',
                      lang === 'ru' ? 'Мар' : lang === 'kk' ? 'Нау' : 'Mar',
                      lang === 'ru' ? 'Апр' : lang === 'kk' ? 'Сәу' : 'Apr',
                      lang === 'ru' ? 'Май' : lang === 'kk' ? 'Мам' : 'May',
                      lang === 'ru' ? 'Июн' : lang === 'kk' ? 'Мау' : 'Jun',
                      lang === 'ru' ? 'Июл' : lang === 'kk' ? 'Шіл' : 'Jul',
                      lang === 'ru' ? 'Авг' : lang === 'kk' ? 'Там' : 'Aug',
                      lang === 'ru' ? 'Сен' : lang === 'kk' ? 'Қыр' : 'Sep',
                      lang === 'ru' ? 'Окт' : lang === 'kk' ? 'Қаз' : 'Oct',
                      lang === 'ru' ? 'Ноя' : lang === 'kk' ? 'Қар' : 'Nov',
                      lang === 'ru' ? 'Дек' : lang === 'kk' ? 'Жел' : 'Dec'
                    ],
                    weekdays: [
                      lang === 'ru' ? 'Вс' : lang === 'kk' ? 'Жс' : 'Sun',
                      lang === 'ru' ? 'Пн' : lang === 'kk' ? 'Дс' : 'Mon',
                      lang === 'ru' ? 'Вт' : lang === 'kk' ? 'Сс' : 'Tue',
                      lang === 'ru' ? 'Ср' : lang === 'kk' ? 'Ср' : 'Wed',
                      lang === 'ru' ? 'Чт' : lang === 'kk' ? 'Бс' : 'Thu',
                      lang === 'ru' ? 'Пт' : lang === 'kk' ? 'Жм' : 'Fri',
                      lang === 'ru' ? 'Сб' : lang === 'kk' ? 'Сн' : 'Sat'
                    ],
                    totalCount: `{{count}} ${t.problems_solved} ${lang === 'ru' ? 'в ' + selectedYear + ' году' : lang === 'kk' ? selectedYear + ' жылы' : 'in ' + selectedYear}`,
                    legend: {
                      less: lang === 'ru' ? 'Меньше' : lang === 'kk' ? 'Аз' : 'Less',
                      more: lang === 'ru' ? 'Больше' : lang === 'kk' ? 'Көп' : 'More'
                    }
                  }}
                />
              ) : (
                <div className="text-center py-8 text-[var(--text-muted)]">
                  <Calendar className="mx-auto mb-3 opacity-20" size={48} />
                  <p>{t.no_mastery_data}</p>
                </div>
              )}
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-[var(--border)]">
              <div className="text-center">
                <p className="text-2xl font-bold text-[var(--text-main)]">{solvedCount} {lang === 'ru' ? 'задач' : lang === 'kk' ? 'есеп' : 'tasks'}</p>
                <p className="text-[10px] text-[var(--text-muted)] uppercase tracking-wider">{t.solved_all_time}</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-[var(--text-main)]">
                  {filteredCalendarData?.reduce((acc: number, day: any) => acc + day.count, 0) || 0} {lang === 'ru' ? 'задач' : lang === 'kk' ? 'есеп' : 'tasks'}
                </p>
                <p className="text-[10px] text-[var(--text-muted)] uppercase tracking-wider">
                  {lang === 'ru' ? `решено в ${selectedYear} году` : lang === 'kk' ? `${selectedYear} жылы шешілді` : `solved in ${selectedYear}`}
                </p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-[var(--text-main)]">
                  {maxStreak} {lang === 'ru' ? 'дней' : lang === 'kk' ? 'күн' : 'days'}
                </p>
                <p className="text-[10px] text-[var(--text-muted)] uppercase tracking-wider">
                  {lang === 'ru' ? `макс. стрик в ${selectedYear}` : lang === 'kk' ? `${selectedYear} жылғы макс. қатарынан` : `max streak in ${selectedYear}`}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-[var(--bg-card)] border border-[var(--border)] p-8 rounded-3xl">
            <h4 className="text-sm font-bold uppercase tracking-wider text-[var(--text-muted)] mb-8">{t.mastery_progress}</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {stats?.mastery?.map((m: any) => (
                <div key={m.topic} className="space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[var(--text-main)] font-medium">{m.topic}</span>
                    <span className="text-accent font-bold">{Math.round(m.mastery_coefficient * 100)}%</span>
                  </div>
                  <div className="h-2.5 bg-[var(--border)] rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${m.mastery_coefficient * 100}%` }}
                      transition={{ duration: 1, ease: "easeOut" }}
                      className="h-full bg-accent shadow-[0_0_10px_rgba(var(--accent-rgb),0.5)]"
                    />
                  </div>
                  <p className="text-[10px] text-[var(--text-muted)]">{m.problems_solved} {t.problems_solved}</p>
                </div>
              ))}
              {(!stats?.mastery || stats.mastery.length === 0) && (
                <div className="col-span-2 text-center py-8 text-[var(--text-muted)]">
                  <Target className="mx-auto mb-3 opacity-20" size={48} />
                  <p>{t.no_mastery_data}</p>
                </div>
              )}
            </div>
          </div>

          <div className="bg-[var(--bg-card)] border border-[var(--border)] p-8 rounded-3xl">
            <h4 className="text-sm font-bold uppercase tracking-wider text-[var(--text-muted)] mb-8">{t.achievements}</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {earnedAchievements.map((item) => (
                <div key={item.achievements.id} className="p-6 rounded-2xl border bg-accent/5 border-accent/20 text-accent shadow-lg shadow-accent/5 flex flex-col items-center gap-4 text-center transition-all duration-300">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-accent text-black">
                    {getIcon(item.achievements.icon)}
                  </div>
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider block mb-1">{item.achievements.name}</span>
                    <p className="text-[10px] opacity-70 leading-tight">{item.achievements.description}</p>
                  </div>
                  <div className="mt-auto pt-2 flex flex-col items-center gap-1">
                    <CheckCircle2 size={16} className="text-accent" />
                    <span className="text-[8px] opacity-50">{new Date(item.earned_at).toLocaleDateString()}</span>
                  </div>
                </div>
              ))}
              {earnedAchievements.length === 0 && (
                <div className="col-span-3 text-center py-8 text-[var(--text-muted)]">
                  <Trophy className="mx-auto mb-3 opacity-20" size={48} />
                  <p>{t.no_achievements}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const Compiler = ({ lang, theme }: { lang: string, theme: string }) => {
  const t = translations[lang];
  const [code, setCode] = useState('// Write and test your code here\n#include <iostream>\n\nint main() {\n    std::cout << "Hello OlympAI!" << std::endl;\n    return 0;\n}');
  const [language, setLanguage] = useState('cpp');
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [stdin, setStdin] = useState('');

  const handleRun = async () => {
    setSubmitting(true);
    try {
      // Using a generic endpoint or a mock for standalone compiler
      const res = await axios.post('/api/submit', {
        problem_id: 0, // 0 for standalone
        code,
        language_id: language === 'cpp' ? 54 : 71,
        stdin
      });
      setResult(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="h-full flex flex-col gap-6">
      <header>
        <h2 className="text-3xl font-bold text-[var(--text-main)] mb-2">{t.compiler}</h2>
        <p className="text-[var(--text-muted)]">{t.compiler_desc}</p>
      </header>

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-3 gap-6 overflow-hidden">
        <div className="lg:col-span-2 flex flex-col gap-4">
          <div className="bg-[var(--bg-card)] border border-[var(--border)] rounded-2xl flex-1 overflow-hidden flex flex-col">
            <div className="bg-[var(--border)] px-6 py-3 flex items-center justify-between border-b border-[var(--border)]">
              <select 
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="bg-transparent text-xs font-bold text-[var(--text-muted)] focus:outline-none hover:text-[var(--text-main)] cursor-pointer"
              >
                <option value="cpp">C++ 17</option>
                <option value="python">Python 3</option>
              </select>
              <button 
                onClick={handleRun}
                disabled={submitting}
                className="flex items-center gap-2 px-6 py-2 bg-accent hover:bg-accent/80 disabled:opacity-50 text-black rounded-xl text-xs font-bold transition-all shadow-accent"
              >
                {submitting ? <Clock className="animate-spin" size={14} /> : <Play size={14} />}
                {submitting ? t.executing : t.run_code}
              </button>
            </div>
            <div className="flex-1 overflow-hidden">
              <CodeMirror
                value={code}
                height="100%"
                theme={theme === 'light' ? 'light' : 'dark'}
                extensions={[language === 'cpp' ? cpp() : python()]}
                onChange={(value) => setCode(value)}
                className="text-sm"
              />
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-[var(--bg-card)] border border-[var(--border)] rounded-2xl p-6 space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-[var(--text-muted)]">{t.input}</h3>
            <textarea 
              value={stdin}
              onChange={(e) => setStdin(e.target.value)}
              placeholder={t.enter_input}
              className="w-full h-32 bg-[var(--input-bg)] border border-[var(--border)] rounded-xl p-4 text-sm text-[var(--accent)] font-mono focus:outline-none focus:border-accent/50 resize-none"
            />
          </div>

          <div className="bg-[var(--bg-card)] border border-[var(--border)] rounded-2xl p-6 space-y-4 flex-1">
            <h3 className="text-sm font-bold uppercase tracking-wider text-[var(--text-muted)]">{t.output}</h3>
            <div className="min-h-[200px] bg-[var(--input-bg)] rounded-xl p-4 font-mono text-sm overflow-auto custom-scrollbar">
              {result ? (
                <div className="space-y-4">
                  <div className={`text-xs font-bold uppercase tracking-wider ${
                    (result.status === 'Accepted' || result.status?.description === 'Accepted') ? 'text-accent' : 'text-rose-500'
                  }`}>
                    {t.status}: {translateStatus(result.status, lang)}
                  </div>
                  {result.stdout && <pre className="text-[var(--text-main)]">{atob(result.stdout)}</pre>}
                  {result.stderr && <pre className="text-rose-400">{atob(result.stderr)}</pre>}
                  {result.compile_output && <pre className="text-amber-400">{atob(result.compile_output)}</pre>}
                  {!result.stdout && !result.stderr && !result.compile_output && <span className="text-[var(--text-muted)] italic">{t.no_output}</span>}
                </div>
              ) : (
                <span className="text-[var(--text-muted)] italic">{t.run_code_results}</span>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const Stats = ({ stats, lang }: { stats: any, lang: string }) => {
  const t = translations[lang];
  
  const overall = stats?.overall || { 
    totalAttempts: 0, 
    accuracy: 0, 
    uniqueProblemsSolved: 0,
    avgAttemptsPerSolved: 0,
    consistencyScore: 0,
    masteryScore: 0
  };
  
  return (
    <div className="space-y-8">
      <header>
        <h2 className="text-3xl font-bold text-[var(--text-main)] mb-2">{t.stats}</h2>
        <p className="text-[var(--text-muted)]">{t.stats_desc}</p>
      </header>
      
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-[var(--bg-card)] border border-[var(--border)] p-6 rounded-3xl flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-accent/10 flex items-center justify-center text-accent">
            <CheckCircle2 size={24} />
          </div>
          <div>
            <p className="text-sm font-medium text-[var(--text-muted)]">{t.solved}</p>
            <p className="text-2xl font-bold text-[var(--text-main)]">{overall.uniqueProblemsSolved}</p>
          </div>
        </div>
        
        <div className="bg-[var(--bg-card)] border border-[var(--border)] p-6 rounded-3xl flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-blue-500/10 flex items-center justify-center text-blue-500">
            <Target size={24} />
          </div>
          <div>
            <p className="text-sm font-medium text-[var(--text-muted)]">{t.accuracy}</p>
            <p className="text-2xl font-bold text-[var(--text-main)]">{overall.accuracy}%</p>
          </div>
        </div>
        
        <div className="bg-[var(--bg-card)] border border-[var(--border)] p-6 rounded-3xl flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-purple-500/10 flex items-center justify-center text-purple-500">
            <Zap size={24} />
          </div>
          <div>
            <p className="text-sm font-medium text-[var(--text-muted)]">{t.total_attempts}</p>
            <p className="text-2xl font-bold text-[var(--text-main)]">{overall.totalAttempts}</p>
          </div>
        </div>

        <div className="bg-[var(--bg-card)] border border-[var(--border)] p-6 rounded-3xl flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-amber-500/10 flex items-center justify-center text-amber-500">
            <BarChart3 size={24} />
          </div>
          <div>
            <p className="text-sm font-medium text-[var(--text-muted)]">{lang === 'ru' ? 'Ср. попыток' : lang === 'kk' ? 'Орташа талпыныс' : 'Avg Attempts'}</p>
            <p className="text-2xl font-bold text-[var(--text-main)]">{overall.avgAttemptsPerSolved}</p>
          </div>
        </div>

        <div className="bg-[var(--bg-card)] border border-[var(--border)] p-6 rounded-3xl flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 flex items-center justify-center text-emerald-500">
            <Calendar size={24} />
          </div>
          <div>
            <p className="text-sm font-medium text-[var(--text-muted)]">{lang === 'ru' ? 'Регулярность' : lang === 'kk' ? 'Тұрақтылық' : 'Consistency'}</p>
            <p className="text-2xl font-bold text-[var(--text-main)]">{overall.consistencyScore}%</p>
          </div>
        </div>

        <div className="bg-[var(--bg-card)] border border-[var(--border)] p-6 rounded-3xl flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-rose-500/10 flex items-center justify-center text-rose-500">
            <Trophy size={24} />
          </div>
          <div>
            <p className="text-sm font-medium text-[var(--text-muted)]">{lang === 'ru' ? 'Общее мастерство' : lang === 'kk' ? 'Жалпы меңгеру' : 'Overall Mastery'}</p>
            <p className="text-2xl font-bold text-[var(--text-main)]">{overall.masteryScore}%</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-[var(--bg-card)] border border-[var(--border)] p-8 rounded-3xl">
          <h3 className="text-sm font-bold uppercase tracking-wider text-[var(--text-muted)] mb-8">{t.solved_dynamics}</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={stats?.dailyProgress || []}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                <XAxis dataKey="date" stroke="var(--text-muted)" fontSize={10} tickFormatter={(val) => val.split('-').slice(1).join('/')} />
                <YAxis stroke="var(--text-muted)" fontSize={10} />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'var(--bg-nav)', border: '1px solid var(--border)', borderRadius: '12px' }}
                  itemStyle={{ color: 'var(--accent)' }}
                  labelStyle={{ color: 'var(--text-main)' }}
                />
                <Line type="monotone" dataKey="count" name={t.solved} stroke="var(--accent)" strokeWidth={3} dot={{ fill: 'var(--accent)', r: 4 }} activeDot={{ r: 6, strokeWidth: 0 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
        
        <div className="bg-[var(--bg-card)] border border-[var(--border)] p-8 rounded-3xl">
          <h3 className="text-sm font-bold uppercase tracking-wider text-[var(--text-muted)] mb-8">{t.mastery}</h3>
          <div className="h-80 flex items-center justify-center">
            {stats?.mastery && stats.mastery.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="70%" data={stats.mastery}>
                  <PolarGrid stroke="var(--border)" />
                  <PolarAngleAxis dataKey="topic" tick={{ fill: 'var(--text-muted)', fontSize: 10 }} />
                  <PolarRadiusAxis angle={30} domain={[0, 1]} tick={{ fill: 'var(--text-muted)', fontSize: 10 }} />
                  <Radar name={t.mastery} dataKey="mastery_coefficient" stroke="var(--accent)" fill="var(--accent)" fillOpacity={0.5} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: 'var(--bg-nav)', border: '1px solid var(--border)', borderRadius: '12px' }}
                    itemStyle={{ color: 'var(--accent)' }}
                  />
                </RadarChart>
              </ResponsiveContainer>
            ) : (
              <p className="text-[var(--text-muted)]">{t.no_mastery_data}</p>
            )}
          </div>
        </div>

        <div className="bg-[var(--bg-card)] border border-[var(--border)] p-8 rounded-3xl lg:col-span-2">
          <h3 className="text-sm font-bold uppercase tracking-wider text-[var(--text-muted)] mb-8">{lang === 'ru' ? 'Решенные задачи по темам' : lang === 'kk' ? 'Тақырыптар бойынша шешілген есептер' : 'Problems Solved by Topic'}</h3>
          <div className="h-80 flex items-center justify-center">
            {stats?.mastery && stats.mastery.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={stats.mastery} margin={{ top: 20, right: 30, left: 0, bottom: 20 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                  <XAxis dataKey="topic" stroke="var(--text-muted)" fontSize={10} angle={-45} textAnchor="end" height={60} />
                  <YAxis stroke="var(--text-muted)" fontSize={10} allowDecimals={false} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: 'var(--bg-nav)', border: '1px solid var(--border)', borderRadius: '12px' }}
                    itemStyle={{ color: 'var(--accent)' }}
                    cursor={{ fill: 'var(--border)', opacity: 0.4 }}
                  />
                  <Bar dataKey="problems_solved" name={t.solved} fill="var(--accent)" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <p className="text-[var(--text-muted)]">{t.no_mastery_data}</p>
            )}
          </div>
        </div>

        <div className="bg-[var(--bg-card)] border border-[var(--border)] p-8 rounded-3xl lg:col-span-2">
          <h3 className="text-sm font-bold uppercase tracking-wider text-[var(--text-muted)] mb-8">{t.submission_dist}</h3>
          <div className="h-80 flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={stats?.submissions || []}
                  cx="50%"
                  cy="50%"
                  innerRadius={80}
                  outerRadius={120}
                  paddingAngle={5}
                  dataKey="count"
                  nameKey="status"
                  label={({ name, percent }) => `${translateStatus(name, lang)} ${(percent * 100).toFixed(0)}%`}
                  labelLine={false}
                >
                  {stats?.submissions?.map((entry: any, index: number) => {
                    let color = 'var(--accent)';
                    if (entry.status !== 'Accepted') {
                      const colors = ['#f43f5e', '#f59e0b', '#3b82f6', '#8b5cf6', '#ec4899'];
                      color = colors[index % colors.length];
                    }
                    return <Cell key={`cell-${index}`} fill={color} />;
                  })}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: 'var(--bg-nav)', border: '1px solid var(--border)', borderRadius: '12px' }}
                  formatter={(value: any, name: any) => [value, translateStatus(name, lang)]}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

const translateStatus = (status: any, lang: string) => {
  const t = translations[lang];
  const s = typeof status === 'object' ? status.description : status;
  if (!s) return '';
  if (s === 'Accepted') return t.passed;
  if (s === 'Wrong Answer') return t.wrong_answer || s;
  if (s === 'Time Limit Exceeded') return t.time_limit_exceeded || s;
  if (s === 'Compilation Error') return t.compilation_error || s;
  if (s === 'Runtime Error (SIGSEGV)' || s === 'Runtime Error (NZEC)' || s.includes('Runtime Error')) return t.runtime_error || s;
  if (s === 'Memory Limit Exceeded') return t.memory_limit_exceeded || s;
  return s;
};

// --- Main App ---

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [problems, setProblems] = useState<Problem[]>([]);
  const [recommendations, setRecommendations] = useState<Problem[]>([]);
  const [stats, setStats] = useState<any>(null);
  const [selectedProblem, setSelectedProblem] = useState<Problem | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user && !localStorage.getItem(`has_seen_mentor_${user.id}`)) {
      if (!localStorage.getItem(`roadmap_${user.id}`)) {
        setActiveTab('mentor');
      }
      localStorage.setItem(`has_seen_mentor_${user.id}`, 'true');
    }
  }, [user]);
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'dark');
  const [lang, setLang] = useState(localStorage.getItem('lang') || 'kk');
  const [isNavbarCollapsed, setIsNavbarCollapsed] = useState(localStorage.getItem('navbarCollapsed') === 'true');
  const [viewedUser, setViewedUser] = useState<any>(null);

  const t = translations[lang];

  // Auth State
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [formData, setFormData] = useState({ username: '', password: '', full_name: '', email: '' });

  useEffect(() => {
    checkAuth();
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('lang', lang);
  }, [lang]);

  useEffect(() => {
    localStorage.setItem('navbarCollapsed', String(isNavbarCollapsed));
  }, [isNavbarCollapsed]);

  // Auto-collapse navbar when selecting a problem for better focus
  useEffect(() => {
    if (selectedProblem) {
      setIsNavbarCollapsed(true);
    }
  }, [selectedProblem]);

  // Keyboard shortcut Ctrl+B to toggle navbar
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'b') {
        e.preventDefault();
        setIsNavbarCollapsed(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const checkAuth = async () => {
    try {
      const res = await axios.get('/api/me');
      setUser(res.data);
      fetchData();
    } catch (err) {
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateUser = async (data: any) => {
    try {
      const res = await axios.post('/api/user/update', data);
      setUser(res.data);
      alert(t.profile_updated);
    } catch (err: any) {
      console.error(err);
      const message = err.response?.data?.error || err.message || 'Update failed';
      alert(`${t.update_failed} ${message}`);
    }
  };

  const handleSolveTheoryTask = async (task: { id: string; title: string; difficulty: string }, topic: any) => {
    // Find the original Russian title to use as the canonical identifier
    const originalTopic = theoryTopicsRu.find(t => t.id === topic.id);
    const originalTask = originalTopic?.tasks.find(t => t.id === task.id);
    const canonicalTitle = originalTask?.title || task.title;

    let problem = problems.find(p => p.title === canonicalTitle);
    
    if (!problem) {
      // Create it on the fly
      try {
        const descEn = `This is a generated problem for the theory topic: **${topic.title}**.\n\nPlease solve the task: **${task.title}**.\n\n*Note: This problem was automatically generated. A teacher can update its description and test cases later.*`;
        const descRu = `Это сгенерированная задача для теоретической темы: **${topic.title}**.\n\nПожалуйста, решите задачу: **${task.title}**.\n\n*Примечание: Эта задача была создана автоматически. Учитель может обновить ее описание и тестовые случаи позже.*`;
        const descKk = `Бұл теориялық тақырып үшін жасалған есеп: **${topic.title}**.\n\nМына тапсырманы шешіңіз: **${task.title}**.\n\n*Ескерту: Бұл есеп автоматты түрде жасалды. Мұғалім оның сипаттамасын және тест жағдайларын кейінірек жаңарта алады.*`;
        
        const description = lang === 'ru' ? descRu : lang === 'kk' ? descKk : descEn;

        const res = await axios.post('/api/admin/import-problems', [{
          title: canonicalTitle,
          description: description,
          topic: topic.topicGroup,
          difficulty: task.difficulty,
          time_limit: 1.0,
          memory_limit: 256,
          input_format: lang === 'ru' ? 'Стандартный ввод' : lang === 'kk' ? 'Стандартты енгізу' : 'Standard input',
          output_format: lang === 'ru' ? 'Стандартный вывод' : lang === 'kk' ? 'Стандартты шығару' : 'Standard output',
          sample_input: "1 2",
          sample_output: "3",
          test_cases: [
            { input: "1 2", expected_output: "3", is_sample: true },
            { input: "5 5", expected_output: "10", is_sample: false }
          ]
        }]);
        
        // After import, we need to fetch the newly created problem
        const pRes = await axios.get('/api/problems');
        setProblems(pRes.data);
        problem = pRes.data.find((p: any) => p.title === canonicalTitle);
        
        if (!problem) {
          throw new Error("Problem was not created successfully.");
        }
      } catch (err: any) {
        console.error("Failed to create theory problem:", err);
        alert("Failed to open problem. Please try again.");
        return;
      }
    }
    
    setSelectedProblem(problem);
    setActiveTab('problems');
  };

  const fetchData = async () => {
    try {
      const [pRes, rRes, sRes] = await Promise.all([
        axios.get('/api/problems'),
        axios.get('/api/recommendations'),
        axios.get('/api/student/stats')
      ]);
      setProblems(pRes.data);
      setRecommendations(rRes.data);
      setStats(sRes.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await axios.post('/api/login', formData);
      setUser(res.data);
      fetchData();
    } catch (err: any) {
      const message = err.response?.data?.error || err.message || 'Login failed';
      const detail = typeof message === 'object' ? JSON.stringify(message) : message;
      alert(`${t.login_failed} ${detail}`);
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await axios.post('/api/register', formData);
      setAuthMode('login');
      alert(t.registration_success);
    } catch (err: any) {
      const message = err.response?.data?.error || err.message || 'Registration failed';
      const detail = typeof message === 'object' ? JSON.stringify(message) : message;
      alert(`${t.registration_failed} ${detail}`);
    }
  };

  const handleLogout = async () => {
    await axios.post('/api/logout');
    setUser(null);
  };

  const handleTabChange = (tab: string) => {
    if (tab === 'profile') {
      setViewedUser(null);
    }
    setActiveTab(tab);
  };

  const handleUserClick = async (userId: string) => {
    if (String(userId) === String(user?.id)) {
      handleTabChange('profile');
      return;
    }
    try {
      const res = await axios.get(`/api/user/${userId}/profile`);
      setViewedUser(res.data);
      setActiveTab('profile');
    } catch (err: any) {
      console.error(err);
      alert(`Failed to load user profile: ${err.message} ${err.response?.data?.error || ''}`);
    }
  };

  if (loading) return <div className="h-screen bg-[var(--bg-main)] flex items-center justify-center text-accent font-mono">{translations[lang].initializing}</div>;

  if (!user) {
    const t = translations[lang];
    return (
      <div className="min-h-screen bg-[var(--bg-main)] flex items-center justify-center p-6">
        <div className="w-full max-w-md space-y-8">
          <div className="text-center space-y-4">
            <div className="w-16 h-16 bg-accent rounded-2xl flex items-center justify-center mx-auto shadow-lg shadow-accent/20">
              <Zap className="text-black w-10 h-10 fill-current" />
            </div>
            <h1 className="text-4xl font-bold text-[var(--text-main)] tracking-tight">OlympAI</h1>
            <p className="text-[var(--text-muted)]">{t.next_gen}</p>
          </div>

          <div className="bg-[var(--bg-nav)] border border-[var(--border)] p-8 rounded-3xl shadow-2xl">
            <div className="flex bg-[var(--border)] rounded-xl p-1 mb-8">
              <button 
                onClick={() => setAuthMode('login')}
                className={`flex-1 py-2 rounded-lg text-sm font-bold transition-all ${authMode === 'login' ? 'bg-accent text-black' : 'text-[var(--text-muted)]'}`}
              >
                {t.login}
              </button>
              <button 
                onClick={() => setAuthMode('register')}
                className={`flex-1 py-2 rounded-lg text-sm font-bold transition-all ${authMode === 'register' ? 'bg-accent text-black' : 'text-[var(--text-muted)]'}`}
              >
                {t.register}
              </button>
            </div>

            <form onSubmit={authMode === 'login' ? handleLogin : handleRegister} className="space-y-6">
              {authMode === 'register' && (
                <>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)] ml-1">{t.full_name}</label>
                    <input 
                      type="text" 
                      required
                      value={formData.full_name}
                      onChange={(e) => setFormData({...formData, full_name: e.target.value})}
                      className="w-full bg-[var(--input-bg)] border border-[var(--border)] rounded-xl px-4 py-3 text-[var(--text-main)] focus:outline-none focus:border-accent/50 transition-all" 
                      placeholder="John Doe"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)] ml-1">{t.email}</label>
                    <input 
                      type="email" 
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      className="w-full bg-[var(--input-bg)] border border-[var(--border)] rounded-xl px-4 py-3 text-[var(--text-main)] focus:outline-none focus:border-accent/50 transition-all" 
                      placeholder="john@example.com"
                    />
                  </div>
                </>
              )}
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)] ml-1">{t.username}</label>
                <input 
                  type="text" 
                  required
                  value={formData.username}
                  onChange={(e) => setFormData({...formData, username: e.target.value})}
                  className="w-full bg-[var(--input-bg)] border border-[var(--border)] rounded-xl px-4 py-3 text-[var(--text-main)] focus:outline-none focus:border-accent/50 transition-all" 
                  placeholder="johndoe"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)] ml-1">{t.password}</label>
                <input 
                  type="password" 
                  required
                  value={formData.password}
                  onChange={(e) => setFormData({...formData, password: e.target.value})}
                  className="w-full bg-[var(--input-bg)] border border-[var(--border)] rounded-xl px-4 py-3 text-[var(--text-main)] focus:outline-none focus:border-accent/50 transition-all" 
                  placeholder="••••••••"
                />
              </div>
              <button className="w-full bg-accent hover:bg-accent/80 text-black font-bold py-4 rounded-xl transition-all shadow-lg shadow-accent/20">
                {authMode === 'login' ? t.sign_in : t.create_account}
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--bg-main)] text-[var(--text-main)]">
      <Navbar 
        user={user} 
        onLogout={handleLogout} 
        activeTab={activeTab} 
        setActiveTab={handleTabChange} 
        lang={lang} 
        isCollapsed={isNavbarCollapsed}
        onToggle={() => setIsNavbarCollapsed(!isNavbarCollapsed)}
      />
      
      <main className={`${isNavbarCollapsed ? 'pl-16' : 'pl-64'} min-h-screen transition-all duration-500 ease-in-out`}>
        <div className="max-w-7xl mx-auto p-12">
          {selectedProblem ? (
            <ProblemDetail 
              problem={selectedProblem} 
              onBack={() => setSelectedProblem(null)} 
              lang={lang} 
              theme={theme} 
              onSolved={fetchData}
            />
          ) : (
            <AnimatePresence mode="wait">
              {activeTab === 'dashboard' && (
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
                  <Dashboard user={user} recommendations={recommendations} stats={stats} lang={lang} />
                </motion.div>
              )}
              {activeTab === 'leaderboard' && (
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
                  <LeaderboardPage lang={lang} onUserClick={handleUserClick} />
                </motion.div>
              )}
              {activeTab === 'problems' && (
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
                  <ProblemList problems={problems} onSelect={setSelectedProblem} lang={lang} />
                </motion.div>
              )}
              {activeTab === 'theory' && (
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
                  <TheoryPage lang={lang} onSolveTask={handleSolveTheoryTask} />
                </motion.div>
              )}
              {activeTab === 'compiler' && (
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
                  <Compiler lang={lang} theme={theme} />
                </motion.div>
              )}
              {activeTab === 'profile' && (
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
                  {viewedUser ? (
                    <Profile 
                      user={viewedUser.user} 
                      stats={viewedUser.stats} 
                      achievements={viewedUser.achievements}
                      isCurrentUser={false}
                      onBack={() => {
                        setViewedUser(null);
                        setActiveTab('leaderboard');
                      }}
                      theme={theme} 
                      onThemeChange={setTheme} 
                      lang={lang} 
                      onLangChange={setLang} 
                      onUpdateUser={handleUpdateUser} 
                    />
                  ) : (
                    <Profile 
                      user={user} 
                      stats={stats} 
                      theme={theme} 
                      onThemeChange={setTheme} 
                      lang={lang} 
                      onLangChange={setLang} 
                      onUpdateUser={handleUpdateUser} 
                    />
                  )}
                </motion.div>
              )}
              {activeTab === 'stats' && (
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
                  <Stats stats={stats} lang={lang} />
                </motion.div>
              )}
              {activeTab === 'mentor' && (
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
                  <AIMentor user={user} stats={stats} lang={lang} translations={translations} />
                </motion.div>
              )}
              {activeTab === 'import' && user?.role === 'teacher' && (
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
                  <ProblemImport lang={lang} />
                </motion.div>
              )}
              {activeTab === 'admin_tests' && user?.role === 'teacher' && (
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
                  <TestCasesAdmin lang={lang} translations={translations} />
                </motion.div>
              )}
            </AnimatePresence>
          )}
        </div>
      </main>
    </div>
  );
}
