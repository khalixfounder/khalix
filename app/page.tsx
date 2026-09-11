"use client";

import { FormEvent, useEffect, useMemo, useRef, useState } from "react";

type Message = {
  id: number;
  sender: "bot" | "user";
  text: string;
};

type Language = "uz" | "en" | "ru";

type Social = {
  label: string;
  href: string;
  icon: "telegram" | "instagram" | "whatsapp" | "imo" | "call";
};

const translations = {
  uz: {
    nav: ["Biz haqimizda", "Ekotizim", "Vizyon", "AI", "Aloqa"],
    meeting: "Uchrashuv belgilash",
    heroText: "KHALIX Solutions asoschisi va strategik rahbari. Uzoq muddatli global ta'sir uchun raqamli ekotizimlar, kuchli loyihalar va yetakchilik tizimlarini yaratadi.",
    build: "Birgalikda quramiz",
    explore: "Ekotizimni ko'rish",
    badges: ["Founder OS", "AI Digital Twin", "Global Ekotizim"],
    metrics: ["Vizyon yillari", "Raqamli loyihalar", "Global mavjudlik", "Tillar"],
    founder: "Asoschi va CEO",
    founderText: "KHALIX Solutions asoschisi va rahbari. Global miqyosda doimiy qiymat yaratadigan strategik raqamli ekotizimlar, zamonaviy loyihalar va asoschi boshqaruvidagi tizimlarni quradi.",
    manifest: "Manifest",
    manifestTitle: "KHALIX — yangi avlod asoschilari ta'siri uchun operatsion tizim.",
    manifestText: "Abdurahmon Khalilov rahbarligida har bir loyiha modulli, kengayuvchan va kelajakka tayyor qilib quriladi.",
    principles: "Yetakchilik tamoyillari",
    principlesTitle: "Strategik ijro uchun qurilgan.",
    trajectory: "Rivojlanish yo'li",
    trajectoryTitle: "Maqsadlardan operatsion tizimgacha.",
    ecosystem: "Ekotizim",
    ecosystemTitle: "Kengayish uchun qurilgan brend arxitekturasi.",
    operating: "Operatsion model",
    operatingTitle: "Bitta asoschi, bitta ekotizim, o'sish uchun ko'plab dvigatellar.",
    operatingDetails: ["Strategiya va boshqaruv", "Raqamli mahsulotlar", "AI va avtomatlashtirish", "20+ kelajak loyihalari"],
    aiTitle: "Asoschidan so'rang.",
    aiText: "Abduraxmon Xalilov — KHALIX Solutions asoschisi va strategik rahbari. U raqamli mahsulotlar, AI, ta'lim, biznes avtomatlashtirish va kuchli jamoalar orqali uzoq muddatli global ekotizim qurmoqda.",
    aiFounderInfo: "Mijoz avval o'z savoli va ehtiyojini AI yordamchiga yozadi. AI masalani tushuntiradi, mos yo'nalishni tavsiya qiladi va mijoz Abduraxmon bilan gaplashishni xohlasa, uni Telegram orqali bog'laydi.",
    assistant: "KHALIX AI yordamchisi",
    placeholder: "Savolingizni yozing...",
    send: "Yuborish",
    contact: "Aloqa",
    contactTitle: "KHALIX Solutions bilan hamkorlik qiling.",
    socialLabel: "Ijtimoiy tarmoqlar",
    initialMessage: "Assalomu alaykum. Men KHALIX AI yordamchisiman. Ekotizim, asoschi, loyihalar yoki hamkorlik imkoniyatlari haqida so'rang.",
  },
  en: {
    nav: ["About", "Ecosystem", "Vision", "AI", "Contact"],
    meeting: "Book a meeting",
    heroText: "Founder and strategic leader behind KHALIX Solutions, building digital ecosystems, high-impact ventures, and leadership systems designed for long-term global influence.",
    build: "Let's build together",
    explore: "Explore the ecosystem",
    badges: ["Founder OS", "AI Digital Twin", "Global Ecosystem"],
    metrics: ["Years of vision", "Digital ventures", "Global presence", "Languages"],
    founder: "Founder & CEO",
    founderText: "Founder and leader of KHALIX Solutions, building strategic digital ecosystems, modern ventures, and founder-driven systems that create lasting value on a global scale.",
    manifest: "Manifest",
    manifestTitle: "KHALIX is the operating system behind the next generation of founder-led impact.",
    manifestText: "Under the leadership of Abdurahmon Khalilov, each venture is built to be modular, scalable, and future-proof.",
    principles: "Leadership principles",
    principlesTitle: "Built for strategic execution.",
    trajectory: "Trajectory",
    trajectoryTitle: "From ambition to operating system.",
    ecosystem: "Ecosystem",
    ecosystemTitle: "Brand architecture built for scale.",
    operating: "Operating model",
    operatingTitle: "One founder, one ecosystem, many engines of growth.",
    operatingDetails: ["Strategy and management", "Digital products", "AI and automation", "20+ future ventures"],
    aiTitle: "Ask the founder.",
    aiText: "Abdurahmon Khalilov is the founder and strategic leader of KHALIX Solutions. He is building a long-term global ecosystem through digital products, AI, education, business automation, and strong teams.",
    aiFounderInfo: "Clients can first explain their question and need to the AI assistant. The AI clarifies the situation, recommends a direction, and connects the client through Telegram when they explicitly want to speak with Abdurahmon.",
    assistant: "KHALIX AI Assistant",
    placeholder: "Ask a question...",
    send: "Send",
    contact: "Contact",
    contactTitle: "Partner with KHALIX Solutions.",
    socialLabel: "Social links",
    initialMessage: "Hello. I am the KHALIX AI assistant. Ask about the ecosystem, founder, products, or collaboration opportunities.",
  },
  ru: {
    nav: ["О нас", "Экосистема", "Видение", "AI", "Контакты"],
    meeting: "Назначить встречу",
    heroText: "Основатель и стратегический руководитель KHALIX Solutions, создающий цифровые экосистемы, сильные проекты и системы лидерства для долгосрочного глобального влияния.",
    build: "Создадим вместе",
    explore: "Изучить экосистему",
    badges: ["Founder OS", "AI Digital Twin", "Глобальная экосистема"],
    metrics: ["Лет видения", "Цифровых проектов", "Глобальное присутствие", "Языков"],
    founder: "Основатель и CEO",
    founderText: "Основатель и руководитель KHALIX Solutions, создающий стратегические цифровые экосистемы, современные проекты и системы, которые формируют долгосрочную ценность.",
    manifest: "Манифест",
    manifestTitle: "KHALIX — операционная система для влияния нового поколения основателей.",
    manifestText: "Под руководством Абдурахмона Халилова каждый проект создаётся модульным, масштабируемым и готовым к будущему.",
    principles: "Принципы лидерства",
    principlesTitle: "Создано для стратегического исполнения.",
    trajectory: "Путь развития",
    trajectoryTitle: "От амбиции к операционной системе.",
    ecosystem: "Экосистема",
    ecosystemTitle: "Архитектура бренда для масштабирования.",
    operating: "Операционная модель",
    operatingTitle: "Один основатель, одна экосистема, множество двигателей роста.",
    operatingDetails: ["Стратегия и управление", "Цифровые продукты", "AI и автоматизация", "20+ будущих проектов"],
    aiTitle: "Спросите основателя.",
    aiText: "Абдурахмон Халилов — основатель и стратегический руководитель KHALIX Solutions. Он создаёт долгосрочную глобальную экосистему через цифровые продукты, AI, образование, автоматизацию бизнеса и сильные команды.",
    aiFounderInfo: "Клиент сначала описывает свой вопрос и задачу AI-помощнику. AI уточняет ситуацию, предлагает подходящее направление и связывает клиента с Абдурахмоном через Telegram только по явному запросу.",
    assistant: "AI-помощник KHALIX",
    placeholder: "Напишите вопрос...",
    send: "Отправить",
    contact: "Контакты",
    contactTitle: "Станьте партнёром KHALIX Solutions.",
    socialLabel: "Социальные сети",
    initialMessage: "Здравствуйте. Я AI-помощник KHALIX. Спросите об экосистеме, основателе, проектах или партнёрстве.",
  },
} as const;

