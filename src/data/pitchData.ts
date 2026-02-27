export type Language = 'en' | 'ru' | 'uz';

export interface VisualConfig {
  type: 
    | 'hero' 
    | 'problem' 
    | 'solution' 
    | 'product' 
    | 'whyNow' 
    | 'beachhead' 
    | 'marketSize' 
    | 'businessModel' 
    | 'goToMarket' 
    | 'competition' 
    | 'traction' 
    | 'ask' 
    | 'roadmap' 
    | 'team' 
    | 'contact';
  data?: any;
}

export interface SectionContent {
  id: string;
  title: string;
  headline: string;
  paragraph: string;
  bullets: string[];
  visual: VisualConfig;
}

export const pitchData: Record<Language, { sections: SectionContent[]; ui: any }> = {
  en: {
    ui: {
      prev: "Prev",
      next: "Next",
      requestDemo: "Request Demo",
      downloadPdf: "Download PDF",
      backToTop: "Back to Top",
      uzbekistan: "Uzbekistan",
      global: "Global Context",
    },
    sections: [
      {
        id: "hero",
        title: "Introduction",
        headline: "SafarTrip.uz: The Future of Domestic Tourism in Uzbekistan",
        paragraph: "We are building the #1 TravelTech platform to digitize domestic booking and standardized tourism services.",
        bullets: ["Verified partners only", "Instant SLA confirmation", "One-stop Travel portal"],
        visual: { type: "hero" }
      },
      {
        id: "problem",
        title: "The Problem",
        headline: "The Chaos of Unstandardized Tourism",
        paragraph: "Booking a local trip in Uzbekistan is currently fragmented, risky, and manually managed via social media.",
        bullets: ["Zero booking transparency", "Unreliable 'fake' guides", "No pricing standards"],
        visual: { type: "problem" }
      },
      {
        id: "solution",
        title: "Our Solution",
        headline: "A Unified Standard for Every Traveler",
        paragraph: "A platform that bridges the gap between local vendors and modern tourists with trust and efficiency.",
        bullets: ["Verified Partner Network", "Guaranteed SLA Speeds", "Transparent Digital Payments"],
        visual: { type: "solution" }
      },
      {
        id: "product",
        title: "Product Flow",
        headline: "Seamless Booking in 5 Easy Steps",
        paragraph: "Our app streamlines the entire travel planning process for both individuals and corporate clients.",
        bullets: ["Search and Filter", "Instant Booking", "Automated Vouchers"],
        visual: { type: "product" }
      },
      {
        id: "why-now",
        title: "Why Now?",
        headline: "The Domestic Boom is Just Beginning",
        paragraph: "Uzbekistan is witnessing a massive shift in local consumer behavior and government support for tourism.",
        bullets: ["Digitalization drive", "Rising middle class", "New infrastructure"],
        visual: { type: "whyNow" }
      },
      {
        id: "beachhead",
        title: "Market Entry",
        headline: "Strategic Pilot: Samarkand & Khiva",
        paragraph: "We are starting with the high-traffic Silk Road regions before scaling to nationwide coverage.",
        bullets: ["High vendor concentration", "Ready digital infrastructure", "Strong local government ties"],
        visual: { type: "beachhead" }
      },
      {
        id: "market-size",
        title: "Market Opportunity",
        headline: "Capturing a Multi-Billion Dollar Market",
        paragraph: "The domestic tourism market in Uzbekistan is ready for a digital leader to organize the demand.",
        bullets: ["$5.6B Total Market", "$150M Serviceable Market", "$1.5M First Year Target"],
        visual: { type: "marketSize" }
      },
      {
        id: "business-model",
        title: "Business Model",
        headline: "Scalable Unit Economics",
        paragraph: "We monetize through transaction commissions, premium vendor subscriptions, and featured listings.",
        bullets: ["10% Commission average", "$120 Average Order Value", "Recurring B2B subscriptions"],
        visual: { type: "businessModel" }
      },
      {
        id: "gtm",
        title: "Go-To-Market",
        headline: "Scalable Demand Generation",
        paragraph: "Our strategy focuses on deep vendor integration and aggressive B2B2C partnerships.",
        bullets: ["Direct vendor training", "Corporate travel perks", "Influencer marketing"],
        visual: { type: "goToMarket" }
      },
      {
        id: "competition",
        title: "Competition",
        headline: "Superior Quality & SLA Confirmation",
        paragraph: "Unlike generic admins or global platforms, we provide deep local integration and guaranteed standards.",
        bullets: ["Local Escalation Support", "Verified partner badges", "One-stop regional service"],
        visual: { type: "competition" }
      },
      {
        id: "traction",
        title: "Traction",
        headline: "Proven Product-Market Fit",
        paragraph: "Early tests show significant demand and rapid vendor adoption across major cities.",
        bullets: ["100+ Active Partners", "Steady MoM Growth", "90% Confirmation Rate"],
        visual: { type: "traction" }
      },
      {
        id: "ask",
        title: "The Ask",
        headline: "Fuelling the Next Phase of Growth",
        paragraph: "We are seeking $80k to finalize our core infrastructure and capture the 2026 travel season.",
        bullets: ["40% Product & Eng", "30% Marketing & Sales", "30% Ops & Legal"],
        visual: { type: "ask" }
      },
      {
        id: "roadmap",
        title: "Roadmap",
        headline: "From Uzbekistan to Central Asia",
        paragraph: "Our journey is clear: organize Uzbekistan first, then replicate the model across emerging markets.",
        bullets: ["UZ Expansion (2026)", "Central Asia Entry (2027)", "Global Emerging Markets"],
        visual: { type: "roadmap" }
      },
      {
        id: "team",
        title: "Team",
        headline: "Local Expertise, Global Standards",
        paragraph: "Our team combines deep knowledge of the Uzbek tourism industry with TravelTech execution experience.",
        bullets: ["Founders from Industry", "Tech-first mindset", "Strong advisor network"],
        visual: { type: "team" }
      },
      {
        id: "contact",
        title: "Contact",
        headline: "Let's Scale SafarTrip.uz Together",
        paragraph: "Ready to discuss our vision? Reach out to schedule a meeting or request our full data room.",
        bullets: ["invest@safartrip.uz", "+998 90 ...", "Tashkent, Uzbekistan"],
        visual: { type: "contact" }
      }
    ]
  },
  ru: {
    ui: {
      prev: "Назад",
      next: "Далее",
      requestDemo: "Запросить демо",
      downloadPdf: "Скачать PDF",
      backToTop: "Наверх",
      uzbekistan: "Узбекистан",
      global: "Мировой контекст",
    },
    sections: [
      {
        id: "hero",
        title: "Введение",
        headline: "SafarTrip.uz: Будущее внутреннего туризма в Узбекистане",
        paragraph: "Мы строим TravelTech платформу №1 для цифровизации бронирования и стандартизации туристических услуг.",
        bullets: ["Только проверенные партнеры", "Мгновенное подтверждение SLA", "Единый портал путешествий"],
        visual: { type: "hero" }
      },
      { id: "problem", title: "Проблема", headline: "Хаос неорганизованного туризма", paragraph: "Бронирование туров в Узбекистане фрагментировано и рискованно.", bullets: ["Нет прозрачности", "Фейковые гиды", "Нет стандартов"], visual: { type: "problem" } },
      { id: "solution", title: "Решение", headline: "Единый стандарт для путешественников", paragraph: "Платформа, объединяющая местных вендоров и туристов.", bullets: ["Сеть проверенных партнеров", "Гарантия скорости SLA", "Прозрачные платежи"], visual: { type: "solution" } },
      { id: "product", title: "Продукт", headline: "Бесшовное бронирование", paragraph: "Наше приложение упрощает планирование поездок.", bullets: ["Поиск и фильтры", "Бронирование в клик", "Авто-ваучеры"], visual: { type: "product" } },
      { id: "why-now", title: "Почему сейчас?", headline: "Бум внутреннего туризма", paragraph: "Узбекистан переживает смену поведения потребителей.", bullets: ["Цифровизация", "Рост среднего класса", "Инфраструктура"], visual: { type: "whyNow" } },
      { id: "beachhead", title: "Вход на рынок", headline: "Самарканд и Хива", paragraph: "Начинаем с регионов Великого Шелкового пути.", bullets: ["Концентрация вендоров", "Готовая инфраструктура", "Связи на местах"], visual: { type: "beachhead" } },
      { id: "market-size", title: "Размер рынка", headline: "Многомиллиардные возможности", paragraph: "Рынок готов к цифровому лидеру.", bullets: ["$5.6 млрд - общий рынок", "$150 млн - доступный рынок", "$1.5 млн - цель на год"], visual: { type: "marketSize" } },
      { id: "business-model", title: "Бизнес-модель", headline: "Масштабируемая юнит-экономика", paragraph: "Комиссии, подписки и премиум-размещение.", bullets: ["10% средняя комиссия", "$120 средний чек", "B2B подписки"], visual: { type: "businessModel" } },
      { id: "gtm", title: "Стратегия", headline: "Генерация спроса", paragraph: "Фокус на интеграцию вендоров и B2B2C партнерства.", bullets: ["Обучение вендоров", "Корпоративные льготы", "Инфлюенс-маркетинг"], visual: { type: "goToMarket" } },
      { id: "competition", title: "Конкуренция", headline: "Превосходство в качестве", paragraph: "Глубокая локальная интеграция и стандарты.", bullets: ["Поддержка и эскалация", "Бейджи верификации", "Все услуги в одном месте"], visual: { type: "competition" } },
      { id: "traction", title: "Успехи", headline: "Доказанный спрос", paragraph: "Тесты показывают быстрый рост адаптации вендоров.", bullets: ["100+ активных партнеров", "Рост месяц к месяцу", "90% подтверждаемость"], visual: { type: "traction" } },
      { id: "ask", title: "Инвестиции", headline: "Топливо для роста", paragraph: "Нам нужно $80k для завершения инфраструктуры.", bullets: ["40% Продукт", "30% Маркетинг", "30% Опер. расходы"], visual: { type: "ask" } },
      { id: "roadmap", title: "Дорожная карта", headline: "От Узбекистана к ЦА", paragraph: "Наш путь ясен: организация рынка в Узбекистане и экспансия.", bullets: ["Расширение в УЗ (2026)", "Центральная Азия (2027)", "Глобальные рынки"], visual: { type: "roadmap" } },
      { id: "team", title: "Команда", headline: "Местный опыт, мировые стандарты", paragraph: "Глубокие знания индустрии и опыт разработки.", bullets: ["Основатели из индустрии", "Tech-first подход", "Сильные эдвайзеры"], visual: { type: "team" } },
      { id: "contact", title: "Контакты", headline: "Давайте масштабировать вместе", paragraph: "Готовы обсудить наше видение?", bullets: ["invest@safartrip.uz", "+998 90 ...", "Tashkent, Uzbekistan"], visual: { type: "contact" } }
    ]
  },
  uz: {
    ui: {
      prev: "Orqaga",
      next: "Oldinga",
      requestDemo: "Demo so'rash",
      downloadPdf: "PDF yuklash",
      backToTop: "Tepaga",
      uzbekistan: "O'zbekiston",
      global: "Global kontekst",
    },
    sections: [
      {
        id: "hero",
        title: "Kirish",
        headline: "SafarTrip.uz: O'zbekistonda ichki turizm kelajagi",
        paragraph: "Biz ichki bron qilishni raqamlashtirish va turizm xizmatlarini standartlashtirish bo'yicha #1 platformani quryapmiz.",
        bullets: ["Faqat tasdiqlangan hamkorlar", "Tezkor SLA tasdig'i", "Yagona sayohat portali"],
        visual: { type: "hero" }
      },
      { id: "problem", title: "Muammo", headline: "Tartibsiz turizm xaosi", paragraph: "Mahalliy sayohatlarni bron qilish hozirda parchalangan va xavfli.", bullets: ["Shaffoflik yo'qligi", "Soxta gidlar", "Narx standartlari yo'qligi"], visual: { type: "problem" } },
      { id: "solution", title: "Yechim", headline: "Sayohatchilar uchun yagona standart", paragraph: "Mahalliy sotuvchilar va zamonaviy turistlarni birlashtiruvchi platforma.", bullets: ["Tasdiqlangan hamkorlar tarmog'i", "Kafolatlangan SLA tezligi", "Shaffof raqamli to'lovlar"], visual: { type: "solution" } },
      { id: "product", title: "Mahsulot", headline: "5 qadamda oson bron qilish", paragraph: "Ilovamiz sayohatni rejalashtirish jarayonini soddalashtiradi.", bullets: ["Qidiruv va filtrlash", "Tezkor bron qilish", "Avtomatik vaucherlar"], visual: { type: "product" } },
      { id: "why-now", title: "Nega hozir?", headline: "Ichki turizm bumi boshlanmoqda", paragraph: "O'zbekistonda iste'molchilar xulq-atvori va davlat qo'llab-quvvatlovi o'smoqda.", bullets: ["Raqamlashtirish trendi", "O'rta sinf o'sishi", "Yangi infratuzilma"], visual: { type: "whyNow" } },
      { id: "beachhead", title: "Bozorga kirish", headline: "Samarqand va Xiva pilot loyihasi", paragraph: "Biz eng yuqori trafikka ega ipak yo'li hududlaridan boshlaymiz.", bullets: ["Sotuvchilar konsentratsiyasi", "Tayyor infratuzilma", "Mahalliy aloqalar"], visual: { type: "beachhead" } },
      { id: "market-size", title: "Bozor hajmi", headline: "Milliarda dollarlik imkoniyat", paragraph: "Ichki turizm bozori raqamli liderga tayyor.", bullets: ["$5.6B Jami bozor", "$150M Xizmat ko'rsatish bozori", "$1.5M Birinchi yil maqsadi"], visual: { type: "marketSize" } },
      { id: "business-model", title: "Biznes model", headline: "Masshtablanuvchi unit-ekonomika", paragraph: "Komissiyalar, obunalar va pullik e'lonlar orqali daromad olamiz.", bullets: ["10% O'rtacha komissiya", "$120 O'rtacha buyurtma", "Doimiy B2B obunalar"], visual: { type: "businessModel" } },
      { id: "gtm", title: "Bozorga chiqish", headline: "Talabni shakllantirish", paragraph: "Sotuvchilar integratsiyasi va B2B2C hamkorliklarga e'tibor qaratamiz.", bullets: ["Sotuvchilarni o'qitish", "Korporativ sayohat imtiyozlari", "Influencer marketing"], visual: { type: "goToMarket" } },
      { id: "competition", title: "Raqobat", headline: "Sifat va SLA tasdig'i bo'yicha ustunlik", paragraph: "Global platformalardan farqli o'laroq, biz chuqur mahalliy integratsiyani ta'minlaymiz.", bullets: ["Mahalliy qo'llab-quvvatlash", "Tasdiqlangan hamkorlar", "Yagona hududiy xizmat"], visual: { type: "competition" } },
      { id: "traction", title: "Natijalar", headline: "Bozorga moslik isboti", paragraph: "Dastlabki testlar yuqori talab va hamkorlar qabulini ko'rsatmoqda.", bullets: ["100+ Faol hamkorlar", "Oylik o'sish", "90% Tasdiqlash darajasi"], visual: { type: "traction" } },
      { id: "ask", title: "Sarmoya maqsadi", headline: "O'sishning keyingi bosqichi uchun", paragraph: "Biz infratuzilmani yakunlash uchun $80k sarmoya qidiryapmiz.", bullets: ["40% Mahsulot", "30% Marketing", "30% Operatsiyalar"], visual: { type: "ask" } },
      { id: "roadmap", title: "Yo'l xaritasi", headline: "O'zbekistondan Markaziy Osiyoga", paragraph: "Yo'limiz aniq: avval O'zbekiston, so'ngra Markaziy Osiyo bozori.", bullets: ["UZ kengayish (2026)", "Markaziy Osiyo (2027)", "Global bozorlar"], visual: { type: "roadmap" } },
      { id: "team", title: "Jamoa", headline: "Mahalliy tajriba, jahon standartlari", paragraph: "Jamoamiz sohadagi chuqur bilim va tajribaga ega.", bullets: ["Sohadagi asoschilar", "Tech-first yondashuv", "Kuchli maslahatchilar"], visual: { type: "team" } },
      { id: "contact", title: "Aloqa", headline: "SafarTrip.uz-ni birga masshtablaymiz", paragraph: "Bizning qarashlarimizni muhokama qilishga tayyormisiz?", bullets: ["invest@safartrip.uz", "+998 90 ...", "Toshkent, O'zbekiston"], visual: { type: "contact" } }
    ]
  }
};
