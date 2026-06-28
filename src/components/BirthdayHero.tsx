import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, Sparkles, Star, Award, Gift, Calendar, Bookmark } from 'lucide-react';
import confetti from 'canvas-confetti';

interface BirthdayHeroProps {
  onCelebrate: () => void;
}

export default function BirthdayHero({ onCelebrate }: BirthdayHeroProps) {
  const [balloons, setBalloons] = useState<{ id: number; color: string; x: number; size: number }[]>([]);
  const [isHovered, setIsHovered] = useState<boolean>(false);

  // Custom confetti burst helper
  const triggerSpecialConfetti = () => {
    onCelebrate();
    
    // Colorful bursts from corners
    confetti({
      particleCount: 80,
      spread: 60,
      origin: { x: 0.2, y: 0.8 }
    });
    confetti({
      particleCount: 80,
      spread: 60,
      origin: { x: 0.8, y: 0.8 }
    });
  };

  // Generate background floating balloons
  useEffect(() => {
    const colors = [
      'bg-red-500', 'bg-blue-500', 'bg-yellow-400', 
      'bg-pink-500', 'bg-purple-500', 'bg-emerald-500', 
      'bg-orange-500', 'bg-cyan-400'
    ];
    const initialBalloons = Array.from({ length: 12 }).map((_, i) => ({
      id: i,
      color: colors[Math.floor(Math.random() * colors.length)],
      x: Math.random() * 85 + 7, // percentage
      size: Math.random() * 25 + 25 // px width
    }));
    setBalloons(initialBalloons);
  }, []);

  const popBalloon = (id: number) => {
    setBalloons(prev => prev.filter(b => b.id !== id));
    confetti({
      particleCount: 20,
      spread: 40,
      origin: { y: 0.7 }
    });
  };

  return (
    <div id="birthday-hero" className="relative overflow-hidden bg-gradient-to-b from-amber-50/60 via-orange-50/40 to-white py-14 px-6 border-b border-orange-100/80">
      
      {/* Background Floating Balloons */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <AnimatePresence>
          {balloons.map((b) => (
            <motion.div
              key={b.id}
              className={`absolute rounded-full opacity-25 shadow-sm flex items-end justify-center cursor-pointer pointer-events-auto ${b.color}`}
              style={{
                left: `${b.x}%`,
                width: `${b.size}px`,
                height: `${b.size * 1.2}px`,
                borderRadius: '50% 50% 50% 50% / 40% 40% 60% 60%',
              }}
              initial={{ y: '110vh' }}
              animate={{ 
                y: '-20vh',
                x: [0, (b.id % 2 === 0 ? 10 : -10), 0]
              }}
              exit={{ scale: 0, opacity: 0 }}
              transition={{
                y: { duration: 16 + (b.id % 4) * 2, repeat: Infinity, ease: 'linear' },
                x: { duration: 5 + (b.id % 3), repeat: Infinity, ease: 'easeInOut' }
              }}
              onClick={() => popBalloon(b.id)}
            >
              {/* Balloon string */}
              <div className="w-[1px] h-8 bg-gray-400 translate-y-full origin-top"></div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <div className="relative max-w-xl mx-auto text-center z-10 flex flex-col items-center">
        {/* Glowing Badge */}
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 bg-gradient-to-r from-orange-500/10 to-amber-500/10 border border-orange-200/60 text-orange-700 px-4 py-1.5 rounded-full text-[11px] font-black tracking-wider mb-6 shadow-xxs"
        >
          <Award className="w-3.5 h-3.5 text-orange-600 animate-spin" style={{ animationDuration: '6s' }} />
          <span>YAGONAM VA QADRDONIM</span>
        </motion.div>

        {/* Headline */}
        <motion.h1 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-3xl sm:text-4xl font-black tracking-tight text-slate-900 leading-tight mb-4 font-sans"
        >
          Suyanadigan Tog'im, <br />
          <span className="bg-gradient-to-r from-orange-600 to-amber-500 bg-clip-text text-transparent">
            Olijanob Amakijonim!
          </span>
        </motion.h1>

        {/* Beautiful Quote Plate */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="bg-white/90 border border-orange-100 rounded-2xl p-5 shadow-xs mb-8 relative w-full text-left"
        >
          <div className="absolute -top-3 left-6 bg-orange-600 text-white p-1 rounded-lg">
            <Bookmark className="w-3.5 h-3.5" />
          </div>
          <p className="text-slate-700 text-xs sm:text-sm leading-relaxed italic pt-1 pl-1">
            "Siz bilan o'tgan har bir suhbatimiz, har bir bergan maslahatingiz men uchun oltindan qimmatli. Bugun, sizning muborak 48 yoshlik bayramingizda, borligingiz uchun Allohga cheksiz shukronalar aytaman."
          </p>
          <div className="mt-3 flex items-center justify-between text-[10px] font-bold text-slate-400 uppercase tracking-wider pl-1">
            <span>Sog'inch va ehtirom ila</span>
            <span className="text-orange-600">Jiyaningiz Abdulloh</span>
          </div>
        </motion.div>

        {/* Golden Central Seal */}
        <motion.div
          whileHover={{ scale: 1.05, rotate: 2 }}
          whileTap={{ scale: 0.95 }}
          onClick={triggerSpecialConfetti}
          className="relative w-36 h-36 bg-gradient-to-tr from-orange-600 to-amber-400 rounded-full flex flex-col items-center justify-center text-white shadow-xl cursor-pointer group mb-8 border-4 border-white"
        >
          {/* Pulsing ring */}
          <div className="absolute inset-0 rounded-full bg-orange-500 animate-ping opacity-15 group-hover:opacity-25" />
          
          <Star className="w-8 h-8 fill-white animate-pulse text-amber-100 mb-1" />
          <span className="text-2xl font-black tracking-tight">48</span>
          <span className="text-[10px] font-bold uppercase tracking-widest text-orange-100">YOSH</span>
          <span className="text-[8px] font-bold uppercase tracking-wider text-amber-200 mt-0.5">Muborak!</span>

          <div className="absolute -bottom-2 bg-slate-900 text-white text-[8px] font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow">
            Tugmani Bosing 🎉
          </div>
        </motion.div>

        {/* Personalized text description */}
        <p className="text-xs text-slate-500 leading-relaxed mb-6 font-sans">
          Ushbu maxsus sahifa faqat siz va men — amaki va jiyanning samimiy munosabatlari uchun maxsus yaratilgan. Bu yerda bizning kelajakdagi maqsadlarimiz va shirin suhbatlarimiz joy olgan!
        </p>

        {/* Popping balloons prompt */}
        <div className="text-[9px] font-mono font-bold text-orange-500 uppercase flex items-center gap-1 bg-orange-50 py-1.5 px-3 rounded-xl border border-orange-100/60 select-none">
          <Sparkles className="w-3 h-3 animate-pulse" />
          <span>Ekranda uchayotgan sharlarni portlatib ko'ring!</span>
        </div>
      </div>
    </div>
  );
}
