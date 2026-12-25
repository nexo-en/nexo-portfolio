export type Locale = 'en' | 'ua';

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  summary: string;
  architectureNote: string;
  stack: string[];
  metrics: string;
  repoUrl: string;
  demoRoute?: 'pulsemetrics' | 'linearity' | 'nordcraft';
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
      eyebrow: 'FRONTEND ENGINEER · REACT · TYPESCRIPT · SCSS',
      titleLine1: 'Predictable code.',
      titleLine2: 'Sharp interfaces.',
      subtitle:
        'I engineer fast, maintainable React & TypeScript web applications — from SaaS dashboards and interactive tools to high-converting commercial sites with custom SCSS design systems.',
      primaryCta: 'Explore Interactive Demos',
      secondaryCta: 'Start a Project',
      stats: [
        { value: '100%', label: 'Strict TypeScript' },
        { value: '98+', label: 'Lighthouse Target' },
        { value: 'EN / UA', label: 'Communication' },
        { value: '24h', label: 'Iteration Speed' },
      ],
      cardRole: 'Independent Frontend Engineer',
      cardFocus: 'React · TypeScript · SCSS Modules · REST & SDKs',
    },
    projects: {
      eyebrow: 'SELECTED WORK',
      title: 'Production-grade builds you can test live',
      subtitle:
        'Each case includes a full interactive application built with strict TypeScript and scoped SCSS Modules, plus clean repository source on GitHub.',
      liveDemo: 'Launch Live Demo',
      sourceCode: 'GitHub Repo',
      architectureLabel: 'Architecture',
      items: [
        {
          id: 'pulsemetrics',
          title: 'PulseMetrics — SaaS Analytics & Billing',
          category: 'SaaS Dashboard',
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
          summary:
            'Minimalist engineering task board inspired by Linear with native HTML5 drag-and-drop across workflow columns, inline task creation, priority/tag filtering, live search, and persistent storage.',
          architectureNote:
            'Immutable board reducer pattern, reusable localStorage hook, keyboard-friendly focus flow, and scoped CSS Modules.',
          stack: ['React 19', 'TypeScript', 'SCSS Modules', 'Drag & Drop API'],
          metrics: 'Persistent client state · Fluid 60fps transitions',
          repoUrl: 'https://github.com/nexo-en/linearity-kanban',
          demoRoute: 'linearity',
        },
        {
          id: 'nordcraft',
          title: 'NordCraft — Studio & Project Estimator',
          category: 'Commercial Landing',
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
          title: 'SCSS Design Systems & Scoped Modules',
          description:
            'Centralized spacing, color, and typography tokens paired with SCSS Modules and responsive mixins so designs stay pixel-accurate without global style collisions.',
          tags: ['SCSS Tokens', 'CSS Modules', 'Mobile-First'],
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
      title: 'From brief to production in clear milestones',
      steps: [
        {
          num: '01',
          title: 'Scope & Architecture',
          description: 'Review mockups, requirements, and edge cases to agree on exact timeline and deliverables.',
        },
        {
          num: '02',
          title: 'Core UI & System Setup',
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
      title: 'Have a product, dashboard, or landing page in mind?',
      subtitle:
        'Send a brief description of your task, stack, or deadline — I respond quickly with a concrete plan and transparent estimate.',
      nameLabel: 'Your Name / Company',
      namePlaceholder: 'Alex / Studio Name',
      contactLabel: 'Telegram or Email',
      contactPlaceholder: '@username or you@domain.com',
      briefLabel: 'Project Details',
      briefPlaceholder: 'Tell me about the product, timeline, or design link...',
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
      eyebrow: 'FRONTEND ENGINEER · REACT · TYPESCRIPT · SCSS',
      titleLine1: 'Передбачуваний код.',
      titleLine2: 'Чіткі інтерфейси.',
      subtitle:
        'Розробляю швидкі та масштабовані вебзастосунки на React і TypeScript — від SaaS-дашбордів і вебсервісів до сучасних комерційних сайтів із модульною SCSS-архітектурою.',
      primaryCta: 'Відкрити живі демо',
      secondaryCta: 'Обговорити проєкт',
      stats: [
        { value: '100%', label: 'Строгий TypeScript' },
        { value: '98+', label: 'Ціль Lighthouse' },
        { value: 'EN / UA', label: 'Комунікація' },
        { value: '24 год', label: 'Швидкі ітерації' },
      ],
      cardRole: 'Незалежний Frontend-розробник',
      cardFocus: 'React · TypeScript · SCSS Modules · REST & SDK',
    },
    projects: {
      eyebrow: 'ВИБРАНІ РОБОТИ',
      title: 'Проєкти, які можна протестувати прямо зараз',
      subtitle:
        'Кожен кейс — це повноцінний інтерактивний застосунок на строгому TypeScript і SCSS Modules із чистим вихідним кодом на GitHub.',
      liveDemo: 'Запустити демо',
      sourceCode: 'Код на GitHub',
      architectureLabel: 'Архітектура',
      items: [
        {
          id: 'pulsemetrics',
          title: 'PulseMetrics — SaaS-аналітика та білінг',
          category: 'SaaS Дашборд',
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
          summary:
            'Мінімалістична дошка задач у стилі Linear із нативним drag-and-drop між колонками, швидким створенням карток, фільтрацією за пріоритетом і тегами, пошуком та збереженням стану.',
          architectureNote:
            'Імутабельне керування станом, кастомний хук localStorage, зручна навігація та ізольовані CSS Modules.',
          stack: ['React 19', 'TypeScript', 'SCSS Modules', 'Drag & Drop API'],
          metrics: 'Локальне збереження · Плавні 60fps переходи',
          repoUrl: 'https://github.com/nexo-en/linearity-kanban',
          demoRoute: 'linearity',
        },
        {
          id: 'nordcraft',
          title: 'NordCraft — Студія та калькулятор вартості',
          category: 'Комерційний лендінг',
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
          title: 'SCSS дизайн-система та CSS Modules',
          description:
            'Єдині токени кольорів, відступів і типографіки в поєднанні зі скоупованими SCSS Modules та адаптивними міксинами без конфліктів стилів.',
          tags: ['SCSS Tokens', 'CSS Modules', 'Mobile-First'],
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
      title: 'Від ТЗ до запуску без зайвої бюрократії',
      steps: [
        {
          num: '01',
          title: 'Аналіз і архітектура',
          description: 'Розбираємо макети, вимоги й нюанси, фіксуємо чіткі терміни та етапи здачі.',
        },
        {
          num: '02',
          title: 'Дизайн-система й основа',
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
      title: 'Потрібен сайт, вебзастосунок або дашборд?',
      subtitle:
        'Коротко опишіть задачу, стек або бажані терміни — відповім швидко з чітким планом реалізації та прозорою оцінкою.',
      nameLabel: 'Ім’я або компанія',
      namePlaceholder: 'Олександр / Назва студії',
      contactLabel: 'Telegram або Email',
      contactPlaceholder: '@username або you@domain.com',
      briefLabel: 'Деталі проєкту',
      briefPlaceholder: 'Розкажіть про завдання, терміни або посилання на макет...',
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
