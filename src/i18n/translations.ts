export type Locale = 'en' | 'ua';
export type ProjectFilter = 'all' | 'figma' | 'saas' | 'ecommerce';

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  filterGroup: Exclude<ProjectFilter, 'all'>;
  summary: string;
  architectureNote: string;
  stack: string[];
  metrics: string;
  repoUrl: string;
  demoRoute?: 'aether' | 'velour' | 'kinetix' | 'obsidian' | 'solace' | 'pulsemetrics' | 'linearity' | 'nordcraft';
  externalDemoUrl?: string;
}

export interface TranslationSchema {
  nav: {
    projects: string;
    engineering: string;
    process: string;
    contact: string;
    available: string;
  };
  hero: {
    eyebrow: string;
    titleLine1: string;
    titleLine2: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    stats: { value: string; label: string }[];
    cardRole: string;
    cardFocus: string;
  };
  projects: {
    eyebrow: string;
    title: string;
    subtitle: string;
    liveDemo: string;
    sourceCode: string;
    architectureLabel: string;
    filters: { id: ProjectFilter; label: string }[];
    items: ProjectItem[];
  };
  engineering: {
    eyebrow: string;
    title: string;
    subtitle: string;
    pillars: { code: string; title: string; description: string; tags: string[] }[];
  };
  process: {
    eyebrow: string;
    title: string;
    steps: { num: string; title: string; description: string }[];
  };
  contact: {
    eyebrow: string;
    title: string;
    subtitle: string;
    nameLabel: string;
    namePlaceholder: string;
    contactLabel: string;
    contactPlaceholder: string;
    briefLabel: string;
    briefPlaceholder: string;
    submit: string;
    sentTitle: string;
    sentDescription: string;
    sendAnother: string;
    directLabel: string;
    copied: string;
    copyGithub: string;
  };
  footer: {
    builtWith: string;
    rights: string;
  };
  demoBar: {
    back: string;
    viewRepo: string;
    interactiveMode: string;
  };
}

