import React, { useState } from 'react';
import { TheorySidebar } from '../components/theory/TheorySidebar';
import { TheoryContent } from '../components/theory/TheoryContent';
import { theoryTopics as theoryTopicsRu } from '../data/theoryData';
import { theoryTopics as theoryTopicsKk } from '../data/theoryData_kk';
import { theoryTopics as theoryTopicsEn } from '../data/theoryData_en';
import { Search, Menu, X } from 'lucide-react';
import { clsx } from 'clsx';
import { TheoryTopic } from '../types/theory';

export const TheoryPage: React.FC<{ lang: string, onSolveTask?: (task: { id: string; title: string; difficulty: string }, topic: TheoryTopic) => void }> = ({ lang, onSolveTask }) => {
  const [selectedTopicId, setSelectedTopicId] = useState(theoryTopicsRu[0].id);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  // Select the correct topics array based on language
  const currentTopics = lang === 'kk' ? theoryTopicsKk : lang === 'en' ? theoryTopicsEn : theoryTopicsRu;
  
  const currentTopic = currentTopics.find((t) => t.id === selectedTopicId) || currentTopics[0];

  const filteredTopics = currentTopics.filter((t) => {
    return t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
           t.topicGroup.toLowerCase().includes(searchQuery.toLowerCase());
  });

  return (
    <div className="flex h-[calc(100vh-6rem)] bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-xl relative">
      {/* Sidebar Toggle (Floating) */}
      <button
        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
        className="absolute left-4 top-4 z-30 p-2 bg-white border border-slate-200 rounded-lg shadow-sm hover:bg-slate-50 transition-all text-slate-500 lg:hidden"
      >
        {isSidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
      </button>

      {/* Sidebar */}
      <div className={clsx(
        "transition-all duration-300 ease-in-out border-r border-slate-200 bg-slate-50/50",
        isSidebarOpen ? "w-72 opacity-100" : "w-0 opacity-0"
      )}>
        <div className="p-4 border-b border-slate-200">
          <div className="relative group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-blue-500 transition-colors" />
            <input
              type="text"
              placeholder={lang === 'ru' ? "Поиск..." : lang === 'kk' ? "Іздеу..." : "Search..."}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
            />
          </div>
        </div>
        <TheorySidebar
          topics={filteredTopics}
          selectedTopicId={selectedTopicId}
          onSelectTopic={(id) => {
            setSelectedTopicId(id);
            if (window.innerWidth < 1024) setIsSidebarOpen(false);
          }}
          lang={lang}
        />
      </div>

      {/* Content */}
      <main className="flex-1 overflow-y-auto bg-white scroll-smooth custom-scrollbar relative">
        <TheoryContent topic={currentTopic} lang={lang} onSolveTask={onSolveTask} />
      </main>
    </div>
  );
};