const products = [
  {
    name: "MULTILEVEL TEAM",
    type: "CEFR ingliz tili platformasi",
    description: "Ingliz tili darajasini oshirish, CEFR imtihoniga tayyorlanish va xalqaro sertifikat olish uchun ta'lim platformasi.",
    image: "/multilevel-team.jpg",
    accent: "tech",
  },
  {
    name: "CORA",
    type: "To'liq avtomatlashtirish platformasi",
    description: "Ishlab chiqarish, savdo-sotiq va distribusiyani avtomatlashtirish uchun dasturiy yechimlar yaratadigan texnologik jamoa.",
    image: "/cora.jpg",
    accent: "signal",
  },
  {
    name: "TASK FLOW",
    type: "Kompaniya boshqaruv platformasi",
    description: "Vazifalar, deadline'lar, xodimlar, loyihalar va natijalarni yagona tizimda boshqarish uchun to'liq operatsion platforma.",
    image: "/task-flow.png",
    accent: "flow",
  },
  {
    name: "MYESTRO",
    type: "Katta EdTech ta'lim platformasi",
    description: "Til o'rganuvchilar uchun online va offline ta'lim, mahalliy va xalqaro imtihonlarga tayyorgarlik hamda real imtihon muhitini his qilish imkonini beradigan tizim.",
    image: "/myestro.jpg",
    accent: "vision",
  },
];

const pillars = [
  {
    title: "VISION",
    text: "Bozor hali ko'rmayotgan, ammo tez orada talab qiladigan narsani yarating.",
  },
  {
    title: "SYSTEMS",
    text: "Tartibsizlikni odamlar va biznes uchun kengayuvchan modelga aylantiring.",
  },
  {
    title: "AI",
    text: "Avtomatlashtirish va intellekt orqali shaxsiy hamda biznes imkoniyatini oshiring.",
  },
  {
    title: "IMPACT",
    text: "Jamoalar, hududlar va bozorlar bo'ylab ko'payib boradigan qiymat yarating.",
  },
];

const milestones = [
  { title: "Birinchi strategik g'oyalar", text: "Ekotizimlar, o'sish va asoschi boshqaruvidagi tizimlar konsepsiyasi shakllandi." },
  { title: "Raqamli brend arxitekturasi", text: "Birinchi brend mantig'i va mahsulot asoslari ishlab chiqildi." },
  { title: "Loyihalarni kengaytirish", text: "MULTILEVEL TEAM, CORA va TASK FLOW haqiqiy operatsion ekotizim sifatida shakllana boshladi." },
  { title: "Ijro tizimlari", text: "Yetakchilik va ijro tezligiga yo'naltirilgan yetuk raqamli model yaratildi." },
];

const stats = [
  { value: "5+", label: "Years of vision" },
  { value: "20+", label: "Digital ventures" },
  { value: "24/7", label: "Global presence" },
  { value: "7", label: "Languages" },
];

const socials = [
  { label: "Telegram", href: "https://t.me/khalix_cvo", icon: "telegram" },
  { label: "Instagram", href: "https://instagram.com/khalix_cvo", icon: "instagram" },
  { label: "WhatsApp", href: "https://wa.me/998889304030", icon: "whatsapp" },
  { label: "Call", href: "tel:+998889304030", icon: "call" },
] satisfies Social[];

type BotReply = {
  text: string;
  needsPlatform?: boolean;
  needsContactConfirmation?: boolean;
};

function getContactDetails(language: Language): string {
  const contacts = {
    uz: "Albatta. Abduraxmon Khalilov bilan bog'lanish uchun kontaktlar:\n\nTelegram: https://t.me/khalix_cvo\nInstagram: https://instagram.com/khalix_cvo\nWhatsApp: +998889304030\nCall: +998889304030",
    en: "Of course. Here are the contacts for Abdurahmon Khalilov:\n\nTelegram: https://t.me/khalix_cvo\nInstagram: https://instagram.com/khalix_cvo\nWhatsApp: +998889304030\nCall: +998889304030",
    ru: "Конечно. Контакты Абдурахмона Халилова:\n\nTelegram: https://t.me/khalix_cvo\nInstagram: https://instagram.com/khalix_cvo\nWhatsApp: +998889304030\nCall: +998889304030",
  };
  return contacts[language];
}

function detectLanguage(question: string): Language {
  const normalized = question.toLowerCase();
  if (/[а-яё]/i.test(normalized)) {
    return "ru";
  }
  if (/\b(the|what|who|how|about|please|hello|connect|good|morning|can|does|your|company|tell|where|when|which|services|price|team|product|help|work)\b/i.test(normalized)) {
    return "en";
  }
  return "uz";
}

