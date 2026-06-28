import { GalleryItem, QuizQuestion, Wish, Milestone } from './types';

export const UNCLE_BIRTH_DATE = new Date('1978-06-28T00:00:00');

export const DEFAULT_GALLERY: GalleryItem[] = [
  {
    id: '1',
    title: 'Sokin Tabiat Qo\'ynida',
    description: 'Siz va men, tabiat bag\'rida, yashillik va sovuq tog\' havosi ostida birgalikda sayohat qilganimizdagi unutilmas xotiramiz.',
    imagePath: '/src/assets/images/family_hiking_trip_1782626156588.jpg',
    category: 'Sayohat'
  },
  {
    id: '2',
    title: 'Shonli G\'alaba Lahzasi',
    description: 'Men dzyudo musobaqasida g\'olib bo\'lib, oltin medal olganimda siz bilan birga g\'ururlangan, baxtga to\'la lahzamiz.',
    imagePath: '/src/assets/images/judo_victory_1782626173967.jpg',
    category: 'G\'alaba'
  },
  {
    id: '3',
    title: 'Qadrdon Shinam Uyimizda',
    description: 'Siz bilan shinamgina xonadonda milliy kurpachalarda o\'tirib, samimiy choyxo\'rlik va gurung qilgan paytimiz.',
    imagePath: '/src/assets/images/traditional_home_1782626191059.jpg',
    category: 'Suhbat'
  }
];

export const DEFAULT_WISHES: Wish[] = [
  {
    id: 'w1',
    sender: 'Abdulloh',
    text: 'Allohning bandasi bo\'lgan kuningiz muborak bo\'lsin, aziz amaki! Bu yil 48 yoshga to\'lyapsiz, chin qalbimdan tabriklayman! Qancha yashasangiz ham, sog\'lik va baxt sizni hech qachon tark etmasin. Biz bilan doimo mana shunday faxrli va quvnoq bo\'lib yuring!',
    relationship: 'Jiyan',
    date: '2026-06-28',
    category: 'tabrik',
    likes: 12
  },
  {
    id: 'w2',
    sender: 'Oila A\'zolari',
    text: 'Oila tayanchi, jiyanlar suyanchig\'i va suyukli amakimiz! 48 yoshingiz muborak bo\'lsin. Xonadoningizdan fayz, oilangizdan baxt va tinchlik hech qachon arimasin. Alloh yomon ko\'zlardan asrasin!',
    relationship: 'Oila',
    date: '2026-06-28',
    category: 'duo',
    likes: 18
  },
  {
    id: 'w3',
    sender: 'Jiyanlar',
    text: 'Amakijon, tug\'ilgan kuningiz qutlug\' bo\'lsin! Biz sizni juda yaxshi ko\'ramiz. Bizga ko\'rsatgan g\'amxo\'rligingiz va mehringiz uchun rahmat. Umringiz uzoq va mazmunli bo\'lsin!',
    relationship: 'Jiyanlar',
    date: '2026-06-28',
    category: 'baxt',
    likes: 8
  }
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question: 'Amakim nechanchi yilda tavallud topganlar?',
    options: ['1975-yil', '1978-yil', '1980-yil', '1983-yil'],
    correctAnswer: 1,
    explanation: 'To\'g\'ri! Amakim 1978-yil 28-iyunda dunyoga kelganlar.'
  },
  {
    id: 2,
    question: 'Bu yil amakim necha yoshga to\'lmoqdalar?',
    options: ['44 yosh', '45 yosh', '46 yosh', '48 yosh'],
    correctAnswer: 3,
    explanation: 'Ajoyib! Amakim bu yil qutlug\' 48 yoshni nishonlamoqdalar.'
  },
  {
    id: 3,
    question: 'Amakimning tug\'ilgan kunlari qaysi sanada nishonlanadi?',
    options: ['1-iyul', '28-iyun', '25-avgust', '15-may'],
    correctAnswer: 1,
    explanation: 'To\'g\'ri! Har yili 28-iyunda oilamiz eng yaxshi bayramni nishonlaydi.'
  },
  {
    id: 4,
    question: 'Rasmlar galereyasidagi judo medali kiygan jiyanning yonida amakim qanday rangli kiyimda edilar?',
    options: ['Yashil', 'Qizil', 'Ko\'k t-shirt', 'Oq ko\'ylak'],
    correctAnswer: 2,
    explanation: 'To\'g\'ri! Judo musobaqasidagi g\'alaba rasmida amakim moviy-ko\'k rangli futbolkada edilar.'
  },
  {
    id: 5,
    question: 'Eng chiroyli tilak bo\'lmish "Qancha yashasangiz ham, sog\'lik va baxt sizni tark etmasin" degan so\'zlar kimga atalgan?',
    options: ['Amakimga', 'Ukamga', 'O\'rtog\'imga', 'Do\'stga'],
    correctAnswer: 0,
    explanation: 'Mutlaqo to\'g\'ri! Bu iliq va cheksiz mehrga to\'la tilak bizning suyukli amakimga atalgan.'
  }
];

export const DUOLAR: string[] = [
  'Alloh taolo umringizga qut-baraka, tani-joningizga sog\'lik va xotirjamlik ato etsin!',
  'Honadoningizdan fayz va baraka, yuzingizdan nur va tabassum hech qachon arimasin!',
  '48 yoshlik umringiz go\'zal amallar, quvonchli lahzalar va baxtli kunlar bilan to\'la bo\'lsin!',
  'Har bir boshlagan ishingizda muvaffaqiyat, oilangizga xonadon tinchligi va barqarorlik yor bo\'lsin!',
  'Alloh taolo niyat qilgan barcha ezgu amallaringizga yetkazsin va sizni O\'z panohida asrasin!',
  'Qancha yashasangiz ham, sog\'lik va baxt sizni hech qachon tark etmasin, har doim mening ardog\'imda yuring!',
  'Sizdek saxovatli va mehribon amaki hayotimdagi eng katta boyligimdir. Umringiz ibodatli va nurli bo\'lsin!'
];

export const MILESTONES: Milestone[] = [
  { year: 1978, age: 0, title: 'Tavallud kuni', description: 'Amakim 1978-yil 28-iyunda dunyoga kelganlar.' },
  { year: 1996, age: 18, title: 'Kamolot davri', description: 'Yoshlik va katta hayot sari ilk qadamlar, mustaqil yo\'l boshlanishi.' },
  { year: 2008, age: 30, title: 'Hayotiy tayanch', description: 'Olijanob xarakter va mehnatsevarlik orqali katta hurmat va obro\'-e\'tibor qozonish.' },
  { year: 2026, age: 48, title: 'Bugungi muborak yosh', description: 'Tajriba, hayot yo\'li, jiyaningiz Abdulloh ardog\'idagi eng go\'zal va fayzli yosh.' }
];
