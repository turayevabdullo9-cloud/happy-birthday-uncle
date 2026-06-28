import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Copy, Check, Heart, BookOpen } from 'lucide-react';
import { DUOLAR } from '../data';
import confetti from 'canvas-confetti';

interface BlessingGeneratorProps {
  onCelebrate: () => void;
}

export default function BlessingGenerator({ onCelebrate }: BlessingGeneratorProps) {
  const [currentDuo, setCurrentDuo] = useState<string>('');
  const [isSpinning, setIsSpinning] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);

  const generateDuo = () => {
    setIsSpinning(true);
    setCopied(false);
    
    // Play quick confetti and delay for spin simulation
    onCelebrate();
    
    setTimeout(() => {
      const randomIndex = Math.floor(Math.random() * DUOLAR.length);
      setCurrentDuo(DUOLAR[randomIndex]);
      setIsSpinning(false);
      
      confetti({
        particleCount: 50,
        spread: 60,
        colors: ['#f97316', '#fbbf24', '#a855f7']
      });
    }, 1000);
  };

  const copyToClipboard = () => {
    if (!currentDuo) return;
    navigator.clipboard.writeText(currentDuo);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div id="blessing-generator" className="py-16 px-4 md:px-8 bg-white border-b border-orange-100/40">
      <div className="max-w-3xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-10">
          <span className="text-xs font-bold text-orange-600 tracking-wider uppercase bg-orange-50 px-3 py-1 rounded-full border border-orange-100/60 inline-flex items-center gap-1">
            <BookOpen className="w-3.5 h-3.5" /> Duo va Tilaklar Generatori
          </span>
          <h2 className="text-3xl font-extrabold text-slate-900 mt-3 mb-2">
            Muborak Duolar va Ezgu Tilaklar
          </h2>
          <p className="text-xs md:text-sm text-slate-500 max-w-lg mx-auto">
            Amakim uchun eng chiroyli, ma'noli va chuqur milliy duolarni oling. Ularni nusxalab olishingiz yoki o'qib tabriklashingiz mumkin!
          </p>
        </div>

        {/* Interactive card generator */}
        <div className="bg-gradient-to-br from-amber-50 to-orange-50/50 rounded-3xl p-6 md:p-10 border border-orange-100 text-center relative overflow-hidden shadow-sm flex flex-col items-center">
          
          <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
            <Sparkles className="w-48 h-48 text-orange-500" />
          </div>

          <AnimatePresence mode="wait">
            {!currentDuo ? (
              <motion.div
                key="start"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="py-8"
              >
                <div className="w-16 h-16 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center mb-4 mx-auto shadow-inner">
                  <Sparkles className="w-8 h-8 animate-pulse" />
                </div>
                <h3 className="text-lg font-bold text-slate-800 mb-2">
                  Duolar Sandig'ini Ochish
                </h3>
                <p className="text-xs text-slate-500 max-w-sm mx-auto mb-6 leading-relaxed">
                  Amakim uchun Allohdan so'raladigan chiroyli duo va tilaklarni ushbu sehrli tugmani bosish orqali olishingiz mumkin.
                </p>
              </motion.div>
            ) : (
              <motion.div
                key="display"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="w-full flex flex-col items-center py-6"
              >
                {/* Generated Text Bubble */}
                <div className="bg-white rounded-2xl p-6 border border-orange-100/60 shadow-md max-w-xl w-full text-slate-800 text-base md:text-lg italic font-medium leading-relaxed mb-6 font-sans relative">
                  <span className="absolute -top-3 -left-3 text-4xl text-orange-200">“</span>
                  <p className="relative z-10">
                    {isSpinning ? 'Taqdir chig\'ig\'i aylanmoqda...' : currentDuo}
                  </p>
                  <span className="absolute -bottom-6 -right-3 text-4xl text-orange-200">”</span>
                </div>

                {/* Actions Row */}
                {!isSpinning && (
                  <div className="flex flex-wrap gap-3 justify-center mb-4">
                    {/* Copy Button */}
                    <button
                      onClick={copyToClipboard}
                      className="inline-flex items-center gap-1.5 bg-slate-950 hover:bg-slate-900 text-white font-bold text-xxs py-2.5 px-4 rounded-xl shadow-xs transition-colors cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="w-4 h-4 text-emerald-400" />
                          Nusxalandi!
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" />
                          Nusxalab olish
                        </>
                      )}
                    </button>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Trigger Button */}
          <button
            onClick={generateDuo}
            disabled={isSpinning}
            className={`font-black text-xs uppercase py-3.5 px-8 rounded-2xl shadow-lg transition-all flex items-center gap-2 relative z-10 cursor-pointer ${
              isSpinning 
                ? 'bg-orange-50 text-orange-500 border border-orange-200' 
                : 'bg-gradient-to-r from-orange-600 to-amber-500 hover:from-orange-700 hover:to-amber-600 text-white hover:shadow-orange-200/50 active:scale-95'
            }`}
          >
            <Sparkles className={`w-4 h-4 ${isSpinning ? 'animate-spin' : 'animate-pulse'}`} />
            <span>{isSpinning ? "DUO INOM ETILMOQDA..." : currentDuo ? "Boshqa Duo Olish" : "Duo va Istak Olish"}</span>
          </button>

        </div>

      </div>
    </div>
  );
}