const intentAliases: Record<string, string[]> = {
  "contact connect": ["meni abduraxmon bilan bog'la", "abduraxmon bilan ula", "abdurahmon bilan gaplash", "rahbar bilan gaplashmoqchiman", "founder bilan aloqa", "contact founder", "connect me", "how can i reach him", "связаться с абдурахмоном", "позвонить основателю"],
  greeting: ["salom", "assalomu alaykum", "qalesiz", "yaxshimisan", "hayrli kun", "hello", "hi there", "good morning", "привет", "здравствуйте"],
  identity: ["sen kimsan", "kimsan", "siz kimsiz", "kimsiz", "o'zing kimsan", "o'zingiz kimsiz", "who are you", "what are you", "кто ты", "кто вы"],
  mission: ["khalix maqsadi", "khalix missiyasi", "nima uchun khalix", "khalix nimaga xizmat qiladi", "asosiy maqsad nima", "company mission", "why khalix", "what is the purpose", "миссия khalix", "цель компании"],
  history: ["khalix tarixi", "qachon boshlangan", "qanday tashkil topgan", "rivojlanish tarixi", "ilk g'oya", "company history", "when did it start", "how was it founded", "история khalix", "когда началось"],
  values: ["khalix qadriyatlari", "tamoyillar nima", "qanday prinsiplar", "vizyoningiz nima", "nimalarga ishonasiz", "company values", "leadership principles", "what do you stand for", "ценности компании", "принципы лидерства"],
  client: ["kimlar uchun", "kimga kerak", "mijozlar kim", "qaysi bizneslar uchun", "mening biznesimga mosmi", "who is it for", "who are your clients", "is it for my company", "для кого это", "кто ваши клиенты"],
  process: ["qanday ishlaysiz", "ishlash tartibi", "hamkorlik bosqichlari", "loyiha qanday boshlanadi", "jarayon qanday", "how do you work", "what is your process", "project steps", "как вы работаете", "этапы проекта"],
  team: ["jamoa haqida", "xodimlar boshqaruvi", "jamoa qanday ishlaydi", "team management", "employee management", "people operations", "how do teams grow", "команда", "управление сотрудниками", "как работает команда"],
  global: ["global reja", "xalqaro bozor", "dunyoga chiqish", "global maqsad", "xalqaro ishlaysizmi", "global plans", "international market", "go global", "международный рынок", "глобальные планы"],
  multilevel: ["multilevel nima", "multilevel team", "multilevel haqida", "cefr nima", "ingliz tili sertifikati", "ingliz tili o'rganish", "til darajamni oshirish", "english certificate", "cefr preparation", "language learning platform", "english level", "imtihonga tayyorlanish", "экзамен cefr", "изучение английского"],
  cora: ["cora nima", "cora haqida", "cora dasturi", "ishlab chiqarishni avtomatlashtirish", "savdoni avtomatlashtirish", "distribusiya tizimi", "ombor dasturi", "buyurtmalarni boshqarish", "manufacturing automation", "sales automation", "distribution software", "warehouse management", "автоматизация производства", "система дистрибуции"],
  "task flow": ["task flow nima", "task flow haqida", "taskflow", "vazifalarni boshqarish", "deadline nazorati", "kompaniya boshqaruvi", "xodimlar vazifasi", "loyiha boshqaruvi", "task management", "deadline tracking", "manage my company", "project management", "управление задачами", "контроль дедлайнов"],
  myestro: ["myestro nima", "myestro haqida", "myestro dasturi", "til o'rganuvchilar platformasi", "online til kursi", "offline til ta'limi", "xalqaro imtihon", "online language education", "exam simulation", "language edtech", "language learning", "языковая платформа", "подготовка к экзамену"],
  business: ["biznes yo'nalishi", "qaysi sohada ishlaysiz", "qanday biznes", "strategik yo'nalish", "business direction", "what industries", "business focus", "направление бизнеса", "в каких сферах", "стратегия бизнеса"],
  services: ["qanday xizmatlar", "xizmatlaringiz", "nima taklif qilasiz", "konsalting bormi", "what services", "what do you offer", "your services", "какие услуги", "что вы предлагаете", "консалтинг"],
  products: ["mahsulotlar haqida", "loyihalar ro'yxati", "qanday platformalar", "asosiy productlar", "what products", "show me your products", "your projects", "какие продукты", "ваши проекты", "список платформ"],
  ai: ["ai nima qiladi", "sun'iy intellekt", "bot qanday ishlaydi", "digital twin nima", "ai yordamchi", "what can ai do", "how does the bot work", "artificial intelligence", "что умеет ai", "как работает бот"],
  pricing: ["narx qancha", "qancha turadi", "narxlar qanday", "byudjet kerak", "price", "how much does it cost", "pricing details", "стоимость", "сколько стоит", "бюджет проекта"],
  partner: ["hamkorlik qilamizmi", "sherik bo'lish", "investitsiya", "birga ishlash", "partnership", "work together", "investment opportunity", "collaborate", "партнёрство", "инвестиции"],
  khalix: ["khalix nima", "khalix haqida", "sizlar nima qilasiz", "kompaniya nima qiladi", "what is khalix", "what does khalix do", "tell me about khalix", "что такое khalix", "о компании khalix", "чем вы занимаетесь"],
  founder: ["abduraxmon kim", "abduraxmon kim o'zi", "abdurahmon kim", "abdurahmon kim o'zi", "khalix asoschisi kim", "khalix founder kim", "asoschi kim", "rahbar haqida", "founder kim", "who is abdurahmon", "who founded khalix", "about the founder", "ceo haqida", "кто такой абдурахмон", "основатель khalix", "об основателе", "кто руководитель"],
};

