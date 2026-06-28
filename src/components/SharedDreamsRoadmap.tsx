import { useState, ReactNode } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Compass, Sparkles, CheckCircle2, ChevronDown, Award, Heart, Shield, Landmark, BookOpen, MessageSquareCode, PlaneTakeoff, Trophy } from 'lucide-react';

interface DreamItem {
  id: number;
  icon: ReactNode;
  title: string;
  desc: string;
  commitment: string;
  status: 'Rejalashtirilgan' | 'Jarayonda' | 'Niyat qilindi';
  badgeColor: string;
}

export default function SharedDreamsRoadmap() {
  const [activeItem, setActiveItem] = useState<number | null>(null);

  const dreams: DreamItem[] = [
    {
      id: 1,
      icon: <PlaneTakeoff className="w-5 h-5 text-emerald-600" />,
      title: 'Haj va Umra ziyoratiga birga borish 🕋',
      desc: 'Siz va men, yelkama-yelka turib muqaddas ziyoratlarni birga ado etish niyatimiz.',
      commitment: 'Alloh nasib qilsa, hayotimdagi eng buyuk va shirin sayohatimizni birgalikda tashkil qilamiz, amakijon!',
      status: 'Niyat qilindi',
      badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-200'
    },
    {
      id: 2,
      icon: <Trophy className="w-5 h-5 text-orange-600" />,
      title: 'Sportda yangi marralarni zabt etish 🏆',
      desc: 'Mening dzyudo sohamdagi mashg\'ulotlarimda va musobaqalarimda sizning maslahatlaringiz bilan g\'olib bo\'lish.',
      commitment: 'Siz menga bergan ruhan kuch va qo\'llab-quvvatlash yordamida eng oliy medallarni sizga sovg\'a qilaman.',
      status: 'Jarayonda',
      badgeColor: 'bg-orange-100 text-orange-800 border-orange-200'
    },
    {
      id: 3,
      icon: <Compass className="w-5 h-5 text-blue-600" />,
      title: 'Tog\' cho\'qqilariga birgalikda chiqish ⛰️',
      desc: 'Sokin tabiat qo\'ynida, daryo bo\'yida qilinadigan eng shirin choyxo\'rlik va sarguzashtlar.',
      commitment: 'Keyingi safar tabiat qo\'yniga borganimizda eng baland cho\'qqilarni birgalikda zabt etamiz.',
      status: 'Rejalashtirilgan',
      badgeColor: 'bg-blue-100 text-blue-800 border-blue-200'
    },
    {
      id: 4,
      icon: <Landmark className="w-5 h-5 text-purple-600" />,
      title: 'Katta muvaffaqiyatli loyiha ochish 💡',
      desc: 'Sizning hayotiy tajribangiz va mening bilimlarimni birlashtirib, katta ish boshlash.',
      commitment: 'Aqlli suhbatlarimiz faqat gapda qolib ketmaydi, yaqin yillarda birga ajoyib narsalarni yo\'lga qo' + 'yamiz.',
      status: 'Niyat qilindi',
      badgeColor: 'bg-purple-100 text-purple-800 border-purple-200'
    },
    {
      id: 5,
      icon: <BookOpen className="w-5 h-5 text-amber-600" />,
      title: 'Har haftalik doimiy qadrdon suhbatlar ☕',
      desc: 'Hech qanday tashqi shovqinsiz, shinam xonadonda milliy kurpachalar ustida samimiy gurung.',
      commitment: 'Ish va darslar qanchalik ko\'p bo\'lmasin, siz bilan gurunglashish men uchun har doim birinchi o\'rinda turadi.',
      status: 'Jarayonda',
      badgeColor: 'bg-amber-100 text-amber-800 border-amber-200'
    },
    {
      id: 6,
      icon: <Shield className="w-5 h-5 text-indigo-600" />,
      title: 'Oilamizning mustahkam tayanchi bo\'lish 🤝',
      desc: 'Siz o\'rgatgan mardlik va halollik yo\'lidan borib, oilamiz uchun suyanchiq bo\'lish.',
      commitment: 'Sizdek amakining o\'gitlarini olgan jiyaningiz hech qachon yuzingizni yerga qaratmaydi.',
      status: 'Jarayonda',
      badgeColor: 'bg-indigo-100 text-indigo-800 border-indigo-200'
    }
  ];

  return (
    <div id="memory-gallery" className="py-16 px-6 bg-slate-50 border-b border-orange-100/60">
      <div className="max-w-xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-10">
          <span className="text-[10px] font-black text-orange-600 tracking-widest uppercase bg-orange-100/60 border border-orange-200/50 px-3 py-1.5 rounded-full inline-flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" /> BIRGALIKDAGI ORZULARIMIZ
          </span>
          <h2 className="text-2xl font-black text-slate-950 mt-3 mb-2 tracking-tight">
            Biz Intiladigan 6 Ta Buyuk Maqsad
          </h2>
          <p className="text-xs text-slate-500 max-w-sm mx-auto leading-relaxed">
            Siz va mening o'rtamizdagi mustahkam rishtalarni yanada chiroyli qiladigan kelajak orzularimiz va mening sizga bergan va'dalarim.
          </p>
        </div>

        {/* Roadmap Items */}
        <div className="space-y-4">
          {dreams.map((dream) => {
            const isOpen = activeItem === dream.id;
            return (
              <div 
                key={dream.id}
                className={`bg-white border rounded-2xl transition-all duration-300 overflow-hidden ${
                  isOpen 
                    ? 'border-orange-200 shadow-md ring-1 ring-orange-100' 
                    : 'border-slate-100 hover:border-slate-200 shadow-xxs'
                }`}
              >
                {/* Header view */}
                <div 
                  onClick={() => setActiveItem(isOpen ? null : dream.id)}
                  className="p-4 flex items-start gap-3.5 cursor-pointer select-none"
                >
                  <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center shrink-0 border border-slate-100">
                    {dream.icon}
                  </div>
                  
                  <div className="flex-grow min-w-0">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full border ${dream.badgeColor}`}>
                        {dream.status}
                      </span>
                      <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
                    </div>
                    <h3 className="text-xs font-black text-slate-800 truncate">
                      {dream.title}
                    </h3>
                    <p className="text-[10px] text-slate-500 truncate mt-0.5">
                      {dream.desc}
                    </p>
                  </div>
                </div>

                {/* Expanded content */}
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                    >
                      <div className="px-4 pb-5 pt-1 border-t border-slate-50 bg-orange-50/20">
                        <div className="bg-white border border-orange-100 rounded-xl p-3.5 flex items-start gap-2.5">
                          <Heart className="w-4 h-4 text-red-500 shrink-0 mt-0.5 fill-red-500" />
                          <div>
                            <span className="text-[9px] font-extrabold text-orange-600 block uppercase tracking-wider mb-1">
                              Mening va'dam hamda niyatim:
                            </span>
                            <p className="text-[11px] text-slate-700 leading-relaxed font-sans font-medium">
                              "{dream.commitment}"
                            </p>
                          </div>
                        </div>

                        {/* Interactive Commitment Progress Meter */}
                        <div className="mt-4 flex items-center justify-between text-[9px] font-bold text-slate-400 uppercase tracking-wider">
                          <span>Niyat Mustahkamligi:</span>
                          <span className="text-emerald-600">100% samimiy</span>
                        </div>
                        <div className="mt-1 h-2 bg-slate-100 rounded-full overflow-hidden border border-slate-200/50">
                          <motion.div 
                            initial={{ width: 0 }}
                            animate={{ width: '100%' }}
                            transition={{ duration: 0.8, ease: "easeOut" }}
                            className="h-full bg-gradient-to-r from-orange-500 to-emerald-500" 
                          />
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Footer info box */}
        <div className="mt-6 bg-white border border-slate-100 rounded-2xl p-4 flex items-center gap-3">
          <Award className="w-8 h-8 text-amber-500 shrink-0" />
          <p className="text-[10px] text-slate-500 leading-normal">
            Har bir maqsadimiz ustida jiyaningiz Abdulloh tinimsiz mehnat qiladi va duo qiladi. Kelajakda birgalikda eng katta marralarni zabt etamiz, amakijon!
          </p>
        </div>
      </div>
    </div>
  );
}
