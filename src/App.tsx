/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, 
  Stethoscope, 
  Activity, 
  Database, 
  Bone, 
  ChevronRight, 
  Microscope, 
  AlertCircle,
  Menu,
  X,
  Dna,
  Layers,
  Sparkles
} from 'lucide-react';
import { HINTS, CATEGORIES, Hint } from './data';

export default function App() {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isStudyMode, setIsStudyMode] = useState(false);

  const filteredHints = useMemo(() => {
    return HINTS.filter(hint => {
      const matchesSearch = hint.title.toLowerCase().includes(search.toLowerCase()) || 
                          hint.points.some(p => p.toLowerCase().includes(search.toLowerCase()));
      const matchesCategory = activeCategory === 'All' || hint.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [search, activeCategory]);

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-[#FAF9F6] text-[#1A1A1A]">
      {/* Mobile Header */}
      <header className="md:hidden flex items-center justify-between px-6 py-4 bg-[#FAF9F6] border-b-2 border-black sticky top-0 z-50">
        <div className="flex flex-col">
          <span className="font-editorial-mono text-[10px] uppercase tracking-widest">Spine Radiology</span>
          <h1 className="font-editorial-serif text-2xl font-black italic leading-none">MCQ Hints</h1>
        </div>
        <button 
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          className="p-2 text-black hover:bg-black/5 rounded-md transition-colors"
        >
          {isSidebarOpen ? <X /> : <Menu />}
        </button>
      </header>

      {/* Sidebar */}
      <aside className={`
        fixed inset-0 z-40 md:relative md:flex md:w-72 flex-col bg-[#FAF9F6] border-r-2 border-black transition-transform duration-300
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
      `}>
        <div className="p-8 hidden md:flex flex-col border-b-2 border-black mb-6">
          <span className="font-editorial-mono text-[10px] uppercase tracking-widest mb-1 opacity-60">Radiology Series // Vol. 04</span>
          <h1 className="font-editorial-serif text-3xl font-black italic leading-tight">Spine MCQ Review</h1>
        </div>

        <nav className="flex-1 px-6 py-4 md:py-0 overflow-y-auto">
          <div className="mb-6 hidden md:block">
            <span className="font-editorial-sans text-[11px] font-black uppercase tracking-widest border-b border-black w-full block pb-1">Categories</span>
          </div>
          <div className="space-y-4">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  setActiveCategory(cat);
                  setIsSidebarOpen(false);
                }}
                className={`
                  w-full flex items-center gap-3 py-1 group text-left
                  ${activeCategory === cat 
                    ? 'font-editorial-serif italic font-black text-xl border-b-2 border-black' 
                    : 'font-editorial-sans text-xs uppercase tracking-wider text-black/60 hover:text-black'}
                `}
              >
                {!activeCategory.includes(cat) && <CategoryIcon category={cat} active={activeCategory === cat} />}
                {cat}
                {activeCategory === cat && (
                  <motion.div layoutId="active" className="ml-auto">
                    <Sparkles className="w-4 h-4 text-[#D43F33]" />
                  </motion.div>
                )}
              </button>
            ))}
          </div>
        </nav>

        <div className="p-6 border-t font-editorial-mono text-[10px] uppercase tracking-tighter opacity-60">
          Compiled for Rapid Recall // Spine Imaging Essentials
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col p-6 md:p-10 max-w-7xl mx-auto w-full">
        <div className="mb-12 border-b-2 border-black pb-4">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="px-2 py-0.5 bg-black text-white font-editorial-mono text-[10px] uppercase tracking-widest">
                  {activeCategory}
                </span>
                <span className="font-editorial-mono text-[10px] uppercase tracking-widest opacity-40">
                  // Index 2026.05
                </span>
              </div>
              <h2 className="font-editorial-serif text-5xl md:text-6xl font-black italic leading-none tracking-tighter">
                {activeCategory === 'All' ? 'The Flashcards' : activeCategory}
              </h2>
            </div>
            
            <div className="flex flex-col gap-4">
              <div className="relative group w-full md:w-80">
                <Search className="absolute left-0 top-1/2 -translate-y-1/2 w-4 h-4 text-black" />
                <input 
                  type="text" 
                  placeholder="SEARCH DATABASE..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full pl-8 pr-4 py-2 border-b border-black bg-transparent font-editorial-mono text-[10px] uppercase tracking-widest focus:outline-none focus:border-b-2 transition-all placeholder:text-black/30"
                />
              </div>
              
              <button
                onClick={() => setIsStudyMode(!isStudyMode)}
                className={`
                  self-end flex items-center gap-2 px-3 py-1.5 border border-black font-editorial-sans text-[10px] font-bold uppercase tracking-widest transition-all
                  ${isStudyMode 
                    ? 'bg-black text-white' 
                    : 'bg-transparent text-black hover:bg-black hover:text-white'}
                `}
              >
                <Sparkles className="w-3 h-3" />
                {isStudyMode ? 'Study Mode Active' : 'Enable Study mode'}
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-x-8 gap-y-12">
          <AnimatePresence mode="popLayout">
            {filteredHints.map((hint) => (
              <HintCard key={hint.id} hint={hint} isStudyMode={isStudyMode} />
            ))}
          </AnimatePresence>
        </div>

        {filteredHints.length === 0 && (
          <div className="flex-1 flex flex-col items-center justify-center p-12 text-center">
            <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-4">
              <Search className="w-8 h-8 text-slate-300" />
            </div>
            <h3 className="text-lg font-semibold text-slate-900">No hints found</h3>
            <p className="text-slate-500 mt-1 max-w-xs">
              Try adjusting your search or category filters to find what you're looking for.
            </p>
          </div>
        )}
      </main>
    </div>
  );
}

