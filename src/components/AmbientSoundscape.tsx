import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Pause, Volume2, Wind, Flame, Coffee, Compass, Music, Sparkles } from 'lucide-react';

export default function AmbientSoundscape() {
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [windVol, setWindVol] = useState<number>(0.5);
  const [fireVol, setFireVol] = useState<number>(0.4);
  const [teaVol, setTeaVol] = useState<number>(0.3);
  const [padVol, setPadVol] = useState<number>(0.4);

  const audioCtxRef = useRef<AudioContext | null>(null);
  
  // Node references for dynamic volume adjustment
  const windGainRef = useRef<GainNode | null>(null);
  const fireGainRef = useRef<GainNode | null>(null);
  const teaGainRef = useRef<GainNode | null>(null);
  const padGainRef = useRef<GainNode | null>(null);

  // References to active audio sources for disposal
  const activeSourcesRef = useRef<AudioNode[]>([]);

  // Function to initialize & start audio nodes
  const startAudio = () => {
    try {
      const AudioCtxClass = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtxClass) return;

      const ctx = new AudioCtxClass();
      audioCtxRef.current = ctx;
      activeSourcesRef.current = [];

      // Create main output destination
      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(0.8, ctx.currentTime);
      masterGain.connect(ctx.destination);

      // --- 1. MOUNTAIN WIND (Synthesized White Noise with LFO filter modulation) ---
      const windNoise = createNoiseBuffer(ctx, 'white');
      const windSource = ctx.createBufferSource();
      windSource.buffer = windNoise;
      windSource.loop = true;

      const windFilter = ctx.createBiquadFilter();
      windFilter.type = 'bandpass';
      windFilter.Q.setValueAtTime(3.0, ctx.currentTime);
      windFilter.frequency.setValueAtTime(400, ctx.currentTime);

      const windGain = ctx.createGain();
      windGain.gain.setValueAtTime(windVol, ctx.currentTime);
      windGainRef.current = windGain;

      // LFO for organic wind swelling
      const windLFO = ctx.createOscillator();
      windLFO.frequency.setValueAtTime(0.08, ctx.currentTime); // very slow 12-second swell
      const windLFOGain = ctx.createGain();
      windLFOGain.gain.setValueAtTime(250, ctx.currentTime);

      windLFO.connect(windLFOGain);
      windLFOGain.connect(windFilter.frequency);
      windLFO.start();

      windSource.connect(windFilter);
      windFilter.connect(windGain);
      windGain.connect(masterGain);
      windSource.start();

      activeSourcesRef.current.push(windSource, windLFO);

      // --- 2. CAMPFIRE CRACKLE (Pink noise for rumble + pulse sparks) ---
      const fireGain = ctx.createGain();
      fireGain.gain.setValueAtTime(fireVol, ctx.currentTime);
      fireGainRef.current = fireGain;

      // Low frequency rumble (Pink noise low-passed)
      const rumbleNoise = createNoiseBuffer(ctx, 'pink');
      const rumbleSource = ctx.createBufferSource();
      rumbleSource.buffer = rumbleNoise;
      rumbleSource.loop = true;

      const rumbleFilter = ctx.createBiquadFilter();
      rumbleFilter.type = 'lowpass';
      rumbleFilter.frequency.setValueAtTime(120, ctx.currentTime);

      rumbleSource.connect(rumbleFilter);
      rumbleFilter.connect(fireGain);
      rumbleSource.start();
      activeSourcesRef.current.push(rumbleSource);

      // Sparks popping using procedural timer
      const popInterval = setInterval(() => {
        if (ctx.state === 'suspended' || !fireGainRef.current) return;
        
        // Randomly play spark pop
        if (Math.random() > 0.4) {
          const osc = ctx.createOscillator();
          const popGain = ctx.createGain();
          
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(Math.random() * 2000 + 100, ctx.currentTime);
          
          popGain.gain.setValueAtTime(0.0, ctx.currentTime);
          popGain.gain.linearRampToValueAtTime(Math.random() * 0.08 + 0.02, ctx.currentTime + 0.001);
          popGain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.05);

          osc.connect(popGain);
          popGain.connect(fireGain);
          osc.start();
          osc.stop(ctx.currentTime + 0.06);
        }
      }, 100);

      // Save interval reference to clear it on stop
      (windSource as any).popIntervalId = popInterval;

      fireGain.connect(masterGain);

      // --- 3. BUBBLING TEA KETTLE (Resonated noise clicks for boiling sound) ---
      const teaGain = ctx.createGain();
      teaGain.gain.setValueAtTime(teaVol, ctx.currentTime);
      teaGainRef.current = teaGain;

      const teaInterval = setInterval(() => {
        if (ctx.state === 'suspended' || !teaGainRef.current) return;

        // Play high-frequency liquid bubble bursts
        if (Math.random() > 0.3) {
          const osc = ctx.createOscillator();
          const bubbleGain = ctx.createGain();

          osc.type = 'sine';
          // Sweep frequency up rapidly to simulate bubble popping
          osc.frequency.setValueAtTime(Math.random() * 400 + 800, ctx.currentTime);
          osc.frequency.exponentialRampToValueAtTime(Math.random() * 600 + 1200, ctx.currentTime + 0.04);

          bubbleGain.gain.setValueAtTime(0.0, ctx.currentTime);
          bubbleGain.gain.linearRampToValueAtTime(Math.random() * 0.06 + 0.01, ctx.currentTime + 0.002);
          bubbleGain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.04);

          osc.connect(bubbleGain);
          bubbleGain.connect(teaGain);
          osc.start();
          osc.stop(ctx.currentTime + 0.05);
        }
      }, 120);

      // Save tea interval reference
      (rumbleSource as any).teaIntervalId = teaInterval;

      teaGain.connect(masterGain);

      // --- 4. PEACEFUL AMBIENT PAD (Traditional Dutor/Orchestral Pentatonic Synth) ---
      const padGain = ctx.createGain();
      padGain.gain.setValueAtTime(padVol, ctx.currentTime);
      padGainRef.current = padGain;

      // Create rich drone with 3 detuned oscillators (Pentatonic roots: G, C, D)
      const freqs = [196.00, 261.63, 293.66]; // G3, C4, D4 for harmonious Uzbek feel
      freqs.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq + (idx === 1 ? 0.5 : -0.5), ctx.currentTime);

        const oscGain = ctx.createGain();
        oscGain.gain.setValueAtTime(0.12, ctx.currentTime);

        // LFO for slow volume swelling on each note
        const noteLFO = ctx.createOscillator();
        noteLFO.frequency.setValueAtTime(0.1 + idx * 0.05, ctx.currentTime);
        const noteLFOGain = ctx.createGain();
        noteLFOGain.gain.setValueAtTime(0.08, ctx.currentTime);

        noteLFO.connect(noteLFOGain);
        noteLFOGain.connect(oscGain.gain);
        noteLFO.start();

        osc.connect(oscGain);
        oscGain.connect(padGain);
        osc.start();

        activeSourcesRef.current.push(osc, noteLFO);
      });

      padGain.connect(masterGain);

    } catch (e) {
      console.error("Audio initialization failed:", e);
    }
  };

  // Helper: Create custom noise buffers
  const createNoiseBuffer = (ctx: AudioContext, type: 'white' | 'pink') => {
    const bufferSize = 2 * ctx.sampleRate;
    const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);

    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;

    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      if (type === 'white') {
        output[i] = white;
      } else {
        // Pink noise filtering approximation
        b0 = 0.99886 * b0 + white * 0.0555179;
        b1 = 0.99332 * b1 + white * 0.0750759;
        b2 = 0.96900 * b2 + white * 0.1538520;
        b3 = 0.86650 * b3 + white * 0.3104856;
        b4 = 0.55000 * b4 + white * 0.5329522;
        b5 = -0.7616 * b5 - white * 0.0168980;
        output[i] = b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362;
        output[i] *= 0.11; // scaling
        b6 = white * 0.115926;
      }
    }
    return noiseBuffer;
  };

  const stopAudio = () => {
    // Clear custom intervals
    activeSourcesRef.current.forEach((src: any) => {
      if (src.popIntervalId) clearInterval(src.popIntervalId);
      if (src.teaIntervalId) clearInterval(src.teaIntervalId);
      try {
        src.stop();
      } catch (e) {}
    });

    if (audioCtxRef.current) {
      audioCtxRef.current.close();
      audioCtxRef.current = null;
    }

    windGainRef.current = null;
    fireGainRef.current = null;
    teaGainRef.current = null;
    padGainRef.current = null;
  };

  const togglePlayback = () => {
    if (isPlaying) {
      stopAudio();
      setIsPlaying(false);
    } else {
      startAudio();
      setIsPlaying(true);
    }
  };

  // Sync gains dynamically when sliders change
  useEffect(() => {
    if (windGainRef.current && audioCtxRef.current) {
      windGainRef.current.gain.setValueAtTime(windVol, audioCtxRef.current.currentTime);
    }
  }, [windVol]);

  useEffect(() => {
    if (fireGainRef.current && audioCtxRef.current) {
      fireGainRef.current.gain.setValueAtTime(fireVol, audioCtxRef.current.currentTime);
    }
  }, [fireVol]);

  useEffect(() => {
    if (teaGainRef.current && audioCtxRef.current) {
      teaGainRef.current.gain.setValueAtTime(teaVol, audioCtxRef.current.currentTime);
    }
  }, [teaVol]);

  useEffect(() => {
    if (padGainRef.current && audioCtxRef.current) {
      padGainRef.current.gain.setValueAtTime(padVol, audioCtxRef.current.currentTime);
    }
  }, [padVol]);

  // Clean up on component unmount
  useEffect(() => {
    return () => {
      stopAudio();
    };
  }, []);

  return (
    <div id="ambient-soundscape" className="py-16 px-6 bg-slate-900 text-white border-b border-slate-950 relative overflow-hidden">
      {/* Absolute floating particles on play */}
      <AnimatePresence>
        {isPlaying && (
          <div className="absolute inset-0 pointer-events-none z-0">
            {Array.from({ length: 15 }).map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-1 h-1 bg-amber-400/30 rounded-full"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`
                }}
                animate={{
                  y: [-30, -100],
                  opacity: [0, 1, 0]
                }}
                transition={{
                  duration: 5 + Math.random() * 5,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
            ))}
          </div>
        )}
      </AnimatePresence>

      <div className="max-w-xl mx-auto relative z-10">
        {/* Header section */}
        <div className="text-center mb-8">
          <span className="text-[10px] font-black text-amber-400 tracking-widest uppercase bg-amber-500/10 border border-amber-500/20 px-3 py-1.5 rounded-full inline-flex items-center gap-1.5">
            <Music className="w-3.5 h-3.5" /> MILLIY CHOXONA MUHITI
          </span>
          <h2 className="text-2xl font-black text-white mt-3 mb-2 tracking-tight">
            Sokinlik va Gurung Soundscapi ☕
          </h2>
          <p className="text-xs text-slate-400 max-w-sm mx-auto leading-relaxed">
            Quyidagi o'ziga xos procedural audio-mikser yordamida tog' havosi va an'anaviy choyxo'rlik muhitini yoqing va unutilmas suhbatlarni o'qing.
          </p>
        </div>

        {/* Play control card */}
        <div className="bg-slate-950/60 border border-slate-800 rounded-3xl p-6 shadow-2xl flex flex-col items-center">
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={togglePlayback}
            className={`w-16 h-16 rounded-full flex items-center justify-center shadow-lg transition-all cursor-pointer ${
              isPlaying 
                ? 'bg-red-500 text-white hover:bg-red-600' 
                : 'bg-amber-500 text-slate-950 hover:bg-amber-600'
            }`}
          >
            {isPlaying ? (
              <Pause className="w-7 h-7 fill-current" />
            ) : (
              <Play className="w-7 h-7 fill-current translate-x-0.5" />
            )}
          </motion.button>

          <span className="text-[10px] font-black tracking-widest uppercase mt-4 text-slate-400">
            {isPlaying ? 'AMBIENT YOQIQ 🔊' : 'ISHGA TUSHIRISH UCHUN BOSING ▶'}
          </span>

          {/* Mixing sliders panel */}
          <div className="w-full mt-8 space-y-5">
            
            {/* Wind volume */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                <span className="flex items-center gap-1.5"><Wind className="w-3.5 h-3.5 text-blue-400" /> Tog' Shabadasi</span>
                <span>{Math.round(windVol * 100)}%</span>
              </div>
              <input 
                type="range" 
                min="0" 
                max="1" 
                step="0.05"
                value={windVol}
                onChange={(e) => setWindVol(parseFloat(e.target.value))}
                disabled={!isPlaying}
                className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-amber-500 disabled:opacity-30 disabled:cursor-not-allowed"
              />
            </div>

            {/* Fire crackle volume */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                <span className="flex items-center gap-1.5"><Flame className="w-3.5 h-3.5 text-orange-400" /> Olov Shatirlashi</span>
                <span>{Math.round(fireVol * 100)}%</span>
              </div>
              <input 
                type="range" 
                min="0" 
                max="1" 
                step="0.05"
                value={fireVol}
                onChange={(e) => setFireVol(parseFloat(e.target.value))}
                disabled={!isPlaying}
                className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-amber-500 disabled:opacity-30 disabled:cursor-not-allowed"
              />
            </div>

            {/* Tea bubbling volume */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                <span className="flex items-center gap-1.5"><Coffee className="w-3.5 h-3.5 text-yellow-400" /> Choy Qaynashi</span>
                <span>{Math.round(teaVol * 100)}%</span>
              </div>
              <input 
                type="range" 
                min="0" 
                max="1" 
                step="0.05"
                value={teaVol}
                onChange={(e) => setTeaVol(parseFloat(e.target.value))}
                disabled={!isPlaying}
                className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-amber-500 disabled:opacity-30 disabled:cursor-not-allowed"
              />
            </div>

            {/* Ambient drone pad volume */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                <span className="flex items-center gap-1.5"><Compass className="w-3.5 h-3.5 text-purple-400" /> Tog' Tinchligi (Pad)</span>
                <span>{Math.round(padVol * 100)}%</span>
              </div>
              <input 
                type="range" 
                min="0" 
                max="1" 
                step="0.05"
                value={padVol}
                onChange={(e) => setPadVol(parseFloat(e.target.value))}
                disabled={!isPlaying}
                className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-amber-500 disabled:opacity-30 disabled:cursor-not-allowed"
              />
            </div>

          </div>

          {/* Quick status indicator */}
          <div className="mt-6 flex items-center gap-1.5 text-slate-500 text-[10px] font-mono select-none">
            <Sparkles className="w-3.5 h-3.5 text-amber-500/50" />
            <span>Sintezator to'liq real vaqtda yaratiladi</span>
          </div>
        </div>
      </div>
    </div>
  );
}