function buildBotReply(question: string, preferredLanguage: Language): BotReply {
  let normalized = question.toLowerCase();
  Object.entries(intentAliases).forEach(([intent, aliases]) => {
    if (aliases.some((alias) => normalized.includes(alias))) {
      normalized += ` ${intent}`;
    }
  });
  const detectedLanguage = detectLanguage(question);
  const language = detectedLanguage === "uz" && preferredLanguage !== "uz" ? preferredLanguage : detectedLanguage;
  const wantsConnection = /kontakt|contact|connect|связ|позвон|ulanish|ulanmoq|bog'lan|boglan|boglanmoqchi|aloqa qil|aloqaga chiq|gaplash|talk to|reach|tanish|bilan ula|ulab ber|ulamoq/i.test(normalized);

  if (wantsConnection) {
    const prompts = {
      uz: "Albatta. Abduraxmon Xalilov bilan bog'lanish uchun quyidagi kontaktlardan foydalanishingiz mumkin:\n\nTelegram: https://t.me/khalix_cvo\nInstagram: https://instagram.com/khalix_cvo\nWhatsApp: +998889304030\nCall: +998889304030\n\nQaysi platforma orqali bog'lanmoqchi bo'lsangiz, shu nomni yozing yoki kontaktni bosing.",
      en: "Of course. You can contact Abdurahmon Khalilov through any of these channels:\n\nTelegram: https://t.me/khalix_cvo\nInstagram: https://instagram.com/khalix_cvo\nWhatsApp: +998889304030\nCall: +998889304030\n\nTell me which platform you prefer, or use the contact links.",
      ru: "Конечно. Связаться с Абдурахмоном Халиловым можно через следующие контакты:\n\nTelegram: https://t.me/khalix_cvo\nInstagram: https://instagram.com/khalix_cvo\nWhatsApp: +998889304030\nCall: +998889304030\n\nНапишите, какую платформу вы предпочитаете, или воспользуйтесь контактами.",
    };
    return { text: prompts[language] };
  }

  if (/ha\b|albatta|ha yaxshi|juda zo'r|juda zor|ajoyib|xursandman|yes\b|sure|absolutely|great|awesome|да|конечно|отлично/i.test(normalized)) {
    const answers = {
      uz: "Yaxshi, xursandman. Yana qandaydir savollaringiz bormi yoki Abduraxmon Khalilov o'zlari bilan suhbat qurmoqchimisiz?",
      en: "Great, I am glad to hear that. Do you have any other questions, or would you like to speak with Abdurahmon Khalilov directly?",
      ru: "Отлично, я рад это слышать. У вас есть ещё вопросы или вы хотите поговорить лично с Абдурахмоном Халиловым?",
    };
    return { text: answers[language], needsContactConfirmation: true };
  }

  if (/sen kimsan|kimsan|siz kimsiz|kimsiz|o'zing kimsan|o'zingiz kimsiz|who are you|what are you|кто ты|кто вы|identity/i.test(normalized)) {
    const answers = {
      uz: "Men KHALIX asoschisi Abduraxmon Xalilovning shaxsiy AI yordamchisiman. Sizda qandaydir savollar bo'lsa, bemalol berishingiz mumkin. Yoki Abduraxmon bilan bog'lanmoqchimisiz?",
      en: "I am the personal AI assistant of Abdurahmon Khalilov, the founder of KHALIX. You can ask me any questions you have. Or would you like to connect with Abdurahmon?",
      ru: "Я персональный AI-помощник основателя KHALIX Абдурахмона Халилова. Вы можете задать мне любые вопросы. Или вы хотите связаться с Абдурахмоном?",
    };
    return { text: answers[language] };
  }

  if (/salom|assalom|hello|hi|hey|greeting|привет|здравств|yaxshi|yaxshimisan|qalesan|qalaysiz/i.test(normalized)) {
    const answers = {
      uz: "Va alaykum assalom! Yaxshiman, rahmat. Men sizga KHALIX Solutions, Abduraxmon Khalilov, biznes yo'nalishlari, loyihalar, AI, hamkorlik va xizmatlar haqida ma'lumot bera olaman. Qaysi mavzu sizni qiziqtiradi?",
      en: "Hello! I am doing well, thank you. I can tell you about KHALIX Solutions, Abdurahmon Khalilov, business directions, products, AI, partnerships, and services. What would you like to explore?",
      ru: "Здравствуйте! У меня всё хорошо, спасибо. Я могу рассказать о KHALIX Solutions, Абдурахмоне Халилове, бизнес-направлениях, проектах, AI, партнёрстве и услугах. Что вас интересует?",
    };
    return { text: answers[language] };
  }

  if (/missiya|mission|мисси|maqsad|purpose|цель|nega|why khalix|nima uchun khalix|\bmission\b/i.test(normalized)) {
    const answers = {
      uz: "KHALIX missiyasi — g'oyalarni tizimga, tizimlarni esa real natijaga aylantirish. Abduraxmon Khalilov texnologiya, AI, brend va jamoalarni birlashtirib, asoschilar va bizneslar uchun uzoq muddatli o'sish platformasini qurmoqda. Maqsad — faqat bitta mahsulot emas, bir-birini kuchaytiradigan global ekotizim yaratish.",
      en: "KHALIX exists to turn ideas into systems and systems into measurable impact. Abdurahmon Khalilov connects technology, AI, brands, and teams into a long-term growth platform for founders and businesses. The goal is a global ecosystem where each product strengthens the others.",
      ru: "Миссия KHALIX — превращать идеи в системы, а системы в измеримый результат. Абдурахмон Халилов объединяет технологии, AI, бренды и команды в платформу долгосрочного роста для основателей и бизнеса. Цель — создать глобальную экосистему, где каждый продукт усиливает остальные.",
    };
    return { text: answers[language] };
  }

  if (/tarix|history|истори|qachon|when was|когда|\bhistory\b/i.test(normalized)) {
    const answers = {
      uz: "KHALIX yo'li strategik g'oyalar va ekotizim konsepsiyasidan boshlangan. Keyin brend arxitekturasi, raqamli mahsulotlar va ijro tizimlari shakllandi. Bugun KHALIX Solutions MULTILEVEL TEAM, CORA, TASK FLOW va MYESTRO yo'nalishlarini yagona founder-led operatsion modelga birlashtirmoqda.",
      en: "KHALIX began with strategic ideas about ecosystems, growth, and founder-led systems. It developed into a brand architecture, digital products, and execution systems. Today KHALIX Solutions is bringing MULTILEVEL TEAM, CORA, TASK FLOW, and MYESTRO into one founder-led operating model.",
      ru: "Путь KHALIX начался со стратегических идей об экосистемах, росте и системах под управлением основателя. Затем появились архитектура бренда, цифровые продукты и системы исполнения. Сегодня KHALIX Solutions объединяет MULTILEVEL TEAM, CORA, TASK FLOW и MYESTRO в единую модель.",
    };
    return { text: answers[language] };
  }

  if (/qadriyat|values|ценност|tamoyil|principles|принцип|vision|vizyon|видени|\bvalues\b/i.test(normalized)) {
    const answers = {
      uz: "KHALIX asosiy tamoyillari: kelajakni oldindan ko'radigan vizyon, tartibsizlikni tizimga aylantirish, AI va texnologiyadan oqilona foydalanish, kuchli jamoalar qurish, tezkor ijro va uzoq muddatli ta'sir. Har bir qaror shu tamoyillar asosida qiymat yaratishi kerak.",
      en: "KHALIX is guided by foresight, turning complexity into systems, practical AI adoption, strong teams, disciplined execution, and long-term impact. Every decision should create durable value rather than short-term noise.",
      ru: "KHALIX опирается на дальновидность, превращение сложности в системы, практичное применение AI, сильные команды, дисциплинированное исполнение и долгосрочное влияние. Каждое решение должно создавать устойчивую ценность.",
    };
    return { text: answers[language] };
  }

  if (/mijoz|client|customer|клиент|kim uchun|who is it for|для кого|audience|\bclient\b/i.test(normalized)) {
    const answers = {
      uz: "KHALIX asosiy mijozlari — o'z biznesini tizimlashtirmoqchi bo'lgan asoschilar, o'sayotgan kompaniyalar, jamoalar, yangi raqamli mahsulot yaratmoqchi bo'lgan tadbirkorlar va AI orqali samaradorligini oshirmoqchi bo'lgan brendlardir. Har bir hamkorlik avval muammo, maqsad va kutilgan natijani aniqlashdan boshlanadi.",
      en: "KHALIX works with founders who need structure, growing companies, teams, entrepreneurs building digital products, and brands seeking practical AI leverage. Each engagement begins by clarifying the problem, goal, and expected outcome.",
      ru: "KHALIX работает с основателями, которым нужна система, растущими компаниями, командами, предпринимателями цифровых продуктов и брендами, которые хотят практично использовать AI. Каждое сотрудничество начинается с определения задачи, цели и результата.",
    };
    return { text: answers[language] };
  }

  if (/jarayon|process|workflow|этап|как работает|qanday ishl|how do you work|\bprocess\b/i.test(normalized)) {
    const answers = {
      uz: "Hamkorlik jarayoni odatda besh bosqichdan iborat: 1) biznes va muammoni tushunish, 2) strategik yo'nalishni belgilash, 3) tizim yoki mahsulot arxitekturasini yaratish, 4) AI va texnologiya bilan ijro etish, 5) natijani o'lchash va kengaytirish. Aniq format loyiha ehtiyojiga qarab belgilanadi.",
      en: "A typical engagement has five stages: understand the business and problem, define the strategic direction, design the system or product architecture, execute with technology and AI, then measure and scale the result. The exact format depends on the project.",
      ru: "Обычно сотрудничество проходит в пять этапов: понять бизнес и проблему, определить стратегию, спроектировать архитектуру системы или продукта, реализовать её с помощью технологий и AI, затем измерить и масштабировать результат. Формат зависит от проекта.",
    };
    return { text: answers[language] };
  }

  if (/jamoa|team|команд|xodim|people|odamlar/i.test(normalized)) {
    const answers = {
      uz: "KHALIX jamoa va liderlikni o'sishning markaziy qismi deb biladi. MULTILEVEL TEAM orqali rollar, mas'uliyat, hamkorlik va rivojlanish tizimlashtiriladi. Maqsad — faqat ko'p odam yig'ish emas, balki umumiy maqsadga ishlaydigan kuchli va mustaqil jamoa yaratish.",
      en: "KHALIX treats teams and leadership as the center of sustainable growth. MULTILEVEL TEAM structures roles, accountability, collaboration, and development. The goal is not simply to add people, but to build an aligned and independent team.",
      ru: "KHALIX считает команды и лидерство центром устойчивого роста. MULTILEVEL TEAM систематизирует роли, ответственность, сотрудничество и развитие. Цель — не просто собрать людей, а создать сильную и согласованную команду.",
    };
    return { text: answers[language] };
  }

  if (/global|global miqyos|dunyo|world|мир|xalqaro|international|xalqaro/i.test(normalized)) {
    const answers = {
      uz: "KHALIX uzoq muddatda global founder platformasiga aylanishni maqsad qiladi. Bu turli bozorlar, tillar, jamoalar va texnologiyalarni birlashtiradigan, mahalliy g'oyalarni xalqaro imkoniyatlarga olib chiqadigan ekotizim bo'lishi kerak.",
      en: "KHALIX is building toward a global founder platform: an ecosystem connecting markets, languages, teams, and technologies, while helping local ideas reach international opportunities.",
      ru: "В долгосрочной перспективе KHALIX стремится стать глобальной платформой основателей — экосистемой, объединяющей рынки, языки, команды и технологии и выводящей локальные идеи на международный уровень.",
    };
    return { text: answers[language] };
  }

  if (/multilevel/i.test(normalized)) {
    const answers = {
      uz: "MULTILEVEL TEAM — ingliz tili darajasini oshirish, CEFR imtihoniga tayyorlanish va sertifikat olishga xizmat qiladigan ta'lim platformasi. Unda o'quvchilar darajasini aniqlash, bilimni bosqichma-bosqich rivojlantirish va imtihon natijasiga tayyorlanish imkoniga ega bo'ladi.",
      en: "MULTILEVEL TEAM is an English learning platform designed to improve language level, prepare learners for CEFR exams, and support them in earning a certificate. It helps learners assess their level, develop skills step by step, and prepare for exam results.",
      ru: "MULTILEVEL TEAM — образовательная платформа для повышения уровня английского языка, подготовки к экзамену CEFR и получения сертификата. Она помогает определить уровень, развивать навыки поэтапно и подготовиться к результату экзамена.",
    };
    return { text: answers[language] };
  }

  if (/cora/i.test(normalized)) {
    const answers = {
      uz: "CORA — ishlab chiqarish, savdo-sotiq va distribusiyani to'liq avtomatlashtirish uchun dasturiy yechimlar yaratadigan KHALIX jamoasi. U korxonalarga buyurtmalar, ombor, sotuv, logistika, mijozlar va boshqaruv jarayonlarini yagona raqamli tizimga birlashtirishga yordam beradi.",
      en: "CORA is the KHALIX team that builds software solutions for end-to-end automation of manufacturing, sales, and distribution. It helps businesses connect orders, inventory, sales, logistics, customers, and management in one digital system.",
      ru: "CORA — команда KHALIX, создающая программные решения для полной автоматизации производства, продаж и дистрибуции. Она помогает объединить заказы, склад, продажи, логистику, клиентов и управление в единую цифровую систему.",
    };
    return { text: answers[language] };
  }

  if (/task flow|taskflow/i.test(normalized)) {
    const answers = {
      uz: "TASK FLOW — butun kompaniyani boshqarish uchun mo'ljallangan operatsion platforma. U berilgan vazifalar, deadline'lar, xodimlar, loyihalar, mas'uliyatlar, jarayonlar va natijalarni yagona tizimda boshqarishga yordam beradi. Rahbar kim nima qilayotganini, qaysi ish kechikayotganini va yakuniy natijani real vaqt rejimida ko'radi.",
      en: "TASK FLOW is an operating platform designed to manage an entire company. It brings tasks, deadlines, employees, projects, ownership, workflows, and results into one system. Leaders can see who is doing what, what is delayed, and the final outcome in real time.",
      ru: "TASK FLOW — операционная платформа для управления всей компанией. Она объединяет задачи, дедлайны, сотрудников, проекты, ответственность, процессы и результаты в одной системе. Руководитель видит, кто что выполняет, какие задачи задерживаются и каков итоговый результат в реальном времени.",
    };
    return { text: answers[language] };
  }

  if (/myestro/i.test(normalized)) {
    const answers = {
      uz: "MYESTRO — barcha til o'rganuvchilar uchun yaratilgan katta EdTech platforma. U online va offline ta'limni, til ko'nikmalarini bosqichma-bosqich rivojlantirishni, mahalliy va xalqaro imtihonlarga tayyorgarlikni hamda imtihon muhitini oldindan his qilib ko'rish imkonini birlashtiradi.",
      en: "MYESTRO is a large EdTech platform for all language learners. It combines online and offline education, step-by-step language development, preparation for local and international exams, and realistic exam environment simulations.",
      ru: "MYESTRO — крупная EdTech-платформа для всех изучающих языки. Она объединяет онлайн- и офлайн-обучение, поэтапное развитие языковых навыков, подготовку к местным и международным экзаменам и симуляцию экзаменационной среды.",
    };
    return { text: answers[language] };
  }

  if (/biznes|business|бизнес|yo'nalish|yo‘nalish|direction|направлен|strateg|strategy|стратег/i.test(normalized)) {
    const answers = {
      uz: "KHALIX Solutions biznes yo'nalishi raqamli mahsulotlar, AI, brend strategiyasi, jamoa boshqaruvi, ishlab chiqarish, savdo-sotiq va distribusiyani avtomatlashtirishga qaratilgan. Asosiy yo'nalishlar: MULTILEVEL TEAM — CEFR ingliz tili, CORA — biznes avtomatlashtirish, TASK FLOW — kompaniya boshqaruvi, MYESTRO — katta til ta'limi va imtihon platformasi.",
      en: "KHALIX Solutions focuses on digital products, AI, brand strategy, team leadership, and structured business operations. Its main directions are MULTILEVEL TEAM for teams and leadership, CORA for intelligence and decisions, TASK FLOW for execution, and MYESTRO for knowledge and growth.",
      ru: "KHALIX Solutions развивает цифровые продукты, AI, бренд-стратегию, управление командами и системные бизнес-процессы. Основные направления: MULTILEVEL TEAM — команды и лидерство, CORA — данные и решения, TASK FLOW — исполнение, MYESTRO — знания и развитие.",
    };
    return { text: answers[language] };
  }

  if (/xizmat|services?|услуг|nima taklif|offer|предлаг/i.test(normalized)) {
    const answers = {
      uz: "KHALIX Solutions strategik konsalting, raqamli ekotizim yaratish, founder brending, AI integratsiyasi, biznes jarayonlarini avtomatlashtirish, jamoa tizimlari va raqamli mahsulotlar bo'yicha ishlaydi. Aniq taklif uchun vazifangizni yozing yoki Support AI orqali murojaat qiling.",
      en: "KHALIX Solutions works across strategic consulting, digital ecosystem design, founder branding, AI integration, business automation, team systems, and digital product development. Describe your goal and I can guide you to the right direction.",
      ru: "KHALIX Solutions работает со стратегическим консалтингом, цифровыми экосистемами, брендингом основателей, AI-интеграцией, автоматизацией бизнеса, командными системами и цифровыми продуктами. Опишите вашу задачу, и я подскажу направление.",
    };
    return { text: answers[language] };
  }

  if (/multilevel|cora|task flow|myestro|mahsulot|product|продукт|loyiha|project|проект/i.test(normalized)) {
    const answers = {
      uz: "KHALIX ekotizimida to'rtta asosiy loyiha bor: MULTILEVEL TEAM — jamoalar va liderlik uchun, CORA — ma'lumotlar va aqlli qarorlar uchun, TASK FLOW — vazifalar va ijro jarayonlari uchun, MYESTRO — bilim, brend va rivojlanish modeli uchun.",
      en: "The KHALIX ecosystem has four core products: MULTILEVEL TEAM for teams and leadership, CORA for data and intelligent decisions, TASK FLOW for tasks and execution, and MYESTRO for knowledge, brands, and growth.",
      ru: "В экосистеме KHALIX четыре ключевых продукта: MULTILEVEL TEAM для команд и лидерства, CORA для данных и решений, TASK FLOW для задач и исполнения, MYESTRO для знаний, брендов и развития.",
    };
    return { text: answers[language] };
  }

  if (/ai|sun'iy intellekt|sun’iy intellekt|искусствен|бот|bot|digital twin/i.test(normalized)) {
    const answers = {
      uz: "KHALIX AI yordamchisi ekotizim, Abduraxmon Khalilov, biznes yo'nalishlari, loyihalar va hamkorlik bo'yicha suhbatlashadi. U savolingiz tilini aniqlab, shu tilda javob beradi. Abduraxmon bilan bog'lanmoqchi bo'lsangiz, men sizga Telegram, Instagram, WhatsApp yoki IMO platformasini tanlashga yordam beraman.",
      en: "The KHALIX AI assistant can discuss the ecosystem, Abdurahmon Khalilov, business directions, products, and partnerships. It detects your language and answers in the same language. If you want to reach Abdurahmon, I can help you choose Telegram, Instagram, WhatsApp, or IMO.",
      ru: "AI-помощник KHALIX рассказывает об экосистеме, Абдурахмоне Халилове, бизнес-направлениях, проектах и партнёрстве. Он определяет язык вопроса и отвечает на нём. Если вы хотите связаться с Абдурахмоном, я помогу выбрать Telegram, Instagram, WhatsApp или IMO.",
    };
    return { text: answers[language] };
  }

  if (/narx|price|pricing|cost|стоим|цена|qancha|бюджет|budget/i.test(normalized)) {
    const answers = {
      uz: "Narx loyiha ko'lami, maqsadi va kerakli xizmatlarga qarab belgilanadi. Siz biznesingiz, vazifangiz va kutilgan natijani yozsangiz, mos hamkorlik yo'nalishini aniqlashga yordam beraman. Keyin Abduraxmon bilan bog'lanish uchun ijtimoiy tarmoq tanlaysiz.",
      en: "Pricing depends on the project scope, goals, and services required. Share your business, challenge, and expected outcome, and I can help identify the right collaboration direction before connecting you with Abdurahmon.",
      ru: "Стоимость зависит от масштаба проекта, целей и необходимых услуг. Расскажите о бизнесе, задаче и желаемом результате, и я помогу определить формат сотрудничества перед связью с Абдурахмоном.",
    };
    return { text: answers[language] };
  }

  if (/hamkor|partner|collaborat|сотруднич|партнёр|партнер|invest|инвест/i.test(normalized)) {
    const answers = {
      uz: "Hamkorlik uchun loyiha, investitsiya, texnologiya, brend yoki jamoa yo'nalishingizni yozing. Men sizga mos yo'nalishni tushuntiraman. Abduraxmon bilan to'g'ridan-to'g'ri gaplashish uchun qaysi platformani tanlashingizni so'rayman.",
      en: "For collaboration, share whether your interest is a project, investment, technology, brand, or team opportunity. I can explain the relevant direction, then help connect you with Abdurahmon through your preferred platform.",
      ru: "Для сотрудничества уточните, вас интересует проект, инвестиции, технологии, бренд или команда. Я объясню подходящее направление, а затем помогу связаться с Абдурахмоном через удобную платформу.",
    };
    return { text: answers[language] };
  }

  if (/khalix|what do you do|nima qil|что такое/i.test(normalized) && !/abduraxmon|abdurahmon|founder|asoschi|основател|rahbar|leader/i.test(normalized)) {
    const answers = {
      uz: "KHALIX Solutions — Abduraxmon Khalilov asos solgan strategik raqamli ekotizim. U brendlar, jamoalar, texnologiya va AI yordamida o'sishni yagona operatsion tizimga birlashtiradi. Ekotizim tarkibida MULTILEVEL TEAM, CORA, TASK FLOW va MYESTRO kabi yo'nalishlar bor.",
      en: "KHALIX Solutions is a strategic digital ecosystem founded by Abdurahmon Khalilov. It connects brands, teams, technology, and AI into one operating model for growth. Its ecosystem includes MULTILEVEL TEAM, CORA, TASK FLOW, and MYESTRO.",
      ru: "KHALIX Solutions — стратегическая цифровая экосистема, основанная Абдурахмоном Халиловым. Она объединяет бренды, команды, технологии и AI в единую модель роста. В экосистему входят MULTILEVEL TEAM, CORA, TASK FLOW и MYESTRO.",
    };
    return { text: answers[language] };
  }

  if (/abduraxmon|abdurahmon|founder|asoschi|основател|rahbar|leader/i.test(normalized)) {
    const answers = {
      uz: "Abduraxmon Khalilov (Abdurahmon Khalilov deb ham yoziladi) — KHALIX Solutions asoschisi, CEOsi va strategik rahbari. U g'oyalarni ishlaydigan raqamli mahsulotlar va biznes tizimlariga aylantiradi. Uning asosiy yo'nalishlari — AI va avtomatlashtirish, raqamli ekotizimlar, kuchli jamoalar, ta'lim va strategik brendlar. KHALIX ekotizimida MULTILEVEL TEAM, MYESTRO, TASK FLOW va CORA loyihalari rivojlantirilmoqda. Maqsad — uzoq muddatli qiymat yaratadigan, mahalliy g'oyalarni global imkoniyatlarga olib chiqadigan tizim qurish.",
      en: "Abdurahmon Khalilov, also written as Abduraxmon Khalilov, is the founder, CEO, and strategic leader of KHALIX Solutions. He turns ideas into working digital products and business systems. His focus includes AI and automation, digital ecosystems, strong teams, education, and strategic brands. The KHALIX ecosystem includes MULTILEVEL TEAM, MYESTRO, TASK FLOW, and CORA. His goal is to build systems that create lasting value and help local ideas reach global opportunities.",
      ru: "Абдурахмон Халилов, также пишется как Abduraxmon Khalilov, — основатель, CEO и стратегический руководитель KHALIX Solutions. Он превращает идеи в работающие цифровые продукты и бизнес-системы. Его направления — AI и автоматизация, цифровые экосистемы, сильные команды, образование и стратегические бренды. В экосистему KHALIX входят MULTILEVEL TEAM, MYESTRO, TASK FLOW и CORA. Его цель — создавать системы долгосрочной ценности и выводить локальные идеи на глобальные возможности.",
    };
    return { text: answers[language] };
  }

  const fallback = {
    uz: "Bu savol bo'yicha ham yordam beraman. KHALIX Solutions, Abduraxmon, biznes, xizmatlar, mahsulotlar, AI, narx, hamkorlik yoki bog'lanish haqida savol bering. Masalan: \"KHALIX nima?\", \"Qanday xizmatlar bor?\" yoki \"Abduraxmon bilan bog'lanmoqchiman\".",
    en: "I can help with this too. Ask about KHALIX Solutions, Abdurahmon, business, services, products, AI, pricing, partnerships, or contact options. For example: \"What is KHALIX?\", \"What services do you offer?\", or \"I want to contact Abdurahmon\".",
    ru: "Я тоже могу помочь с этим вопросом. Спросите о KHALIX Solutions, Абдурахмоне, бизнесе, услугах, проектах, AI, стоимости, партнёрстве или контактах. Например: «Что такое KHALIX?» или «Как связаться с Абдурахмоном?».",
  };
  return { text: fallback[language] };
}