function CategoryIcon({ category, active }: { category: string, active: boolean }) {
  const iconClass = `w-4 h-4 transition-colors ${active ? 'text-[#D43F33]' : 'text-black/20 group-hover:text-black/40'}`;
  
  switch (category) {
    case 'Trauma': return <AlertCircle className={iconClass} strokeWidth={3} />;
    case 'Degeneration': return <Activity className={iconClass} strokeWidth={3} />;
    case 'Infection': return <Microscope className={iconClass} strokeWidth={3} />;
    case 'Tumors & Metastases': return <Dna className={iconClass} strokeWidth={3} />;
    case 'Anatomy': return <Layers className={iconClass} strokeWidth={3} />;
    case 'Disc Herniation': return <Stethoscope className={iconClass} strokeWidth={3} />;
    case 'Classification': return <Database className={iconClass} strokeWidth={3} />;
    default: return <Sparkles className={iconClass} strokeWidth={3} />;
  }
}

interface HintCardProps {
  hint: Hint;
  isStudyMode: boolean;
  key?: string | number;
}

function HintCard({ hint, isStudyMode }: HintCardProps) {
  const [revealed, setRevealed] = useState(false);

  // Reset revelation when study mode is toggled
  useMemo(() => setRevealed(false), [isStudyMode]);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ y: -4 }}
      onClick={() => isStudyMode && setRevealed(!revealed)}
      className={`
        bg-white border border-black p-8 shadow-[4px_4px_0px_0px_rgba(0,0,0,0.05)] hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,0.1)] transition-all flex flex-col group h-full relative
        ${isStudyMode && !revealed ? 'cursor-help' : ''}
      `}
    >
      <div className="flex items-center justify-between mb-8 border-b border-black/10 pb-4">
        <span className="font-editorial-mono text-[9px] uppercase tracking-widest text-[#1B4D3E] font-bold">
          {hint.category}
        </span>
        <span className="font-editorial-mono text-[9px] uppercase tracking-widest opacity-30 italic">
          Card // {hint.id.slice(0, 4)}
        </span>
      </div>

      <h3 className="font-editorial-serif text-2xl font-black italic leading-tight mb-8">
        {hint.title}
      </h3>

      <div className={`space-y-6 flex-1 transition-all duration-500 ${isStudyMode && !revealed ? 'blur-xl opacity-10 select-none' : 'blur-0 opacity-100'}`}>
        {hint.points.map((point, i) => (
          <div key={i} className="group/item">
            <p className="font-editorial-sans text-[13px] leading-relaxed text-black/80">
              <PointFormatter text={point} />
            </p>
          </div>
        ))}
      </div>

      {isStudyMode && !revealed && (
        <div className="absolute inset-0 flex items-center justify-center bg-[#F1EFE9]/90 m-4 border-2 border-dashed border-black/20">
          <div className="text-center p-4">
            <Sparkles className="w-8 h-8 text-[#D43F33] mx-auto mb-2 animate-pulse" />
            <p className="font-editorial-mono text-[10px] uppercase font-bold tracking-widest text-black">Click to Reveal</p>
          </div>
        </div>
      )}
      
      {isStudyMode && revealed && (
        <div className="mt-8 pt-4 border-t border-black/20 flex justify-between items-center">
            <span className="font-editorial-mono text-[8px] uppercase tracking-widest text-[#D43F33]">Verified Data</span>
            <button className="font-editorial-mono text-[8px] uppercase tracking-widest underline decoration-[#D43F33] hover:text-[#D43F33]">Hide Again</button>
        </div>
      )}
    </motion.div>
  );
}

function PointFormatter({ text }: { text: string }) {
  if (text.includes('=')) {
    const [left, right] = text.split('=');
    return (
      <span className="block border-l-2 border-black/5 pl-4 py-1">
        <span className="font-editorial-sans font-black uppercase text-[11px] block mb-0.5">{left.trim()}</span>
        <span className="opacity-70 italic">{right.trim()}</span>
      </span>
    );
  }
  
  if (text.includes('→')) {
    const [left, right] = text.split('→');
    return (
      <span className="flex flex-col gap-1">
        <span className="font-editorial-mono text-[11px] uppercase tracking-widest text-[#1B4D3E] font-bold">{left.trim()}</span>
        <span className="text-sm font-editorial-serif italic font-bold border-b border-black/5 pb-1">{right.trim()}</span>
      </span>
    );
  }

  return <span className="block italic">{text}</span>;
}
