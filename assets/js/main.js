const resolveAssetBase = () => {
    try {
        return window.location.protocol === 'file:' ? '' : '/';
    } catch (e) {
        return '/';
    }
};

const ASSET_BASE = resolveAssetBase();

const resolveInitialLang = () => {
    try {
        const params = new URLSearchParams(window.location.search);
        const queryLang = params.get('lang');
        if (queryLang === 'fa' || queryLang === 'en') return queryLang;
    } catch (e) {}

    try {
        const saved = localStorage.getItem('app_lang');
        if (saved === 'fa' || saved === 'en') return saved;
    } catch (e) {}

    try {
        const browserLangs = (navigator.languages && navigator.languages.length > 0)
            ? navigator.languages
            : [navigator.language || navigator.userLanguage || 'en'];
        for (const l of browserLangs) {
            if (typeof l === 'string' && l.toLowerCase().startsWith('fa')) {
                return 'fa';
            }
        }
    } catch (e) {}

    return 'en';
};

const registerPortfolioApp = () => {
    if (typeof Alpine === 'undefined' || !Alpine.data) return;

    Alpine.data('portfolioApp', () => ({
        isMobileMenuOpen: false,
        showScrollTop: false,
        scrollProgress: 0,
        activeSection: 'hero',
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

        get isHireable() {
            return Boolean(this.user && this.user.hireable === true);
        },

        get displayName() {
            return this.lang === 'fa' ? 'علیرضا هرجی' : (this.user?.name || 'Alireza Haraji');
        },

        get userEmail() {
            return (this.user && this.user.email) ? this.user.email : 'alirezask385@gmail.com';
        },

        get telegramUrl() {
            const found = (this.socialAccounts || []).find(
                (s) => s.provider === 'telegram' || (s.url && s.url.toLowerCase().includes('t.me'))
            );
            return found ? found.url : 'https://t.me/alirezaharaji';
        },

        get userLocation() {
            if (this.lang === 'fa') {
                if (this.user?.location) {
                    return this.user.location
                        .replace(/Iran/gi, 'ایران')
                        .replace(/Mazandaran/gi, 'مازندران')
                        .replace(/Nowshahr/gi, 'نوشهر')
                        .replace(/\s*,\s*/g, '، ');
                }
                return 'ایران، مازندران، نوشهر';
            }
            return this.user?.location || 'Nowshahr, Mazandaran, Iran';
        },

        get userBlogUrl() {
            const b = this.user?.blog || 'www.exxondev.ir';
            return (b.startsWith('http://') || b.startsWith('https://')) ? b : 'https://' + b;
        },

        get userBlogTitle() {
            return this.user?.blog || 'www.exxondev.ir';
        },

        get userBio() {
            if (this.user?.bio) {
                if (this.lang === 'fa') {
                    return this.user.bio.replace(/Developer/gi, 'توسعه‌دهنده');
                }
                return this.user.bio;
            }
            return this.t('about.headline');
        },

        socialAccounts: [
            {
                provider: 'telegram',
                url: 'https://t.me/alirezaharaji',
                title: 'Telegram',
                iconId: 'icon-telegram',
                hoverClass: 'hover:bg-[#229ED9] hover:border-[#229ED9] hover:text-white'
            },
            {
                provider: 'linkedin',
                url: 'https://www.linkedin.com/in/alirezaharaji/',
                title: 'LinkedIn',
                iconId: 'icon-linkedin',
                hoverClass: 'hover:bg-[#0A66C2] hover:border-[#0A66C2] hover:text-white'
            },
            {
                provider: 'instagram',
                url: 'https://instagram.com/alireza.haraji',
                title: 'Instagram',
                iconId: 'icon-instagram',
                hoverClass: 'hover:bg-[#E4405F] hover:border-[#E4405F] hover:text-white'
            }
        ],

        getSocialAccountMeta(provider, url) {
            const lowerUrl = (url || '').toLowerCase();
            const lowerProv = (provider || '').toLowerCase();

            if (lowerProv === 'telegram' || lowerUrl.includes('t.me') || lowerUrl.includes('telegram.me')) {
                return {
                    title: 'Telegram',
                    iconId: 'icon-telegram',
                    hoverClass: 'hover:bg-[#229ED9] hover:border-[#229ED9] hover:text-white'
                };
            }
            if (lowerProv === 'linkedin' || lowerUrl.includes('linkedin.com')) {
                return {
                    title: 'LinkedIn',
                    iconId: 'icon-linkedin',
                    hoverClass: 'hover:bg-[#0A66C2] hover:border-[#0A66C2] hover:text-white'
                };
            }
            if (lowerProv === 'instagram' || lowerUrl.includes('instagram.com')) {
                return {
                    title: 'Instagram',
                    iconId: 'icon-instagram',
                    hoverClass: 'hover:bg-[#E4405F] hover:border-[#E4405F] hover:text-white'
                };
            }
            if (lowerProv === 'twitter' || lowerProv === 'x' || lowerUrl.includes('twitter.com') || lowerUrl.includes('x.com')) {
                return {
                    title: 'X (Twitter)',
                    iconId: 'icon-x',
                    hoverClass: 'hover:bg-slate-900 hover:border-slate-900 hover:text-white'
                };
            }
            if (lowerProv === 'youtube' || lowerUrl.includes('youtube.com')) {
                return {
                    title: 'YouTube',
                    iconId: 'icon-youtube',
                    hoverClass: 'hover:bg-[#FF0000] hover:border-[#FF0000] hover:text-white'
                };
            }
            return {
                title: provider || 'Social Link',
                iconId: 'icon-link',
                hoverClass: 'hover:bg-blue-600 hover:border-blue-600 hover:text-white'
            };
        },

        lang: resolveInitialLang(),

        setLang(newLang, updateUrl = true) {
            if (newLang !== 'fa' && newLang !== 'en') return;
            this.isMobileMenuOpen = false;
            this.lang = newLang;
            try {
                localStorage.setItem('app_lang', newLang);
            } catch (e) {}
            if (updateUrl) {
                this.syncUrlLang(newLang);
            }
            this.applyLang();
        },

        toggleLang() {
            this.setLang(this.lang === 'fa' ? 'en' : 'fa', true);
        },

        syncUrlLang(targetLang) {
            try {
                if (!window.history || !window.history.replaceState) return;
                const url = new URL(window.location.href);
                url.searchParams.set('lang', targetLang);
                window.history.replaceState(null, '', url.pathname + url.search + url.hash);
            } catch (e) {}
        },

        applyLang() {
            const isFa = this.lang === 'fa';
            document.documentElement.lang = this.lang;
            document.documentElement.dir = isFa ? 'rtl' : 'ltr';

            const langToggleBtn = document.getElementById('lang-toggle-btn');
            if (langToggleBtn) {
                langToggleBtn.setAttribute(
                    'aria-label',
                    isFa ? 'تغییر زبان به انگلیسی (Switch to English)' : 'تغییر زبان به فارسی (Switch to Persian)'
                );
            }

            const titleText = isFa
                ? 'علیرضا هرجی | طراحی سایت، وردپرس، فروشگاه اینترنتی و بک‌اند'
                : 'Alireza Haraji | Web Design, WordPress & Backend Developer';
            const descText = isFa
                ? 'علیرضا هرجی، طراح سایت، متخصص وردپرس و فروشگاه اینترنتی (ووکامرس) و برنامه‌نویس بک‌اند PHP و پایتون. مشاهده نمونه‌کارهای زنده و گفتگو در تلگرام.'
                : 'Alireza Haraji (علیرضا هرجی) — Web Designer, WordPress & WooCommerce E-Commerce Specialist, and PHP/Laravel/Python Backend Developer. Explore live works.';

            document.title = titleText;

            const setMeta = (selector, attr, val) => {
                const el = document.querySelector(selector);
                if (el) el.setAttribute(attr, val);
            };
            setMeta('meta[name="description"]', 'content', descText);
            setMeta('meta[property="og:title"]', 'content', titleText);
            setMeta('meta[property="og:description"]', 'content', descText);
            setMeta('meta[property="og:locale"]', 'content', isFa ? 'fa_IR' : 'en_US');
            setMeta('meta[property="og:locale:alternate"]', 'content', isFa ? 'en_US' : 'fa_IR');
            setMeta('meta[name="twitter:title"]', 'content', titleText);
            setMeta('meta[name="twitter:description"]', 'content', descText);

            try {
                const canonicalUrl = isFa
                    ? 'https://www.exxondev.ir/?lang=fa'
                    : 'https://www.exxondev.ir/?lang=en';
                setMeta('link[rel="canonical"]', 'href', canonicalUrl);
                setMeta('meta[property="og:url"]', 'content', canonicalUrl);
            } catch (e) {}

            this.typedStrings = isFa ? this.typedStringsFa : this.typedStringsEn;
            this.stringIndex = 0;
            this.typedText = '';
            this.isDeleting = false;
            if (this.typeTimeout) {
                clearTimeout(this.typeTimeout);
                this.type();
            }
        },

        t(key) {
            if (!key) return '';
            const keys = key.split('.');
            let current = this.translations[this.lang] || this.translations['fa'];
            for (const k of keys) {
                if (current && current[k] !== undefined) {
                    current = current[k];
                } else {
                    let fallback = this.translations['en'];
                    for (const fk of keys) {
                        if (fallback && fallback[fk] !== undefined) {
                            fallback = fallback[fk];
                        } else {
                            return key;
                        }
                    }
                    return fallback;
                }
            }
            return current;
        },

        getLocalized(obj) {
            if (!obj) return '';
            if (typeof obj === 'string') return obj;
            return obj[this.lang] || obj['fa'] || obj['en'] || '';
        },

        translations: {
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
                    name: 'علیرضا هرجی',
                    subtitle: 'طراحی سایت اختصاصی، ساخت فروشگاه‌های اینترنتی پرسرعت با وردپرس و ووکامرس، و مهندسی بک‌اند و REST API با PHP، لاراول و پایتون.',
                    ctaPortfolio: 'مشاهده نمونه‌کارها',
                    ctaTelegram: 'همکاری در تلگرام',
                    ctaContact: 'تماس و همکاری',
                    highlightsTitle: 'خدمات و محورهای تخصصی',
                    telegramCta: 'سفارش طراحی سایت و مشاوره در تلگرام (@alirezaharaji)',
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
                    githubMetrics: 'شاخص‌های زنده گیت‌هاب',
                    liveSync: 'همگام‌سازی زنده',
                    followers: 'دنبال‌کنندگان',
                    following: 'دنبال‌شوندگان',
                    publicRepos: 'مخازن عمومی',
                    publicGists: 'گیست‌ها'
                },
                skills: {
                    badge: 'توانمندی‌ها و استک فنی',
                    title: 'تسلط و مهارت‌های فنی',
                    subtitle: 'نگاهی جامع به فناوری‌های بنیادین، الگوهای معماری، فریم‌ورک‌ها و متدولوژی‌های مهندسی نرم‌افزار.',
                    coreLanguages: 'زبان‌های اصلی و تخصص‌های کلیدی',
                    masteryAssessment: 'ارزیابی تسلط',
                    expert: 'تسلط عالی',
                    advanced: 'تسلط پیشرفته',
                    proficient: 'ماهر',
                    ecosystem: 'اکوسیستم، فریم‌ورک‌ها و ابزارها',
                    categorizedStack: 'استک دسته‌بندی‌شده',
                    mindsetTitle: 'طرز فکر مهندسی و رویه‌های حرفه‌ای',
                    mindsetSubtitle: 'اصول معماری، استانداردهای امنیتی، راهکارهای کارایی بالا و فرهنگ کار تیمی که جریان کار روزانه من را هدایت می‌کنند.',
                    standard: 'استاندارد',
                    guarantee1Title: 'رویکرد تست‌محور',
                    guarantee1Sub: 'پایدار و منعطف',
                    guarantee2Title: 'مستندسازی تمیز',
                    guarantee2Sub: 'خوانا و قابل نگهداری',
                    guarantee3Title: 'تمرکز بر امنیت',
                    guarantee3Sub: 'دفاع چندلایه',
                    guarantee4Title: 'کارایی حداکثری',
                    guarantee4Sub: 'تاخیر بهینه‌شده'
                },
                resume: {
                    badge: 'کارنامه حرفه‌ای',
                    title: 'سوابق و تجربیات کاری',
                    subtitle: 'مروری جامع بر مسیر رشد فنی، تجربیات کاری حرفه‌ای و سوابق تحصیلی.',
                    stat1: 'سال سابقه کار',
                    stat2: 'حوزه تخصصی اصلی',
                    stat3: 'یادگیری مستمر',
                    stat4: 'همکاری چابک تیمی',
                    summaryTitle: 'خلاصه حرفه‌ای',
                    summarySub: 'دید کلی و نقاط قوت محوری',
                    summaryText: 'توسعه‌دهنده پویای بک‌اند مسلط بر پایتون و PHP با سابقه مشخص در توسعه وب‌سرویس‌های کارآمد، اصلاح و بازسازی ساختار کدهای قدیمی و راهنمایی تیم‌ها در رعایت بهترین الگوهای کدنویسی. متخصص در مدیریت دیتابیس، ساخت APIهای مقیاس‌پذیر و بهینه‌سازی پیوسته عملکرد سرور.',
                    badge1: 'معماری بک‌اند',
                    badge2: 'مهندسی API',
                    badge3: 'راهبری تیم',
                    badge4: 'مدیریت پایگاه‌داده',
                    educationTitle: 'تحصیلات و آموزش',
                    experienceTitle: 'سوابق شغلی',
                    present: 'اکنون',
                    skillsLabel: 'مهارت‌ها:'
                },
                portfolio: {
                    badge: 'پروژه‌ها و نمونه‌کارها',
                    title: 'نمونه‌کارها و پروژه‌ها',
                    subtitle: 'ویترینی از پروژه‌های اخیر و سامانه‌های زنده؛ تلفیقی از معماری تمیز، کارایی بالا و طراحی مدرن.',
                    filterLabel: 'فیلتر بر اساس دسته‌بندی',
                    all: 'همه پروژه‌ها',
                    visitWebsite: 'مشاهده وب‌سایت',
                    viewProject: 'بررسی پروژه',
                    liveWebsite: 'وب‌سایت زنده',
                    liveModeLabel: 'پیش‌نمایش زنده',
                    snapshotModeLabel: 'تصویر',
                    loadingLiveSite: 'در حال بارگذاری سایت زنده...',
                    loadingPreview: 'در حال بارگذاری تصویر...',
                    explore: 'جزئیات',
                    emptyState: 'هیچ پروژه‌ای در این دسته‌بندی یافت نشد.',
                    showAll: 'نمایش همه پروژه‌ها',
                    preview: 'پیش‌نمایش',
                    openNewTab: 'باز کردن در تب جدید',
                    copyLink: 'کپی لینک',
                    copied: 'کپی شد!',
                    deviceDesktop: 'دسکتاپ',
                    deviceTablet: 'تبلت',
                    deviceMobile: 'موبایل',
                    snapshotView: 'نمای تصویری سریع',
                    liveFrameView: 'پیش‌نمایش زنده تعاملی',
                    loadLiveFrame: 'اجرای پیش‌نمایش زنده سایت',
                    iframeNotice: 'برخی وب‌سایت‌ها به دلیل سیاست‌های امنیتی مرورگر (X-Frame-Options) اجازه نمایش درون فریم را نمی‌دهند؛ در این حالت می‌توانید از تب جدید استفاده کنید.',
                    closeModal: 'بستن پنجره',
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
                    role: 'طراح سایت، متخصص وردپرس و برنامه‌نویس بک‌اند',
                    bio: 'طراح وب‌سایت، متخصص وردپرس و فروشگاه‌های اینترنتی و توسعه‌دهنده سیستم‌های مقیاس‌پذیر PHP و Python با تمرکز بر سرعت و سئو.',
                    navTitle: 'دسترسی سریع',
                    techTitle: 'استک فنی محوری',
                    rights: 'تمامی حقوق محفوظ است.',
                    craftedBy: 'طراحی و توسعه اختصاصی توسط علیرضا هرجی'
                },
                preloader: {
                    title: 'گیت‌هاب پورتفولیو',
                    fetching: 'در حال دریافت مخازن از گیت‌هاب...',
                    syncing: 'همگام‌سازی پروفایل و پروژه‌ها...',
                    ready: 'فضای کاری آماده است'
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
                    name: 'Alireza Haraji',
                    subtitle: 'Crafting custom websites, high-converting WordPress & WooCommerce e-commerce stores, and resilient PHP, Laravel & Python backend APIs.',
                    ctaPortfolio: 'Explore Work',
                    ctaTelegram: 'Chat on Telegram',
                    ctaContact: 'Get in Touch',
                    highlightsTitle: 'Core Web & Engineering Pillars',
                    telegramCta: 'Message Directly on Telegram (@alirezaharaji)',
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
                    githubMetrics: 'GitHub Real-Time Metrics',
                    liveSync: 'Live Sync',
                    followers: 'Followers',
                    following: 'Following',
                    publicRepos: 'Public Repos',
                    publicGists: 'Public Gists'
                },
                skills: {
                    badge: 'Capabilities & Tech Stack',
                    title: 'Technical Proficiency',
                    subtitle: 'A comprehensive overview of core technologies, architectural paradigms, frameworks, and engineering methodologies.',
                    coreLanguages: 'Core Languages & Primary Specializations',
                    masteryAssessment: 'Mastery Assessment',
                    expert: 'Expert Proficiency',
                    advanced: 'Advanced Proficiency',
                    proficient: 'Proficient',
                    ecosystem: 'Ecosystem, Frameworks & Tooling',
                    categorizedStack: 'Categorized Stack',
                    mindsetTitle: 'Engineering Mindset & Professional Practices',
                    mindsetSubtitle: 'The architectural principles, security standards, performance guidelines, and collaboration culture that guide my daily development workflow.',
                    standard: 'Standard',
                    guarantee1Title: 'Test-Driven Mindset',
                    guarantee1Sub: 'Reliable & Resilient',
                    guarantee2Title: 'Clean Documentation',
                    guarantee2Sub: 'Readable & Maintainable',
                    guarantee3Title: 'Security Focused',
                    guarantee3Sub: 'Defense in Depth',
                    guarantee4Title: 'High Performance',
                    guarantee4Sub: 'Optimized Latency'
                },
                resume: {
                    badge: 'Curriculum Vitae',
                    title: 'My Resume & Experience',
                    subtitle: 'A comprehensive overview of my technical journey, professional development experience, and academic background.',
                    stat1: 'Years Experience',
                    stat2: 'Core Tech Stacks',
                    stat3: 'Dedicated Learner',
                    stat4: 'Team Collaboration',
                    summaryTitle: 'Professional Summary',
                    summarySub: 'Overview & Core Strengths',
                    summaryText: 'Dynamic Python and PHP backend developer with a solid track record in building efficient web services, refactoring architectures, and mentoring teams in coding best practices. Expert in database management, scalable API development, and continuous performance optimization.',
                    badge1: 'Backend Architecture',
                    badge2: 'API Engineering',
                    badge3: 'Team Mentorship',
                    badge4: 'Database Management',
                    educationTitle: 'Education & Training',
                    experienceTitle: 'Work Experience',
                    present: 'Present',
                    skillsLabel: 'Skills:'
                },
                portfolio: {
                    badge: 'Selected Works',
                    title: 'Featured Works',
                    subtitle: 'A curated showcase of production web platforms and open-source tools combining clean engineering with modern speed.',
                    filterLabel: 'Filter by Category',
                    all: 'All Projects',
                    visitWebsite: 'Visit Site',
                    viewProject: 'Inspect',
                    liveWebsite: 'Live Site',
                    liveModeLabel: 'Live Site',
                    snapshotModeLabel: 'Snapshot',
                    loadingLiveSite: 'Loading live website...',
                    loadingPreview: 'Loading preview...',
                    explore: 'Inspect',
                    emptyState: 'No projects found in this category.',
                    showAll: 'Show All Projects',
                    preview: 'Preview',
                    openNewTab: 'Open Live in New Tab',
                    copyLink: 'Copy Link',
                    copied: 'Copied!',
                    deviceDesktop: 'Desktop',
                    deviceTablet: 'Tablet',
                    deviceMobile: 'Mobile',
                    snapshotView: 'Fast Snapshot',
                    liveFrameView: 'Interactive Live Frame',
                    loadLiveFrame: 'Load Interactive Live Frame',
                    iframeNotice: 'Some sites restrict iframe embedding via X-Frame-Options security headers. Use "Open Live in New Tab" for full access.',
                    closeModal: 'Close Preview',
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
                    role: 'Web Designer, WordPress & Backend Developer',
                    bio: 'Crafting fast WordPress & WooCommerce e-commerce stores, custom web experiences, and scalable PHP & Python backend systems.',
                    navTitle: 'Quick Navigation',
                    techTitle: 'Core Tech Stack',
                    rights: 'All rights reserved.',
                    craftedBy: 'Crafted exclusively by Alireza Haraji'
                },
                preloader: {
                    title: 'GitHub Workspace',
                    fetching: 'Fetching repositories from GitHub...',
                    syncing: 'Syncing profile & live portfolio...',
                    ready: 'Workspace Ready'
                }
            }
        },

        // Theme Management State (light | dark | system)
        theme: (() => {
            try {
                const t = localStorage.getItem('theme');
                return ['light', 'dark', 'system'].includes(t) ? t : 'system';
            } catch (e) {
                return 'system';
            }
        })(),
        openThemeMenu: false,

        setTheme(mode) {
            const validMode = ['light', 'dark', 'system'].includes(mode) ? mode : 'system';
            this.theme = validMode;
            try {
                localStorage.setItem('theme', validMode);
            } catch (e) {}
            this.applyTheme();
        },

        getIsDark() {
            if (this.theme === 'dark') return true;
            if (this.theme === 'light') return false;
            return window.matchMedia('(prefers-color-scheme: dark)').matches;
        },

        applyTheme() {
            if (!['light', 'dark', 'system'].includes(this.theme)) {
                this.theme = 'system';
            }
            document.documentElement.dataset.themePref = this.theme;
            const isDark = this.getIsDark();
            if (isDark) {
                document.documentElement.classList.add('dark');
            } else {
                document.documentElement.classList.remove('dark');
            }
        },

        // GitHub-Themed Site Preloader & Background Sync State
        sitePreloaderActive: true,
        isSyncing: true,
        loadingProgress: 32,

        // Typewriter Logic
        typedText: '',
        typedStringsEn: ['Web & E-Commerce Designer', 'WordPress & WooCommerce Specialist', 'PHP & Laravel Developer', 'Python & API Engineer'],
        typedStringsFa: ['طراح سایت و فروشگاه اینترنتی', 'متخصص وردپرس و ووکامرس', 'برنامه‌نویس PHP و لاراول', 'توسعه‌دهنده پایتون و سئو فنی'],
        typedStrings: ['Web & E-Commerce Designer', 'WordPress & WooCommerce Specialist', 'PHP & Laravel Developer', 'Python & API Engineer'],
        stringIndex: 0,
        isDeleting: false,
        typeTimeout: null,

        // Hero Core Engineering Focus (Clean Architectural Summary)
        coreFocusItems: [
            {
                iconId: 'icon-globe',
                iconClass: 'text-sky-600 dark:text-sky-400 bg-sky-50 dark:bg-sky-950/60',
                title: { fa: 'طراحی سایت، وردپرس و فروشگاه اینترنتی', en: 'Web Design, WordPress & E-Commerce' },
                detail: 'Custom Stores · WooCommerce · Plugins'
            },
            {
                iconId: 'icon-server',
                iconClass: 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/60',
                title: { fa: 'بک‌اند، REST API و معماری نرم‌افزار', en: 'Backend Engineering & REST APIs' },
                detail: 'PHP · Laravel · Python · FastAPI'
            },
            {
                iconId: 'icon-bolt',
                iconClass: 'text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/60',
                title: { fa: 'سرعت، دیتابیس، سئو فنی و جئو (GEO)', en: 'Speed, Databases, SEO & GEO' },
                detail: 'MySQL · Redis · Core Web Vitals · Schema'
            }
        ],

        marqueeDomains: [
            'Custom Website Design',
            'WordPress & WooCommerce Stores',
            'PHP & Laravel Architecture',
            'Python & FastAPI Services',
            'MySQL & Redis Optimization',
            'Technical SEO, Schema & GEO'
        ],

        // UI Animation States
        skillsVisible: false,
        activeFaq: 0,
        faqs: [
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
        ],

        // Skill Data (Self-hosted SVG iconId)
        skills: [
            {
                name: 'PHP / Laravel',
                level: '85%',
                numericLevel: 85,
                scale: 0.85,
                iconId: 'icon-php',
                iconBg: 'bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400',
                barGradient: 'from-indigo-500 to-indigo-600',
                badgeColor: 'text-indigo-700 dark:text-indigo-300',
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
                iconBg: 'bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400',
                barGradient: 'from-blue-600 to-amber-500',
                badgeColor: 'text-blue-700 dark:text-blue-300',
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
                iconBg: 'bg-sky-50 dark:bg-sky-950/60 text-sky-600 dark:text-sky-400',
                barGradient: 'from-sky-500 to-blue-600',
                badgeColor: 'text-sky-700 dark:text-sky-300',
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
                iconBg: 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400',
                barGradient: 'from-emerald-500 to-teal-600',
                badgeColor: 'text-emerald-700 dark:text-emerald-300',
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
                iconBg: 'bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400',
                barGradient: 'from-amber-400 to-orange-500',
                badgeColor: 'text-amber-700 dark:text-amber-300',
                tagline: {
                    fa: 'اکمااسکریپت مدرن، تعامل با DOM و Alpine.js',
                    en: 'Modern ES6+, DOM Manipulation & Alpine.js'
                }
            },
            {
                name: 'HTML5 & Modern CSS',
                level: '95%',
                numericLevel: 95,
                scale: 0.95,
                iconId: 'icon-html5',
                iconBg: 'bg-orange-50 dark:bg-orange-950/60 text-orange-600 dark:text-orange-400',
                barGradient: 'from-orange-500 to-rose-600',
                badgeColor: 'text-orange-700 dark:text-orange-300',
                tagline: {
                    fa: 'ساختار معنایی، بهینه‌سازی Core Web Vitals و رابط واکنش‌گرا',
                    en: 'Semantic Markup, Core Web Vitals & Responsive UI'
                }
            }
        ],

        skillCategories: [
            {
                title: { fa: 'بک‌اند و دیتابیس‌ها', en: 'Backend & Databases' },
                iconId: 'icon-server',
                color: 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/60 border-blue-200/80 dark:border-blue-800/60',
                skills: ['MySQL', 'PostgreSQL', 'MongoDB', 'Redis', 'Node.js', 'RESTful APIs', 'Database Indexing']
            },
            {
                title: { fa: 'فریم‌ورک‌ها و CMS', en: 'Frameworks & CMS' },
                iconId: 'icon-layers',
                color: 'text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/60 border-indigo-200/80 dark:border-indigo-800/60',
                skills: ['Laravel', 'Django', 'FastAPI', 'Flask', 'WordPress', 'WooCommerce', 'Blade', 'Symfony']
            },
            {
                title: { fa: 'معماری و مهندسی نرم‌افزار', en: 'Core Architecture' },
                iconId: 'icon-cubes',
                color: 'text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 border-emerald-200/80 dark:border-emerald-800/60',
                skills: ['OOP', 'Design Patterns', 'Socket Programming', 'Multithreading', 'Microservices', 'API Security']
            },
            {
                title: { fa: 'دوآپس، سئو و ابزارها', en: 'DevOps & SEO/GEO' },
                iconId: 'icon-terminal',
                color: 'text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/60 border-amber-200/80 dark:border-amber-800/60',
                skills: ['Git / GitHub', 'Docker', 'Linux / Bash', 'CI/CD Pipelines', 'Technical SEO', 'GEO / Schema', 'Unit Testing']
            }
        ],

        softSkills: [
            {
                category: { fa: 'مهندسی کد', en: 'Code Craftsmanship' },
                title: { fa: 'معماری تمیز و اصول SOLID', en: 'Clean Architecture & SOLID' },
                description: {
                    fa: 'ساختاردهی کدهای مقیاس‌پذیر با تفکیک وظایف، اصول DRY و الگوهای طراحی خوانا و قابل نگهداری.',
                    en: 'Structuring scalable codebases with strict separation of concerns, DRY principles, and maintainable design patterns.'
                },
                iconId: 'icon-code',
                color: 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/60 border-blue-200/80 dark:border-blue-800/60',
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
                color: 'text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/60 border-indigo-200/80 dark:border-indigo-800/60',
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
                color: 'text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 border-emerald-200/80 dark:border-emerald-800/60',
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
                color: 'text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/60 border-amber-200/80 dark:border-amber-800/60',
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
                color: 'text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/60 border-rose-200/80 dark:border-rose-800/60',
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
                color: 'text-sky-600 dark:text-sky-400 bg-sky-50 dark:bg-sky-950/60 border-sky-200/80 dark:border-sky-800/60',
                tag: { fa: 'تفکر تحلیلی', en: 'Analytical' }
            }
        ],

        education: [
            {
                period: { fa: '۱۴۰۰ — اکنون', en: '2021 — Present' },
                location: { fa: 'ایران، مازندران، نوشهر', en: 'Nowshahr, Mazandaran' },
                title: { fa: 'مهندسی نرم‌افزار خودآموخته', en: 'Self-Taught Software Engineering' },
                description: {
                    fa: 'مطالعه عمیق مبانی علوم کامپیوتر، ساختمان داده‌ها، الگوریتم‌ها، پارادایم‌های مدرن پایتون و PHP، اصول کد تمیز و امنیت وب.',
                    en: 'Intensive study in computer science fundamentals, data structures, algorithms, modern Python and PHP paradigms, clean code principles, and web security.'
                }
            }
        ],

        experiences: [
            {
                role: { fa: 'توسعه‌دهنده پایتون', en: 'Python Developer' },
                tag: 'PYTHON',
                tagTextClass: 'text-blue-600 dark:text-blue-400',
                dotClass: 'bg-blue-600',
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
                tagTextClass: 'text-indigo-600 dark:text-indigo-400',
                dotClass: 'bg-indigo-600',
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
        ],

        // Portfolio State & Interactive Modal
        activeFilter: 'all',
        isCategoryDropdownOpen: false,
        activePreview: null,
        previewMode: 'live',
        previewDevice: 'desktop',
        modalIframeLoaded: false,
        copiedUrl: false,
        portfolioObserver: null,
        liveResizeObserver: null,

        portfolioItems: [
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
                imgLoaded: false,
                imgError: false,
                isCustomImg: true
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
                imgLoaded: false,
                imgError: false,
                isCustomImg: true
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
                imgLoaded: false,
                imgError: false,
                isCustomImg: true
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
                imgLoaded: false,
                imgError: false,
                isCustomImg: true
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
                imgLoaded: false,
                imgError: false,
                isCustomImg: true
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
                imgLoaded: false,
                imgError: false,
                isCustomImg: true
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
                imgLoaded: false,
                imgError: false,
                isCustomImg: true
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
                imgLoaded: false,
                imgError: false,
                isCustomImg: true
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
                imgLoaded: false,
                imgError: false,
                isCustomImg: true
            }
        ],

        getCardSpanClass() {
            return '';
        },

        activateCardLiveIframe(item) {
            if (!item || !item.websiteUrl) return;
            if (!item.iframeVisible) {
                item.iframeVisible = true;
                item.iframeTimedOut = false;
                setTimeout(() => {
                    if (!item.iframeLoaded && item.iframeVisible) {
                        item.iframeTimedOut = true;
                    }
                }, 9000);
            }
        },

        onCardIframeLoad(item) {
            if (!item) return;
            item.iframeLoaded = true;
            item.iframeTimedOut = false;
        },

        toggleCardMode(item) {
            if (!item || !item.websiteUrl) return;
            if (item.cardMode === 'live') {
                item.cardMode = 'image';
            } else {
                item.cardMode = 'live';
                item.iframeTimedOut = false;
                this.activateCardLiveIframe(item);
                this.$nextTick(() => this.rescaleAllLiveFrames());
            }
        },

        rescaleAllLiveFrames() {
            document.querySelectorAll('.live-preview-stage').forEach((stage) => {
                const w = stage.clientWidth;
                if (w > 0) {
                    stage.style.setProperty('--live-scale', (w / 1280).toFixed(4));
                }
            });
        },

        observePortfolioCards() {
            const stages = document.querySelectorAll('.live-preview-stage[data-project-title]');
            if (stages.length === 0) return;

            if (typeof ResizeObserver !== 'undefined') {
                if (!this.liveResizeObserver) {
                    this.liveResizeObserver = new ResizeObserver((entries) => {
                        entries.forEach((entry) => {
                            const w = entry.contentRect ? entry.contentRect.width : entry.target.clientWidth;
                            if (w > 0) {
                                entry.target.style.setProperty('--live-scale', (w / 1280).toFixed(4));
                            }
                        });
                    });
                }
                stages.forEach((stage) => this.liveResizeObserver.observe(stage));
            }
            this.rescaleAllLiveFrames();

            if (typeof IntersectionObserver === 'undefined') {
                this.portfolioItems.forEach((item) => this.activateCardLiveIframe(item));
                return;
            }

            if (!this.portfolioObserver) {
                this.portfolioObserver = new IntersectionObserver((entries) => {
                    entries.forEach((entry) => {
                        if (entry.isIntersecting) {
                            const title = entry.target.getAttribute('data-project-title');
                            const item = this.portfolioItems.find((p) => p.title === title);
                            if (item && item.websiteUrl && item.cardMode === 'live') {
                                this.activateCardLiveIframe(item);
                            }
                            this.portfolioObserver.unobserve(entry.target);
                        }
                    });
                }, {
                    rootMargin: '0px 0px -24px 0px',
                    threshold: 0.12
                });
            }

            stages.forEach((stage) => {
                const title = stage.getAttribute('data-project-title');
                const item = this.portfolioItems.find((p) => p.title === title);
                if (item && item.websiteUrl && !item.iframeVisible) {
                    this.portfolioObserver.observe(stage);
                }
            });
        },

        openPreview(item) {
            if (!item) return;
            this.activePreview = item;
            this.previewMode = item.websiteUrl ? 'live' : 'snapshot';
            this.previewDevice = 'desktop';
            this.modalIframeLoaded = false;
            this.copiedUrl = false;
            try {
                document.body.style.overflow = 'hidden';
            } catch (e) {}
        },

        closePreview() {
            this.activePreview = null;
            this.modalIframeLoaded = false;
            try {
                document.body.style.overflow = '';
            } catch (e) {}
        },

        switchPreviewMode(mode) {
            this.previewMode = mode;
            if (mode === 'live') {
                this.modalIframeLoaded = false;
            }
        },

        copyPreviewUrl() {
            if (!this.activePreview || !this.activePreview.link) return;
            const url = this.activePreview.link;
            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(url).then(() => {
                    this.copiedUrl = true;
                    setTimeout(() => { this.copiedUrl = false; }, 1800);
                }).catch(() => {});
            }
        },

        getDomain(url) {
            if (!url) return '';
            try {
                const u = new URL(url.startsWith('http') ? url : 'https://' + url);
                return u.hostname.replace(/^www\./, '');
            } catch (e) {
                return url.replace(/^https?:\/\//, '').replace(/^www\./, '').split('/')[0];
            }
        },

        categoryColors: {
            'php': {
                activeBtn: 'bg-[#6366F1] text-white shadow-sm',
                text: 'text-[#6366F1] dark:text-indigo-400',
                dot: 'bg-[#6366F1]',
                btnHover: 'hover:text-[#6366F1] dark:hover:text-indigo-400'
            },
            'python': {
                activeBtn: 'bg-[#1E3A5F] text-[#FFD43B] shadow-sm',
                text: 'text-[#1E3A5F] dark:text-sky-400',
                dot: 'bg-[#FFD43B]',
                btnHover: 'hover:text-[#1E3A5F] dark:hover:text-sky-300'
            },
            'wordpress': {
                activeBtn: 'bg-[#0073AA] text-white shadow-sm',
                text: 'text-[#0073AA] dark:text-sky-400',
                dot: 'bg-[#0073AA]',
                btnHover: 'hover:text-[#0073AA] dark:hover:text-sky-400'
            },
            'blade': {
                activeBtn: 'bg-[#E11D48] text-white shadow-sm',
                text: 'text-[#E11D48] dark:text-rose-400',
                dot: 'bg-[#E11D48]',
                btnHover: 'hover:text-[#E11D48] dark:hover:text-rose-400'
            },
            'html': {
                activeBtn: 'bg-[#EA580C] text-white shadow-sm',
                text: 'text-[#EA580C] dark:text-orange-400',
                dot: 'bg-[#EA580C]',
                btnHover: 'hover:text-[#EA580C] dark:hover:text-orange-400'
            },
            'javascript': {
                activeBtn: 'bg-[#D97706] text-white shadow-sm',
                text: 'text-[#D97706] dark:text-amber-400',
                dot: 'bg-[#D97706]',
                btnHover: 'hover:text-[#D97706] dark:hover:text-amber-400'
            },
            'typescript': {
                activeBtn: 'bg-[#2563EB] text-white shadow-sm',
                text: 'text-[#2563EB] dark:text-blue-400',
                dot: 'bg-[#2563EB]',
                btnHover: 'hover:text-[#2563EB] dark:hover:text-blue-400'
            },
            'css': {
                activeBtn: 'bg-[#0284C7] text-white shadow-sm',
                text: 'text-[#0284C7] dark:text-sky-400',
                dot: 'bg-[#0284C7]',
                btnHover: 'hover:text-[#0284C7] dark:hover:text-sky-400'
            },
            'vue': {
                activeBtn: 'bg-[#10B981] text-white shadow-sm',
                text: 'text-[#10B981] dark:text-emerald-400',
                dot: 'bg-[#10B981]',
                btnHover: 'hover:text-[#10B981] dark:hover:text-emerald-400'
            },
            'react': {
                activeBtn: 'bg-[#087EA4] text-white shadow-sm',
                text: 'text-[#087EA4] dark:text-cyan-400',
                dot: 'bg-[#087EA4]',
                btnHover: 'hover:text-[#087EA4] dark:hover:text-cyan-400'
            },
            'laravel': {
                activeBtn: 'bg-[#E11D48] text-white shadow-sm',
                text: 'text-[#E11D48] dark:text-rose-400',
                dot: 'bg-[#E11D48]',
                btnHover: 'hover:text-[#E11D48] dark:hover:text-rose-400'
            },
            'open source': {
                activeBtn: 'bg-[#059669] text-white shadow-sm',
                text: 'text-[#059669] dark:text-emerald-400',
                dot: 'bg-[#059669]',
                btnHover: 'hover:text-[#059669] dark:hover:text-emerald-400'
            },
            'default': {
                activeBtn: 'bg-blue-600 text-white shadow-sm',
                text: 'text-blue-600 dark:text-blue-400',
                dot: 'bg-blue-600',
                btnHover: 'hover:text-blue-600 dark:hover:text-blue-400'
            }
        },

        getCategoryStyle(categoryName) {
            if (!categoryName) return this.categoryColors['default'];
            const key = String(categoryName).toLowerCase().trim();
            return this.categoryColors[key] || this.categoryColors['default'];
        },

        get categories() {
            const set = new Set();
            this.portfolioItems.forEach(item => {
                if (item.category) set.add(item.category);
            });
            return Array.from(set).sort();
        },

        getCategoryCount(cat) {
            if (cat === 'all') return this.portfolioItems.length;
            return this.portfolioItems.filter(item => item.category === cat).length;
        },

        initSpotlight() {
            try {
                const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
                const finePointer = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
                if (reduced || !finePointer) return;
            } catch (e) {
                return;
            }

            let rafId = null;
            let pendingEvent = null;

            const updateCoords = () => {
                rafId = null;
                if (!pendingEvent) return;
                const e = pendingEvent;
                pendingEvent = null;

                const hero = document.getElementById('hero');
                if (hero) {
                    const hRect = hero.getBoundingClientRect();
                    if (e.clientY >= hRect.top && e.clientY <= hRect.bottom) {
                        hero.style.setProperty('--hero-x', `${Math.round(e.clientX - hRect.left)}px`);
                        hero.style.setProperty('--hero-y', `${Math.round(e.clientY - hRect.top)}px`);
                    }
                }

                const card = e.target && e.target.closest ? e.target.closest('.spotlight-card') : null;
                if (card) {
                    const rect = card.getBoundingClientRect();
                    card.style.setProperty('--spot-x', `${Math.round(e.clientX - rect.left)}px`);
                    card.style.setProperty('--spot-y', `${Math.round(e.clientY - rect.top)}px`);
                }
            };

            document.addEventListener('pointermove', (e) => {
                pendingEvent = e;
                if (!rafId) {
                    rafId = window.requestAnimationFrame(updateCoords);
                }
            }, { passive: true });
        },

        initScrollReveal() {
            const revealAllFallback = () => {
                document.querySelectorAll('.reveal-up, .reveal-scale').forEach(el => el.classList.add('is-visible'));
                this.skillsVisible = true;
            };

            if (typeof IntersectionObserver === 'undefined') {
                revealAllFallback();
                return;
            }

            const observer = new IntersectionObserver((entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-visible');
                        if (entry.target.id === 'skill') {
                            this.skillsVisible = true;
                        }
                        observer.unobserve(entry.target);
                    }
                });
            }, {
                threshold: 0.08,
                rootMargin: '0px 0px -32px 0px'
            });

            const observeTargets = () => {
                document.querySelectorAll('.reveal-up, .reveal-scale').forEach(el => observer.observe(el));
                const skillSection = document.getElementById('skill');
                if (skillSection) observer.observe(skillSection);
            };

            this.$nextTick(() => observeTargets());
            setTimeout(() => {
                observeTargets();
                this.skillsVisible = true;
            }, 900);
            setTimeout(revealAllFallback, 3200);
        },

        mergeRepos(repos) {
            if (!Array.isArray(repos)) return;
            repos.forEach((repo) => {
                if (!repo || !repo.name) return;
                const repoNameLower = repo.name.toLowerCase();
                if (repoNameLower === 'alirezaevil81' || repoNameLower === 'alirezaevil81.github.io') return;

                const category = repo.language || 'Open Source';
                let imgSrc = '';
                let isCustomImg = false;

                if (repo.id === 825470024 || repoNameLower.includes('bilmakh')) {
                    imgSrc = ASSET_BASE + 'assets/img/portfolio/bilmakh.webp';
                    isCustomImg = true;
                } else if (repo.id === 756756391 || repoNameLower.includes('freepik')) {
                    imgSrc = ASSET_BASE + 'assets/img/portfolio/freepik-geter.webp';
                    isCustomImg = true;
                } else if (repo.id === 1047266466 || repoNameLower.includes('weblog')) {
                    imgSrc = ASSET_BASE + 'assets/img/portfolio/weblog-plus.webp';
                    isCustomImg = true;
                } else if (repoNameLower === 'market-ir') {
                    imgSrc = ASSET_BASE + 'assets/img/portfolio/market-ir.webp';
                    isCustomImg = true;
                } else if (repoNameLower === 'rasta') {
                    imgSrc = ASSET_BASE + 'assets/img/portfolio/rasta.webp';
                    isCustomImg = true;
                } else if (repoNameLower === 'weather-pro') {
                    imgSrc = ASSET_BASE + 'assets/img/portfolio/weather-pro.webp';
                    isCustomImg = true;
                } else if (repoNameLower === 'instagrapi-cli-bot') {
                    imgSrc = ASSET_BASE + 'assets/img/portfolio/instagrapi-cli-bot.webp';
                    isCustomImg = true;
                }

                let websiteUrl = null;
                if (repo.homepage && typeof repo.homepage === 'string' && repo.homepage.trim() !== '') {
                    let hp = repo.homepage.trim();
                    if (!hp.startsWith('http://') && !hp.startsWith('https://')) {
                        hp = 'https://' + hp;
                    }
                    hp = hp
                        .replace(/^http:\/\//i, 'https://')
                        .replace(/https?:\/\/alirezaevil81\.github\.io\/?/i, 'https://www.exxondev.ir/')
                        .replace(/https?:\/\/exxondev\.ir\/?/i, 'https://www.exxondev.ir/');
                    websiteUrl = hp;
                } else if (repo.description) {
                    const match = repo.description.match(/https?:\/\/[^\s]+/i);
                    if (match) {
                        websiteUrl = match[0]
                            .replace(/^http:\/\//i, 'https://')
                            .replace(/https?:\/\/alirezaevil81\.github\.io\/?/i, 'https://www.exxondev.ir/');
                    }
                }

                const existingItem = this.portfolioItems.find(item => item.title.toLowerCase() === repoNameLower);
                if (existingItem) {
                    existingItem.stars = repo.stargazers_count;
                    existingItem.forks = repo.forks_count;
                    if (repo.html_url) existingItem.repoUrl = repo.html_url;
                    if (websiteUrl && !existingItem.websiteUrl) {
                        existingItem.websiteUrl = websiteUrl;
                        existingItem.cardMode = 'live';
                    }
                } else {
                    this.portfolioItems.push({
                        imgSrc: imgSrc,
                        isCustomImg: isCustomImg,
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
                        imgLoaded: false,
                        imgError: !isCustomImg
                    });
                }
            });
            this.$nextTick(() => this.observePortfolioCards());
        },

        readGitHubCache() {
            try {
                const raw = localStorage.getItem('gh_portfolio_cache_v2');
                if (!raw) return null;
                const parsed = JSON.parse(raw);
                return parsed && typeof parsed === 'object' ? parsed : null;
            } catch (e) {
                return null;
            }
        },

        writeGitHubCache(payload) {
            try {
                localStorage.setItem('gh_portfolio_cache_v2', JSON.stringify(payload));
            } catch (e) {}
        },

        applySocialAccounts(list) {
            if (!Array.isArray(list) || list.length === 0) return;
            this.socialAccounts = list.map(item => {
                const meta = this.getSocialAccountMeta(item.provider, item.url);
                return {
                    provider: item.provider,
                    url: item.url,
                    title: meta.title,
                    iconId: meta.iconId,
                    hoverClass: meta.hoverClass
                };
            });
        },

        finishPreloader() {
            this.loadingProgress = 100;
            setTimeout(() => {
                this.sitePreloaderActive = false;
                this.isSyncing = false;
            }, 220);
        },

        async init() {
            document.querySelectorAll('.ssr-fallback').forEach((el) => el.remove());
            this.applyLang();
            this.applyTheme();

            const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            const hardDismissDelay = reducedMotion ? 120 : 850;
            setTimeout(() => {
                if (this.sitePreloaderActive) {
                    this.finishPreloader();
                }
            }, hardDismissDelay);

            if (window.matchMedia) {
                const mq = window.matchMedia('(prefers-color-scheme: dark)');
                const onSchemeChange = () => {
                    if (this.theme === 'system') this.applyTheme();
                };
                if (typeof mq.addEventListener === 'function') {
                    mq.addEventListener('change', onSchemeChange);
                } else if (typeof mq.addListener === 'function') {
                    mq.addListener(onSchemeChange);
                }
            }

            this.type();
            this.initScrollReveal();
            this.initSpotlight();
            this.$nextTick(() => this.observePortfolioCards());
            this.$watch('activeFilter', () => {
                this.$nextTick(() => this.observePortfolioCards());
            });

            if (window.location.hash) {
                const section = document.querySelector(window.location.hash);
                if (section) {
                    setTimeout(() => {
                        window.scrollTo({ top: Math.max(0, section.offsetTop - 76), behavior: 'smooth' });
                    }, 120);
                }
            }

            const localAvatar = ASSET_BASE + 'assets/img/avatar.webp';
            if (typeof window.requestIdleCallback === 'function') {
                window.requestIdleCallback(() => this.updateCircularFavicon(localAvatar), { timeout: 1200 });
            } else {
                setTimeout(() => this.updateCircularFavicon(localAvatar), 350);
            }

            const CACHE_TTL_MS = 30 * 60 * 1000;
            const cached = this.readGitHubCache();
            let cacheIsFresh = false;
            let cachedUser = null;
            let cachedSocial = null;
            let cachedRepos = null;

            if (cached) {
                if (cached.user && cached.user.login) {
                    cachedUser = cached.user;
                    this.user = Object.assign({}, this.user, cached.user, {
                        avatar_url: cached.user.avatar_url || localAvatar
                    });
                }
                if (Array.isArray(cached.socialAccounts) && cached.socialAccounts.length > 0) {
                    cachedSocial = cached.socialAccounts;
                    this.applySocialAccounts(cached.socialAccounts);
                }
                if (Array.isArray(cached.repos) && cached.repos.length > 0) {
                    cachedRepos = cached.repos;
                    this.mergeRepos(cached.repos);
                }
                if (cached.timestamp && (Date.now() - cached.timestamp) < CACHE_TTL_MS && cachedUser && cachedRepos) {
                    cacheIsFresh = true;
                }
            }

            if (cacheIsFresh) {
                this.loadingProgress = 85;
                setTimeout(() => this.finishPreloader(), reducedMotion ? 40 : 280);
                return;
            }

            this.loadingProgress = 64;

            const fetchJsonWithTimeout = (url, timeoutMs = 4500) => {
                if (typeof AbortController === 'undefined') {
                    return fetch(url).then(res => (res.ok ? res.json() : null));
                }
                const controller = new AbortController();
                const timer = setTimeout(() => controller.abort(), timeoutMs);
                return fetch(url, { signal: controller.signal })
                    .then(res => (res.ok ? res.json() : null))
                    .finally(() => clearTimeout(timer));
            };

            try {
                const [userRes, socialRes, repoRes] = await Promise.allSettled([
                    fetchJsonWithTimeout('https://api.github.com/users/alirezaevil81'),
                    fetchJsonWithTimeout('https://api.github.com/users/alirezaevil81/social_accounts'),
                    fetchJsonWithTimeout('https://api.github.com/users/alirezaevil81/repos?per_page=100&sort=updated')
                ]);

                let nextUser = cachedUser;
                if (userRes.status === 'fulfilled' && userRes.value && userRes.value.login) {
                    nextUser = userRes.value;
                    this.user = Object.assign({}, this.user, userRes.value);
                }

                let nextSocial = cachedSocial;
                if (socialRes.status === 'fulfilled' && Array.isArray(socialRes.value) && socialRes.value.length > 0) {
                    nextSocial = socialRes.value;
                    this.applySocialAccounts(socialRes.value);
                }

                let nextRepos = cachedRepos;
                if (repoRes.status === 'fulfilled' && Array.isArray(repoRes.value)) {
                    nextRepos = repoRes.value.map(r => ({
                        id: r.id,
                        name: r.name,
                        language: r.language,
                        homepage: r.homepage,
                        description: r.description,
                        html_url: r.html_url,
                        stargazers_count: r.stargazers_count,
                        forks_count: r.forks_count
                    }));
                    this.mergeRepos(nextRepos);
                }

                this.writeGitHubCache({
                    timestamp: Date.now(),
                    user: nextUser,
                    socialAccounts: nextSocial,
                    repos: nextRepos
                });
            } catch (e) {
                // Silent fallback to local portfolio data and cached GitHub metrics
            } finally {
                this.finishPreloader();
            }
        },

        handleScroll() {
            const scrollY = window.scrollY || document.documentElement.scrollTop;
            this.showScrollTop = scrollY > 140;
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            this.scrollProgress = docHeight > 0
                ? Math.min(100, Math.max(0, Math.round((scrollY / docHeight) * 100)))
                : 0;

            const sections = ['faq', 'portfolio', 'resume', 'skill', 'about', 'hero'];
            const scrollPosition = scrollY + 220;
            for (const id of sections) {
                const el = document.getElementById(id);
                if (el && el.offsetTop <= scrollPosition) {
                    this.activeSection = id;
                    break;
                }
            }
        },

        handleResize() {
            if (window.innerWidth >= 1024) this.isMobileMenuOpen = false;
        },

        type() {
            if (!this.typedStrings || this.typedStrings.length === 0) return;
            if (this.stringIndex >= this.typedStrings.length) this.stringIndex = 0;
            const current = this.typedStrings[this.stringIndex];
            this.typedText = this.isDeleting
                ? current.substring(0, this.typedText.length - 1)
                : current.substring(0, this.typedText.length + 1);

            let speed = this.isDeleting ? 45 : 90;

            if (!this.isDeleting && this.typedText === current) {
                speed = 1900;
                this.isDeleting = true;
            } else if (this.isDeleting && this.typedText === '') {
                this.isDeleting = false;
                this.stringIndex = (this.stringIndex + 1) % this.typedStrings.length;
                speed = 420;
            }
            if (this.typeTimeout) clearTimeout(this.typeTimeout);
            this.typeTimeout = setTimeout(() => this.type(), speed);
        },

        get age() {
            return Math.floor((new Date() - new Date('2003-01-14')) / 31557600000);
        },

        get filteredItems() {
            if (this.activeFilter === 'all' || this.activeFilter === '0') return this.portfolioItems;
            return this.portfolioItems.filter(item => item.category === this.activeFilter);
        },

        updateRoundedFavicon(avatarUrl) {
            if (!avatarUrl) return;
            const img = new Image();
            img.crossOrigin = 'anonymous';
            img.onload = () => {
                try {
                    const size = 192;
                    const canvas = document.createElement('canvas');
                    canvas.width = size;
                    canvas.height = size;
                    const ctx = canvas.getContext('2d');
                    if (!ctx) return;

                    ctx.imageSmoothingEnabled = true;
                    ctx.imageSmoothingQuality = 'high';
                    ctx.clearRect(0, 0, size, size);

                    const cornerRadius = Math.round(size * 0.20);
                    const drawRoundedRect = (context, x, y, width, height, r) => {
                        if (typeof context.roundRect === 'function') {
                            context.beginPath();
                            context.roundRect(x, y, width, height, r);
                            context.closePath();
                        } else {
                            context.beginPath();
                            context.moveTo(x + r, y);
                            context.lineTo(x + width - r, y);
                            context.quadraticCurveTo(x + width, y, x + width, y + r);
                            context.lineTo(x + width, y + height - r);
                            context.quadraticCurveTo(x + width, y + height, x + width - r, y + height);
                            context.lineTo(x + r, y + height);
                            context.quadraticCurveTo(x, y + height, x, y + height - r);
                            context.lineTo(x, y + r);
                            context.quadraticCurveTo(x, y, x + r, y);
                            context.closePath();
                        }
                    };

                    ctx.save();
                    drawRoundedRect(ctx, 0, 0, size, size, cornerRadius);
                    ctx.clip();
                    ctx.drawImage(img, 0, 0, size, size);
                    ctx.restore();

                    drawRoundedRect(ctx, 0.75, 0.75, size - 1.5, size - 1.5, cornerRadius);
                    ctx.lineWidth = 1.5;
                    ctx.strokeStyle = 'rgba(37, 99, 235, 0.75)';
                    ctx.stroke();

                    const faviconDataUrl = canvas.toDataURL('image/png');
                    document.querySelectorAll("link[rel*='icon']").forEach(link => {
                        link.href = faviconDataUrl;
                    });
                } catch (e) {}
            };
            img.src = avatarUrl;
        },

        updateCircularFavicon(avatarUrl) {
            return this.updateRoundedFavicon(avatarUrl);
        }
    }));
};

if (window.Alpine) {
    registerPortfolioApp();
} else {
    document.addEventListener('alpine:init', registerPortfolioApp);
}