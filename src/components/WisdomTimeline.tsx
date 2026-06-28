import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Heart, Send, MessageCircle, Clock, CheckCheck, Smile, HelpCircle, RefreshCw } from 'lucide-react';

interface ChatMessage {
  id: string;
  sender: 'amakim' | 'abdulloh';
  text: string;
  time: string;
  isRead?: boolean;
}

interface ChatPreset {
  id: string;
  title: string;
  triggerText: string;
  replyText: string;
}

export default function WisdomTimeline() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'init-1',
      sender: 'abdulloh',
      text: 'Assalomu alaykum amakijon! Bugun sizning muborak 48 yoshlik tavalludingiz! 🌟',
      time: '00:01',
      isRead: true
    },
    {
      id: 'init-2',
      sender: 'abdulloh',
      text: 'Siz uchun ushbu maxsus muloqot xonachasini yaratdim. Quyidagi savollardan birini tanlasangiz, sizga chin qalbimdan javob beraman. Marhamat, bosing! 👇',
      time: '00:02',
      isRead: true
    }
  ]);

  const [isTyping, setIsTyping] = useState<boolean>(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const presets: ChatPreset[] = [
    {
      id: 'p-1',
      title: 'Mening kelajakdagi dzyudo g\'alabam haqida 🥋',
      triggerText: 'Abdulloh, kelajakda dzyudo bo\'yicha qanday maqsadlaring bor?',
      replyText: 'Amakijon, siz mening har bir g\'alabam ortida turgan eng katta motivatorsiz! Nasib qilsa, kelajakda jahon chempionatlari va Olimpiadada oltin medalni qo\'lga kiritib, uni shaxsan o\'zingizga sovg\'a qilaman va yelkangizga chempionlik kamarini taqaman! 🏆✨'
    },
    {
      id: 'p-2',
      title: 'Amakimdan menga eng yaxshi o\'git 💡',
      triggerText: 'Abdulloh, men senga bergan maslahatlarimdan eng muhimi nima?',
      replyText: 'Siz menga har doim: "Inson har qanday holatda ham mard, halol va rostgo\'y bo\'lishi kerak" deb aytasiz. Bu gap butun hayotim davomida eng katta yo\'llanma bo\'lib qoladi. Sizdek mard amakining jiyani bo\'lish men uchun katta sharaf!'
    },
    {
      id: 'p-3',
      title: 'Mening sizga tilaydigan eng katta orzularim ✨',
      triggerText: 'Abdulloh, bugungi kunda menga tilaydigan eng buyuk niyating nima?',
      replyText: 'Amakijon, sizga dunyodagi eng toza qalb egasi sifatida mustahkam sog\'liq, uzoq va mazmunli umr tilayman. Bosib o\'tgan 48 yillik umringiz nurli bo\'lganidek, kelajak yillaringiz ham faqat quvonch, baraka va baxt bilan to\'la bo\'lsin! Har doim boshimizda sog\' va omon bo\'ling!'
    },
    {
      id: 'p-4',
      title: 'Sizning borligingiz mening baxtim ❤️',
      triggerText: 'Abdulloh, amaking senga qanchalik muhim hayotingda?',
      replyText: 'Siz shunchaki amaki emassiz, siz mening eng yaqin do\'stim, suyanadigan tog\'im va hayotiy tayanchimsiz. Har doim boshimda sog\' bo\'ling, sizdek mehrli amakini Alloh menga bergani uchun har kuni shukr qilaman!'
    }
  ];

  const handleSelectPreset = (preset: ChatPreset) => {
    if (isTyping) return;

    // Current time helper
    const getFormattedTime = () => {
      const now = new Date();
      return `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    };

    // 1. Add Amaki's message
    const amakiMsg: ChatMessage = {
      id: `amaki_${Date.now()}`,
      sender: 'amakim',
      text: preset.triggerText,
      time: getFormattedTime(),
      isRead: true
    };

    setMessages(prev => [...prev, amakiMsg]);
    setIsTyping(true);

    // 2. Delay and add Abdulloh's reply
    setTimeout(() => {
      const abdullohMsg: ChatMessage = {
        id: `abdulloh_${Date.now()}`,
        sender: 'abdulloh',
        text: preset.replyText,
        time: getFormattedTime(),
        isRead: true
      };
      setMessages(prev => [...prev, abdullohMsg]);
      setIsTyping(false);
    }, 1500);
  };

  const handleResetChat = () => {
    setMessages([
      {
        id: 'init-1',
        sender: 'abdulloh',
        text: 'Assalomu alaykum amakijon! Bugun sizning muborak 48 yoshlik tavalludingiz! 🌟',
        time: '00:01',
        isRead: true
      },
      {
        id: 'init-2',
        sender: 'abdulloh',
        text: 'Siz uchun ushbu maxsus muloqot xonachasini yaratdim. Quyidagi savollardan birini tanlasangiz, sizga chin qalbimdan javob beraman. Marhamat, bosing! 👇',
        time: '00:02',
        isRead: true
      }
    ]);
    setIsTyping(false);
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  return (
    <div id="wisdom-timeline" className="py-16 px-6 bg-white border-b border-orange-100/60">
      <div className="max-w-xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-10">
          <span className="text-[10px] font-black text-emerald-600 tracking-widest uppercase bg-emerald-50 border border-emerald-200/50 px-3 py-1.5 rounded-full inline-flex items-center gap-1.5 animate-pulse">
            <MessageCircle className="w-3.5 h-3.5" /> DIALOG VAQT MASHINASI
          </span>
          <h2 className="text-2xl font-black text-slate-950 mt-3 mb-2 tracking-tight">
            Amakim va Jiyan Suhbatlari 💬
          </h2>
          <p className="text-xs text-slate-500 max-w-sm mx-auto leading-relaxed">
            Quyida taklif qilingan savollardan birini tanlang. Men (Abdulloh) sizga o'z his-tuyg'ularim va shirin xotiralarimiz orqali javob qaytaraman.
          </p>
        </div>

        {/* Telegram/WhatsApp Style Chat Window */}
        <div className="border border-slate-100 rounded-3xl overflow-hidden shadow-lg flex flex-col bg-slate-50/70 h-[400px]">
          {/* Chat Header */}
          <div className="bg-slate-900 px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative w-9 h-9 rounded-full bg-gradient-to-tr from-orange-500 to-amber-400 flex items-center justify-center font-black text-white text-xs border border-white/20">
                A
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 rounded-full border-2 border-slate-900 animate-pulse" />
              </div>
              <div>
                <h4 className="text-xs font-black text-white">Abdulloh (Sizning Jiyaningiz)</h4>
                <span className="text-[9px] text-emerald-400 font-bold block uppercase tracking-wider">Hozir online</span>
              </div>
            </div>

            <button 
              onClick={handleResetChat}
              className="text-slate-400 hover:text-white p-2 rounded-xl hover:bg-white/10 transition-colors"
              title="Suhbatni tozalash"
            >
              <RefreshCw className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Messages Feed Area */}
          <div className="flex-grow overflow-y-auto p-4 space-y-3.5 scrollbar-thin">
            {messages.map((msg) => {
              const isAbdulloh = msg.sender === 'abdulloh';
              return (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.2 }}
                  className={`flex ${isAbdulloh ? 'justify-start' : 'justify-end'}`}
                >
                  <div 
                    className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 shadow-xxs text-xs relative ${
                      isAbdulloh 
                        ? 'bg-white text-slate-800 rounded-tl-none border border-slate-100' 
                        : 'bg-emerald-600 text-white rounded-tr-none'
                    }`}
                  >
                    {/* Message content */}
                    <p className="leading-relaxed whitespace-pre-line font-medium">{msg.text}</p>
                    
                    {/* Timestamp & metadata */}
                    <div className={`text-[8px] mt-1.5 flex items-center justify-end gap-1 font-mono ${isAbdulloh ? 'text-slate-400' : 'text-emerald-200'}`}>
                      <span>{msg.time}</span>
                      {!isAbdulloh && <CheckCheck className="w-3 h-3 text-emerald-100" />}
                    </div>
                  </div>
                </motion.div>
              );
            })}

            {/* Simulated typing status */}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-white border border-slate-100 rounded-2xl px-4 py-3 shadow-xxs flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                  <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                  <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                  <span className="text-[10px] text-slate-400 font-bold ml-1">Abdulloh yozmoqda...</span>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Chat Footer placeholder */}
          <div className="bg-white border-t border-slate-100 p-3 flex items-center gap-2">
            <div className="bg-slate-50 flex-grow rounded-xl py-2 px-3 text-[11px] text-slate-400 font-medium flex items-center gap-2">
              <Smile className="w-4 h-4 text-slate-400" />
              <span>Savollarni quyidan tanlang...</span>
            </div>
            <button className="bg-emerald-600 text-white p-2.5 rounded-xl cursor-not-allowed opacity-50">
              <Send className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Interactive presets container */}
        <div className="mt-5">
          <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-2.5 pl-1">
            Amakim, savollardan birini tanlang:
          </span>
          <div className="grid grid-cols-1 gap-2.5">
            {presets.map((p) => {
              // Check if already asked in this session to make it clear
              const isAsked = messages.some(msg => msg.text === p.triggerText);
              return (
                <button
                  key={p.id}
                  onClick={() => handleSelectPreset(p)}
                  disabled={isTyping}
                  className={`text-left text-xs p-3 rounded-2xl border transition-all flex items-start gap-2.5 select-none ${
                    isAsked 
                      ? 'bg-slate-50 border-slate-100 text-slate-400 line-through cursor-default' 
                      : isTyping 
                        ? 'opacity-60 cursor-not-allowed border-slate-100'
                        : 'bg-orange-50/20 border-orange-100 hover:border-orange-200 hover:bg-orange-50/50 text-slate-700 cursor-pointer active:scale-[0.99]'
                  }`}
                >
                  <Smile className="w-4 h-4 text-orange-500 shrink-0 mt-0.5" />
                  <span className="font-bold leading-normal">{p.title}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