function SocialIcon({ icon }: { icon: Social["icon"] }) {
  if (icon === "telegram") {
    return (
      <span className="social-icon social-icon-telegram" aria-hidden="true">
        <svg viewBox="0 0 24 24" role="img">
          <path d="M21.5 4.2 18.2 20c-.25 1.12-.91 1.4-1.85.87l-5.12-3.77-2.47 2.38c-.27.27-.5.5-1.03.5l.37-5.23 9.52-8.6c.41-.37-.09-.58-.64-.2L5.2 13.28.13 11.7c-1.1-.34-1.12-1.1.23-1.6L20.2 2.45c.9-.34 1.7.2 1.3 1.75Z" />
        </svg>
      </span>
    );
  }

  if (icon === "instagram") {
    return (
      <span className="social-icon social-icon-instagram" aria-hidden="true">
        <svg viewBox="0 0 24 24" role="img">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.7" r="1.1" className="icon-fill" />
        </svg>
      </span>
    );
  }

  if (icon === "whatsapp") {
    return (
      <span className="social-icon social-icon-whatsapp" aria-hidden="true">
        <svg viewBox="0 0 24 24" role="img">
          <path d="M12 3.2a8.8 8.8 0 0 0-7.6 13.25L3 21l4.7-1.35A8.8 8.8 0 1 0 12 3.2Z" />
          <path d="M8.5 8.1c.2-.45.4-.46.73-.47h.52c.16 0 .36.06.46.34l.68 1.64c.1.24.06.43-.08.62l-.47.59c-.12.15-.25.31-.1.57.15.26.65 1.06 1.4 1.7.96.8 1.77 1.05 2.03 1.17.25.12.4.1.55-.08l.67-.8c.16-.2.33-.16.56-.06l1.53.72c.22.1.37.16.42.26.06.1.06.6-.14 1.15-.2.55-1.15 1.05-1.6 1.08-.42.04-1.01.2-3.4-.8-2.87-1.2-4.63-4.25-4.77-4.45-.13-.2-1.15-1.55-1.15-2.95 0-1.4.73-2.08 1-2.36Z" className="icon-fill" />
        </svg>
      </span>
    );
  }

  if (icon === "call") {
    return (
      <span className="social-icon social-icon-call" aria-hidden="true">
        <svg viewBox="0 0 24 24" role="img">
          <path d="M7.2 3.8 4.8 4.9c-.8.37-1.25 1.25-1.03 2.1 1.15 4.48 4.66 7.99 9.14 9.14.85.22 1.73-.23 2.1-1.03l1.1-2.4-3.15-1.73-1.23 1.42a10.4 10.4 0 0 1-3.22-3.22l1.42-1.23L8.2 4.8l-1-.99Z" />
          <path d="M14.5 4.5a5.4 5.4 0 0 1 5 5M14.5 1.5a8.4 8.4 0 0 1 8 8" className="icon-stroke" />
        </svg>
      </span>
    );
  }

  return (
    <span className="social-icon social-icon-imo" aria-hidden="true">
      <svg viewBox="0 0 24 24" role="img">
        <path d="M4 5.5h16v10.7a2.3 2.3 0 0 1-2.3 2.3H9l-4.4 2.8.8-2.8H6.3A2.3 2.3 0 0 1 4 16.2V5.5Z" />
        <path d="M8 9h8M8 12h5" className="icon-stroke" />
      </svg>
    </span>
  );
}