export const translations: Record<Locale, TranslationSchema> = {
  en: {
    nav: {
      projects: 'Projects',
      engineering: 'Architecture',
      process: 'Process',
      contact: 'Contact',
      available: 'Available for projects',
    },
    hero: {
      eyebrow: 'FRONTEND ENGINEER · FIGMA TO CODE · REACT · TYPESCRIPT',
      titleLine1: 'Predictable code.',
      titleLine2: 'Sharp interfaces.',
      subtitle:
        'I build pixel-accurate Figma-to-code sites, luxury e-commerce storefronts, and high-performance React & TypeScript SaaS applications using modular SCSS design systems.',
      primaryCta: 'Explore 8 Live Demos',
      secondaryCta: 'Start a Project',
      stats: [
        { value: '100%', label: 'Strict TypeScript' },
        { value: '98+', label: 'Lighthouse Target' },
        { value: 'EN / UA', label: 'Communication' },
        { value: '24h', label: 'Iteration Speed' },
      ],
      cardRole: 'Independent Frontend Engineer',
      cardFocus: 'Figma to Code · React · TypeScript · SCSS Modules',
    },
    projects: {
      eyebrow: 'SELECTED WORK',
      title: 'High-ticket builds you can test live',
      subtitle:
        'Every showcase is built with strict TypeScript and modular SCSS from scratch — click any card to inspect the interactive production build or open its repository.',
      liveDemo: 'Launch Live Demo',
      sourceCode: 'GitHub Repo',
      architectureLabel: 'Architecture',
      filters: [
        { id: 'all', label: 'All (9)' },
        { id: 'figma', label: 'Figma to Code' },
        { id: 'ecommerce', label: 'E-Commerce' },
        { id: 'saas', label: 'SaaS & Apps' },
      ],
      items: [
        {
          id: 'aether',
          title: 'Aether — Private Banking & Treasury Platform',
          category: 'Figma to Code · FinTech',
          filterGroup: 'figma',
          summary:
            'Enterprise corporate banking flagship site featuring an interactive metal card finish selector (Obsidian / Titanium / Carbon), multi-currency treasury yield simulator, and annual/monthly tier billing.',
          architectureNote:
            'Pixel-accurate responsive grid, zero external image bloat (pure CSS metallic shaders), and memoized multi-currency FX math.',
          stack: ['React 19', 'TypeScript', 'SCSS Modules', 'Figma to Code'],
          metrics: 'Enterprise FinTech UI · Real-time FX simulator',
          repoUrl: 'https://github.com/nexo-en/aether-fintech',
          demoRoute: 'aether',
        },
        {
          id: 'velour',
          title: 'Velour Atelier — Luxury Minimalist Storefront',
          category: 'Figma to Code · E-Commerce',
          filterGroup: 'ecommerce',
          summary:
            'Editorial luxury retail storefront with category filtering, per-item size/variant selectors, slide-out Shopping Bag drawer, live quantity updates, promo code engine (ATELIER10), and persistent cart state.',
          architectureNote:
            'Decoupled cart state persisted in localStorage, strict product/SKU typing, and mobile-first drawer accessibility.',
          stack: ['React 19', 'TypeScript', 'SCSS Modules', 'Cart Engine'],
          metrics: 'Persistent bag · Promo code & express checkout',
          repoUrl: 'https://github.com/nexo-en/velour-ecommerce',
          demoRoute: 'velour',
        },
        {
          id: 'kinetix',
          title: 'Kinetix — Enterprise AI Platform & API Showcase',
          category: 'Figma to Code · B2B SaaS',
          filterGroup: 'figma',
          summary:
            'High-conversion B2B AI SaaS landing page featuring a multi-language API code explorer (TypeScript / Python / cURL) with simulated live JSON schema test runs, usage ROI calculator, and FAQ accordion.',
          architectureNote:
            'Clean component boundaries, interactive developer-docs UI patterns, and crisp editorial typography scales.',
          stack: ['React 19', 'TypeScript', 'SCSS Modules', 'B2B SaaS'],
          metrics: 'Live API playground · Interactive volume pricing',
          repoUrl: 'https://github.com/nexo-en/kinetix-ai-saas',
          demoRoute: 'kinetix',
        },
        {
          id: 'obsidian',
          title: 'Obsidian DEX — Real-Time Crypto Orderbook Terminal',
          category: 'Web3 / FinTech Terminal',
          filterGroup: 'saas',
          summary:
            'Low-latency spot trading interface featuring live simulated price ticks across BTC/ETH/SOL, interactive depth orderbook (click price to autofill limit ticket), SVG sparkline feed, and instant order execution table.',
          architectureNote:
            'Isolated streaming tick state, zero-jank CSS depth bars, strict order math, and responsive 3-pane trading grid.',
          stack: ['React 19', 'TypeScript', 'SCSS Modules', 'Orderbook UI'],
          metrics: 'Live orderbook depth · Limit & Market execution',
          repoUrl: 'https://github.com/nexo-en/obsidian-crypto-terminal',
          demoRoute: 'obsidian',
        },
        {
          id: 'solace',
          title: 'Solace Sanctuary — Luxury Hospitality & Booking',
          category: 'Figma to Code · Hospitality',
          filterGroup: 'figma',
          summary:
            'Editorial boutique alpine resort website with interactive suite comparison, dynamic nights & guest capacity controls, curated wellness rituals selector, itemized resort pricing, and instant reservation hold.',
          architectureNote:
            'Pure reactive reservation calculator decoupled from presentation cards with crisp Figma editorial spacing.',
          stack: ['React 19', 'TypeScript', 'SCSS Modules', 'Booking Flow'],
          metrics: 'Dynamic stay pricing · Editorial luxury UX',
          repoUrl: 'https://github.com/nexo-en/solace-hotel-booking',
          demoRoute: 'solace',
        },
        {
          id: 'pulsemetrics',
          title: 'PulseMetrics — SaaS Analytics & Billing',
          category: 'SaaS Dashboard',
          filterGroup: 'saas',
          summary:
            'Real-time revenue monitoring dashboard featuring timeframe switching, custom responsive SVG charts with hover telemetry, searchable & sortable transaction ledger, and instant CSV export.',
          architectureNote:
            'Memoized derived selectors, strict domain types, zero charting bloat (custom SVG engine), and modular SCSS tokens.',
          stack: ['React 19', 'TypeScript', 'SCSS Modules', 'Custom SVG'],
          metrics: 'Zero third-party chart overhead · Instant filtering',
          repoUrl: 'https://github.com/nexo-en/pulsemetrics-dashboard',
          demoRoute: 'pulsemetrics',
        },
        {
          id: 'linearity',
          title: 'Linearity — Sprint & Kanban Workspace',
          category: 'Productivity Web App',
          filterGroup: 'saas',
          summary:
            'Minimalist engineering task board inspired by Linear with native HTML5 drag-and-drop across workflow columns, inline task creation, priority/tag filtering, live search, and persistent storage.',
          architectureNote:
            'Immutable board updates, reusable localStorage hook, mobile fallback controls, and scoped CSS Modules.',
          stack: ['React 19', 'TypeScript', 'SCSS Modules', 'Drag & Drop API'],
          metrics: 'Persistent client state · Fluid 60fps transitions',
          repoUrl: 'https://github.com/nexo-en/linearity-kanban',
          demoRoute: 'linearity',
        },
        {
          id: 'nordcraft',
          title: 'NordCraft — Studio & Project Estimator',
          category: 'Figma to Code · Architecture',
          filterGroup: 'figma',
          summary:
            'Architectural & construction studio experience featuring an interactive cost and timeline estimator with area sliders, finish tiers, engineering add-ons, and real-time quote breakdown.',
          architectureNote:
            'Declarative pricing engine decoupled from UI components, responsive editorial grid, and conversion-focused lead capture.',
          stack: ['React 19', 'TypeScript', 'SCSS Modules', 'Pricing Engine'],
          metrics: 'Real-time quote calculation · Mobile-first UX',
          repoUrl: 'https://github.com/nexo-en/nordcraft-studio',
          demoRoute: 'nordcraft',
        },
        {
          id: 'live-showcase',
          title: 'Commercial Interactive Web Experience',
          category: 'Deployed Production Site',
          filterGroup: 'figma',
          summary:
            'Live deployed modern web showcase demonstrating responsive layout engineering, smooth visual transitions, and clean production bundling on Netlify CDN.',
          architectureNote:
            'Optimized static delivery, responsive breakpoints across mobile/tablet/desktop, and clean visual hierarchy.',
          stack: ['React', 'JavaScript', 'CSS3', 'Netlify CDN'],
          metrics: 'Live production deployment',
          repoUrl: 'https://github.com/nexo-en',
          externalDemoUrl: 'https://profound-praline-ffb91f.netlify.app',
        },
      ],
    },
    engineering: {
      eyebrow: 'ENGINEERING STANDARDS',
      title: 'How the code is structured under the hood',
      subtitle:
        'Clean interfaces are only half the story. Projects are built to stay readable, fast, and easy for any team to extend after handoff.',
      pillars: [
        {
          code: '01',
          title: 'Strict TypeScript & Modular Boundaries',
          description:
            'Explicit domain interfaces, clean separation between UI components, hooks, and API/data layers — eliminating runtime surprises and spaghetti code.',
          tags: ['TypeScript strict', 'Custom Hooks', 'Feature Folders'],
        },
        {
          code: '02',
          title: 'Pixel-Perfect Figma to SCSS Systems',
          description:
            'Centralized spacing, color, and typography tokens paired with SCSS Modules and responsive mixins so Figma designs translate accurately without style leaks.',
          tags: ['Figma to Code', 'SCSS Tokens', 'Mobile-First'],
        },
        {
          code: '03',
          title: 'Performance, Tracking & Production Readiness',
          description:
            'Optimized assets, code splitting, smooth 60fps interactions, plus clean setup of REST APIs, third-party JS SDKs, GTM/GA4, Meta Pixel, and UTM/click-ID tracking.',
          tags: ['Core Web Vitals', 'REST / SDKs', 'GTM / GA4'],
        },
        {
          code: '04',
          title: 'Reliable Delivery & Git Workflow',
          description:
            'Dedicated feature branches, clean commits, Vercel/Netlify preview links for live mobile testing, and daily async updates without ghosting.',
          tags: ['GitHub Flow', 'Vercel / Netlify', 'Daily Updates'],
        },
      ],
    },
    process: {
      eyebrow: 'WORKFLOW',
      title: 'From Figma & brief to production in clear milestones',
      steps: [
        {
          num: '01',
          title: 'Scope & Architecture',
          description: 'Review Figma mockups, requirements, and edge cases to agree on exact timeline and deliverables.',
        },
        {
          num: '02',
          title: 'Design Tokens & Core Layout',
          description: 'Establish SCSS design tokens, strict TypeScript types, and responsive layout foundation.',
        },
        {
          num: '03',
          title: 'Logic, APIs & Polish',
          description: 'Wire interactive flows, REST APIs, analytics/tracking, micro-interactions, and mobile QA.',
        },
        {
          num: '04',
          title: 'Preview & Handoff',
          description: 'Ship a live preview URL on Vercel/Netlify for review, apply final tweaks, and deploy to production.',
        },
      ],
    },
    contact: {
      eyebrow: 'CONTACT',
      title: 'Have a Figma design, SaaS product, or landing page?',
      subtitle:
        'Send a brief description of your task, stack, or deadline — I respond quickly with a concrete plan and transparent estimate.',
      nameLabel: 'Your Name / Company',
      namePlaceholder: 'Alex / Studio Name',
      contactLabel: 'Telegram or Email',
      contactPlaceholder: '@username or you@domain.com',
      briefLabel: 'Project Details',
      briefPlaceholder: 'Tell me about the product, timeline, or Figma link...',
      submit: 'Send Inquiry',
      sentTitle: 'Brief recorded',
      sentDescription:
        'Thanks for reaching out! Your message has been captured locally in this demo form — for fastest reply, reach out directly via GitHub or your preferred messenger.',
      sendAnother: 'Send another message',
      directLabel: 'Direct channels',
      copied: 'Copied!',
      copyGithub: 'Copy GitHub URL',
    },
    footer: {
      builtWith: 'Engineered with React, TypeScript & SCSS Modules',
      rights: '© Nexo (nexo-en)',
    },
    demoBar: {
      back: 'Back to Portfolio',
      viewRepo: 'View Standalone Repo',
      interactiveMode: 'Interactive Live Demo',
    },
  },
  ua: {
    nav: {
      projects: 'Проєкти',
      engineering: 'Архітектура',
      process: 'Процес',
      contact: 'Контакти',
      available: 'Відкрито до проєктів',
    },
    hero: {
      eyebrow: 'FRONTEND ENGINEER · VERSTKA Z FIGMA · REACT · TYPESCRIPT',
      titleLine1: 'Передбачуваний код.',
      titleLine2: 'Чіткі інтерфейси.',
      subtitle:
        'Виконую pixel-perfect верстку з Figma, створюю преміальні інтернет-магазини, SaaS-платформи й дашборди на React, TypeScript та модульному SCSS.',
      primaryCta: 'Відкрити 8 живих демо',
      secondaryCta: 'Обговорити проєкт',
      stats: [
        { value: '100%', label: 'Строгий TypeScript' },
        { value: '98+', label: 'Ціль Lighthouse' },
        { value: 'EN / UA', label: 'Комунікація' },
        { value: '24 год', label: 'Швидкі ітерації' },
      ],
      cardRole: 'Незалежний Frontend-розробник',
      cardFocus: 'Figma to Code · React · TypeScript · SCSS Modules',
    },
    projects: {
      eyebrow: 'ВИБРАНІ РОБОТИ',
      title: 'Проєкти рівня продакшн, які можна протестувати вживу',
      subtitle:
        'Кожен кейс розроблений на строгому TypeScript і SCSS Modules з нуля — відкрийте інтерактивне демо прямо в браузері або перегляньте код на GitHub.',
      liveDemo: 'Запустити демо',
      sourceCode: 'Код на GitHub',
      architectureLabel: 'Архітектура',
      filters: [
        { id: 'all', label: 'Усі (9)' },
        { id: 'figma', label: 'Верстка з Figma' },
        { id: 'ecommerce', label: 'E-Commerce' },
        { id: 'saas', label: 'SaaS і Застосунки' },
      ],
      items: [
        {
          id: 'aether',
          title: 'Aether — Корпоративний фінтех та Private Banking',
          category: 'Верстка з Figma · FinTech',
          filterGroup: 'figma',
          summary:
            'Флагманський сайт корпоративного банкінгу з інтерактивним вибором покриття металевої картки (Obsidian / Titanium / Carbon), мультивалютним калькулятором дохідності та перемикачем тарифів.',
          architectureNote:
            'Точна адаптивна сітка за Figma, металеві градієнти на чистому CSS без важкої графіки та мемоїзована валютна логіка.',
          stack: ['React 19', 'TypeScript', 'SCSS Modules', 'Figma to Code'],
          metrics: 'Enterprise FinTech UI · Живий FX-симулятор',
          repoUrl: 'https://github.com/nexo-en/aether-fintech',
          demoRoute: 'aether',
        },
        {
          id: 'velour',
          title: 'Velour Atelier — Люксовий мінімалістичний E-Commerce',
          category: 'Верстка з Figma · E-Commerce',
          filterGroup: 'ecommerce',
          summary:
            'Редакційний інтернет-магазин із фільтрацією колекцій, вибором розмірів і варіантів на картці, висувним кошиком, керуванням кількістю, промокодом (ATELIER10) та збереженням у localStorage.',
          architectureNote:
            'Ізольований стан кошика в localStorage, строга типізація SKU/варіантів та мобільний drawer-інтерфейс.',
          stack: ['React 19', 'TypeScript', 'SCSS Modules', 'Cart Engine'],
          metrics: 'Збереження кошика · Промокоди та чекаут',
          repoUrl: 'https://github.com/nexo-en/velour-ecommerce',
          demoRoute: 'velour',
        },
        {
          id: 'kinetix',
          title: 'Kinetix — B2B AI SaaS-платформа та інспектор API',
          category: 'Верстка з Figma · B2B SaaS',
          filterGroup: 'figma',
          summary:
            'Комерційний B2B SaaS-лендінг із перемикачем прикладів API (TypeScript / Python / cURL) і симуляцією живої JSON-відповіді, калькулятором обсягу запитів і FAQ-акордеоном.',
          architectureNote:
            'Чиста модульна архітектура, патерни developer-документації та сучасна типографічна шкала.',
          stack: ['React 19', 'TypeScript', 'SCSS Modules', 'B2B SaaS'],
          metrics: 'Інтерактивний API-блок · Калькулятор тарифів',
          repoUrl: 'https://github.com/nexo-en/kinetix-ai-saas',
          demoRoute: 'kinetix',
        },
        {
          id: 'obsidian',
          title: 'Obsidian DEX — Крипто-термінал і стакан ордерів',
          category: 'Web3 / FinTech Термінал',
          filterGroup: 'saas',
          summary:
            'Торговий інтерфейс із живим оновленням цін BTC/ETH/SOL, інтерактивним стаканом глибини ринку (клік по ціні підставляє її в ордер), SVG-графіком та миттєвим виконанням Limit/Market ордерів.',
          architectureNote:
            'Ізольований потік оновлень ціни, плавні CSS-шкали глибини, строга математика ордерів та адаптивна 3-колонкова сітка.',
          stack: ['React 19', 'TypeScript', 'SCSS Modules', 'Orderbook UI'],
          metrics: 'Живий стакан · Limit і Market ордери',
          repoUrl: 'https://github.com/nexo-en/obsidian-crypto-terminal',
          demoRoute: 'obsidian',
        },
        {
          id: 'solace',
          title: 'Solace Sanctuary — Люксовий бутік-готель і бронювання',
          category: 'Верстка з Figma · Hospitality',
          filterGroup: 'figma',
          summary:
            'Преміальний сайт альпійського курорту з інтерактивним вибором люксів, контролем кількості ночей і гостей, додатковими wellness-ритуалами та живим деталізованим розрахунком бронювання.',
          architectureNote:
            'Реактивний калькулятор проживання відокремлений від UI-карток, редакційна сітка за стандартами Figma.',
          stack: ['React 19', 'TypeScript', 'SCSS Modules', 'Booking Flow'],
          metrics: 'Динамічний розрахунок · Люксовий UX',
          repoUrl: 'https://github.com/nexo-en/solace-hotel-booking',
          demoRoute: 'solace',
        },
        {
          id: 'pulsemetrics',
          title: 'PulseMetrics — SaaS-аналітика та білінг',
          category: 'SaaS Дашборд',
          filterGroup: 'saas',
          summary:
            'Панель моніторингу виручки з перемиканням періодів, адаптивними SVG-графіками з інтерактивними підказками, пошуком і сортуванням транзакцій та миттєвим експортом у CSV.',
          architectureNote:
            'Мемоїзовані селектори, строга типізація домену, легкий власний SVG-рушій без важких бібліотек і SCSS-токени.',
          stack: ['React 19', 'TypeScript', 'SCSS Modules', 'Custom SVG'],
          metrics: 'Без зайвого навантаження · Миттєва фільтрація',
          repoUrl: 'https://github.com/nexo-en/pulsemetrics-dashboard',
          demoRoute: 'pulsemetrics',
        },
        {
          id: 'linearity',
          title: 'Linearity — Kanban-дошка для спринтів',
          category: 'Вебзастосунок',
          filterGroup: 'saas',
          summary:
            'Мінімалістична дошка задач у стилі Linear із нативним drag-and-drop між колонками, швидким створенням карток, фільтрацією за пріоритетом і тегами, пошуком та збереженням стану.',
          architectureNote:
            'Імутабельне керування станом, кастомний хук localStorage, зручна мобільна навігація та ізольовані CSS Modules.',
          stack: ['React 19', 'TypeScript', 'SCSS Modules', 'Drag & Drop API'],
          metrics: 'Локальне збереження · Плавні 60fps переходи',
          repoUrl: 'https://github.com/nexo-en/linearity-kanban',
          demoRoute: 'linearity',
        },
        {
          id: 'nordcraft',
          title: 'NordCraft — Студія та калькулятор вартості',
          category: 'Верстка з Figma · Архітектура',
          filterGroup: 'figma',
          summary:
            'Сайт архітектурно-будівельної студії з інтерактивним калькулятором бюджету й термінів: вибір типу об’єкта, слайдер площі, рівень оздоблення, додаткові опції та деталізований розрахунок.',
          architectureNote:
            'Декларативний рушій розрахунку відокремлений від UI, адаптивна сітка та форма заявки з валідацією.',
          stack: ['React 19', 'TypeScript', 'SCSS Modules', 'Pricing Engine'],
          metrics: 'Розрахунок у реальному часі · Mobile-first UX',
          repoUrl: 'https://github.com/nexo-en/nordcraft-studio',
          demoRoute: 'nordcraft',
        },
        {
          id: 'live-showcase',
          title: 'Комерційний інтерактивний вебпроєкт',
          category: 'Опублікований сайт',
          filterGroup: 'figma',
          summary:
            'Живий опублікований проєкт, що демонструє сучасну адаптивну верстку, плавні візуальні переходи та чисту продакшн-збірку на Netlify CDN.',
          architectureNote:
            'Оптимізована доставка статики, коректна адаптація під смартфони/планшети/десктоп і чиста візуальна ієрархія.',
          stack: ['React', 'JavaScript', 'CSS3', 'Netlify CDN'],
          metrics: 'Працює на продакшн-хостингу',
          repoUrl: 'https://github.com/nexo-en',
          externalDemoUrl: 'https://profound-praline-ffb91f.netlify.app',
        },
      ],
    },
    engineering: {
      eyebrow: 'ІНЖЕНЕРНИЙ ПІДХІД',
      title: 'Як побудований код під капотом',
      subtitle:
        'Гарний візуал — це лише половина справи. Проєкти створюються так, щоб код залишався зрозумілим, швидким і зручним для подальшого розвитку.',
      pillars: [
        {
          code: '01',
          title: 'Строгий TypeScript і модульна структура',
          description:
            'Чіткі інтерфейси даних, відокремлення UI-компонентів від хуків і бізнес-логіки — без хаосу та прихованих помилок у рантаймі.',
          tags: ['TypeScript strict', 'Custom Hooks', 'Clean Architecture'],
        },
        {
          code: '02',
          title: 'Pixel-Perfect верстка з Figma на SCSS',
          description:
            'Єдині токени кольорів, відступів і типографіки в поєднанні зі скоупованими SCSS Modules та адаптивними міксинами без конфліктів стилів.',
          tags: ['Figma to Code', 'SCSS Tokens', 'Mobile-First'],
        },
        {
          code: '03',
          title: 'Швидкодія, трекінг і продакшн-готовність',
          description:
            'Оптимізація ресурсів, плавні інтерфейси, підключення REST API та сторонніх JS SDK, налаштування GTM/GA4, Meta Pixel і передача UTM/GCLID/FBCLID.',
          tags: ['Core Web Vitals', 'REST / SDK', 'GTM / GA4'],
        },
        {
          code: '04',
          title: 'Прозорий процес і Git-культура',
          description:
            'Окремі тестові гілки, чисті коміти, живі прев’ю-посилання на Vercel/Netlify для перевірки на смартфоні та щоденний зв’язок.',
          tags: ['GitHub Flow', 'Vercel / Netlify', 'Щоденний зв’язок'],
        },
      ],
    },
    process: {
      eyebrow: 'ЕТАПИ РОБОТИ',
      title: 'Від Figma-макета до релізу без зайвої бюрократії',
      steps: [
        {
          num: '01',
          title: 'Аналіз і архітектура',
          description: 'Розбираємо макети Figma, вимоги й нюанси, фіксуємо чіткі терміни та етапи здачі.',
        },
        {
          num: '02',
          title: 'Токени й основа інтерфейсу',
          description: 'Закладаємо SCSS-токени, типізацію TypeScript і базову адаптивну сітку.',
        },
        {
          num: '03',
          title: 'Логіка, API та полірування',
          description: 'Реалізуємо інтерактивність, інтеграції API/аналітики, анімації та мобільне тестування.',
        },
        {
          num: '04',
          title: 'Прев’ю та реліз',
          description: 'Публікуємо тестове посилання на Vercel/Netlify, вносимо фінальні правки та деплоїмо на прод.',
        },
      ],
    },
    contact: {
      eyebrow: 'ЗВ’ЯЗОК',
      title: 'Маєте макет у Figma, SaaS-продукт чи магазин?',
      subtitle:
        'Коротко опишіть задачу, стек або бажані терміни — відповім швидко з чітким планом реалізації та прозорою оцінкою.',
      nameLabel: 'Ім’я або компанія',
      namePlaceholder: 'Олександр / Назва студії',
      contactLabel: 'Telegram або Email',
      contactPlaceholder: '@username або you@domain.com',
      briefLabel: 'Деталі проєкту',
      briefPlaceholder: 'Розкажіть про завдання, терміни або посилання на Figma...',
      submit: 'Надіслати запит',
      sentTitle: 'Запит збережено',
      sentDescription:
        'Дякую за звернення! Форма працює в демо-режимі без бекенду — для найшвидшої відповіді напишіть напряму через GitHub або в месенджер.',
      sendAnother: 'Надіслати ще одне повідомлення',
      directLabel: 'Прямі контакти',
      copied: 'Скопійовано!',
      copyGithub: 'Скопіювати GitHub',
    },
    footer: {
      builtWith: 'Створено на React, TypeScript та SCSS Modules',
      rights: '© Nexo (nexo-en)',
    },
    demoBar: {
      back: 'Назад до портфоліо',
      viewRepo: 'Окремий репозиторій',
      interactiveMode: 'Інтерактивне живе демо',
    },
  },
};
