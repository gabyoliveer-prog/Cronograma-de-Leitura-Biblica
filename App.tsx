
import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { getFullBibleSchedule } from './scheduleData';
import { ReadingPlanDay, ProgressState } from './types';

const App: React.FC = () => {
  const [schedule] = useState<ReadingPlanDay[]>(getFullBibleSchedule());
  const [progress, setProgress] = useState<ProgressState>(() => {
    const saved = localStorage.getItem('bible-progress');
    if (saved) return JSON.parse(saved);
    return { completedDays: [], currentDay: 1 };
  });
  const [searchTerm, setSearchTerm] = useState('');

  // Save progress to local storage
  useEffect(() => {
    localStorage.setItem('bible-progress', JSON.stringify(progress));
  }, [progress]);

  const toggleDayCompletion = useCallback((day: number) => {
    setProgress(prev => {
      const isCompleted = prev.completedDays.includes(day);
      const newCompleted = isCompleted 
        ? prev.completedDays.filter(d => d !== day)
        : [...prev.completedDays, day];
      
      return { ...prev, completedDays: newCompleted };
    });
  }, []);

  const filteredSchedule = useMemo(() => {
    if (!searchTerm) return schedule;
    const term = searchTerm.toLowerCase();
    return schedule.filter(day => 
      day.day.toString().includes(term) ||
      day.oldTestament.toLowerCase().includes(term) ||
      day.psalms.toLowerCase().includes(term) ||
      day.newTestament.toLowerCase().includes(term)
    );
  }, [schedule, searchTerm]);

  const progressPercentage = Math.round((progress.completedDays.length / 778) * 100);

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900 pb-10 flex flex-col">
      {/* Header */}
      <header className="bg-white border-b border-stone-200 sticky top-0 z-50 shadow-sm safe-top">
        <div className="max-w-4xl mx-auto px-4 py-4 md:py-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="text-center sm:text-left">
            <h1 className="text-2xl md:text-3xl font-serif text-amber-900 leading-tight">Cronograma Bíblico</h1>
            <p className="text-stone-500 text-xs md:text-sm italic">Sua jornada através das Escrituras</p>
          </div>
          <div className="flex flex-col items-center sm:items-end w-full sm:w-auto">
            <div className="text-[10px] font-bold text-amber-800 uppercase tracking-tighter">Progresso de Leitura</div>
            <div className="w-full sm:w-48 h-2.5 bg-stone-200 rounded-full mt-1.5 overflow-hidden border border-stone-100">
              <div 
                className="h-full bg-amber-600 transition-all duration-700 ease-out" 
                style={{ width: `${progressPercentage}%` }}
              />
            </div>
            <div className="text-[10px] font-bold text-stone-500 mt-1.5">{progress.completedDays.length} de 778 dias ({progressPercentage}%)</div>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto w-full px-4 py-6 md:py-8 flex-1">
        
        {/* How it works section */}
        <section className="mb-8 bg-amber-50 rounded-3xl border border-amber-100 p-6 shadow-sm">
          <h2 className="text-lg font-serif text-amber-900 mb-4 flex items-center gap-2">
            <span>✨</span> Como usar este Web App?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="flex gap-3 items-start">
              <div className="text-xl">☝️</div>
              <div>
                <h3 className="font-bold text-amber-900 text-xs">Marque a Leitura</h3>
                <p className="text-stone-600 text-[11px] leading-snug">Toque em qualquer card para concluir o dia.</p>
              </div>
            </div>
            <div className="flex gap-3 items-start">
              <div className="text-xl">📱</div>
              <div>
                <h3 className="font-bold text-amber-900 text-xs">Instale no Celular</h3>
                <p className="text-stone-600 text-[11px] leading-snug">Vá em "Adicionar à tela inicial" no seu navegador para usar como um app.</p>
              </div>
            </div>
            <div className="flex gap-3 items-start">
              <div className="text-xl">💾</div>
              <div>
                <h3 className="font-bold text-amber-900 text-xs">Sempre aqui</h3>
                <p className="text-stone-600 text-[11px] leading-snug">Seu progresso fica guardado com segurança neste navegador.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Search Bar */}
        <div className="relative mb-6 group">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400 group-focus-within:text-amber-600 transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </span>
          <input 
            type="text" 
            placeholder="Pesquisar por dia ou livro..."
            className="w-full bg-white border-2 border-stone-200 rounded-2xl py-3.5 pl-12 pr-4 focus:border-amber-500 focus:ring-0 focus:outline-none shadow-sm transition-all text-sm md:text-base"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* Schedule List */}
        <div className="space-y-3">
          {filteredSchedule.map((day) => (
            <div 
              key={day.day}
              onClick={() => toggleDayCompletion(day.day)}
              className={`group relative flex items-center gap-3 md:gap-4 p-4 md:p-5 rounded-2xl border-2 transition-all cursor-pointer select-none active:scale-[0.98] ${
                progress.completedDays.includes(day.day)
                  ? 'bg-emerald-50 border-emerald-200 shadow-inner'
                  : 'bg-white border-stone-200 hover:border-amber-300 hover:shadow-md'
              }`}
            >
              {/* Day Number Badge */}
              <div className={`flex-shrink-0 w-10 h-10 md:w-12 md:h-12 rounded-xl flex items-center justify-center font-bold text-xs md:text-sm transition-colors ${
                progress.completedDays.includes(day.day) 
                  ? 'bg-emerald-200 text-emerald-800' 
                  : 'bg-stone-100 text-stone-500 group-hover:bg-amber-100 group-hover:text-amber-700'
              }`}>
                {day.day}
              </div>

              {/* Reading Content */}
              <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-2 md:gap-3">
                <div className="flex flex-col">
                  <span className="text-[9px] uppercase font-bold text-stone-400 tracking-wider">Antigo Testamento</span>
                  <span className={`text-sm md:text-base font-medium ${progress.completedDays.includes(day.day) ? 'text-emerald-900 line-through opacity-60' : 'text-stone-800'}`}>
                    {day.oldTestament}
                  </span>
                </div>
                {day.psalms && (
                  <div className="flex flex-col">
                    <span className="text-[9px] uppercase font-bold text-stone-400 tracking-wider">Salmos</span>
                    <span className={`text-sm md:text-base font-medium ${progress.completedDays.includes(day.day) ? 'text-emerald-700 line-through opacity-60' : 'text-stone-600'}`}>
                      {day.psalms}
                    </span>
                  </div>
                )}
                {day.newTestament && (
                  <div className="flex flex-col">
                    <span className="text-[9px] uppercase font-bold text-stone-400 tracking-wider">Novo Testamento</span>
                    <span className={`text-sm md:text-base font-medium ${progress.completedDays.includes(day.day) ? 'text-emerald-900 line-through opacity-60' : 'text-amber-900'}`}>
                      {day.newTestament}
                    </span>
                  </div>
                )}
              </div>

              {/* Status Icon */}
              <div className="flex-shrink-0 ml-1">
                {progress.completedDays.includes(day.day) ? (
                  <div className="text-emerald-500 bg-emerald-100 rounded-full p-1 shadow-sm">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 md:h-6 md:w-6" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  </div>
                ) : (
                  <div className="w-7 h-7 md:w-8 md:h-8 rounded-full border-2 border-stone-200 group-hover:border-amber-300 transition-colors bg-white shadow-inner" />
                )}
              </div>
            </div>
          ))}

          {filteredSchedule.length === 0 && (
            <div className="text-center py-16 md:py-24 bg-white rounded-3xl border-2 border-dashed border-stone-200 shadow-sm">
              <div className="text-4xl md:text-5xl mb-4">📖</div>
              <p className="text-stone-500 font-medium px-4">Nenhuma leitura encontrada para sua busca.</p>
              <button 
                onClick={() => setSearchTerm('')}
                className="mt-4 text-amber-700 font-bold hover:underline"
              >
                Limpar filtros
              </button>
            </div>
          )}
        </div>
      </main>

      {/* Footer Info */}
      <footer className="max-w-4xl mx-auto w-full px-4 py-8 text-center text-stone-400 text-[10px] md:text-xs">
        © Cronograma de Leitura Bíblica Anual. Toque em qualquer item para marcar como lido.
      </footer>
    </div>
  );
};

export default App;
