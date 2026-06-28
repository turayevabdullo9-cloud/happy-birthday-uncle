import { useState, useEffect } from 'react';
import { Clock, Heart, Award, Calendar, RefreshCw, Sparkles, Smile, Coffee } from 'lucide-react';
import { UNCLE_BIRTH_DATE, MILESTONES } from '../data';

export default function TimeStats() {
  const [now, setNow] = useState<Date>(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setNow(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Time calculations
  const birthTime = UNCLE_BIRTH_DATE.getTime();
  const diffMs = now.getTime() - birthTime;

  const totalYears = 48; // He turns 48 today!
  const totalDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  const totalHours = Math.floor(diffMs / (1000 * 60 * 60));
  const totalMinutes = Math.floor(diffMs / (1000 * 60));
  const totalSeconds = Math.floor(diffMs / 1000);

  // Approximate funny/heartwarming stats
  const approxHeartbeats = totalMinutes * 75; // 75 bpm avg
  const approxTeaPiyolas = Math.floor(totalDays * 4.2); // 4 piyola/day average for traditional Uzbek uncle!
  const jiyanSmiles = "999,999+"; // Uncountable!

  return (
    <div id="time-stats" className="py-16 px-4 md:px-8 bg-slate-50 border-b border-slate-100">
      <div className="max-w-5xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-12">
          <span className="text-xs font-bold text-orange-600 tracking-wider uppercase bg-orange-50 px-3 py-1 rounded-full border border-orange-100/60 inline-flex items-center gap-1">
            <Clock className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: '3s' }} /> Hayot Yo'li Ko'rsatkichlari
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mt-3 mb-4">
            Muborak 48 Yillik Qutlug' Yo'l
          </h2>
          <p className="text-slate-600 max-w-2xl mx-auto text-sm md:text-base">
            Amakim 1978-yil 28-iyundan beri bosib o'tgan go'zal va fayzli umr ko'rsatkichlari. Har bir soniya — bu bizning munosabatlarimizdagi cheksiz baxt va baraka demakdir!
          </p>
        </div>

        {/* Real-time Ticker Metrics Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {[
            { label: 'Umr kunlari', value: totalDays.toLocaleString('uz-UZ'), desc: 'kun yashaldi', icon: <Calendar className="w-5 h-5 text-orange-600" /> },
            { label: 'Yashalgan soatlar', value: totalHours.toLocaleString('uz-UZ'), desc: 'soat o\'tdi', icon: <Clock className="w-5 h-5 text-blue-600" /> },
            { label: 'Qadrli daqiqalar', value: totalMinutes.toLocaleString('uz-UZ'), desc: 'daqiqa fayz', icon: <Sparkles className="w-5 h-5 text-purple-600" /> },
            { label: 'Soniya sayin baraka', value: totalSeconds.toLocaleString('uz-UZ'), desc: 'soniya baxt', icon: <RefreshCw className="w-5 h-5 text-emerald-600 animate-spin" style={{ animationDuration: '10s' }} /> },
          ].map((stat, idx) => (
            <div key={idx} className="bg-white rounded-2xl p-6 border border-slate-100 shadow-xs flex flex-col justify-between hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between gap-2 mb-4">
                <span className="text-xxs font-bold text-slate-400 uppercase tracking-wider">{stat.label}</span>
                <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center">
                  {stat.icon}
                </div>
              </div>
              <div>
                <span className="block text-xl md:text-2xl font-black text-slate-900 font-mono tracking-tight break-all">
                  {stat.value}
                </span>
                <span className="text-xxs font-bold text-slate-400 uppercase mt-1 block">
                  {stat.desc}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Warm & Humorous Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          
          {/* Heartbeats */}
          <div className="bg-gradient-to-br from-red-50/50 to-pink-50/10 rounded-2xl p-6 border border-pink-100 shadow-xxs flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-pink-100 flex items-center justify-center text-pink-600 flex-shrink-0">
              <Heart className="w-6 h-6 fill-pink-600 animate-pulse" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-slate-800 mb-1">Taxminiy Yurak Urib Turishi</h4>
              <span className="block text-xl font-black text-pink-700 font-mono mb-1">
                ~{approxHeartbeats.toLocaleString('uz-UZ')}
              </span>
              <p className="text-xxs text-slate-500 leading-relaxed">
                48 yil davomida menga mehr bilan urib turgan fidoyi va olijanob qalb ritmi.
              </p>
            </div>
          </div>

          {/* Piyolalar of Tea */}
          <div className="bg-gradient-to-br from-amber-50/50 to-orange-50/10 rounded-2xl p-6 border border-orange-100 shadow-xxs flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-orange-100 flex items-center justify-center text-orange-600 flex-shrink-0">
              <Coffee className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-slate-800 mb-1">Choyxo'rlik va Gurunglar</h4>
              <span className="block text-xl font-black text-amber-700 font-mono mb-1">
                ~{approxTeaPiyolas.toLocaleString('uz-UZ')} piyola choy
              </span>
              <p className="text-xxs text-slate-500 leading-relaxed">
                Siz va men, shirin suhbatlar va qadrdon gurunglarimiz davrasida ichgan shirin ko'k choylar taxmini.
              </p>
            </div>
          </div>

          {/* Smiles brought to Nephews */}
          <div className="bg-gradient-to-br from-emerald-50/50 to-teal-50/10 rounded-2xl p-6 border border-emerald-100 shadow-xxs flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-100 flex items-center justify-center text-emerald-600 flex-shrink-0">
              <Smile className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-slate-800 mb-1">Jiyanlarga Ulashilgan Quvonch</h4>
              <span className="block text-xl font-black text-emerald-700 font-mono mb-1">
                {jiyanSmiles}
              </span>
              <p className="text-xxs text-slate-500 leading-relaxed">
                Men jiyaningiz Abdulloh yuziga va qalbiga ulashgan cheksiz quvonch hamda tabassumlaringiz.
              </p>
            </div>
          </div>

        </div>

        {/* Life Milestones Timeline */}
        <div className="bg-white rounded-3xl p-6 md:p-10 border border-slate-100 shadow-md">
          <h3 className="text-lg font-extrabold text-slate-900 mb-8 flex items-center gap-2">
            <Award className="w-5 h-5 text-orange-600 animate-pulse" />
            <span>Hayot Yo'li Oltin Davrlari</span>
          </h3>

          <div className="relative border-l-2 border-orange-100 pl-6 space-y-8 ml-3">
            {MILESTONES.map((milestone, idx) => (
              <div key={idx} className="relative">
                {/* Timeline node */}
                <div className="absolute -left-[31px] top-1 w-4 h-4 rounded-full bg-orange-600 border-4 border-white shadow-xs"></div>
                
                <div className="flex flex-col md:flex-row md:items-baseline gap-2 mb-1">
                  <span className="text-sm font-black text-orange-600 font-mono">{milestone.year}-yil</span>
                  <span className="text-xxs font-bold text-slate-400 bg-slate-50 border border-slate-100 px-2 py-0.5 rounded-md">
                    {milestone.age === 0 ? "Tug'ilgan yillari" : `${milestone.age} yosh`}
                  </span>
                </div>
                <h4 className="text-sm font-extrabold text-slate-800 mb-1">{milestone.title}</h4>
                <p className="text-xs text-slate-500 leading-relaxed max-w-2xl">{milestone.description}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