export default function Home() {
  const [language, setLanguage] = useState<Language>("uz");
  const text = translations[language];
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      sender: "bot",
      text: text.initialMessage,
    },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [awaitingPlatform, setAwaitingPlatform] = useState(false);
  const [awaitingContactConfirmation, setAwaitingContactConfirmation] = useState(false);
  const chatBodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const chatBody = chatBodyRef.current;
    if (!chatBody) {
      return;
    }

    chatBody.scrollTo({ top: chatBody.scrollHeight, behavior: "smooth" });
  }, [messages]);

  const heroBadges = useMemo(() => text.badges, [text.badges]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmed = inputValue.trim();
    if (!trimmed) {
      return;
    }

    const userMessage: Message = {
      id: Date.now(),
      sender: "user",
      text: trimmed,
    };

    const selectedPlatform = socials.find((social) =>
      trimmed.toLowerCase().includes(social.label.toLowerCase()),
    );
    let answerText: string;

    const confirmationText = trimmed.toLowerCase().replace(/[!?.,]/g, "").trim();
    const confirmsContact = /^(ha|ha albatta|albatta|ha yaxshi|yes|sure|absolutely|да|конечно)$/i.test(confirmationText);

    if (awaitingContactConfirmation && confirmsContact) {
      setAwaitingContactConfirmation(false);
      setAwaitingPlatform(false);
      answerText = getContactDetails(detectLanguage(trimmed));
      window.setTimeout(() => {
        document.getElementById("contact")?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 100);
    } else if (awaitingPlatform && selectedPlatform) {
      setAwaitingPlatform(false);
      const responseLanguage = detectLanguage(trimmed);
      const confirmations = {
        uz: `${selectedPlatform.label} tanlandi. 3 soniyadan so'ng ulanish oynasi ochiladi.`,
        en: `${selectedPlatform.label} selected. The connection window will open in 3 seconds.`,
        ru: `${selectedPlatform.label} выбрана. Окно подключения откроется через 3 секунды.`,
      };
      answerText = confirmations[responseLanguage];
      window.setTimeout(() => {
        window.open(selectedPlatform.href, "_blank", "noopener,noreferrer");
      }, 3000);
    } else {
      const reply = buildBotReply(trimmed, language);
      answerText = reply.text;
      setAwaitingPlatform(false);
      setAwaitingContactConfirmation(Boolean(reply.needsContactConfirmation));

      if (reply.needsPlatform) {
        const telegramUrl = `https://t.me/khalix_cvo?text=${encodeURIComponent(
          `Yangi murojaat sayt orqali:\n\n${trimmed}`,
        )}`;
        window.setTimeout(() => {
          window.location.assign(telegramUrl);
        }, 2000);
      }
    }

    const botMessage: Message = {
      id: Date.now() + 1,
      sender: "bot",
      text: answerText,
    };

    setMessages((current) => [...current, userMessage, botMessage]);
    setInputValue("");

  };

  return (
    <div className="page-shell">
      <div className="bg-glow glow-one" />
      <div className="bg-glow glow-two" />

      <main className="site-shell">
        <header className="topbar">
          <div className="brand-mini">
            <span className="brand-mark" aria-label="KHALIX">
              <img
                className="brand-mark-image"
                src="/khalix-solutions-official.jpg"
                alt=""
                onError={(event) => {
                  event.currentTarget.src = "/khalix-mark.svg";
                }}
              />
            </span>
            <span>KHALIX</span>
          </div>

          <nav className="header-nav" aria-label="Main navigation">
            {text.nav.map((item, index) => (
              <a key={item} href={["#about", "#ecosystem", "#vision", "#ai", "#contact"][index]}>{item}</a>
            ))}
          </nav>

          <div className="header-actions">
            <div className="language-switcher" aria-label="Language selector">
              {(["uz", "en", "ru"] as Language[]).map((option) => (
                <button
                  key={option}
                  type="button"
                  className={language === option ? "active" : ""}
                  onClick={() => setLanguage(option)}
                  aria-pressed={language === option}
                >
                  {option.toUpperCase()}
                </button>
              ))}
            </div>
            <a href="https://t.me/khalix_cvo" target="_blank" rel="noreferrer" className="mini-btn">
              Telegram
            </a>
            <a href="#contact" className="solid-btn">
              {text.meeting}
            </a>
          </div>
        </header>

        <section className="hero-section">
          <div className="hero-copy">
            <div className="badge-row">
              {heroBadges.map((item) => (
                <span key={item} className="hero-badge">
                  {item}
                </span>
              ))}
            </div>

            <h1>
              KHALIX Solutions
              <span> by Abdurahmon Khalilov</span>
            </h1>

            <p className="hero-text">
              {text.heroText}
            </p>

            <div className="cta-row">
              <a href="#contact" className="primary-btn">
                {text.build}
              </a>
              <a href="#ecosystem" className="secondary-btn">
                {text.explore}
              </a>
            </div>

            <div className="social-row" aria-label={text.socialLabel}>
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target={social.href.startsWith("http") ? "_blank" : undefined}
                  rel={social.href.startsWith("http") ? "noreferrer" : undefined}
                  onClick={(event) => {
                    if (social.href.startsWith("tel:")) {
                      event.preventDefault();
                      window.location.href = social.href;
                    }
                  }}
                >
                  <SocialIcon icon={social.icon} />
                  {social.label}
                </a>
              ))}
            </div>
          </div>

          <div
            className="hero-visual"
            aria-label="KHALIX visual identity"
            onMouseMove={(event) => {
              const visualBounds = event.currentTarget.getBoundingClientRect();
              const horizontalOffset = (event.clientX - visualBounds.left) / visualBounds.width - 0.5;
              const verticalOffset = (event.clientY - visualBounds.top) / visualBounds.height - 0.5;
              event.currentTarget.style.setProperty("--logo-tilt-x", `${horizontalOffset * 12}deg`);
              event.currentTarget.style.setProperty("--logo-tilt-y", `${verticalOffset * -12}deg`);
            }}
            onMouseLeave={(event) => {
              event.currentTarget.style.setProperty("--logo-tilt-x", "0deg");
              event.currentTarget.style.setProperty("--logo-tilt-y", "0deg");
            }}
          >
            <div className="visual-orbit orbit-one" />
            <div className="visual-orbit orbit-two" />
            <div className="logo-stage">
              <img
                className="official-logo"
                src="/khalix-solutions-official.jpg"
                alt="KHALIX Solutions"
                onError={(event) => {
                  event.currentTarget.src = "/khalix-solutions-logo.svg";
                }}
              />
            </div>
          </div>
        </section>

        <section className="stats-strip" aria-label="Business metrics">
          {stats.map((stat) => (
            <div key={stat.label} className="stat-box">
              <strong>{stat.value}</strong>
              <span>{text.metrics[stats.indexOf(stat)]}</span>
            </div>
          ))}
        </section>

        <section id="about" className="story-grid">
          <div className="story-card founder-card">
            <div className="portrait-frame">
              <img
                className="founder-portrait"
                src="/abduraxmon.jpg"
                alt="Abduraxmon Xalilov"
                onError={(event) => {
                  event.currentTarget.src = "/founder-placeholder.svg";
                }}
              />
            </div>
            <div>
              <p className="label">{text.founder}</p>
              <h2>Abdurahmon Khalilov</h2>
              <p>
                {text.founderText}
              </p>
            </div>
          </div>

          <div className="story-card manifesto-card">
            <p className="label">{text.manifest}</p>
            <h3>{text.manifestTitle}</h3>
            <p>{text.manifestText}</p>
          </div>
        </section>

        <section id="vision" className="leadership-panel">
          <div className="section-heading narrow-heading">
            <p className="label">{text.principles}</p>
            <h2>{text.principlesTitle}</h2>
          </div>

          <div className="pillar-grid">
            {pillars.map((pillar) => (
              <article key={pillar.title} className="pillar-card">
                <span className="pillar-index">0{pillars.indexOf(pillar) + 1}</span>
                <h3>{pillar.title}</h3>
                <p>{pillar.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="timeline-section">
          <div className="section-heading narrow-heading">
            <p className="label">{text.trajectory}</p>
            <h2>{text.trajectoryTitle}</h2>
          </div>

          <div className="timeline-grid">
            {milestones.map((milestone) => (
              <article key={milestone.title} className="timeline-card">
                <h3>{milestone.title}</h3>
                <p>{milestone.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="ecosystem" className="ecosystem-section">
          <div className="section-heading">
            <p className="label">{text.ecosystem}</p>
            <h2>{text.ecosystemTitle}</h2>
          </div>

          <div className="product-grid">
            {products.map((product) => (
              <article key={product.name} className={`product-card accent-${product.accent}`}>
                {product.image && (
                  <img
                    className={`product-image ${["CORA", "MYESTRO"].includes(product.name) ? "product-image-light" : ""} ${product.name === "TASK FLOW" ? "product-image-task" : ""}`}
                    src={product.image}
                    alt={`${product.name} logosi`}
                  />
                )}
                <div className="product-topline">
                  <span className="product-type">{product.type}</span>
                  <span className="product-dot" />
                </div>
                <h3>{product.name}</h3>
                <p>{product.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="platform-showcase">
          <div className="showcase-copy">
            <p className="label">{text.operating}</p>
            <h2>{text.operatingTitle}</h2>
            <div className="operating-details">
              {text.operatingDetails.map((detail) => (
                <span key={detail} className="operating-detail">{detail}</span>
              ))}
            </div>
          </div>

          <div className="network-map">
            <svg className="network-connections" viewBox="0 0 100 100" aria-hidden="true">
              <defs>
                <marker id="network-arrow" markerWidth="5" markerHeight="5" refX="4" refY="2.5" orient="auto">
                  <path d="M0,0 L5,2.5 L0,5 Z" />
                </marker>
              </defs>
              <line x1="50" y1="50" x2="25" y2="20" />
              <line x1="50" y1="50" x2="75" y2="20" />
              <line x1="50" y1="50" x2="25" y2="80" />
              <line x1="50" y1="50" x2="75" y2="80" />
            </svg>
            <div className="node node-main">
              <img src="/khalix-solutions-official.jpg" alt="KHALIX Solutions" />
            </div>
            <div className="node node-one">
              <img src="/multilevel-team.jpg" alt="MULTILEVEL TEAM" />
            </div>
            <div className="node node-two">
              <img src="/cora.jpg" alt="CORA" />
            </div>
            <div className="node node-three">
              <img src="/task-flow.png" alt="TASK FLOW" />
            </div>
            <div className="node node-four">
              <img src="/myestro.jpg" alt="MYESTRO" />
            </div>
            <div className="node-future">
              <strong>20+</strong>
              <span>Kelajak loyihalari</span>
            </div>
          </div>
        </section>

        <section id="ai" className="assistant-panel">
          <div className="assistant-copy">
            <p className="label">AI Digital Twin</p>
            <h2>{text.aiTitle}</h2>
            <p>{text.aiText}</p>
            <p className="ai-founder-info">{text.aiFounderInfo}</p>
          </div>

          <div className="chat-box">
            <div className="chat-header">
              <span className="online-dot" />
              {text.assistant}
            </div>

            <div ref={chatBodyRef} className="chat-body">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`message ${message.sender === "user" ? "user" : "bot"}`}
                >
                  {message.text}
                </div>
              ))}
            </div>

            <form className="chat-form" onSubmit={handleSubmit}>
              <input
                value={inputValue}
                onChange={(event) => setInputValue(event.target.value)}
                placeholder={text.placeholder}
                aria-label="Ask Abdurahmon"
              />
              <button type="submit">{text.send}</button>
            </form>
          </div>
        </section>

        <section id="contact" className="contact-section">
          <div className="cta-panel">
            <div>
              <p className="label">{text.contact}</p>
              <h2>{text.contactTitle}</h2>
            </div>

            <div className="contact-links">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target={social.href.startsWith("http") ? "_blank" : undefined}
                  rel={social.href.startsWith("http") ? "noreferrer" : undefined}
                  aria-label={social.label}
                  onClick={(event) => {
                    if (social.href.startsWith("tel:")) {
                      event.preventDefault();
                      window.location.href = social.href;
                    }
                  }}
                >
                  <SocialIcon icon={social.icon} />
                  <span>{social.label}</span>
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
