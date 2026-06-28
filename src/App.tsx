import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Calendar, BookOpen, Music, Volume2, VolumeX, ArrowUp, Heart, Star, Award, MessageSquareCode, Compass } from 'lucide-react';
import confetti from 'canvas-confetti';

import BirthdayHero from './components/BirthdayHero';
import SharedDreamsRoadmap from './components/SharedDreamsRoadmap';
import WisdomTimeline from './components/WisdomTimeline';
import AmbientSoundscape from './components/AmbientSoundscape';
import TimeStats from './components/TimeStats';
import BlessingGenerator from './components/BlessingGenerator';

export default function App() {
  const [musicEnabled, setMusicEnabled] = useState<boolean>(false);
  const [showScrollTop, setShowScrollTop] = useState<boolean>(false);
  
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // Trigger global confetti burst
  const triggerGlobalConfetti = () => {
    confetti({
      particleCount: 150,
      spread: 90,
      origin: { y: 0.75 }
    });
  };

  // Web Audio API Synthesizer to play happy birthday melody
  const playBirthdayTune = () => {
    const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContext) return;
    const ctx = new AudioContext();
    
    // Happy birthday notes frequency in Hz
    const notes = [
      261.63, 261.63, 293.66, 261.63, 349.23, 329.63, // Happy birthday to you
      261.63, 261.63, 293.66, 261.63, 392.00, 349.23, // Happy birthday to you
      261.63, 261.63, 523.25, 440.00, 349.23, 329.63, 293.66, // Happy birthday dear uncle
      466.16, 466.16, 440.00, 349.23, 392.00, 349.23  // Happy birthday to you
    ];

    const durations = [
      0.25, 0.25, 0.5, 0.5, 0.5, 0.8,
      0.25, 0.25, 0.5, 0.5, 0.5, 0.8,
      0.25, 0.25, 0.5, 0.5, 0.5, 0.5, 0.8,
      0.25, 0.25, 0.5, 0.5, 0.5, 0.9
    ];

    let time = ctx.currentTime;
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, time);
      
      gain.gain.setValueAtTime(0.12, time);
      gain.gain.exponentialRampToValueAtTime(0.001, time + durations[idx] - 0.03);
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      
      osc.start(time);
      osc.stop(time + durations[idx]);
      
      time += durations[idx] + 0.05; // Gap between notes
    });
  };

  const handleMusicToggle = () => {
    setMusicEnabled(!musicEnabled);
    if (!musicEnabled) {
      playBirthdayTune();
    }
  };

  // Monitor inner scroll for floating top button
  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    setShowScrollTop(e.currentTarget.scrollTop > 300);
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 sm:bg-slate-950 flex items-center justify-center p-0 sm:py-6 sm:px-4 selection:bg-orange-200 selection:text-orange-900 overflow-hidden">
      
      {/* Smartphone Bezel Wrapper (Strict Mobile Boundary) */}
      <div className="w-full max-w-[480px] h-screen sm:h-[840px] sm:max-h-[90vh] sm:rounded-[40px] sm:shadow-[0_25px_60px_-15px_rgba(0,0,0,0.6)] bg-slate-50 flex flex-col overflow-hidden relative sm:border-[8px] sm:border-slate-800 pointer-events-auto">
        
        {/* Notch overlay for aesthetic value */}
        <div className="hidden sm:block absolute top-0 left-1/2 -translate-x-1/2 w-40 h-6 bg-slate-800 rounded-b-2xl z-50 pointer-events-none" />

        {/* Floating Header Toolbar */}
        <header className="bg-white/95 backdrop-blur-md border-b border-orange-100/60 shadow-xxs px-4 py-3 shrink-0 z-40 relative">
          <div className="flex items-center justify-between sm:pt-2">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-orange-600 to-amber-500 flex items-center justify-center text-white shadow-md shadow-orange-500/10">
                <Star className="w-4 h-4 fill-white animate-spin" style={{ animationDuration: '6s' }} />
              </div>
              <span className="text-xs font-black text-slate-900 font-sans tracking-tight">
                Amakimning 48 yoshlari
              </span>
            </div>

            {/* Custom Melodious Audio Synthesizer */}
            <div className="flex items-center gap-1.5">
              <button
                onClick={handleMusicToggle}
                className={`flex items-center gap-1 py-1 px-2.5 rounded-full text-[10px] font-black uppercase transition-all shadow-xxs border cursor-pointer ${
                  musicEnabled 
                    ? 'bg-orange-100 border-orange-200 text-orange-700 animate-pulse' 
                    : 'bg-slate-50 border-slate-200 text-slate-500 hover:bg-slate-100'
                }`}
              >
                {musicEnabled ? <Volume2 className="w-3 h-3 text-orange-700" /> : <VolumeX className="w-3 h-3" />}
                <span>{musicEnabled ? "Musiqa" : "Kuy"}</span>
              </button>
            </div>
          </div>

          {/* Scrollable category navigation sub-header */}
          <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none scroll-smooth pt-3 pb-1 -mx-2 px-2 shrink-0">
            {[
              { id: 'birthday-hero', label: 'Asosiy', icon: <Star className="w-3 h-3" /> },
              { id: 'memory-gallery', label: 'Maqsadlar', icon: <Compass className="w-3 h-3" /> },
              { id: 'wisdom-timeline', label: 'Suhbatlar', icon: <MessageSquareCode className="w-3 h-3" /> },
              { id: 'ambient-soundscape', label: 'Ambient', icon: <Music className="w-3 h-3" /> },
              { id: 'time-stats', label: 'Statistika', icon: <Award className="w-3 h-3" /> },
              { id: 'blessing-generator', label: 'Duolar', icon: <BookOpen className="w-3 h-3" /> },
            ].map((navItem) => (
              <button
                key={navItem.id}
                onClick={() => scrollToSection(navItem.id)}
                className="text-[9px] font-extrabold uppercase text-slate-600 hover:text-orange-600 hover:bg-orange-50 px-2.5 py-1.5 rounded-full transition-all flex items-center gap-1 shrink-0 border border-slate-100 bg-slate-50/50 cursor-pointer"
              >
                {navItem.icon}
                <span>{navItem.label}</span>
              </button>
            ))}
          </div>
        </header>

        {/* Scrollable Container Body */}
        <div 
          ref={scrollContainerRef}
          onScroll={handleScroll}
          className="flex-grow overflow-y-auto scrollbar-none scroll-smooth bg-slate-50"
        >
          {/* Main Content Sections */}
          <main>
            {/* Hero Section */}
            <BirthdayHero 
              onCelebrate={triggerGlobalConfetti} 
            />

            {/* Shared Dreams Roadmap (Anchor matches old memory-gallery for seamless nav) */}
            <SharedDreamsRoadmap />

            {/* Simulated Heartfelt Chat History */}
            <WisdomTimeline />

            {/* Real-time Web Audio Ambient Mixer */}
            <AmbientSoundscape />

            {/* Time Stats counter */}
            <TimeStats />

            {/* Dynamic Blessing Generator */}
            <BlessingGenerator onCelebrate={triggerGlobalConfetti} />
          </main>

          {/* Footer inside mobile viewport */}
          <footer className="bg-slate-900 text-slate-400 py-10 px-6 border-t border-slate-800 text-center pb-16">
            <div className="flex flex-col items-center">
              <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-orange-500 mb-4 border border-slate-700 shadow-lg">
                <Heart className="w-5 h-5 fill-orange-500 animate-pulse" />
              </div>

              <p className="text-xs font-bold text-white mb-2 tracking-wide font-sans">
                MUBORAK TAVALLUD KUNINGIZ BILAN, AMAKIJON! 🎂🎈
              </p>
              <p className="text-[10px] text-slate-500 max-w-sm leading-relaxed mb-6 font-sans">
                "Allohning bandasi bo'lgan kuningiz muborak bo'lsin. Qancha yashasangiz ham, sog'lik va baxt sizni hech qachon tark etmasin."
              </p>

              <div className="h-[1px] w-12 bg-slate-800 mb-6" />

              <p className="text-[9px] text-slate-600 tracking-wider font-mono uppercase">
                Jiyaningiz Abdulloh tomonidan hurmat va ehtirom ila yaratildi • 2026-yil
              </p>
            </div>
          </footer>
        </div>

        {/* Smartphone Fixed Bottom Elements inside viewport overlay */}
        <div className="absolute bottom-6 right-6 z-40 flex flex-col gap-2.5 items-end">
          {/* Scroll To Top Button */}
          <AnimatePresence>
            {showScrollTop && (
              <motion.button
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0, opacity: 0 }}
                onClick={() => scrollContainerRef.current?.scrollTo({ top: 0, behavior: 'smooth' })}
                className="w-10 h-10 rounded-full bg-slate-950 text-white shadow-xl flex items-center justify-center hover:bg-slate-900 active:scale-95 transition-all border border-slate-800 cursor-pointer"
              >
                <ArrowUp className="w-4 h-4" />
              </motion.button>
            )}
          </AnimatePresence>
        </div>

      </div>
    </div>
  );
}
