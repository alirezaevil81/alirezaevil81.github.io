(function () {
  'use strict';

  var ASSET_BASE = '';

  var escapeHtml = function (value) {
    if (value === null || value === undefined) return '';
    return String(value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  };

  var resolveInitialLang = function () {
    try {
      var params = new URLSearchParams(window.location.search);
      var queryLang = params.get('lang');
      if (queryLang === 'fa' || queryLang === 'en') return queryLang;
    } catch (e) {}

    try {
      var saved = localStorage.getItem('app_lang');
      if (saved === 'fa' || saved === 'en') return saved;
    } catch (e) {}

    try {
      var browserLangs = (navigator.languages && navigator.languages.length > 0)
        ? navigator.languages
        : [navigator.language || navigator.userLanguage || 'en'];
      for (var i = 0; i < browserLangs.length; i++) {
        if (typeof browserLangs[i] === 'string' && browserLangs[i].toLowerCase().indexOf('fa') === 0) {
          return 'fa';
        }
      }
    } catch (e) {}

    return 'en';
  };

  var resolveInitialTheme = function () {
    try {
      var t = localStorage.getItem('theme');
      if (t === 'light' || t === 'dark' || t === 'system') return t;
    } catch (e) {}
    return 'system';
  };

  var TRANSLATIONS = {
    fa: {
      nav: {
        home: 'خانه',
        about: 'درباره من',
        skills: 'مهارت‌ها',
        resume: 'سوابق',
        portfolio: 'نمونه‌کارها',
        faq: 'سوالات',
        hireCta: 'تلگرام · همکاری',
        role: 'طراح سایت، متخصص وردپرس و برنامه‌نویس بک‌اند',
        github: 'گیت‌هاب',
        email: 'ارسال ایمیل',
        website: 'وب‌سایت',
        quickNav: 'دسترسی سریع'
      },
      hero: {
        kicker: 'نوشهر، مازندران · طراحی سایت، وردپرس و مهندسی بک‌اند',
        badgeAvailable: 'آماده همکاری در پروژه‌های جدید',
        badgeBusy: 'مشغول در پروژه‌های فعال',
        prefix: 'من',
        suffix: 'هستم',
        name: 'علیرضا هرجی',
        subtitle: 'طراحی سایت اختصاصی، ساخت فروشگاه‌های اینترنتی پرسرعت با وردپرس و ووکامرس، و مهندسی بک‌اند و REST API با PHP، لاراول و پایتون.',
        ctaPortfolio: 'مشاهده نمونه‌کارها',
        ctaTelegram: 'همکاری در تلگرام',
        ctaContact: 'تماس و همکاری',
        highlightsTitle: 'خدمات و محورهای تخصصی',
        telegramCta: 'سفارش طراحی سایت و مشاوره در تلگرام (@alirezaharaji)',
        contribLabel: 'روند فعالیت و کامیت‌های گیت‌هاب',
        lessLabel: 'کمتر',
        moreLabel: 'بیشتر',
        scroll: 'اسکرول'
      },
      about: {
        badge: 'بیوگرافی و هویت حرفه‌ای',
        title: 'درباره علیرضا هرجی',
        subtitle: 'طراح سایت، متخصص وردپرس و فروشگاه اینترنتی متعهد به ساخت وب‌سایت‌های سریع، سئو محور و مقیاس‌پذیر.',
        bio: 'علیرضا هرجی طراح وب‌سایت، متخصص وردپرس و ووکامرس و توسعه‌دهنده PHP و Python است که بر طراحی فروشگاه‌های اینترنتی پرسرعت، توسعه افزونه‌های اختصاصی وردپرس، سئو فنی (Technical SEO & GEO) و ساخت REST APIهای پایدار تمرکز دارد.',
        headline: 'طراح سایت · متخصص وردپرس و فروشگاه اینترنتی · برنامه‌نویس بک‌اند',
        available: 'آماده همکاری',
        busy: 'مشغول در پروژه',
        emailMe: 'ارسال ایمیل',
        backgroundTitle: 'پیشینه و خدمات تخصصی طراحی سایت',
        location: 'محل سکونت',
        locationVal: 'ایران، مازندران، نوشهر',
        seniority: 'سطح تخصص',
        seniorityVal: 'طراح سایت و توسعه‌دهنده بک‌اند',
        ageExp: 'سن و سابقه',
        ageExpVal: 'ساله · بیش از ۵ سال تجربه',
        website: 'وب‌سایت',
        email: 'ایمیل',
        workStatus: 'وضعیت کاری',
        workStatusAvailable: 'آماده پذیرش پروژه و همکاری',
        workStatusBusy: 'مشغول در پروژه فعلی',
        followers: 'دنبال‌کنندگان',
        publicRepos: 'مخازن عمومی'
      },
      skills: {
        badge: 'توانمندی‌ها و استک فنی',
        title: 'تسلط و مهارت‌های فنی',
        subtitle: 'نگاهی جامع به فناوری‌های طراحی سایت، وردپرس و ووکامرس، زبان‌های برنامه‌نویسی بک‌اند و استانداردهای سئو فنی و جئو.',
        expert: 'تسلط عالی',
        advanced: 'تسلط پیشرفته',
        proficient: 'ماهر',
        standard: 'استاندارد'
      },
      resume: {
        badge: 'کارنامه حرفه‌ای',
        title: 'سوابق و تجربیات کاری',
        subtitle: 'مروری بر سوابق طراحی سایت، توسعه فروشگاه‌های اینترنتی و مهندسی بک‌اند علیرضا هرجی.',
        stat1: 'سال سابقه کار',
        summaryTitle: 'خلاصه حرفه‌ای',
        summaryText: 'توسعه‌دهنده پویای بک‌اند مسلط بر پایتون و PHP با سابقه مشخص در توسعه وب‌سرویس‌های کارآمد، اصلاح و بازسازی ساختار کدهای قدیمی و راهنمایی تیم‌ها در رعایت بهترین الگوهای کدنویسی. متخصص در مدیریت دیتابیس، ساخت APIهای مقیاس‌پذیر و بهینه‌سازی پیوسته عملکرد سرور.',
        badge1: 'معماری بک‌اند',
        badge2: 'مهندسی API',
        badge3: 'راهبری تیم',
        badge4: 'مدیریت پایگاه‌داده',
        educationTitle: 'تحصیلات و آموزش',
        experienceTitle: 'سوابق شغلی',
        skillsLabel: 'مهارت‌ها:'
      },
      portfolio: {
        badge: 'پروژه‌ها و نمونه‌کارها',
        title: 'نمونه‌کارها و پروژه‌ها',
        subtitle: 'ویترینی از وب‌سایت‌ها، فروشگاه‌های اینترنتی وردپرس و پروژه‌های زنده علیرضا هرجی با معماری تمیز و سرعت بالا.',
        all: 'همه پروژه‌ها',
        liveWebsite: 'وب‌سایت زنده',
        liveModeLabel: 'پیش‌نمایش زنده',
        snapshotModeLabel: 'تصویر',
        loadingLiveSite: 'در حال بارگذاری سایت زنده...',
        loadingLiveShort: 'اتصال زنده...',
        explore: 'جزئیات',
        emptyState: 'هیچ پروژه‌ای در این دسته‌بندی یافت نشد.',
        showAll: 'نمایش همه پروژه‌ها',
        preview: 'پیش‌نمایش',
        openNewTab: 'باز کردن در تب جدید',
        copyLink: 'کپی لینک',
        copied: 'کپی شد!',
        snapshotView: 'نمای تصویری سریع',
        liveFrameView: 'پیش‌نمایش زنده تعاملی',
        iframeNotice: 'برخی وب‌سایت‌ها به دلیل سیاست‌های امنیتی مرورگر (X-Frame-Options) اجازه نمایش درون فریم را نمی‌دهند؛ در این حالت می‌توانید از تب جدید استفاده کنید.',
        openRepo: 'مشاهده سورس گیت‌هاب'
      },
      faq: {
        badge: 'پرسش‌های متداول سئو و خدمات',
        title: 'سوالات رایج درباره طراحی سایت، وردپرس و همکاری',
        subtitle: 'پاسخ‌های شفاف درباره خدمات طراحی سایت، فروشگاه اینترنتی با ووکامرس، بهینه‌سازی سئو و نحوه همکاری با علیرضا هرجی.'
      },
      footer: {
        badge: 'آماده برای پروژه‌های طراحی سایت و توسعه وب',
        ctaTitle: 'قصد راه‌اندازی سایت، فروشگاه اینترنتی یا پروژه نرم‌افزاری دارید؟',
        ctaSub: 'برای طراحی سایت اختصاصی، توسعه فروشگاه وردپرس و ووکامرس یا مهندسی بک‌اند و سئو فنی در تلگرام پیام دهید.',
        getInTouch: 'گفتگو در تلگرام',
        emailBtn: 'ارسال ایمیل',
        githubProfile: 'پروفایل گیت‌هاب',
        bio: 'طراح وب‌سایت، متخصص وردپرس و فروشگاه‌های اینترنتی و توسعه‌دهنده سیستم‌های مقیاس‌پذیر PHP و Python با تمرکز بر سرعت و سئو.',
        navTitle: 'دسترسی سریع',
        techTitle: 'استک فنی محوری',
        rights: 'تمامی حقوق محفوظ است.',
        craftedBy: 'طراحی و توسعه اختصاصی توسط علیرضا هرجی'
      }
    },
    en: {
      nav: {
        home: 'Home',
        about: 'About',
        skills: 'Skills',
        resume: 'Experience',
        portfolio: 'Projects',
        faq: 'FAQ',
        hireCta: 'Hire via Telegram',
        role: 'Web Designer, WordPress & Backend Developer',
        github: 'GitHub',
        email: 'Email',
        website: 'Website',
        quickNav: 'Quick Navigation'
      },
      hero: {
        kicker: 'Nowshahr, Iran · Web Design, WordPress & Backend Engineering',
        badgeAvailable: 'Available for New Projects',
        badgeBusy: 'Currently Engaged',
        prefix: "I'm a",
        suffix: '',
        name: 'Alireza Haraji',
        subtitle: 'Crafting custom websites, high-converting WordPress & WooCommerce e-commerce stores, and resilient PHP, Laravel & Python backend APIs.',
        ctaPortfolio: 'Explore Work',
        ctaTelegram: 'Chat on Telegram',
        ctaContact: 'Get in Touch',
        highlightsTitle: 'Core Web & Engineering Pillars',
        telegramCta: 'Message Directly on Telegram (@alirezaharaji)',
        contribLabel: 'Continuous GitHub Activity',
        lessLabel: 'Less',
        moreLabel: 'More',
        scroll: 'Scroll'
      },
      about: {
        badge: 'Biography & Persona',
        title: 'About Alireza Haraji',
        subtitle: 'Web Designer, WordPress & E-Commerce Specialist dedicated to fast, SEO-driven websites and maintainable backend architecture.',
        bio: 'Alireza Haraji is a Web Designer, WordPress & WooCommerce E-Commerce Specialist, and PHP & Python Developer focused on high-speed online stores, custom WordPress plugins, Technical SEO/GEO, and scalable REST APIs.',
        headline: 'Web Designer · WordPress & E-Commerce Specialist · Backend Developer',
        available: 'Available for Hire',
        busy: 'Currently Engaged',
        emailMe: 'Email Me',
        backgroundTitle: 'Background & Web Design Expertise',
        location: 'Location',
        locationVal: 'Nowshahr, Mazandaran, Iran',
        seniority: 'Specialization',
        seniorityVal: 'Web Design, WordPress & Backend',
        ageExp: 'Age & Experience',
        ageExpVal: 'Yrs Old · 5+ Yrs Exp',
        website: 'Website',
        email: 'Email',
        workStatus: 'Work Status',
        workStatusAvailable: 'Available for Projects / Remote',
        workStatusBusy: 'Currently Engaged',
        followers: 'Followers',
        publicRepos: 'Public Repos'
      },
      skills: {
        badge: 'Capabilities & Tech Stack',
        title: 'Technical Proficiency',
        subtitle: 'A comprehensive overview of core web design technologies, WordPress & WooCommerce tooling, backend languages, and Technical SEO/GEO.',
        expert: 'Expert Proficiency',
        advanced: 'Advanced Proficiency',
        proficient: 'Proficient',
        standard: 'Standard'
      },
      resume: {
        badge: 'Curriculum Vitae',
        title: 'My Resume & Experience',
        subtitle: 'A comprehensive overview of my technical journey, professional development experience, and academic background.',
        stat1: 'Years Experience',
        summaryTitle: 'Professional Summary',
        summaryText: 'Dynamic Python and PHP backend developer with a solid track record in building efficient web services, refactoring architectures, and mentoring teams in coding best practices. Expert in database management, scalable API development, and continuous performance optimization.',
        badge1: 'Backend Architecture',
        badge2: 'API Engineering',
        badge3: 'Team Mentorship',
        badge4: 'Database Management',
        educationTitle: 'Education & Training',
        experienceTitle: 'Work Experience',
        skillsLabel: 'Skills:'
      },
      portfolio: {
        badge: 'Selected Works',
        title: 'Featured Works',
        subtitle: 'A curated showcase of production web platforms and open-source tools combining clean engineering with modern speed.',
        all: 'All Projects',
        liveWebsite: 'Live Site',
        liveModeLabel: 'Live Site',
        snapshotModeLabel: 'Snapshot',
        loadingLiveSite: 'Loading live website...',
        loadingLiveShort: 'Live preview...',
        explore: 'Inspect',
        emptyState: 'No projects found in this category.',
        showAll: 'Show All Projects',
        preview: 'Preview',
        openNewTab: 'Open Live in New Tab',
        copyLink: 'Copy Link',
        copied: 'Copied!',
        snapshotView: 'Fast Snapshot',
        liveFrameView: 'Interactive Live Frame',
        iframeNotice: 'Some sites restrict iframe embedding via X-Frame-Options security headers. Use "Open Live in New Tab" for full access.',
        openRepo: 'View Source on GitHub'
      },
      faq: {
        badge: 'Frequently Asked Questions',
        title: 'Web Design, WordPress & Collaboration FAQ',
        subtitle: 'Concise answers about Alireza Haraji’s website design services, WooCommerce stores, technical SEO/GEO, and project workflow.'
      },
      footer: {
        badge: 'Ready for Web Design & Store Projects',
        ctaTitle: 'Planning a website, online store, or backend platform?',
        ctaSub: "Let's collaborate on custom web design, WordPress & WooCommerce e-commerce stores, speed tuning, and resilient APIs.",
        getInTouch: 'Chat on Telegram',
        emailBtn: 'Send Email',
        githubProfile: 'GitHub Profile',
        bio: 'Crafting fast WordPress & WooCommerce e-commerce stores, custom web experiences, and scalable PHP & Python backend systems.',
        navTitle: 'Quick Navigation',
        techTitle: 'Core Tech Stack',
        rights: 'All rights reserved.',
        craftedBy: 'Crafted exclusively by Alireza Haraji'
      }
    }
  };

  var CORE_FOCUS_ITEMS = [
    {
      iconId: 'icon-globe',
      toneClass: 'tone-sky',
      title: { fa: 'طراحی سایت، وردپرس و فروشگاه اینترنتی', en: 'Web Design, WordPress & E-Commerce' },
      detail: 'Custom Stores · WooCommerce · Plugins'
    },
    {
      iconId: 'icon-server',
      toneClass: 'tone-blue',
      title: { fa: 'بک‌اند، REST API و معماری نرم‌افزار', en: 'Backend Engineering & REST APIs' },
      detail: 'PHP · Laravel · Python · FastAPI'
    },
    {
      iconId: 'icon-bolt',
      toneClass: 'tone-indigo',
      title: { fa: 'سرعت، دیتابیس، سئو فنی و جئو (GEO)', en: 'Speed, Databases, SEO & GEO' },
      detail: 'MySQL · Redis · Core Web Vitals · Schema'
    }
  ];

  var MARQUEE_DOMAINS = [
    'Custom Website Design',
    'WordPress & WooCommerce Stores',
    'PHP & Laravel Architecture',
    'Python & FastAPI Services',
    'MySQL & Redis Optimization',
    'Technical SEO, Schema & GEO'
  ];

  var SKILLS = [
    {
      name: 'PHP / Laravel',
      level: '85%',
      numericLevel: 85,
      scale: 0.85,
      iconId: 'icon-php',
      toneClass: 'tone-indigo',
      gradClass: 'grad-indigo',
      textClass: 'text-indigo',
      tagline: {
        fa: 'معماری بک‌اند، REST API و Eloquent ORM',
        en: 'Backend Architecture, REST APIs & Eloquent ORM'
      }
    },
    {
      name: 'Python / Django',
      level: '75%',
      numericLevel: 75,
      scale: 0.75,
      iconId: 'icon-python',
      toneClass: 'tone-blue',
      gradClass: 'grad-blue-amber',
      textClass: 'text-blue',
      tagline: {
        fa: 'الگوریتم‌ها، پردازش داده و سیستم‌های میان‌افزاری',
        en: 'Algorithms, Data Processing & Middleware Systems'
      }
    },
    {
      name: 'WordPress / CMS',
      level: '90%',
      numericLevel: 90,
      scale: 0.90,
      iconId: 'icon-wordpress',
      toneClass: 'tone-sky',
      gradClass: 'grad-sky-blue',
      textClass: 'text-sky',
      tagline: {
        fa: 'توسعه افزونه‌های اختصاصی، ووکامرس و هدلس',
        en: 'Custom Plugin Development, WooCommerce & Headless'
      }
    },
    {
      name: 'MySQL & Databases',
      level: '85%',
      numericLevel: 85,
      scale: 0.85,
      iconId: 'icon-database',
      toneClass: 'tone-emerald',
      gradClass: 'grad-emerald',
      textClass: 'text-emerald',
      tagline: {
        fa: 'طراحی اسکیما، بهینه‌سازی کوئری و یکپارچگی داده‌ها',
        en: 'Schema Design, Query Optimization & Data Integrity'
      }
    },
    {
      name: 'JavaScript & Web APIs',
      level: '70%',
      numericLevel: 70,
      scale: 0.70,
      iconId: 'icon-js',
      toneClass: 'tone-amber',
      gradClass: 'grad-amber',
      textClass: 'text-amber',
      tagline: {
        fa: 'اکمااسکریپت مدرن، معماری DOM و Web APIs',
        en: 'Modern ES6+, DOM Architecture & Web APIs'
      }
    },
    {
      name: 'HTML5 & Modern CSS',
      level: '95%',
      numericLevel: 95,
      scale: 0.95,
      iconId: 'icon-html5',
      toneClass: 'tone-orange',
      gradClass: 'grad-orange-rose',
      textClass: 'text-orange',
      tagline: {
        fa: 'ساختار معنایی، بهینه‌سازی Core Web Vitals و رابط واکنش‌گرا',
        en: 'Semantic Markup, Core Web Vitals & Responsive UI'
      }
    }
  ];

  var SKILL_CATEGORIES = [
    {
      title: { fa: 'بک‌اند و دیتابیس‌ها', en: 'Backend & Databases' },
      iconId: 'icon-server',
      toneClass: 'tone-blue',
      skills: ['MySQL', 'PostgreSQL', 'MongoDB', 'Redis', 'Node.js', 'RESTful APIs', 'Database Indexing']
    },
    {
      title: { fa: 'فریم‌ورک‌ها و CMS', en: 'Frameworks & CMS' },
      iconId: 'icon-layers',
      toneClass: 'tone-indigo',
      skills: ['Laravel', 'Django', 'FastAPI', 'Flask', 'WordPress', 'WooCommerce', 'Blade', 'Symfony']
    },
    {
      title: { fa: 'معماری و مهندسی نرم‌افزار', en: 'Core Architecture' },
      iconId: 'icon-cubes',
      toneClass: 'tone-emerald',
      skills: ['OOP', 'Design Patterns', 'Socket Programming', 'Multithreading', 'Microservices', 'API Security']
    },
    {
      title: { fa: 'دوآپس، سئو و ابزارها', en: 'DevOps & SEO/GEO' },
      iconId: 'icon-terminal',
      toneClass: 'tone-amber',
      skills: ['Git / GitHub', 'Docker', 'Linux / Bash', 'CI/CD Pipelines', 'Technical SEO', 'GEO / Schema', 'Unit Testing']
    }
  ];

  var SOFT_SKILLS = [
    {
      category: { fa: 'مهندسی کد', en: 'Code Craftsmanship' },
      title: { fa: 'معماری تمیز و اصول SOLID', en: 'Clean Architecture & SOLID' },
      description: {
        fa: 'ساختاردهی کدهای مقیاس‌پذیر با تفکیک وظایف، اصول DRY و الگوهای طراحی خوانا و قابل نگهداری.',
        en: 'Structuring scalable codebases with strict separation of concerns, DRY principles, and maintainable design patterns.'
      },
      iconId: 'icon-code',
      toneClass: 'tone-blue',
      tag: { fa: 'نگهداری‌پذیری', en: 'Maintainability' }
    },
    {
      category: { fa: 'کیفیت سیستم', en: 'System Quality' },
      title: { fa: 'کارایی و بهینه‌سازی کش', en: 'Performance & Caching' },
      description: {
        fa: 'بهینه‌سازی اجرای کوئری‌های پرترافیک، ایندکس‌گذاری دیتابیس، کاهش تاخیر و استراتژی‌های کشینگ حافظه.',
        en: 'Optimizing high-throughput query execution, database indexing, latency reduction, and memory caching strategies.'
      },
      iconId: 'icon-gauge',
      toneClass: 'tone-indigo',
      tag: { fa: 'توان پردازشی بالا', en: 'High Throughput' }
    },
    {
      category: { fa: 'امنیت در اولویت', en: 'Security First' },
      title: { fa: 'کدنویسی امن و استانداردهای OWASP', en: 'Secure Coding & OWASP' },
      description: {
        fa: 'اعتبارسنجی دقیق ورودی‌ها، احراز هویت توکن‌محور، محدودسازی نرخ درخواست و طراحی تدافعی API.',
        en: 'Implementing rigorous input sanitization, token-based authentication, rate limiting, and defensive API design.'
      },
      iconId: 'icon-shield',
      toneClass: 'tone-emerald',
      tag: { fa: 'امنیت‌محور', en: 'Security by Design' }
    },
    {
      category: { fa: 'فرهنگ چابک', en: 'Agile Culture' },
      title: { fa: 'متدولوژی چابک و منتورینگ تیم', en: 'Agile & Team Mentorship' },
      description: {
        fa: 'مشارکت فعال در اسپرینت‌ها، مدیریت بک‌لاگ، بازبینی سازنده کدها و همراهی و راهنمایی توسعه‌دهندگان.',
        en: 'Active participation in sprint workflows, backlog grooming, constructive peer reviews, and onboarding developers.'
      },
      iconId: 'icon-users',
      toneClass: 'tone-amber',
      tag: { fa: 'همکاری تیمی', en: 'Collaboration' }
    },
    {
      category: { fa: 'پایداری عملیاتی', en: 'Operational Reliability' },
      title: { fa: 'عیب‌یابی و قابلیت مشاهده‌پذیری', en: 'Troubleshooting & Observability' },
      description: {
        fa: 'تحلیل سریع ریشه خطاها، ردیابی خطاهای پروداکشن، لاگ‌گذاری ساختاریافته و دیباگ پیشگیرانه.',
        en: 'Rapid root-cause analysis, production error tracking, structured logging, and preventive debugging in live services.'
      },
      iconId: 'icon-wrench',
      toneClass: 'tone-rose',
      tag: { fa: 'پایداری حداکثری', en: 'Zero Downtime' }
    },
    {
      category: { fa: 'حل مسئله', en: 'Problem Solving' },
      title: { fa: 'حل مسئله و تفکر الگوریتمی', en: 'Algorithmic Problem-Solving' },
      description: {
        fa: 'تجزیه منطق پیچیده کسب‌وکار به الگوریتم‌های کارآمد، قابل تست و بهینه جهت پردازش و تبدیل داده‌ها.',
        en: 'Breaking down complex business logic into efficient, testable, and optimized algorithms for data transformation.'
      },
      iconId: 'icon-brain',
      toneClass: 'tone-sky',
      tag: { fa: 'تفکر تحلیلی', en: 'Analytical' }
    }
  ];

  var EDUCATION = [
    {
      period: { fa: '۱۴۰۰ — اکنون', en: '2021 — Present' },
      location: { fa: 'ایران، مازندران، نوشهر', en: 'Nowshahr, Mazandaran' },
      title: { fa: 'مهندسی نرم‌افزار خودآموخته', en: 'Self-Taught Software Engineering' },
      description: {
        fa: 'مطالعه عمیق مبانی علوم کامپیوتر، ساختمان داده‌ها، الگوریتم‌ها، پارادایم‌های مدرن پایتون و PHP، اصول کد تمیز و امنیت وب.',
        en: 'Intensive study in computer science fundamentals, data structures, algorithms, modern Python and PHP paradigms, clean code principles, and web security.'
      }
    }
  ];

  var EXPERIENCES = [
    {
      role: { fa: 'توسعه‌دهنده پایتون', en: 'Python Developer' },
      tag: 'PYTHON',
      tagTextClass: 'text-blue',
      dotClass: '',
      period: { fa: '۱۴۰۱ — اکنون', en: '2022 — Present' },
      subtitle: { fa: 'مهندسی بک‌اند و سرویس‌های میان‌افزاری', en: 'Backend Engineering & Middleware' },
      bullets: [
        {
          label: { fa: 'الگوریتم‌ها و پردازش داده:', en: 'Algorithm & Data Processing:' },
          text: {
            fa: 'طراحی و پیاده‌سازی الگوریتم‌های با راندمان بالا برای پردازش مجموعه‌داده‌های پیچیده.',
            en: 'Designed and implemented high-efficiency algorithms for processing complex datasets.'
          }
        },
        {
          label: { fa: 'مربی‌گری تیم:', en: 'Team Mentorship:' },
          text: {
            fa: 'راهنمایی و منتورینگ توسعه‌دهندگان در زمینه معماری تمیز پایتون، استانداردهای PEP8 و آزمون‌نویسی.',
            en: 'Mentored junior developers on Python clean architecture, PEP8 standards, and testing practices.'
          }
        },
        {
          label: { fa: 'اسپرینت‌های چابک:', en: 'Agile Sprints:' },
          text: {
            fa: 'مشارکت فعال با تیم‌های چندرشته‌ای در برنامه‌ریزی اسپرینت، تخمین استوری‌ها و مدیریت بک‌لاگ.',
            en: 'Collaborated actively with cross-functional teams in sprint planning, story estimation, and backlog grooming.'
          }
        },
        {
          label: { fa: 'سرویس‌های میان‌افزار و پایداری:', en: 'Middleware & Stability:' },
          text: {
            fa: 'پایش، عیب‌یابی و حفظ پایداری عملیاتی مداوم سرویس‌های میان‌افزاری سمت سرور.',
            en: 'Monitored, diagnosed, and maintained continuous operational readiness of middleware services.'
          }
        }
      ],
      skills: ['Python', 'Data Processing', 'Middleware', 'Agile / Scrum']
    },
    {
      role: { fa: 'توسعه‌دهنده PHP و وب‌مستر', en: 'PHP Developer & Webmaster' },
      tag: 'PHP',
      tagTextClass: 'text-indigo',
      dotClass: 'indigo',
      period: { fa: '۱۳۹۸ — اکنون', en: '2019 — Present' },
      subtitle: { fa: 'وب‌اپلیکیشن‌ها و راهکارهای تجارت الکترونیک', en: 'Web Applications & E-Commerce Solutions' },
      bullets: [
        {
          label: { fa: 'ارتقای فریم‌ورک:', en: 'Framework Enhancement:' },
          text: {
            fa: 'ارتقای قابلیت‌های هسته فریم‌ورک اختصاصی و افزایش چشمگیر بهره‌وری وب‌اپلیکیشن‌ها.',
            en: 'Delivered core improvements to proprietary framework, significantly boosting web application efficiency.'
          }
        },
        {
          label: { fa: 'فروشگاه‌های مقیاس‌پذیر:', en: 'Scalable E-Commerce:' },
          text: {
            fa: 'توسعه و سفارشی‌سازی سامانه‌های مقیاس‌پذیر فروشگاهی با افزایش نرخ تبدیل و توان پردازش سفارشات.',
            en: 'Developed and customized scalable e-commerce systems that elevated conversions and store throughput.'
          }
        },
        {
          label: { fa: 'سرویس‌های بک‌اند و API:', en: 'Backend Components & APIs:' },
          text: {
            fa: 'ساخت سرویس‌های سمت سرور جهت ارتباط واسط کاربری با APIهای جانبی و منطق بیزنس.',
            en: 'Built back-end services connecting web interfaces to external APIs and server-side logic.'
          }
        },
        {
          label: { fa: 'پلاگین‌های اختصاصی وردپرس:', en: 'WordPress Custom Plugins:' },
          text: {
            fa: 'توسعه افزونه‌ها و ادغام‌های اختصاصی وردپرس جهت ایجاد قابلیت‌های سفارشی و ارتقای عملکرد.',
            en: 'Developed specialized custom WordPress plugins and integrations for enhanced functionality.'
          }
        },
        {
          label: { fa: 'ریفکتورینگ کدهای قدیمی:', en: 'Legacy Refactoring:' },
          text: {
            fa: 'بهینه‌سازی کدهای قدیمی برای خوانایی بیشتر، افزایش سرعت کوئری‌های دیتابیس و ارتقای امنیت.',
            en: 'Optimized legacy codebases for enhanced readability, database query performance, and security.'
          }
        },
        {
          label: { fa: 'عیب‌یابی در پروداکشن:', en: 'Production Troubleshooting:' },
          text: {
            fa: 'تشخیص و رفع فوری اختلالات فنی حساس در محیط‌های عملیاتی زنده.',
            en: 'Rapidly diagnosed and resolved mission-critical technical issues in live environments.'
          }
        }
      ],
      skills: ['PHP', 'WordPress Plugins', 'REST APIs', 'MySQL', 'Performance Tuning']
    }
  ];

  var FAQS = [
    {
      q: {
        fa: 'علیرضا هرجی کیست و چه تخصصی در طراحی سایت و برنامه‌نویسی دارد؟',
        en: 'Who is Alireza Haraji and what is his web design & programming specialization?'
      },
      a: {
        fa: 'علیرضا هرجی طراح سایت، متخصص وردپرس و فروشگاه اینترنتی و برنامه‌نویس بک‌اند با بیش از ۵ سال تجربه است. تمرکز اصلی او طراحی وب‌سایت‌های پرسرعت و سئومحور، راه‌اندازی فروشگاه‌های حرفه‌ای با ووکامرس، توسعه افزونه اختصاصی وردپرس و مهندسی بک‌اند با PHP، لاراول و پایتون است.',
        en: 'Alireza Haraji is a Web Designer, WordPress & WooCommerce E-Commerce Specialist, and Backend Developer with over 5 years of experience crafting fast SEO-ready websites, online stores, custom WordPress plugins, and PHP/Laravel/Python APIs.'
      }
    },
    {
      q: {
        fa: 'علیرضا هرجی چه خدمات طراحی سایت و فروشگاه اینترنتی ارائه می‌دهد؟',
        en: 'What web design, WordPress, and e-commerce services does Alireza Haraji provide?'
      },
      a: {
        fa: 'خدمات تخصصی شامل طراحی سایت شرکتی و فروشگاهی، توسعه و سفارشی‌سازی فروشگاه اینترنتی وردپرس و ووکامرس، اتصال درگاه پرداخت و حمل‌ونقل، طراحی افزونه‌های اختصاصی و بهینه‌سازی سرعت لود و ساختار سئو فنی است.',
        en: 'Services include custom corporate and portfolio web design, scalable WordPress & WooCommerce e-commerce store creation, payment & shipping integrations, custom plugins, and Core Web Vitals speed tuning.'
      }
    },
    {
      q: {
        fa: 'در بخش نمونه‌کارها چه وب‌سایت‌ها و پروژه‌هایی قابل مشاهده است؟',
        en: 'What websites and projects are showcased in the portfolio?'
      },
      a: {
        fa: 'مجموعه نمونه‌کارها شامل فروشگاه‌های اینترنتی واقعی (آزاد پی‌سی azadpc.com و کمپرسور سپاه compressorsepah.ir)، وب‌اپلیکیشن‌های زنده Market-IR (قیمت لحظه‌ای طلا و ارز)، رستا (Rasta)، سامانه هواشناسی Weather-Pro، ابزار پایتون Instagrapi CLI Bot و پروژه‌های متن‌باز PHP در گیت‌هاب است.',
        en: 'Featured works include live e-commerce stores AzadPc (azadpc.com) and Compressorsepah (compressorsepah.ir), Market-IR live financial dashboard, Rasta, Weather-Pro, Instagrapi CLI Bot, and open-source PHP tools on GitHub.'
      }
    },
    {
      q: {
        fa: 'آیا وب‌سایت‌های طراحی‌شده از نظر سرعت، سئو (SEO) و جئو (GEO) بهینه‌سازی می‌شوند؟',
        en: 'Are websites optimized for speed, Technical SEO, and GEO (AI Search)?'
      },
      a: {
        fa: 'بله، تمامی وب‌سایت‌ها و فروشگاه‌های اینترنتی با استانداردهای Core Web Vitals، معماری تمیز اسکیما (Schema.org JSON-LD)، ساختار داده سازگار با موتورهای جستجو و هوش مصنوعی (GEO) و کشینگ بهینه MySQL/Redis پیاده‌سازی می‌شوند.',
        en: 'Yes. Every website and online store is engineered with Core Web Vitals speed tuning, connected Schema.org JSON-LD structured data, AI-readable GEO architecture, and optimized database/Redis caching.'
      }
    },
    {
      q: {
        fa: 'آیا علیرضا هرجی برای سفارش طراحی سایت و همکاری آماده است؟',
        en: 'Is Alireza Haraji available for new web design, store, or backend projects?'
      },
      a: {
        fa: 'بله، در حال حاضر امکان سفارش طراحی سایت، راه‌اندازی فروشگاه اینترنتی وردپرس و ووکامرس، توسعه بک‌اند و بهینه‌سازی سئو فنی به صورت پروژه‌ای یا همکاری ریموت و تمام‌وقت وجود دارد.',
        en: 'Yes. He is currently available for custom website design, WooCommerce e-commerce builds, WordPress plugin engineering, technical SEO/GEO, and remote or full-time development roles.'
      }
    },
    {
      q: {
        fa: 'چگونه می‌توانم با علیرضا هرجی ارتباط برقرار کنم؟',
        en: 'How can I contact Alireza Haraji?'
      },
      a: {
        fa: 'سریع‌ترین راه برای شروع همکاری، ارسال پیام در تلگرام (@alirezaharaji) است؛ همچنین از طریق ایمیل alirezask385@gmail.com، لینکدین یا گیت‌هاب (@alirezaevil81) می‌توانید در ارتباط باشید.',
        en: 'The fastest way to collaborate is via Telegram (@alirezaharaji). You can also reach out via email at alirezask385@gmail.com, LinkedIn, or GitHub (@alirezaevil81).'
      }
    }
  ];

  var DEFAULT_PORTFOLIO = [
    {
      imgSrc: ASSET_BASE + 'assets/img/portfolio/market-ir.webp',
      title: 'market-ir',
      description: {
        fa: 'داشبورد واکنش‌گرا و لحظه‌ای برای رصد قیمت طلا، سکه، ارز و صندوق‌های سرمایه‌گذاری با پیش‌نمایش زنده وب',
        en: 'Responsive real-time dashboard tracking gold, coin, currency, and ETF market prices'
      },
      link: 'https://www.exxondev.ir/market-ir/',
      repoUrl: 'https://github.com/alirezaevil81/market-ir',
      category: 'JavaScript',
      websiteUrl: 'https://www.exxondev.ir/market-ir/',
      cardMode: 'live',
      iframeVisible: false,
      iframeLoaded: false,
      iframeTimedOut: false,
      imgError: false
    },
    {
      imgSrc: ASSET_BASE + 'assets/img/portfolio/rasta.webp',
      title: 'Rasta',
      description: {
        fa: 'اپلیکیشن وب رستا (Rasta) برای پیگیری ترک عادت‌ها، مدیریت روزشمار پاکی و ایجاد عادت‌های مثبت',
        en: 'Clean minimalist web application for habit tracking, daily streaks, and recovery milestones'
      },
      link: 'https://www.exxondev.ir/Rasta/',
      repoUrl: 'https://github.com/alirezaevil81/Rasta',
      category: 'HTML',
      websiteUrl: 'https://www.exxondev.ir/Rasta/',
      cardMode: 'live',
      iframeVisible: false,
      iframeLoaded: false,
      iframeTimedOut: false,
      imgError: false
    },
    {
      imgSrc: ASSET_BASE + 'assets/img/portfolio/weather-pro.webp',
      title: 'weather-pro',
      description: {
        fa: 'سامانه مدرن پیش‌بینی آب‌وهوا، شاخص کیفیت هوا (AQI) و نقشه‌های هواشناسی با رابط تعاملی',
        en: 'Modern weather forecast platform with real-time metrics, AQI index, and interactive UI'
      },
      link: 'https://www.exxondev.ir/weather-pro/',
      repoUrl: 'https://github.com/alirezaevil81/weather-pro',
      category: 'JavaScript',
      websiteUrl: 'https://www.exxondev.ir/weather-pro/',
      cardMode: 'live',
      iframeVisible: false,
      iframeLoaded: false,
      iframeTimedOut: false,
      imgError: false
    },
    {
      imgSrc: ASSET_BASE + 'assets/img/portfolio/instagrapi-cli-bot.webp',
      title: 'instagrapi-cli-bot',
      description: {
        fa: 'ربات خط فرمان و ابزار اتوماسیون اینستاگرام با پایتون همراه با مستندات تعاملی تحت وب',
        en: 'Python-powered Instagram CLI automation bot with interactive web documentation'
      },
      link: 'https://www.exxondev.ir/instagrapi-cli-bot/',
      repoUrl: 'https://github.com/alirezaevil81/instagrapi-cli-bot',
      category: 'Python',
      websiteUrl: 'https://www.exxondev.ir/instagrapi-cli-bot/',
      cardMode: 'live',
      iframeVisible: false,
      iframeLoaded: false,
      iframeTimedOut: false,
      imgError: false
    },
    {
      imgSrc: ASSET_BASE + 'assets/img/portfolio/azadpc.webp',
      title: 'AzadPc',
      description: {
        fa: 'فروشگاه تخصصی قطعات کامپیوتر، لپ‌تاپ و سیستم‌های گیمینگ حرفه‌ای',
        en: 'Specialized e-commerce platform for gaming PCs, laptops, and hardware components'
      },
      link: 'https://azadpc.com',
      category: 'WordPress',
      websiteUrl: 'https://azadpc.com',
      cardMode: 'live',
      iframeVisible: false,
      iframeLoaded: false,
      iframeTimedOut: false,
      imgError: false
    },
    {
      imgSrc: ASSET_BASE + 'assets/img/portfolio/compressorsepah.webp',
      title: 'Compressorsepah',
      description: {
        fa: 'فروشگاه آنلاین انواع کمپرسور و ابزارآلات صنعتی با طراحی واکنش‌گرا و عملکرد بهینه‌شده',
        en: 'Industrial compressors and machinery e-commerce platform with optimized performance'
      },
      link: 'https://compressorsepah.ir',
      category: 'WordPress',
      websiteUrl: 'https://compressorsepah.ir',
      cardMode: 'live',
      iframeVisible: false,
      iframeLoaded: false,
      iframeTimedOut: false,
      imgError: false
    },
    {
      imgSrc: ASSET_BASE + 'assets/img/portfolio/bilmakh.webp',
      title: 'Bilmakh',
      description: {
        fa: 'سامانه و وب‌اپلیکیشن سرگرمی و بازی تعاملی آنلاین توسعه‌داده شده با PHP',
        en: 'Interactive entertainment web application developed with PHP and clean UI'
      },
      link: 'https://github.com/alirezaevil81/bilmakh',
      repoUrl: 'https://github.com/alirezaevil81/bilmakh',
      category: 'PHP',
      cardMode: 'image',
      iframeVisible: false,
      iframeLoaded: false,
      iframeTimedOut: false,
      imgError: false
    },
    {
      imgSrc: ASSET_BASE + 'assets/img/portfolio/freepik-geter.webp',
      title: 'Freepik-Geter',
      description: {
        fa: 'ابزار خودکار دریافت و دانلود تصاویر، وکتورها و فایل‌های گرافیکی با کیفیت بالا',
        en: 'Automated tool for fetching and downloading high-res photos and vectors'
      },
      link: 'https://github.com/alirezaevil81/freepik-geter',
      repoUrl: 'https://github.com/alirezaevil81/freepik-geter',
      category: 'PHP',
      cardMode: 'image',
      iframeVisible: false,
      iframeLoaded: false,
      iframeTimedOut: false,
      imgError: false
    },
    {
      imgSrc: ASSET_BASE + 'assets/img/portfolio/weblog-plus.webp',
      title: 'Weblog-Plus',
      description: {
        fa: 'سیستم وبلاگ‌نویسی و مدیریت محتوای پیشرفته بر پایه معماری ماژولار PHP و امن',
        en: 'Advanced modular blogging and content management system built with PHP'
      },
      link: 'https://github.com/alirezaevil81/weblog-plus',
      repoUrl: 'https://github.com/alirezaevil81/weblog-plus',
      category: 'PHP',
      cardMode: 'image',
      iframeVisible: false,
      iframeLoaded: false,
      iframeTimedOut: false,
      imgError: false
    }
  ];

  var CATEGORY_META = {
    'php': { btnClass: 'cat-php', textClass: 'text-indigo' },
    'python': { btnClass: 'cat-python', textClass: 'text-blue' },
    'wordpress': { btnClass: 'cat-wordpress', textClass: 'text-sky' },
    'blade': { btnClass: 'cat-blade', textClass: 'text-rose' },
    'html': { btnClass: 'cat-html', textClass: 'text-orange' },
    'javascript': { btnClass: 'cat-javascript', textClass: 'text-amber' },
    'typescript': { btnClass: 'cat-typescript', textClass: 'text-blue' },
    'css': { btnClass: 'cat-css', textClass: 'text-sky' },
    'vue': { btnClass: 'cat-vue', textClass: 'text-emerald' },
    'react': { btnClass: 'cat-react', textClass: 'text-sky' },
    'laravel': { btnClass: 'cat-laravel', textClass: 'text-rose' },
    'open source': { btnClass: 'cat-open-source', textClass: 'text-emerald' },
    'default': { btnClass: '', textClass: 'text-blue' }
  };

  var state = {
    lang: resolveInitialLang(),
    theme: resolveInitialTheme(),
    isMobileMenuOpen: false,
    openThemeMenu: false,
    activeSection: 'hero',
    activeFilter: 'all',
    isCategoryDropdownOpen: false,
    activeFaq: 0,
    activePreview: null,
    previewMode: 'live',
    previewDevice: 'desktop',
    modalIframeLoaded: false,
    copiedUrl: false,
    skillsVisible: false,
    typedText: '',
    typedStrings: [],
    stringIndex: 0,
    isDeleting: false,
    typeTimeout: null,
    liveResizeObserver: null,
    liveViewportObserver: null,
    user: {
      login: 'alirezaevil81',
      name: 'Alireza Haraji',
      avatar_url: ASSET_BASE + 'assets/img/avatar.webp',
      bio: 'PHP & Laravel Developer.',
      location: 'Iran, Mazandaran',
      blog: 'www.exxondev.ir',
      email: null,
      html_url: 'https://github.com/alirezaevil81',
      hireable: true,
      created_at: '2020-01-26T16:48:18Z',
      public_repos: 20,
      public_gists: 0,
      followers: 45,
      following: 5
    },
    socialAccounts: [
      { provider: 'telegram', url: 'https://t.me/alirezaharaji', title: 'Telegram', iconId: 'icon-telegram', hoverClass: 'hover-telegram' },
      { provider: 'linkedin', url: 'https://www.linkedin.com/in/alirezaharaji/', title: 'LinkedIn', iconId: 'icon-linkedin', hoverClass: 'hover-linkedin' },
      { provider: 'instagram', url: 'https://instagram.com/alireza.haraji', title: 'Instagram', iconId: 'icon-instagram', hoverClass: 'hover-instagram' }
    ],
    revealObserver: null,
    pageLoaded: typeof document !== 'undefined' && document.readyState === 'complete',
    liveQueue: [],
    liveQueueTimer: null,
    sectionOffsets: [],
    portfolioItems: DEFAULT_PORTFOLIO.slice()
  };

  var t = function (key) {
    if (!key) return '';
    var parts = key.split('.');
    var cur = TRANSLATIONS[state.lang] || TRANSLATIONS.fa;
    for (var i = 0; i < parts.length; i++) {
      if (cur && cur[parts[i]] !== undefined) {
        cur = cur[parts[i]];
      } else {
        var fb = TRANSLATIONS.en;
        for (var j = 0; j < parts.length; j++) {
          if (fb && fb[parts[j]] !== undefined) fb = fb[parts[j]];
          else return key;
        }
        return fb;
      }
    }
    return cur;
  };

  var getLocalized = function (obj) {
    if (!obj) return '';
    if (typeof obj === 'string') return obj;
    return obj[state.lang] || obj.fa || obj.en || '';
  };

  var getDomain = function (url) {
    if (!url) return '';
    try {
      var u = new URL(url.indexOf('http') === 0 ? url : 'https://' + url);
      return u.hostname.replace(/^www\./, '');
    } catch (e) {
      return url.replace(/^https?:\/\//, '').replace(/^www\./, '').split('/')[0];
    }
  };

  var getCategoryMeta = function (cat) {
    if (!cat) return CATEGORY_META.default;
    return CATEGORY_META[String(cat).toLowerCase().trim()] || CATEGORY_META.default;
  };

  var getCategories = function () {
    var seen = Object.create(null);
    var out = [];
    for (var i = 0; i < state.portfolioItems.length; i++) {
      var c = state.portfolioItems[i].category;
      if (c && !seen[c]) {
        seen[c] = true;
        out.push(c);
      }
    }
    return out.sort();
  };

  var getCategoryCount = function (cat) {
    if (cat === 'all') return state.portfolioItems.length;
    var count = 0;
    for (var i = 0; i < state.portfolioItems.length; i++) {
      if (state.portfolioItems[i].category === cat) count++;
    }
    return count;
  };

  var getFilteredItems = function () {
    if (state.activeFilter === 'all' || state.activeFilter === '0') {
      return state.portfolioItems;
    }
    return state.portfolioItems.filter(function (item) {
      return item.category === state.activeFilter;
    });
  };

  var getSocialMeta = function (provider, url) {
    var lowerUrl = (url || '').toLowerCase();
    var lowerProv = (provider || '').toLowerCase();
    if (lowerProv === 'telegram' || lowerUrl.indexOf('t.me') !== -1 || lowerUrl.indexOf('telegram.me') !== -1) {
      return { title: 'Telegram', iconId: 'icon-telegram', hoverClass: 'hover-telegram' };
    }
    if (lowerProv === 'linkedin' || lowerUrl.indexOf('linkedin.com') !== -1) {
      return { title: 'LinkedIn', iconId: 'icon-linkedin', hoverClass: 'hover-linkedin' };
    }
    if (lowerProv === 'instagram' || lowerUrl.indexOf('instagram.com') !== -1) {
      return { title: 'Instagram', iconId: 'icon-instagram', hoverClass: 'hover-instagram' };
    }
    if (lowerProv === 'twitter' || lowerProv === 'x' || lowerUrl.indexOf('twitter.com') !== -1 || lowerUrl.indexOf('x.com') !== -1) {
      return { title: 'X (Twitter)', iconId: 'icon-x', hoverClass: 'hover-x' };
    }
    if (lowerProv === 'youtube' || lowerUrl.indexOf('youtube.com') !== -1) {
      return { title: 'YouTube', iconId: 'icon-youtube', hoverClass: 'hover-youtube' };
    }
    return { title: provider || 'Social Link', iconId: 'icon-link', hoverClass: 'hover-link' };
  };

  var getTelegramUrl = function () {
    for (var i = 0; i < state.socialAccounts.length; i++) {
      var s = state.socialAccounts[i];
      if (s.provider === 'telegram' || (s.url && s.url.toLowerCase().indexOf('t.me') !== -1)) {
        return s.url;
      }
    }
    return 'https://t.me/alirezaharaji';
  };

  var getDisplayName = function () {
    return state.lang === 'fa' ? 'علیرضا هرجی' : ((state.user && state.user.name) || 'Alireza Haraji');
  };

  var getUserEmail = function () {
    return (state.user && state.user.email) ? state.user.email : 'alirezask385@gmail.com';
  };

  var getUserLocation = function () {
    if (state.lang === 'fa') {
      if (state.user && state.user.location) {
        return state.user.location
          .replace(/Iran/gi, 'ایران')
          .replace(/Mazandaran/gi, 'مازندران')
          .replace(/Nowshahr/gi, 'نوشهر')
          .replace(/\s*,\s*/g, '، ');
      }
      return 'ایران، مازندران، نوشهر';
    }
    return (state.user && state.user.location) || 'Nowshahr, Mazandaran, Iran';
  };

  var getUserBlogUrl = function () {
    var b = (state.user && state.user.blog) || 'www.exxondev.ir';
    return (b.indexOf('http://') === 0 || b.indexOf('https://') === 0) ? b : 'https://' + b;
  };

  var getUserBlogTitle = function () {
    return (state.user && state.user.blog) || 'www.exxondev.ir';
  };

  var getUserBio = function () {
    if (state.user && state.user.bio) {
      return state.lang === 'fa' ? state.user.bio.replace(/Developer/gi, 'توسعه‌دهنده') : state.user.bio;
    }
    return t('about.headline');
  };

  var getAge = function () {
    return Math.floor((new Date() - new Date('2003-01-14')) / 31557600000);
  };

  var applyTheme = function () {
    if (state.theme !== 'light' && state.theme !== 'dark' && state.theme !== 'system') {
      state.theme = 'system';
    }
    document.documentElement.dataset.themePref = state.theme;
    var isDark = state.theme === 'dark'
      ? true
      : state.theme === 'light'
        ? false
        : Boolean(window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);

    document.documentElement.classList.toggle('dark', isDark);

    var opts = document.querySelectorAll('#theme-dropdown-menu .theme-opt');
    for (var i = 0; i < opts.length; i++) {
      opts[i].classList.toggle('is-selected', opts[i].getAttribute('data-theme') === state.theme);
    }
  };

  var setTheme = function (mode) {
    state.theme = (mode === 'light' || mode === 'dark' || mode === 'system') ? mode : 'system';
    try {
      localStorage.setItem('theme', state.theme);
    } catch (e) {}
    applyTheme();
  };

  var toggleThemeMenu = function (force) {
    state.openThemeMenu = typeof force === 'boolean' ? force : !state.openThemeMenu;
    var menu = document.getElementById('theme-dropdown-menu');
    var btn = document.getElementById('theme-toggle-btn');
    if (menu) menu.hidden = !state.openThemeMenu;
    if (btn) btn.setAttribute('aria-expanded', state.openThemeMenu ? 'true' : 'false');
  };

  var toggleMobileMenu = function (force) {
    state.isMobileMenuOpen = typeof force === 'boolean' ? force : !state.isMobileMenuOpen;
    var drawer = document.getElementById('mobile-nav-drawer');
    var btn = document.getElementById('mobile-menu-btn');
    var openIcon = document.getElementById('icon-menu-open');
    var closeIcon = document.getElementById('icon-menu-close');
    if (drawer) drawer.hidden = !state.isMobileMenuOpen;
    if (btn) btn.setAttribute('aria-expanded', state.isMobileMenuOpen ? 'true' : 'false');
    if (openIcon) openIcon.hidden = state.isMobileMenuOpen;
    if (closeIcon) closeIcon.hidden = !state.isMobileMenuOpen;
  };

  var updateAllUserBindings = function () {
    var hireable = Boolean(state.user && state.user.hireable === true);
    var displayName = getDisplayName();
    var email = getUserEmail();
    var tgUrl = getTelegramUrl();
    var ghUrl = (state.user && state.user.html_url) || 'https://github.com/alirezaevil81';
    var blogUrl = getUserBlogUrl();
    var blogTitle = getUserBlogTitle();
    var login = '@' + ((state.user && state.user.login) || 'alirezaevil81');
    var repos = (state.user && state.user.public_repos !== undefined) ? state.user.public_repos : 20;
    var followers = (state.user && state.user.followers !== undefined) ? state.user.followers : 45;

    var setTextAll = function (sel, val) {
      var els = document.querySelectorAll(sel);
      for (var i = 0; i < els.length; i++) els[i].textContent = String(val);
    };
    var setHrefAll = function (sel, val) {
      var els = document.querySelectorAll(sel);
      for (var i = 0; i < els.length; i++) els[i].setAttribute('href', val);
    };

    setTextAll('[data-bind="displayName"]', displayName);
    setTextAll('[data-bind="userLogin"]', login);
    setTextAll('[data-bind="userEmail"]', email);
    setTextAll('[data-bind="blogTitle"]', blogTitle);
    setTextAll('[data-bind="userLocation"]', getUserLocation());
    setTextAll('[data-bind="userBio"]', getUserBio());
    setTextAll('[data-bind="ageExp"]', getAge() + ' ' + t('about.ageExpVal'));
    setTextAll('[data-bind="publicRepos"]', repos);
    setTextAll('[data-bind="followers"]', followers);
    setTextAll('[data-bind="kpiExp"]', state.lang === 'fa' ? '+۵ سال' : '5+ yrs');
    setTextAll('[data-bind="kpiWorks"]', state.lang === 'fa' ? '۹ پروژه' : '9 Live');
    setTextAll('[data-bind="workStatusText"]', hireable ? t('about.workStatusAvailable') : t('about.workStatusBusy'));
    setTextAll('[data-bind="heroStatusText"]', hireable ? t('about.available') : t('about.busy'));
    setTextAll('[data-bind="footerBadgeText"]', hireable ? t('footer.badge') : t('about.busy'));

    var startYear = (state.user && state.user.created_at)
      ? new Date(state.user.created_at).getFullYear()
      : 2020;
    setTextAll('[data-bind="copyrightYears"]', startYear + ' - ' + new Date().getFullYear());

    setHrefAll('[data-href="telegramUrl"]', tgUrl);
    setHrefAll('[data-href="githubUrl"]', ghUrl);
    setHrefAll('[data-href="emailUrl"]', 'mailto:' + email);
    setHrefAll('[data-href="blogUrl"]', blogUrl);

    var avatarEl = document.getElementById('hero-avatar');
    if (avatarEl && state.user && state.user.avatar_url) {
      avatarEl.setAttribute('src', state.user.avatar_url);
    }

    var heroStatus = document.getElementById('hero-status-label');
    if (heroStatus) heroStatus.classList.toggle('is-busy', !hireable);
    var aboutStatusIcon = document.getElementById('about-status-icon');
    if (aboutStatusIcon) {
      aboutStatusIcon.classList.toggle('text-emerald', hireable);
      aboutStatusIcon.classList.toggle('text-amber', !hireable);
    }
    var footerBadge = document.getElementById('footer-status-badge');
    if (footerBadge) {
      footerBadge.classList.toggle('text-amber', !hireable);
    }
  };

  var renderSocialButtons = function () {
    var ghUrl = escapeHtml((state.user && state.user.html_url) || 'https://github.com/alirezaevil81');
    var mailUrl = escapeHtml('mailto:' + getUserEmail());

    var html = '<a href="' + ghUrl + '" target="_blank" rel="noopener noreferrer" aria-label="GitHub" title="GitHub" class="social-btn hover-github">' +
      '<svg class="icon-md"><use href="#icon-github"/></svg></a>';

    for (var i = 0; i < state.socialAccounts.length; i++) {
      var item = state.socialAccounts[i];
      var safeTitle = escapeHtml(item.title);
      html += '<a href="' + escapeHtml(item.url) + '" target="_blank" rel="noopener noreferrer" aria-label="' + safeTitle + '" title="' + safeTitle + '" class="social-btn ' + escapeHtml(item.hoverClass) + '">' +
        '<svg class="icon-md"><use href="#' + escapeHtml(item.iconId) + '"/></svg></a>';
    }

    html += '<a href="' + mailUrl + '" aria-label="Email" title="Email" class="social-btn hover-email">' +
      '<svg class="icon-md"><use href="#icon-envelope"/></svg></a>';

    var heroSocial = document.getElementById('hero-social-icons');
    var footerSocial = document.getElementById('footer-social-icons');
    if (heroSocial) heroSocial.innerHTML = html;
    if (footerSocial) footerSocial.innerHTML = html;
  };

  var renderHeroPillars = function () {
    var container = document.getElementById('hero-pillars');
    if (!container) return;
    var html = '';
    for (var i = 0; i < CORE_FOCUS_ITEMS.length; i++) {
      var item = CORE_FOCUS_ITEMS[i];
      html += '<div class="pillar-row">' +
        '<div class="bento-icon pillar-icon ' + item.toneClass + '"><svg class="icon-md"><use href="#' + item.iconId + '"/></svg></div>' +
        '<div class="pillar-text">' +
          '<div class="pillar-name truncate">' + escapeHtml(getLocalized(item.title)) + '</div>' +
          '<div class="pillar-detail font-mono truncate" dir="ltr">' + escapeHtml(item.detail) + '</div>' +
        '</div>' +
      '</div>';
    }
    container.innerHTML = html;
  };

  var renderMarquee = function () {
    var track = document.getElementById('marquee-track');
    if (!track) return;
    var items = MARQUEE_DOMAINS.concat(MARQUEE_DOMAINS);
    var html = '';
    for (var i = 0; i < items.length; i++) {
      html += '<span class="marquee-item"><span class="marquee-dot"></span><span>' + escapeHtml(items[i]) + '</span></span>';
    }
    track.innerHTML = html;
  };

  var renderHeroContrib = function () {
    var grid = document.getElementById('gh-contrib-grid');
    if (!grid) return;
    var levels = [0, 1, 2, 3, 2, 4, 3, 1, 2, 3, 4, 2, 0, 1, 3, 4, 2, 3,
                  1, 3, 4, 2, 3, 1, 2, 4, 3, 2, 1, 3, 4, 2, 3, 4, 1, 2,
                  2, 4, 3, 1, 3, 4, 2, 3, 4, 3, 2, 4, 1, 2, 3, 4, 3, 4];
    var html = '';
    for (var i = 0; i < levels.length; i++) {
      var lv = levels[i];
      var delay = Math.min(i * 14, 520);
      html += '<span class="gh-cell' + (lv > 0 ? ' c' + lv : '') + '" style="--cell-delay:' + delay + 'ms"></span>';
    }
    grid.innerHTML = html;
  };

  var renderSkills = function () {
    var langBox = document.getElementById('gh-lang-box');
    if (langBox) {
      var langs = [
        { name: 'WordPress / WooCommerce', pct: 28, color: '#0969da' },
        { name: 'PHP / Laravel', pct: 26, color: '#4f5d95' },
        { name: 'HTML5 & Modern CSS', pct: 20, color: '#e34c26' },
        { name: 'Python / Django', pct: 14, color: '#3572a5' },
        { name: 'JavaScript ES6+', pct: 12, color: '#d29922' }
      ];
      var trackHtml = '';
      var legendHtml = '';
      for (var l = 0; l < langs.length; l++) {
        trackHtml += '<span class="gh-lang-seg" style="width:' + langs[l].pct + '%;background:' + langs[l].color + '"></span>';
        legendHtml += '<span class="gh-lang-item">' +
          '<span class="gh-lang-swatch" style="background:' + langs[l].color + '"></span>' +
          '<span class="gh-lang-name">' + escapeHtml(langs[l].name) + '</span>' +
          '<span class="font-mono tabular-nums">' + langs[l].pct + '%</span>' +
        '</span>';
      }
      langBox.innerHTML = '<div class="gh-lang-track' + (state.skillsVisible ? ' is-revealed' : '') + '">' + trackHtml + '</div>' +
        '<div class="gh-lang-legend">' + legendHtml + '</div>';
    }

    var skillsGrid = document.getElementById('skills-grid');
    if (skillsGrid) {
      var html = '';
      for (var i = 0; i < SKILLS.length; i++) {
        var s = SKILLS[i];
        var tier = s.numericLevel >= 90
          ? t('skills.expert')
          : (s.numericLevel >= 80 ? t('skills.advanced') : t('skills.proficient'));
        var scaleVal = state.skillsVisible ? s.scale : 0;

        html += '<div class="bento-card glass-card spotlight-card skill-card">' +
          '<div>' +
            '<div class="skill-top">' +
              '<div class="skill-meta">' +
                '<div class="bento-icon skill-icon-box ' + s.toneClass + '"><svg class="icon-lg"><use href="#' + s.iconId + '"/></svg></div>' +
                '<div>' +
                  '<h3 class="skill-title truncate">' + escapeHtml(s.name) + '</h3>' +
                  '<span class="skill-tier truncate">' + escapeHtml(tier) + '</span>' +
                '</div>' +
              '</div>' +
              '<span class="skill-pct font-mono tabular-nums ' + s.textClass + '">' + escapeHtml(s.level) + '</span>' +
            '</div>' +
            '<p class="skill-desc">' + escapeHtml(getLocalized(s.tagline)) + '</p>' +
          '</div>' +
          '<div class="skill-bar-track">' +
            '<div class="skill-bar-fill ' + s.gradClass + '" data-scale="' + s.scale + '" style="transform: scaleX(' + scaleVal + ');"></div>' +
          '</div>' +
        '</div>';
      }
      skillsGrid.innerHTML = html;
    }

    var catGrid = document.getElementById('skill-categories-grid');
    if (catGrid) {
      var catHtml = '';
      for (var c = 0; c < SKILL_CATEGORIES.length; c++) {
        var cat = SKILL_CATEGORIES[c];
        catHtml += '<div class="bento-card glass-card spotlight-card cat-card">' +
          '<div class="cat-head">' +
            '<div class="cat-icon ' + cat.toneClass + '"><svg class="icon-md"><use href="#' + cat.iconId + '"/></svg></div>' +
            '<h3 class="cat-title truncate">' + escapeHtml(getLocalized(cat.title)) + '</h3>' +
          '</div>' +
          '<p class="cat-list">' + escapeHtml(cat.skills.join(' · ')) + '</p>' +
        '</div>';
      }
      catGrid.innerHTML = catHtml;
    }

    var softGrid = document.getElementById('soft-skills-grid');
    if (softGrid) {
      var softHtml = '';
      for (var j = 0; j < SOFT_SKILLS.length; j++) {
        var item = SOFT_SKILLS[j];
        softHtml += '<div class="bento-card glass-card spotlight-card mindset-card">' +
          '<div>' +
            '<div class="mindset-top">' +
              '<span class="mindset-kicker">' + escapeHtml(getLocalized(item.category)) + '</span>' +
              '<div class="cat-icon ' + item.toneClass + '"><svg class="icon-md"><use href="#' + item.iconId + '"/></svg></div>' +
            '</div>' +
            '<h3 class="mindset-title">' + escapeHtml(getLocalized(item.title)) + '</h3>' +
            '<p class="mindset-desc">' + escapeHtml(getLocalized(item.description)) + '</p>' +
          '</div>' +
          '<div class="mindset-foot">' +
            '<span>' + escapeHtml(getLocalized(item.tag)) + '</span>' +
            '<span class="standard-tag"><svg class="icon-sm"><use href="#icon-check"/></svg><span>' + escapeHtml(t('skills.standard')) + '</span></span>' +
          '</div>' +
        '</div>';
      }
      softGrid.innerHTML = softHtml;
    }
  };

  var renderResume = function () {
    var eduTrack = document.getElementById('education-timeline');
    if (eduTrack) {
      var eduHtml = '';
      for (var i = 0; i < EDUCATION.length; i++) {
        var edu = EDUCATION[i];
        eduHtml += '<div class="timeline-item">' +
          '<div class="timeline-node indigo"></div>' +
          '<div class="glass-card spotlight-card timeline-card">' +
            '<div class="timeline-meta">' +
              '<span class="font-mono tabular-nums text-indigo" style="font-weight:700">' + escapeHtml(getLocalized(edu.period)) + '</span>' +
              '<span>' + escapeHtml(getLocalized(edu.location)) + '</span>' +
            '</div>' +
            '<h4 style="margin:0;font-size:1rem;font-weight:700;color:var(--text-strong)">' + escapeHtml(getLocalized(edu.title)) + '</h4>' +
            '<p style="margin:0.375rem 0 0;font-size:0.8125rem;color:var(--text-body);line-height:1.7">' + escapeHtml(getLocalized(edu.description)) + '</p>' +
          '</div>' +
        '</div>';
      }
      eduTrack.innerHTML = eduHtml;
    }

    var expTrack = document.getElementById('experience-timeline');
    if (expTrack) {
      var expHtml = '';
      for (var j = 0; j < EXPERIENCES.length; j++) {
        var exp = EXPERIENCES[j];
        var bulletsHtml = '';
        for (var b = 0; b < exp.bullets.length; b++) {
          var bl = exp.bullets[b];
          bulletsHtml += '<li>' +
            '<svg class="icon-md"><use href="#icon-check-circle"/></svg>' +
            '<span><strong>' + escapeHtml(getLocalized(bl.label)) + '</strong> ' + escapeHtml(getLocalized(bl.text)) + '</span>' +
          '</li>';
        }
        expHtml += '<div class="timeline-item">' +
          '<div class="timeline-node ' + exp.dotClass + '"></div>' +
          '<div class="bento-card glass-card spotlight-card timeline-card">' +
            '<div class="exp-head">' +
              '<div>' +
                '<div class="exp-title-row">' +
                  '<h4>' + escapeHtml(getLocalized(exp.role)) + '</h4>' +
                  '<span class="exp-tag font-mono ' + exp.tagTextClass + '">' + escapeHtml(exp.tag) + '</span>' +
                '</div>' +
                '<p class="exp-sub">' + escapeHtml(getLocalized(exp.subtitle)) + '</p>' +
              '</div>' +
              '<span class="font-mono tabular-nums" style="font-size:0.75rem;font-weight:700;color:var(--text-body)">' + escapeHtml(getLocalized(exp.period)) + '</span>' +
            '</div>' +
            '<ul class="exp-bullets">' + bulletsHtml + '</ul>' +
            '<div class="exp-skills">' +
              '<strong style="color:var(--text-strong);margin-inline-end:0.35rem">' + escapeHtml(t('resume.skillsLabel')) + '</strong>' +
              '<span>' + escapeHtml(exp.skills.join(' · ')) + '</span>' +
            '</div>' +
          '</div>' +
        '</div>';
      }
      expTrack.innerHTML = expHtml;
    }
  };

  var rescaleAllLiveFrames = function () {
    var stages = document.querySelectorAll('.live-preview-stage');
    for (var i = 0; i < stages.length; i++) {
      var w = stages[i].clientWidth;
      if (w > 0) {
        stages[i].style.setProperty('--live-scale', (w / 1280).toFixed(4));
      }
    }
  };

  var mountLiveFrameInStage = function (stage, item) {
    if (!stage || !item || !item.websiteUrl || item.cardMode !== 'live') return;
    if (stage.querySelector('iframe[data-iframe-title]')) return;

    item.iframeVisible = true;
    item.iframeTimedOut = false;

    var w = stage.clientWidth;
    if (w > 0) stage.style.setProperty('--live-scale', (w / 1280).toFixed(4));

    var scaler = document.createElement('div');
    scaler.className = 'live-iframe-scaler' + (item.iframeLoaded ? ' is-loaded' : '');

    var iframe = document.createElement('iframe');
    iframe.src = item.websiteUrl;
    iframe.title = item.title + ' live website';
    iframe.loading = 'lazy';
    iframe.tabIndex = -1;
    iframe.setAttribute('referrerpolicy', 'no-referrer');
    iframe.setAttribute('sandbox', 'allow-scripts allow-same-origin allow-forms allow-popups');
    iframe.className = 'live-iframe-frame';
    iframe.setAttribute('data-iframe-title', item.title);

    var badge = document.createElement('div');
    badge.className = 'card-live-badge';
    badge.innerHTML = '<svg class="gh-spinner-mini" viewBox="0 0 24 24" fill="none" aria-hidden="true">' +
      '<circle cx="12" cy="12" r="9" stroke="currentColor" stroke-opacity="0.25" stroke-width="2.5"></circle>' +
      '<circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-dasharray="32 60"></circle>' +
    '</svg><span>' + escapeHtml(t('portfolio.loadingLiveShort')) + '</span>';

    iframe.addEventListener('load', function () {
      item.iframeLoaded = true;
      item.iframeTimedOut = false;
      scaler.classList.add('is-loaded');
      badge.hidden = true;
    }, { once: true });

    scaler.appendChild(iframe);
    stage.appendChild(scaler);
    stage.appendChild(badge);

    setTimeout(function () {
      if (!item.iframeLoaded && item.iframeVisible) {
        item.iframeTimedOut = true;
        badge.hidden = true;
      }
    }, 9000);
  };

  var drainLiveQueue = function () {
    if (!state.pageLoaded || state.liveQueueTimer || state.liveQueue.length === 0) return;

    var pumpNext = function () {
      state.liveQueueTimer = null;
      while (state.liveQueue.length > 0) {
        var entry = state.liveQueue.shift();
        if (entry && entry.stage && entry.proj && entry.proj.cardMode === 'live' && !entry.proj.iframeVisible && document.body.contains(entry.stage)) {
          mountLiveFrameInStage(entry.stage, entry.proj);
          break;
        }
      }
      if (state.liveQueue.length > 0) {
        state.liveQueueTimer = setTimeout(pumpNext, 280);
      }
    };

    state.liveQueueTimer = setTimeout(pumpNext, 240);
  };

  var observePortfolioStages = function () {
    var stages = document.querySelectorAll('.live-preview-stage[data-project-title]');
    state.liveQueue = [];
    if (state.liveQueueTimer) {
      clearTimeout(state.liveQueueTimer);
      state.liveQueueTimer = null;
    }
    if (stages.length === 0) return;

    if (typeof ResizeObserver !== 'undefined') {
      if (!state.liveResizeObserver) {
        state.liveResizeObserver = new ResizeObserver(function (entries) {
          for (var i = 0; i < entries.length; i++) {
            var entry = entries[i];
            var w = entry.contentRect ? entry.contentRect.width : entry.target.clientWidth;
            if (w > 0) {
              entry.target.style.setProperty('--live-scale', (w / 1280).toFixed(4));
            }
          }
        });
      }
      for (var i = 0; i < stages.length; i++) {
        state.liveResizeObserver.observe(stages[i]);
      }
    }

    if (typeof IntersectionObserver !== 'undefined') {
      if (state.liveViewportObserver) state.liveViewportObserver.disconnect();
      state.liveViewportObserver = new IntersectionObserver(function (entries) {
        var queuedAny = false;
        for (var j = 0; j < entries.length; j++) {
          if (!entries[j].isIntersecting) continue;
          var st = entries[j].target;
          var title = st.getAttribute('data-project-title');
          var proj = findProjectByTitle(title);
          state.liveViewportObserver.unobserve(st);
          if (proj && proj.websiteUrl && proj.cardMode === 'live' && !proj.iframeVisible) {
            state.liveQueue.push({ stage: st, proj: proj });
            queuedAny = true;
          }
        }
        if (queuedAny) drainLiveQueue();
      }, { rootMargin: '80px 0px', threshold: 0.05 });

      for (var s = 0; s < stages.length; s++) {
        var stItem = findProjectByTitle(stages[s].getAttribute('data-project-title'));
        if (stItem && stItem.websiteUrl && stItem.cardMode === 'live' && !stItem.iframeVisible) {
          state.liveViewportObserver.observe(stages[s]);
        }
      }
    }

    rescaleAllLiveFrames();
  };

  var renderPortfolioFilters = function () {
    var cats = getCategories();
    var allCount = getCategoryCount('all');
    var allActive = state.activeFilter === 'all' || state.activeFilter === '0';

    var desktopEl = document.getElementById('portfolio-filters-desktop');
    if (desktopEl) {
      var dHtml = '<button type="button" class="filter-btn nowrap' + (allActive ? ' is-active' : '') + '" data-filter="all">' +
        '<span>' + escapeHtml(t('portfolio.all')) + '</span> ' +
        '<span class="font-mono tabular-nums" style="opacity:0.75">' + allCount + '</span></button>';

      for (var i = 0; i < cats.length; i++) {
        var cat = cats[i];
        var meta = getCategoryMeta(cat);
        var isAct = state.activeFilter === cat;
        dHtml += '<button type="button" class="filter-btn nowrap ' + meta.btnClass + (isAct ? ' is-active' : '') + '" data-filter="' + escapeHtml(cat) + '">' +
          '<span>' + escapeHtml(cat) + '</span> ' +
          '<span class="font-mono tabular-nums" style="opacity:0.75">' + getCategoryCount(cat) + '</span></button>';
      }
      desktopEl.innerHTML = dHtml;
    }

    var mobLabel = document.getElementById('portfolio-filter-mobile-label');
    if (mobLabel) {
      var curLabel = allActive ? t('portfolio.all') : state.activeFilter;
      mobLabel.textContent = curLabel + ' (' + getCategoryCount(allActive ? 'all' : state.activeFilter) + ')';
    }

    var mobMenu = document.getElementById('portfolio-filter-mobile-menu');
    if (mobMenu) {
      var mHtml = '<button type="button" class="filter-mob-opt' + (allActive ? ' is-active' : '') + '" data-filter="all">' +
        escapeHtml(t('portfolio.all')) + ' · ' + allCount + '</button>';
      for (var j = 0; j < cats.length; j++) {
        var cName = cats[j];
        mHtml += '<button type="button" class="filter-mob-opt' + (state.activeFilter === cName ? ' is-active' : '') + '" data-filter="' + escapeHtml(cName) + '">' +
          escapeHtml(cName) + ' · ' + getCategoryCount(cName) + '</button>';
      }
      mobMenu.innerHTML = mHtml;
      mobMenu.hidden = !state.isCategoryDropdownOpen;
    }

    var mobTrigger = document.getElementById('portfolio-filter-mobile-trigger');
    if (mobTrigger) {
      mobTrigger.setAttribute('aria-expanded', state.isCategoryDropdownOpen ? 'true' : 'false');
      mobTrigger.classList.toggle('is-open', state.isCategoryDropdownOpen);
    }
  };

  var findProjectByTitle = function (title) {
    for (var i = 0; i < state.portfolioItems.length; i++) {
      if (state.portfolioItems[i].title === title) return state.portfolioItems[i];
    }
    return null;
  };

  var renderPortfolioGrid = function () {
    var grid = document.getElementById('portfolio-grid');
    var emptyEl = document.getElementById('portfolio-empty');
    if (!grid) return;

    var items = getFilteredItems();
    if (items.length === 0) {
      grid.innerHTML = '';
      if (emptyEl) emptyEl.hidden = false;
      return;
    }
    if (emptyEl) emptyEl.hidden = true;

    var chevId = state.lang === 'fa' ? 'icon-chevron-left' : 'icon-chevron-right';
    var html = '';

    for (var i = 0; i < items.length; i++) {
      var item = items[i];
      var catMeta = getCategoryMeta(item.category);
      var domain = getDomain(item.websiteUrl || item.link);
      var hasLive = Boolean(item.websiteUrl);
      var showLiveFrame = hasLive && item.cardMode === 'live' && item.iframeVisible && !item.iframeTimedOut;
      var showLiveLoader = showLiveFrame && !item.iframeLoaded;

      var chromeRight = hasLive
        ? '<button type="button" class="mode-toggle-btn font-mono' + (item.cardMode === 'live' ? ' is-live' : '') + '" data-action="toggle-mode" data-title="' + escapeHtml(item.title) + '">' +
            escapeHtml(item.cardMode === 'live' ? t('portfolio.liveModeLabel') : t('portfolio.snapshotModeLabel')) +
          '</button>'
        : '<span class="chrome-cat-label font-mono">' + escapeHtml(item.category) + '</span>';

      var imgBlock = (!item.imgError && item.imgSrc)
        ? '<img src="' + escapeHtml(item.imgSrc) + '" alt="' + escapeHtml(item.title) + ' preview" width="640" height="480" sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 384px" loading="lazy" decoding="async" referrerpolicy="no-referrer" class="card-img" data-img-title="' + escapeHtml(item.title) + '">'
        : '';

      var fallbackHidden = (!item.imgError && item.imgSrc) ? ' hidden' : '';
      var liveBlock = '';
      if (showLiveFrame) {
        liveBlock += '<div class="live-iframe-scaler' + (item.iframeLoaded ? ' is-loaded' : '') + '">' +
          '<iframe src="' + escapeHtml(item.websiteUrl) + '" title="' + escapeHtml(item.title) + ' live website" loading="lazy" tabindex="-1" referrerpolicy="no-referrer" sandbox="allow-scripts allow-same-origin allow-forms allow-popups" class="live-iframe-frame" data-iframe-title="' + escapeHtml(item.title) + '"></iframe>' +
        '</div>';
      }
      if (showLiveLoader) {
        liveBlock += '<div class="card-live-badge">' +
          '<svg class="gh-spinner-mini" viewBox="0 0 24 24" fill="none" aria-hidden="true">' +
            '<circle cx="12" cy="12" r="9" stroke="currentColor" stroke-opacity="0.25" stroke-width="2.5"></circle>' +
            '<circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-dasharray="32 60"></circle>' +
          '</svg>' +
          '<span>' + escapeHtml(t('portfolio.loadingLiveShort')) + '</span>' +
        '</div>';
      }

      var repoAnchor = item.repoUrl
        ? '<a href="' + escapeHtml(item.repoUrl) + '" target="_blank" rel="noopener noreferrer" aria-label="GitHub Repository" class="card-mini-link"><svg class="icon-md"><use href="#icon-github"/></svg></a>'
        : '';

      var starsSpan = (item.stars && item.stars > 0)
        ? '<span class="card-meta-inline font-mono tabular-nums"><span aria-hidden="true">·</span><svg class="icon-sm text-amber"><use href="#icon-star"/></svg><span>' + escapeHtml(item.stars) + '</span></span>'
        : '';

      html += '<article class="bento-card glass-card spotlight-card project-card">' +
        '<div class="card-media" data-action="open-preview" data-title="' + escapeHtml(item.title) + '">' +
          '<div class="chrome-bar">' +
            '<div class="chrome-dots"><span class="chrome-dot r"></span><span class="chrome-dot a"></span><span class="chrome-dot g"></span></div>' +
            '<span class="chrome-domain font-mono truncate">' + escapeHtml(domain) + '</span>' +
            chromeRight +
          '</div>' +
          '<div class="live-preview-stage" data-project-title="' + escapeHtml(item.title) + '">' +
            imgBlock +
            '<div class="img-fallback"' + fallbackHidden + '>' +
              '<svg class="icon-xl text-blue"><use href="#icon-code"/></svg>' +
              '<span class="img-fallback-title truncate">' + escapeHtml(item.title) + '</span>' +
              '<span class="img-fallback-cat font-mono">' + escapeHtml(item.category) + '</span>' +
            '</div>' +
            liveBlock +
            '<div class="card-scrim">' +
              '<span style="display:inline-flex;align-items:center;gap:0.375rem"><svg class="icon-md"><use href="#icon-eye"/></svg><span>' + escapeHtml(t('portfolio.preview')) + '</span></span>' +
              '<span class="font-mono" style="opacity:0.9">' + escapeHtml(hasLive ? t('portfolio.liveWebsite') : item.category) + '</span>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="card-body">' +
          '<div>' +
            '<div class="card-title-row">' +
              '<button type="button" class="card-title-btn truncate" data-action="open-preview" data-title="' + escapeHtml(item.title) + '">' + escapeHtml(item.title) + '</button>' +
              '<div class="card-link-icons">' +
                repoAnchor +
                '<a href="' + escapeHtml(item.link) + '" target="_blank" rel="noopener noreferrer" aria-label="Open Project Link" class="card-mini-link"><svg class="icon-md"><use href="#icon-arrow-up-right"/></svg></a>' +
              '</div>' +
            '</div>' +
            '<p class="card-desc line-clamp-2">' + escapeHtml(getLocalized(item.description)) + '</p>' +
          '</div>' +
          '<div class="card-foot">' +
            '<div class="card-meta-inline">' +
              '<span class="' + catMeta.textClass + '">' + escapeHtml(item.category) + '</span>' +
              starsSpan +
            '</div>' +
            '<button type="button" class="inspect-btn ' + catMeta.textClass + '" data-action="open-preview" data-title="' + escapeHtml(item.title) + '">' +
              '<span>' + escapeHtml(t('portfolio.explore')) + '</span>' +
              '<svg class="icon-sm"><use href="#' + chevId + '"/></svg>' +
            '</button>' +
          '</div>' +
        '</div>' +
      '</article>';
    }

    grid.innerHTML = html;

    var imgs = grid.querySelectorAll('img[data-img-title]');
    for (var m = 0; m < imgs.length; m++) {
      imgs[m].addEventListener('error', function () {
        var title = this.getAttribute('data-img-title');
        var proj = findProjectByTitle(title);
        if (proj) proj.imgError = true;
        this.hidden = true;
        var fb = this.nextElementSibling;
        if (fb && fb.classList.contains('img-fallback')) fb.hidden = false;
      }, { once: true });
    }

    var frames = grid.querySelectorAll('iframe[data-iframe-title]');
    for (var f = 0; f < frames.length; f++) {
      frames[f].addEventListener('load', function () {
        var title = this.getAttribute('data-iframe-title');
        var proj = findProjectByTitle(title);
        if (proj) {
          proj.iframeLoaded = true;
          proj.iframeTimedOut = false;
        }
        var scaler = this.parentElement;
        if (scaler) scaler.classList.add('is-loaded');
        var stage = scaler ? scaler.parentElement : null;
        var loader = stage ? stage.querySelector('.card-live-badge') : null;
        if (loader) loader.hidden = true;
      }, { once: true });
    }

    observePortfolioStages();
  };

  var renderFaqs = function () {
    var list = document.getElementById('faq-list');
    if (!list) return;
    var html = '';
    for (var i = 0; i < FAQS.length; i++) {
      var faq = FAQS[i];
      var isOpen = state.activeFaq === i;
      html += '<div class="glass-card faq-item' + (isOpen ? ' is-open' : '') + '">' +
        '<button type="button" class="faq-btn" data-faq-index="' + i + '" aria-expanded="' + (isOpen ? 'true' : 'false') + '">' +
          '<span>' + escapeHtml(getLocalized(faq.q)) + '</span>' +
          '<svg class="faq-chevron"><use href="#icon-chevron-down"/></svg>' +
        '</button>' +
        '<div class="faq-panel-wrap">' +
          '<div class="faq-panel-inner">' +
            '<div class="faq-panel">' +
              '<p>' + escapeHtml(getLocalized(faq.a)) + '</p>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>';
    }
    list.innerHTML = html;
  };

  var renderModalContent = function () {
    var modal = document.getElementById('preview-modal');
    if (!modal) return;
    var item = state.activePreview;
    if (!item) {
      modal.hidden = true;
      return;
    }

    modal.hidden = false;
    var titleEl = document.getElementById('modal-title');
    var subEl = document.getElementById('modal-subtitle');
    var openLinkEl = document.getElementById('modal-open-link');
    var copyIconEl = document.getElementById('modal-copy-icon');
    var copyLabelEl = document.getElementById('modal-copy-label');
    var tabSnap = document.getElementById('modal-tab-snapshot');
    var tabLive = document.getElementById('modal-tab-live');
    var deviceGroup = document.getElementById('modal-device-group');
    var bodyEl = document.getElementById('modal-body');

    if (titleEl) titleEl.textContent = item.title;
    if (subEl) subEl.textContent = (item.category || '') + (item.websiteUrl ? ' · ' + getDomain(item.websiteUrl) : '');
    if (openLinkEl) openLinkEl.setAttribute('href', item.link || '#');
    if (copyIconEl) copyIconEl.innerHTML = '<use href="#' + (state.copiedUrl ? 'icon-check' : 'icon-copy') + '"/>';
    if (copyLabelEl) copyLabelEl.textContent = state.copiedUrl ? t('portfolio.copied') : t('portfolio.copyLink');

    if (tabSnap) {
      tabSnap.classList.toggle('is-active', state.previewMode === 'snapshot');
      tabSnap.textContent = t('portfolio.snapshotView');
    }
    if (tabLive) {
      tabLive.hidden = !item.websiteUrl;
      tabLive.classList.toggle('is-active', state.previewMode === 'live');
      tabLive.textContent = t('portfolio.liveFrameView');
    }
    if (deviceGroup) {
      deviceGroup.hidden = state.previewMode !== 'live';
      var devBtns = deviceGroup.querySelectorAll('.device-btn');
      for (var d = 0; d < devBtns.length; d++) {
        devBtns[d].classList.toggle('is-active', devBtns[d].getAttribute('data-device') === state.previewDevice);
      }
    }

    if (!bodyEl) return;

    if (state.previewMode === 'snapshot' || !item.websiteUrl) {
      var snapImg = item.imgSrc
        ? '<img src="' + escapeHtml(item.imgSrc) + '" alt="' + escapeHtml(item.title) + '" class="modal-snapshot-img">'
        : '';
      var repoBtn = item.repoUrl
        ? '<a href="' + escapeHtml(item.repoUrl) + '" target="_blank" rel="noopener noreferrer" class="modal-btn"><svg class="icon-md"><use href="#icon-github"/></svg><span>' + escapeHtml(t('portfolio.openRepo')) + '</span></a>'
        : '';

      bodyEl.innerHTML = '<div>' +
        '<div class="modal-snapshot-wrap">' + snapImg + '</div>' +
        '<div class="modal-snapshot-info">' +
          '<p style="margin:0;flex:1;min-width:14rem;font-size:0.8125rem;color:var(--text-body);line-height:1.7">' + escapeHtml(getLocalized(item.description)) + '</p>' +
          repoBtn +
        '</div>' +
      '</div>';
    } else {
      var deviceClass = state.previewDevice === 'mobile' ? ' mobile' : (state.previewDevice === 'tablet' ? ' tablet' : '');
      bodyEl.innerHTML = '<div>' +
        '<div id="modal-live-frame-wrap" class="modal-live-frame-wrap' + deviceClass + '">' +
          '<div id="modal-live-loader" class="modal-live-loader"' + (state.modalIframeLoaded ? ' hidden' : '') + '>' +
            '<div style="position:relative;width:3rem;height:3rem;display:flex;align-items:center;justify-content:center">' +
              '<svg class="gh-spinner-lg" viewBox="0 0 48 48" fill="none" aria-hidden="true">' +
                '<circle cx="24" cy="24" r="20" stroke="currentColor" stroke-opacity="0.2" stroke-width="3"></circle>' +
                '<circle cx="24" cy="24" r="20" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-dasharray="72 130"></circle>' +
              '</svg>' +
              '<svg class="icon-lg icon-spin-center"><use href="#icon-globe"/></svg>' +
            '</div>' +
            '<span class="font-mono" style="font-size:0.75rem;color:#93c5fd" dir="ltr">' + escapeHtml(getDomain(item.websiteUrl)) + '</span>' +
            '<span style="font-size:0.8125rem;font-weight:600">' + escapeHtml(t('portfolio.loadingLiveSite')) + '</span>' +
          '</div>' +
          '<iframe id="modal-live-iframe" src="' + escapeHtml(item.websiteUrl) + '" title="' + escapeHtml(item.title) + '" referrerpolicy="no-referrer"></iframe>' +
        '</div>' +
        '<p class="modal-notice">' + escapeHtml(t('portfolio.iframeNotice')) + '</p>' +
      '</div>';

      var iframeEl = document.getElementById('modal-live-iframe');
      if (iframeEl) {
        iframeEl.addEventListener('load', function () {
          state.modalIframeLoaded = true;
          var loader = document.getElementById('modal-live-loader');
          if (loader) loader.hidden = true;
        }, { once: true });
      }
    }
  };

  var openPreview = function (item) {
    if (!item) return;
    state.activePreview = item;
    state.previewMode = item.websiteUrl ? 'live' : 'snapshot';
    state.previewDevice = 'desktop';
    state.modalIframeLoaded = false;
    state.copiedUrl = false;
    try {
      document.body.style.overflow = 'hidden';
    } catch (e) {}
    renderModalContent();
  };

  var closePreview = function () {
    if (!state.activePreview) return;
    state.activePreview = null;
    state.modalIframeLoaded = false;
    var bodyEl = document.getElementById('modal-body');
    if (bodyEl) bodyEl.innerHTML = '';
    try {
      document.body.style.overflow = '';
    } catch (e) {}
    renderModalContent();
  };

  var startTypewriter = function () {
    var typedEl = document.getElementById('typed-text');
    if (!typedEl) return;

    var step = function () {
      if (!state.typedStrings || state.typedStrings.length === 0) return;
      if (state.stringIndex >= state.typedStrings.length) state.stringIndex = 0;
      var current = state.typedStrings[state.stringIndex];

      state.typedText = state.isDeleting
        ? current.substring(0, state.typedText.length - 1)
        : current.substring(0, state.typedText.length + 1);

      typedEl.textContent = state.typedText;

      var speed = state.isDeleting ? 45 : 90;
      if (!state.isDeleting && state.typedText === current) {
        speed = 1900;
        state.isDeleting = true;
      } else if (state.isDeleting && state.typedText === '') {
        state.isDeleting = false;
        state.stringIndex = (state.stringIndex + 1) % state.typedStrings.length;
        speed = 420;
      }
      if (state.typeTimeout) clearTimeout(state.typeTimeout);
      state.typeTimeout = setTimeout(step, speed);
    };

    if (state.typeTimeout) clearTimeout(state.typeTimeout);
    step();
  };

  var applyStaticTranslations = function () {
    var nodes = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < nodes.length; i++) {
      var key = nodes[i].getAttribute('data-i18n');
      if (key) nodes[i].textContent = t(key);
    }

    var isFa = state.lang === 'fa';
    var themeLabels = document.querySelectorAll('[data-theme-label]');
    for (var j = 0; j < themeLabels.length; j++) {
      var mode = themeLabels[j].getAttribute('data-theme-label');
      if (mode === 'light') themeLabels[j].textContent = isFa ? 'روشن' : 'Light';
      else if (mode === 'dark') themeLabels[j].textContent = isFa ? 'تاریک' : 'Dark';
      else if (mode === 'system') themeLabels[j].textContent = isFa ? 'سیستم' : 'System';
    }

    var aboutChev = document.getElementById('about-email-chevron');
    if (aboutChev) aboutChev.innerHTML = '<use href="#' + (isFa ? 'icon-chevron-left' : 'icon-chevron-right') + '"/>';

    var footerLangLinks = document.querySelectorAll('[data-set-lang]');
    for (var k = 0; k < footerLangLinks.length; k++) {
      footerLangLinks[k].classList.toggle('is-current', footerLangLinks[k].getAttribute('data-set-lang') === state.lang);
    }
  };

  var applyLang = function () {
    var isFa = state.lang === 'fa';
    document.documentElement.lang = state.lang;
    document.documentElement.dir = isFa ? 'rtl' : 'ltr';

    var langToggleBtn = document.getElementById('lang-toggle-btn');
    if (langToggleBtn) {
      langToggleBtn.setAttribute(
        'aria-label',
        isFa ? 'تغییر زبان به انگلیسی (Switch to English)' : 'تغییر زبان به فارسی (Switch to Persian)'
      );
    }

    var titleText = isFa
      ? 'علیرضا هرجی | طراح سایت، متخصص وردپرس و بک‌اند'
      : 'Alireza Haraji | Web Design, WordPress & Backend';
    var descText = isFa
      ? 'علیرضا هرجی؛ طراح سایت، متخصص وردپرس و فروشگاه اینترنتی ووکامرس و برنامه‌نویس PHP و پایتون. نمونه‌کارهای زنده و سفارش طراحی سایت.'
      : 'Alireza Haraji — Web Designer, WordPress & WooCommerce Store Developer, and PHP/Laravel/Python Backend Engineer. Explore live projects and hire via Telegram.';

    document.title = titleText;

    var hasLangQuery = false;
    try {
      hasLangQuery = new URLSearchParams(window.location.search).has('lang');
    } catch (e) {}
    var resolvedCanonical = hasLangQuery
      ? ('https://www.exxondev.ir/?lang=' + state.lang)
      : 'https://www.exxondev.ir/';

    var setMeta = function (selector, attr, val) {
      var el = document.querySelector(selector);
      if (el) el.setAttribute(attr, val);
    };
    setMeta('meta[name="description"]', 'content', descText);
    setMeta('meta[property="og:title"]', 'content', titleText);
    setMeta('meta[property="og:description"]', 'content', descText);
    setMeta('meta[property="og:locale"]', 'content', isFa ? 'fa_IR' : 'en_US');
    setMeta('meta[property="og:locale:alternate"]', 'content', isFa ? 'en_US' : 'fa_IR');
    setMeta('meta[name="twitter:title"]', 'content', titleText);
    setMeta('meta[name="twitter:description"]', 'content', descText);
    setMeta('meta[name="twitter:url"]', 'content', resolvedCanonical);
    setMeta('link[rel="canonical"]', 'href', resolvedCanonical);
    setMeta('meta[property="og:url"]', 'content', resolvedCanonical);

    state.typedStrings = isFa
      ? ['متخصص پایتون', 'طراح سایت و فروشگاه اینترنتی', 'متخصص وردپرس و ووکامرس', 'برنامه‌نویس PHP و لاراول']
      : ['Python & API Engineer', 'Web & E-Commerce Designer', 'WordPress & WooCommerce Specialist', 'PHP & Laravel Developer'];
    state.stringIndex = 0;
    state.typedText = '';
    state.isDeleting = false;

    applyStaticTranslations();
    var suffixEl = document.getElementById('hero-type-suffix');
    if (suffixEl) suffixEl.hidden = !t('hero.suffix');

    updateAllUserBindings();
    renderHeroContrib();
    renderHeroPillars();
    renderSkills();
    renderResume();
    renderPortfolioFilters();
    renderPortfolioGrid();
    renderFaqs();
    refreshScrollReveals();
    computeSectionOffsets();
    if (state.activePreview) renderModalContent();
    startTypewriter();
  };

  var setLang = function (newLang, updateUrl) {
    if (newLang !== 'fa' && newLang !== 'en') return;
    toggleMobileMenu(false);
    state.lang = newLang;
    try {
      localStorage.setItem('app_lang', newLang);
    } catch (e) {}
    if (updateUrl) {
      try {
        if (window.history && window.history.replaceState) {
          var url = new URL(window.location.href);
          url.searchParams.set('lang', newLang);
          window.history.replaceState(null, '', url.pathname + url.search + url.hash);
        }
      } catch (e) {}
    }
    applyLang();
  };

  var revealSkillBars = function () {
    state.skillsVisible = true;
    var langTrack = document.querySelector('#gh-lang-box .gh-lang-track');
    if (langTrack) langTrack.classList.add('is-revealed');
    var bars = document.querySelectorAll('#skills-grid .skill-bar-fill[data-scale]');
    for (var i = 0; i < bars.length; i++) {
      bars[i].style.transform = 'scaleX(' + bars[i].getAttribute('data-scale') + ')';
    }
  };

  var initSkillObserver = function () {
    var skillSection = document.getElementById('skill');
    if (!skillSection || typeof IntersectionObserver === 'undefined') {
      revealSkillBars();
      return;
    }

    var observer = new IntersectionObserver(function (entries) {
      for (var i = 0; i < entries.length; i++) {
        if (entries[i].isIntersecting) {
          revealSkillBars();
          observer.unobserve(skillSection);
          break;
        }
      }
    }, { threshold: 0.08 });

    observer.observe(skillSection);
    setTimeout(revealSkillBars, 1200);
  };

  var refreshScrollReveals = function () {
    var nodes = document.querySelectorAll(
      '#about .bento-card, #skill .bento-card, #skill .gh-lang-box, #resume .timeline-item, #portfolio .project-card, #faq .faq-item, .footer-cta'
    );
    var reduced = false;
    try {
      reduced = Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    } catch (e) {}

    if (reduced || typeof IntersectionObserver === 'undefined') {
      for (var r = 0; r < nodes.length; r++) {
        nodes[r].classList.remove('reveal-item');
        nodes[r].classList.add('is-revealed');
      }
      return;
    }

    if (!state.revealObserver) {
      state.revealObserver = new IntersectionObserver(function (entries) {
        for (var i = 0; i < entries.length; i++) {
          if (entries[i].isIntersecting) {
            entries[i].target.classList.add('is-revealed');
            state.revealObserver.unobserve(entries[i].target);
          }
        }
      }, { rootMargin: '0px 0px -36px 0px', threshold: 0.04 });
    }

    for (var j = 0; j < nodes.length; j++) {
      var el = nodes[j];
      if (el.classList.contains('is-revealed')) continue;
      el.classList.add('reveal-item');
      el.style.setProperty('--reveal-delay', ((j % 4) * 55) + 'ms');
      state.revealObserver.observe(el);
    }
  };

  var initSpotlight = function () {
    try {
      var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      var finePointer = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
      if (reduced || !finePointer) return;
    } catch (e) {
      return;
    }

    var rafId = null;
    var pendingEvent = null;
    var activeTiltCard = null;

    var clearCardTilt = function (card) {
      if (!card) return;
      card.style.removeProperty('--tilt-x');
      card.style.removeProperty('--tilt-y');
    };

    var updateCoords = function () {
      rafId = null;
      if (!pendingEvent) return;
      var e = pendingEvent;
      pendingEvent = null;

      var hero = document.getElementById('hero');
      if (hero) {
        var hRect = hero.getBoundingClientRect();
        if (e.clientY >= hRect.top && e.clientY <= hRect.bottom) {
          hero.style.setProperty('--hero-x', Math.round(e.clientX - hRect.left) + 'px');
          hero.style.setProperty('--hero-y', Math.round(e.clientY - hRect.top) + 'px');
        }
      }

      var card = e.target && e.target.closest ? e.target.closest('.spotlight-card') : null;
      if (activeTiltCard && activeTiltCard !== card) {
        clearCardTilt(activeTiltCard);
      }
      activeTiltCard = card;

      if (card) {
        var rect = card.getBoundingClientRect();
        if (rect.width > 0 && rect.height > 0) {
          var relX = e.clientX - rect.left;
          var relY = e.clientY - rect.top;
          card.style.setProperty('--spot-x', Math.round(relX) + 'px');
          card.style.setProperty('--spot-y', Math.round(relY) + 'px');
          if (card.classList.contains('bento-card')) {
            var nx = (relX / rect.width - 0.5) * 2;
            var ny = (relY / rect.height - 0.5) * 2;
            card.style.setProperty('--tilt-x', (-ny * 2.2).toFixed(2) + 'deg');
            card.style.setProperty('--tilt-y', (nx * 2.4).toFixed(2) + 'deg');
          }
        }
      }
    };

    document.addEventListener('pointermove', function (e) {
      pendingEvent = e;
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateCoords);
      }
    }, { passive: true });

    document.addEventListener('pointerleave', function () {
      clearCardTilt(activeTiltCard);
      activeTiltCard = null;
    }, { passive: true });
  };

  var computeSectionOffsets = function () {
    var ids = ['faq', 'portfolio', 'resume', 'skill', 'about', 'hero'];
    var list = [];
    for (var i = 0; i < ids.length; i++) {
      var el = document.getElementById(ids[i]);
      if (el) list.push({ id: ids[i], top: el.offsetTop });
    }
    state.sectionOffsets = list;
  };

  var updateScrollState = function () {
    var scrollY = window.scrollY || document.documentElement.scrollTop || 0;
    var docHeight = document.documentElement.scrollHeight - window.innerHeight;
    var progress = docHeight > 0 ? Math.min(100, Math.max(0, Math.round((scrollY / docHeight) * 100))) : 0;

    var bar = document.getElementById('scroll-progress-bar');
    if (bar) bar.style.transform = 'scaleX(' + (progress / 100).toFixed(3) + ')';

    var scrollTopBtn = document.getElementById('scroll-top');
    if (scrollTopBtn) scrollTopBtn.hidden = scrollY <= 140;

    var ringCircle = document.getElementById('scroll-ring-circle');
    if (ringCircle) {
      ringCircle.setAttribute('stroke-dashoffset', (131.95 - (131.95 * progress / 100)).toFixed(2));
    }

    if (state.sectionOffsets.length === 0) computeSectionOffsets();
    var pos = scrollY + 220;
    var nextActive = 'hero';
    for (var i = 0; i < state.sectionOffsets.length; i++) {
      if (state.sectionOffsets[i].top <= pos) {
        nextActive = state.sectionOffsets[i].id;
        break;
      }
    }

    if (nextActive !== state.activeSection) {
      state.activeSection = nextActive;
      var navLinks = document.querySelectorAll('#navmenu .nav-link');
      for (var n = 0; n < navLinks.length; n++) {
        var href = navLinks[n].getAttribute('href') || '';
        navLinks[n].classList.toggle('is-active', href === '#' + nextActive);
      }
    }
  };

  var updateRoundedFavicon = function (avatarUrl) {
    if (!avatarUrl) return;
    var img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = function () {
      try {
        var size = 192;
        var canvas = document.createElement('canvas');
        canvas.width = size;
        canvas.height = size;
        var ctx = canvas.getContext('2d');
        if (!ctx) return;

        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
        ctx.clearRect(0, 0, size, size);

        var r = Math.round(size * 0.20);
        var drawRect = function (x, y, w, h, rad) {
          ctx.beginPath();
          if (typeof ctx.roundRect === 'function') {
            ctx.roundRect(x, y, w, h, rad);
          } else {
            ctx.moveTo(x + rad, y);
            ctx.lineTo(x + w - rad, y);
            ctx.quadraticCurveTo(x + w, y, x + w, y + rad);
            ctx.lineTo(x + w, y + h - rad);
            ctx.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
            ctx.lineTo(x + rad, y + h);
            ctx.quadraticCurveTo(x, y + h, x, y + h - rad);
            ctx.lineTo(x, y + rad);
            ctx.quadraticCurveTo(x, y, x + rad, y);
          }
          ctx.closePath();
        };

        ctx.save();
        drawRect(0, 0, size, size, r);
        ctx.clip();
        ctx.drawImage(img, 0, 0, size, size);
        ctx.restore();

        drawRect(0.75, 0.75, size - 1.5, size - 1.5, r);
        ctx.lineWidth = 1.5;
        ctx.strokeStyle = 'rgba(37, 99, 235, 0.75)';
        ctx.stroke();

        var dataUrl = canvas.toDataURL('image/png');
        var links = document.querySelectorAll("link[rel*='icon']");
        for (var i = 0; i < links.length; i++) {
          links[i].href = dataUrl;
        }
      } catch (e) {}
    };
    img.src = avatarUrl;
  };

  var applySocialAccounts = function (list) {
    if (!Array.isArray(list) || list.length === 0) return;
    state.socialAccounts = list.map(function (item) {
      var meta = getSocialMeta(item.provider, item.url);
      return {
        provider: item.provider,
        url: item.url,
        title: meta.title,
        iconId: meta.iconId,
        hoverClass: meta.hoverClass
      };
    });
  };

  var mergeRepos = function (repos) {
    if (!Array.isArray(repos)) return;
    for (var i = 0; i < repos.length; i++) {
      var repo = repos[i];
      if (!repo || !repo.name) continue;
      var lower = repo.name.toLowerCase();
      if (lower === 'alirezaevil81' || lower === 'alirezaevil81.github.io') continue;

      var category = repo.language || 'Open Source';
      var imgSrc = '';
      if (repo.id === 825470024 || lower.indexOf('bilmakh') !== -1) imgSrc = ASSET_BASE + 'assets/img/portfolio/bilmakh.webp';
      else if (repo.id === 756756391 || lower.indexOf('freepik') !== -1) imgSrc = ASSET_BASE + 'assets/img/portfolio/freepik-geter.webp';
      else if (repo.id === 1047266466 || lower.indexOf('weblog') !== -1) imgSrc = ASSET_BASE + 'assets/img/portfolio/weblog-plus.webp';
      else if (lower === 'market-ir') imgSrc = ASSET_BASE + 'assets/img/portfolio/market-ir.webp';
      else if (lower === 'rasta') imgSrc = ASSET_BASE + 'assets/img/portfolio/rasta.webp';
      else if (lower === 'weather-pro') imgSrc = ASSET_BASE + 'assets/img/portfolio/weather-pro.webp';
      else if (lower === 'instagrapi-cli-bot') imgSrc = ASSET_BASE + 'assets/img/portfolio/instagrapi-cli-bot.webp';

      var websiteUrl = null;
      if (repo.homepage && typeof repo.homepage === 'string' && repo.homepage.trim() !== '') {
        var hp = repo.homepage.trim();
        if (hp.indexOf('http://') !== 0 && hp.indexOf('https://') !== 0) hp = 'https://' + hp;
        websiteUrl = hp
          .replace(/^http:\/\//i, 'https://')
          .replace(/https?:\/\/alirezaevil81\.github\.io\/?/i, 'https://www.exxondev.ir/')
          .replace(/https?:\/\/exxondev\.ir\/?/i, 'https://www.exxondev.ir/');
      } else if (repo.description) {
        var match = repo.description.match(/https?:\/\/[^\s]+/i);
        if (match) {
          websiteUrl = match[0]
            .replace(/^http:\/\//i, 'https://')
            .replace(/https?:\/\/alirezaevil81\.github\.io\/?/i, 'https://www.exxondev.ir/');
        }
      }

      var existing = null;
      for (var k = 0; k < state.portfolioItems.length; k++) {
        if (state.portfolioItems[k].title.toLowerCase() === lower) {
          existing = state.portfolioItems[k];
          break;
        }
      }

      if (existing) {
        existing.stars = repo.stargazers_count;
        existing.forks = repo.forks_count;
        if (repo.html_url) existing.repoUrl = repo.html_url;
        if (websiteUrl && !existing.websiteUrl) existing.websiteUrl = websiteUrl;
      } else {
        state.portfolioItems.push({
          imgSrc: imgSrc,
          websiteUrl: websiteUrl,
          cardMode: websiteUrl ? 'live' : 'image',
          iframeVisible: false,
          iframeLoaded: false,
          iframeTimedOut: false,
          title: repo.name,
          description: repo.description || 'Open-source repository on GitHub',
          link: websiteUrl || repo.html_url,
          repoUrl: repo.html_url,
          category: category,
          stars: repo.stargazers_count,
          forks: repo.forks_count,
          imgError: !imgSrc
        });
      }
    }
  };

  var syncGitHubInBackground = function (cachedUser, cachedSocial, cachedRepos) {
    var syncBar = document.getElementById('bg-sync-bar');
    var syncFill = document.getElementById('bg-sync-fill');
    if (syncBar && syncFill) {
      syncBar.hidden = false;
      syncFill.style.width = '42%';
    }

    var fetchJson = function (url) {
      var controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
      var timer = controller ? setTimeout(function () { controller.abort(); }, 4500) : null;
      return fetch(url, controller ? { signal: controller.signal } : undefined)
        .then(function (res) { return res.ok ? res.json() : null; })
        .catch(function () { return null; })
        .finally(function () { if (timer) clearTimeout(timer); });
    };

    Promise.all([
      fetchJson('https://api.github.com/users/alirezaevil81'),
      fetchJson('https://api.github.com/users/alirezaevil81/social_accounts'),
      fetchJson('https://api.github.com/users/alirezaevil81/repos?per_page=100&sort=updated')
    ]).then(function (results) {
      var userVal = results[0];
      var socialVal = results[1];
      var repoVal = results[2];

      var nextUser = cachedUser;
      if (userVal && userVal.login) {
        nextUser = userVal;
        for (var key in userVal) {
          if (Object.prototype.hasOwnProperty.call(userVal, key)) state.user[key] = userVal[key];
        }
      }

      var nextSocial = cachedSocial;
      if (Array.isArray(socialVal) && socialVal.length > 0) {
        nextSocial = socialVal;
        applySocialAccounts(socialVal);
      }

      var nextRepos = cachedRepos;
      if (Array.isArray(repoVal)) {
        nextRepos = repoVal.map(function (r) {
          return {
            id: r.id,
            name: r.name,
            language: r.language,
            homepage: r.homepage,
            description: r.description,
            html_url: r.html_url,
            stargazers_count: r.stargazers_count,
            forks_count: r.forks_count
          };
        });
        mergeRepos(nextRepos);
      }

      if (syncFill) syncFill.style.width = '100%';
      updateAllUserBindings();
      renderSocialButtons();
      renderPortfolioFilters();
      renderPortfolioGrid();

      try {
        localStorage.setItem('gh_portfolio_cache_v2', JSON.stringify({
          timestamp: Date.now(),
          user: nextUser,
          socialAccounts: nextSocial,
          repos: nextRepos
        }));
      } catch (e) {}
    }).finally(function () {
      setTimeout(function () {
        if (syncBar) syncBar.hidden = true;
        if (syncFill) syncFill.style.width = '0%';
      }, 280);
    });
  };

  var bindEvents = function () {
    var langBtn = document.getElementById('lang-toggle-btn');
    if (langBtn) {
      langBtn.addEventListener('click', function () {
        setLang(state.lang === 'fa' ? 'en' : 'fa', true);
      });
    }

    var themeBtn = document.getElementById('theme-toggle-btn');
    if (themeBtn) {
      themeBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        toggleThemeMenu();
      });
    }

    var themeMenu = document.getElementById('theme-dropdown-menu');
    if (themeMenu) {
      themeMenu.addEventListener('click', function (e) {
        var opt = e.target.closest ? e.target.closest('.theme-opt[data-theme]') : null;
        if (!opt) return;
        setTheme(opt.getAttribute('data-theme'));
        toggleThemeMenu(false);
      });
    }

    var mobileBtn = document.getElementById('mobile-menu-btn');
    if (mobileBtn) {
      mobileBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        toggleMobileMenu();
      });
    }

    var mobileDrawer = document.getElementById('mobile-nav-drawer');
    if (mobileDrawer) {
      mobileDrawer.addEventListener('click', function (e) {
        if (e.target.closest && e.target.closest('a')) toggleMobileMenu(false);
      });
    }

    document.addEventListener('click', function (e) {
      var target = e.target && e.target.closest ? e.target : null;
      if (state.openThemeMenu && (!target || !target.closest('#theme-picker-wrap'))) {
        toggleThemeMenu(false);
      }
      if (state.isMobileMenuOpen && (!target || !target.closest('#header'))) {
        toggleMobileMenu(false);
      }
      if (state.isCategoryDropdownOpen && (!target || !target.closest('#portfolio-filter-mobile'))) {
        state.isCategoryDropdownOpen = false;
        renderPortfolioFilters();
      }
    });

    var desktopFilters = document.getElementById('portfolio-filters-desktop');
    if (desktopFilters) {
      desktopFilters.addEventListener('click', function (e) {
        var btn = e.target.closest ? e.target.closest('.filter-btn[data-filter]') : null;
        if (!btn) return;
        state.activeFilter = btn.getAttribute('data-filter') || 'all';
        renderPortfolioFilters();
        renderPortfolioGrid();
        refreshScrollReveals();
        computeSectionOffsets();
      });
    }

    var mobTrigger = document.getElementById('portfolio-filter-mobile-trigger');
    if (mobTrigger) {
      mobTrigger.addEventListener('click', function (e) {
        e.stopPropagation();
        state.isCategoryDropdownOpen = !state.isCategoryDropdownOpen;
        renderPortfolioFilters();
      });
    }

    var mobMenu = document.getElementById('portfolio-filter-mobile-menu');
    if (mobMenu) {
      mobMenu.addEventListener('click', function (e) {
        var opt = e.target.closest ? e.target.closest('.filter-mob-opt[data-filter]') : null;
        if (!opt) return;
        state.activeFilter = opt.getAttribute('data-filter') || 'all';
        state.isCategoryDropdownOpen = false;
        renderPortfolioFilters();
        renderPortfolioGrid();
        refreshScrollReveals();
        computeSectionOffsets();
      });
    }

    var emptyReset = document.getElementById('portfolio-empty-reset');
    if (emptyReset) {
      emptyReset.addEventListener('click', function () {
        state.activeFilter = 'all';
        renderPortfolioFilters();
        renderPortfolioGrid();
        refreshScrollReveals();
        computeSectionOffsets();
      });
    }

    var portfolioGrid = document.getElementById('portfolio-grid');
    if (portfolioGrid) {
      portfolioGrid.addEventListener('click', function (e) {
        var modeBtn = e.target.closest ? e.target.closest('[data-action="toggle-mode"]') : null;
        if (modeBtn) {
          e.stopPropagation();
          var targetProj = findProjectByTitle(modeBtn.getAttribute('data-title'));
          if (!targetProj || !targetProj.websiteUrl) return;
          if (targetProj.cardMode === 'live') {
            targetProj.cardMode = 'image';
          } else {
            targetProj.cardMode = 'live';
            targetProj.iframeVisible = true;
            targetProj.iframeTimedOut = false;
            setTimeout(function () {
              if (!targetProj.iframeLoaded && targetProj.iframeVisible) {
                targetProj.iframeTimedOut = true;
                renderPortfolioGrid();
              }
            }, 9000);
          }
          renderPortfolioGrid();
          return;
        }

        if (e.target.closest && e.target.closest('a')) return;

        var previewTrigger = e.target.closest ? e.target.closest('[data-action="open-preview"]') : null;
        if (previewTrigger) {
          var proj = findProjectByTitle(previewTrigger.getAttribute('data-title'));
          if (proj) openPreview(proj);
        }
      });
    }

    var faqList = document.getElementById('faq-list');
    if (faqList) {
      faqList.addEventListener('click', function (e) {
        var btn = e.target.closest ? e.target.closest('.faq-btn[data-faq-index]') : null;
        if (!btn) return;
        var idx = parseInt(btn.getAttribute('data-faq-index'), 10);
        state.activeFaq = state.activeFaq === idx ? null : idx;
        var items = faqList.querySelectorAll('.faq-item');
        for (var q = 0; q < items.length; q++) {
          var itemBtn = items[q].querySelector('.faq-btn[data-faq-index]');
          var openNow = state.activeFaq === q;
          items[q].classList.toggle('is-open', openNow);
          if (itemBtn) itemBtn.setAttribute('aria-expanded', openNow ? 'true' : 'false');
        }
        setTimeout(computeSectionOffsets, 300);
      });
    }

    var modal = document.getElementById('preview-modal');
    if (modal) {
      modal.addEventListener('click', function (e) {
        if (e.target === modal) closePreview();
      });
    }

    var modalCloseBtn = document.getElementById('modal-close-btn');
    if (modalCloseBtn) modalCloseBtn.addEventListener('click', closePreview);

    var modalCopyBtn = document.getElementById('modal-copy-btn');
    if (modalCopyBtn) {
      modalCopyBtn.addEventListener('click', function () {
        if (!state.activePreview || !state.activePreview.link) return;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(state.activePreview.link).then(function () {
            state.copiedUrl = true;
            var icon = document.getElementById('modal-copy-icon');
            var lbl = document.getElementById('modal-copy-label');
            if (icon) icon.innerHTML = '<use href="#icon-check"/>';
            if (lbl) lbl.textContent = t('portfolio.copied');
            setTimeout(function () {
              state.copiedUrl = false;
              if (state.activePreview) {
                var i2 = document.getElementById('modal-copy-icon');
                var l2 = document.getElementById('modal-copy-label');
                if (i2) i2.innerHTML = '<use href="#icon-copy"/>';
                if (l2) l2.textContent = t('portfolio.copyLink');
              }
            }, 1800);
          }).catch(function () {});
        }
      });
    }

    var tabSnap = document.getElementById('modal-tab-snapshot');
    if (tabSnap) {
      tabSnap.addEventListener('click', function () {
        state.previewMode = 'snapshot';
        renderModalContent();
      });
    }
    var tabLive = document.getElementById('modal-tab-live');
    if (tabLive) {
      tabLive.addEventListener('click', function () {
        state.previewMode = 'live';
        state.modalIframeLoaded = false;
        renderModalContent();
      });
    }

    var deviceGroup = document.getElementById('modal-device-group');
    if (deviceGroup) {
      deviceGroup.addEventListener('click', function (e) {
        var btn = e.target.closest ? e.target.closest('.device-btn[data-device]') : null;
        if (!btn) return;
        state.previewDevice = btn.getAttribute('data-device') || 'desktop';
        var allBtns = deviceGroup.querySelectorAll('.device-btn');
        for (var i = 0; i < allBtns.length; i++) {
          allBtns[i].classList.toggle('is-active', allBtns[i] === btn);
        }
        var wrap = document.getElementById('modal-live-frame-wrap');
        if (wrap) {
          wrap.classList.remove('tablet', 'mobile');
          if (state.previewDevice === 'tablet' || state.previewDevice === 'mobile') {
            wrap.classList.add(state.previewDevice);
          }
        }
      });
    }

    var scrollTopBtn = document.getElementById('scroll-top');
    if (scrollTopBtn) {
      scrollTopBtn.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    var footerLangs = document.querySelectorAll('[data-set-lang]');
    for (var l = 0; l < footerLangs.length; l++) {
      footerLangs[l].addEventListener('click', function (e) {
        e.preventDefault();
        setLang(this.getAttribute('data-set-lang'), true);
      });
    }

    var scrollRaf = null;
    window.addEventListener('scroll', function () {
      if (!scrollRaf) {
        scrollRaf = window.requestAnimationFrame(function () {
          scrollRaf = null;
          updateScrollState();
        });
      }
    }, { passive: true });

    window.addEventListener('resize', function () {
      if (window.innerWidth >= 1024 && state.isMobileMenuOpen) toggleMobileMenu(false);
      rescaleAllLiveFrames();
      computeSectionOffsets();
    }, { passive: true });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        if (state.activePreview) closePreview();
        if (state.openThemeMenu) toggleThemeMenu(false);
        if (state.isMobileMenuOpen) toggleMobileMenu(false);
        if (state.isCategoryDropdownOpen) {
          state.isCategoryDropdownOpen = false;
          renderPortfolioFilters();
        }
      }
    });
  };

  var boot = function () {
    applyTheme();
    if (window.matchMedia) {
      var mq = window.matchMedia('(prefers-color-scheme: dark)');
      var onScheme = function () {
        if (state.theme === 'system') applyTheme();
      };
      if (typeof mq.addEventListener === 'function') mq.addEventListener('change', onScheme);
      else if (typeof mq.addListener === 'function') mq.addListener(onScheme);
    }

    renderMarquee();
    applyLang();
    renderSocialButtons();
    bindEvents();
    initSkillObserver();
    initSpotlight();
    computeSectionOffsets();
    updateScrollState();

    var markLoadedAndDrain = function () {
      state.pageLoaded = true;
      drainLiveQueue();
    };
    if (document.readyState === 'complete') {
      setTimeout(markLoadedAndDrain, 260);
    } else {
      window.addEventListener('load', function () {
        setTimeout(markLoadedAndDrain, 260);
      }, { once: true });
    }

    var preloader = document.getElementById('gh-preloader');
    if (preloader) {
      var dismissPreloader = function () {
        preloader.classList.add('is-done');
        preloader.setAttribute('aria-hidden', 'true');
      };
      if (typeof window.requestAnimationFrame === 'function') {
        window.requestAnimationFrame(function () { setTimeout(dismissPreloader, 160); });
      } else {
        setTimeout(dismissPreloader, 160);
      }
    }

    if (window.location.hash) {
      var target = document.querySelector(window.location.hash);
      if (target) {
        setTimeout(function () {
          window.scrollTo({ top: Math.max(0, target.offsetTop - 76), behavior: 'smooth' });
        }, 100);
      }
    }

    var localAvatar = ASSET_BASE + 'assets/img/avatar.webp';
    if (typeof window.requestIdleCallback === 'function') {
      window.requestIdleCallback(function () { updateRoundedFavicon(localAvatar); }, { timeout: 1500 });
    } else {
      setTimeout(function () { updateRoundedFavicon(localAvatar); }, 400);
    }

    var CACHE_TTL_MS = 30 * 60 * 1000;
    var cached = null;
    try {
      var raw = localStorage.getItem('gh_portfolio_cache_v2');
      if (raw) cached = JSON.parse(raw);
    } catch (e) {}

    var cacheFresh = false;
    var cachedUser = null;
    var cachedSocial = null;
    var cachedRepos = null;

    if (cached && typeof cached === 'object') {
      if (cached.user && cached.user.login) {
        cachedUser = cached.user;
        for (var k in cached.user) {
          if (Object.prototype.hasOwnProperty.call(cached.user, k)) state.user[k] = cached.user[k];
        }
        if (!state.user.avatar_url) state.user.avatar_url = localAvatar;
      }
      if (Array.isArray(cached.socialAccounts) && cached.socialAccounts.length > 0) {
        cachedSocial = cached.socialAccounts;
        applySocialAccounts(cached.socialAccounts);
      }
      if (Array.isArray(cached.repos) && cached.repos.length > 0) {
        cachedRepos = cached.repos;
        mergeRepos(cached.repos);
      }
      if (cachedUser || cachedSocial || cachedRepos) {
        updateAllUserBindings();
        renderSocialButtons();
        renderPortfolioFilters();
        renderPortfolioGrid();
      }
      if (cached.timestamp && (Date.now() - cached.timestamp) < CACHE_TTL_MS && cachedUser && cachedRepos) {
        cacheFresh = true;
      }
    }

    if (!cacheFresh) {
      var runIdleSync = function () {
        if (typeof window.requestIdleCallback === 'function') {
          window.requestIdleCallback(function () { syncGitHubInBackground(cachedUser, cachedSocial, cachedRepos); }, { timeout: 2500 });
        } else {
          setTimeout(function () { syncGitHubInBackground(cachedUser, cachedSocial, cachedRepos); }, 1500);
        }
      };
      if (document.readyState === 'complete') {
        setTimeout(runIdleSync, 1400);
      } else {
        window.addEventListener('load', function () { setTimeout(runIdleSync, 1400); }, { once: true });
      }
    }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();