import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ERNESTO_QUESTIONS } from './data';
import { CheckCircle2, AlertCircle, ArrowRight, Flag, Trophy } from 'lucide-react';

export default function ErnestoGame() {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<'success' | 'error' | null>(null);
  const [finished, setFinished] = useState(false);
  const [progress, setProgress] = useState(0);

  const current = ERNESTO_QUESTIONS[index];

  const handleSelect = (opt: string) => {
    if (selected) return;
    setSelected(opt);
    
    if (opt === current.correctAnswer) {
      setFeedback('success');
      setProgress(((index + 1) / ERNESTO_QUESTIONS.length) * 100);
    } else {
      setFeedback('error');
    }
  };

  const handleNext = () => {
    if (index < ERNESTO_QUESTIONS.length - 1) {
      setIndex(index + 1);
      setSelected(null);
      setFeedback(null);
    } else {
      setFinished(true);
    }
  };

  if (finished) {
    return (
      <div className="max-w-md mx-auto text-center space-y-8 p-12 bg-white rounded-[48px] shadow-2xl mt-20 relative overflow-hidden">
        <motion.div 
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="w-32 h-32 bg-yellow-400 rounded-full mx-auto flex items-center justify-center relative z-10"
        >
          <Trophy className="w-16 h-16 text-white" />
        </motion.div>
        <div className="space-y-2">
          <h2 className="text-4xl font-black text-slate-800 uppercase italic">ԱՎԱՐՏ!</h2>
          <p className="text-xl font-bold text-slate-400">Էրնեստոն հասավ ֆինիշին:</p>
        </div>
        <button 
          onClick={() => window.location.reload()} 
          className="w-full py-5 bg-slate-800 text-white rounded-[24px] font-black shadow-xl hover:scale-105 active:scale-95 transition-all text-xl"
        >
          ԿՐԿՆԵԼ ԽԱՂԸ
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto py-8 sm:py-12 px-4 space-y-12 flex flex-col min-h-[80vh]">
      {/* Race Track */}
      <div className="relative h-24 bg-slate-100 rounded-[32px] border-4 border-white shadow-inner overflow-hidden mb-8">
        <div className="absolute inset-0 flex items-center px-4">
          <div className="w-full h-1 bg-slate-200 dashed" />
        </div>
        
        {/* Finish Line */}
        <div className="absolute right-8 top-1/2 -translate-y-1/2 flex flex-col items-center">
            <Flag className="w-8 h-8 text-red-500 fill-red-500" />
            <div className="w-1 h-8 bg-slate-800" />
        </div>

        {/* Ernesto on Horse */}
        <motion.div 
          animate={{ left: `${progress * 0.8 + 5}%` }}
          transition={{ type: "spring", stiffness: 50 }}
          className="absolute top-1/2 -translate-y-1/2 z-10"
        >
          <div className="relative group">
            <div className="text-6xl filter drop-shadow-lg">🏇</div>
            <div className="absolute -top-12 left-1/2 -translate-x-1/2 bg-white px-3 py-1 rounded-full shadow-md border border-slate-100 whitespace-nowrap">
              <span className="font-black text-xs text-slate-800 uppercase italic">Էրնեստո</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Question Card */}
      <div className="flex-1 space-y-8">
        <div className="bg-white p-8 sm:p-12 rounded-[48px] shadow-[0_40px_80px_rgba(0,0,0,0.05)] border-4 border-slate-50 relative">
          <div className="absolute top-6 left-1/2 -translate-x-1/2 px-4 py-1 bg-slate-100 rounded-full text-[10px] font-black text-slate-400 uppercase tracking-widest">
            Հարց {index + 1} / {ERNESTO_QUESTIONS.length}
          </div>
          
          <div className="text-center space-y-4 sm:space-y-8 mt-6">
            <div className="space-y-1 sm:space-y-2">
              <p className="text-lg sm:text-xl font-bold text-slate-400 italic">
                {current.translation}
              </p>
              <h3 className="text-3xl sm:text-5xl font-black text-slate-800 tracking-tight leading-tight">
                {current.sentence.split('___').map((part, i) => (
                  <React.Fragment key={i}>
                    {part}
                    {i === 0 && (
                      <span className="inline-block min-w-[120px] border-b-8 border-slate-100 mx-2 text-brand-blue italic">
                        {selected || '...'}
                      </span>
                    )}
                  </React.Fragment>
                ))}
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-xl mx-auto">
              {current.options.map(opt => (
                <button
                  key={opt}
                  onClick={() => handleSelect(opt)}
                  disabled={!!selected}
                  className={`py-6 px-8 rounded-3xl text-2xl font-black transition-all border-b-8 flex items-center justify-center gap-3 ${
                    selected === opt
                      ? opt === current.correctAnswer
                        ? 'bg-emerald-500 border-emerald-700 text-white'
                        : 'bg-red-500 border-red-700 text-white'
                      : 'bg-slate-50 border-slate-200 text-slate-800 hover:scale-[1.02] hover:border-brand-blue-dark active:scale-95'
                  }`}
                >
                  {opt}
                  {selected === opt && (opt === current.correctAnswer ? <CheckCircle2 className="w-8 h-8" /> : <AlertCircle className="w-8 h-8" />)}
                </button>
              ))}
            </div>
          </div>
        </div>

        <AnimatePresence>
          {feedback && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className={`p-8 rounded-[40px] text-white space-y-4 shadow-xl ${
                feedback === 'success' ? 'bg-emerald-500' : 'bg-red-500'
              }`}
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center">
                  {feedback === 'success' ? <CheckCircle2 className="w-8 h-8" /> : <AlertCircle className="w-8 h-8" />}
                </div>
                <div>
                  <p className="text-2xl font-black italic uppercase leading-none">
                    {feedback === 'success' ? 'ՃԻՇՏ Է!' : 'ՍԽԱԼ Է!'}
                  </p>
                  <p className="font-bold opacity-90 mt-1 uppercase text-sm tracking-wide">
                    {current.verb}
                  </p>
                </div>
              </div>
              <p className="text-lg font-medium leading-relaxed bg-white/10 p-4 rounded-2xl">
                {current.explanation}
              </p>
              
              {feedback === 'success' && (
                <button 
                  onClick={handleNext}
                  className="w-full py-5 bg-white text-emerald-500 rounded-2xl font-black text-xl flex items-center justify-center gap-2 hover:bg-emerald-50 transition-colors shadow-lg"
                >
                  ՇԱՐՈՒՆԱԿԵԼ <ArrowRight />
                </button>
              )}
              {feedback === 'error' && (
                <button 
                  onClick={() => { setSelected(null); setFeedback(null); }}
                  className="w-full py-5 bg-white/10 text-white rounded-2xl font-black text-xl hover:bg-white/20 transition-colors"
                >
                  ՓՈՐՁԻՐ ՆՈՐԻՑ
                </button>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
