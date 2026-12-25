export type Lang = 'ar' | 'en';

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  domain: string;
  url: string;
  category: 'webapp' | 'portfolio' | 'commerce' | 'portal';
  categoryLabel: { ar: string; en: string };
  platform: { ar: string; en: string };
  summary: { ar: string; en: string };
  description: { ar: string; en: string };
  stack: string[];
  embeddable: boolean;
  embedNote?: { ar: string; en: string };
  desktopImage: string;
  mobileImage: string;
}

export const ASSETS = {
  profileStudio: `${import.meta.env.BASE_URL}assets/aistudio/1796950742340_5fa1ea3f.jpg`,
  dispersionArt: `${import.meta.env.BASE_URL}assets/aistudio/1796952480585_b27137f9.jpg`,
  githubUrl: 'https://github.com/Amarov007',
  telegramUrl: 'https://t.me/Amarov007',
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'taskwave',
    index: '01',
    title: 'TASKWAVE',
    domain: 'taskwave-ten.vercel.app',
    url: 'https://taskwave-ten.vercel.app/',
    category: 'webapp',
    categoryLabel: { ar: 'تطبيق ويب', en: 'Web App' },
    platform: { ar: 'Vercel', en: 'Vercel' },
    summary: {
      ar: 'منصة مهام مصغرة ومكافآت USDT.',
      en: 'Micro-tasks & USDT rewards web app.',
    },
    description: {
      ar: 'TaskWave — منصة المهام المصغرة ومكافآت العملات المشفرة، متجاوبة على الهاتف وسطح المكتب.',
      en: 'TaskWave — micro-tasks and crypto rewards web app on Vercel.',
    },
    stack: ['Web App', 'Vercel'],
    embeddable: true,
    desktopImage: `${import.meta.env.BASE_URL}assets/previews/taskwave-desktop.jpg`,
    mobileImage: `${import.meta.env.BASE_URL}assets/previews/taskwave-mobile.jpg`,
  },
  {
    id: 'amarix007',
    index: '02',
    title: 'AMARIX007',
    domain: 'amarix007.vercel.app',
    url: 'https://amarix007.vercel.app/',
    category: 'commerce',
    categoryLabel: { ar: 'متجر ألعاب', en: 'Game Store' },
    platform: { ar: 'Vercel', en: 'Vercel' },
    summary: {
      ar: 'متجر ألعاب حديث وعروض رقمية.',
      en: 'Next-Gen Game Store interface.',
    },
    description: {
      ar: 'AMARIX007 — Next-Gen Game Store بعرض واضح للألعاب والأقسام.',
      en: 'AMARIX007 — Next-Gen Game Store built for fast browsing across devices.',
    },
    stack: ['Game Store', 'Vercel'],
    embeddable: true,
    desktopImage: `${import.meta.env.BASE_URL}assets/previews/amarix-desktop.jpg`,
    mobileImage: `${import.meta.env.BASE_URL}assets/previews/amarix-mobile.jpg`,
  },
  {
    id: 'amaro-007',
    index: '03',
    title: 'AMARO-007',
    domain: 'amaro-007.vercel.app',
    url: 'https://amaro-007.vercel.app/',
    category: 'portfolio',
    categoryLabel: { ar: 'بوابة شريك', en: 'Partner Hub' },
    platform: { ar: 'Vercel', en: 'Vercel' },
    summary: {
      ar: 'بوابة الشريك الرسمي مع BingX.',
      en: 'Official BingX Strategic Partner Hub.',
    },
    description: {
      ar: 'AMAROV007™ — Official BingX Strategic Partner Hub.',
      en: 'Official BingX Strategic Partner landing hub hosted on Vercel.',
    },
    stack: ['Landing', 'Vercel'],
    embeddable: true,
    desktopImage: `${import.meta.env.BASE_URL}assets/previews/amaro-desktop.jpg`,
    mobileImage: `${import.meta.env.BASE_URL}assets/previews/amaro-mobile.jpg`,
  },
  {
    id: 'bingx-amarov007',
    index: '04',
    title: 'BINGX-AMAROV007',
    domain: 'bingx-amarov007.blogspot.com',
    url: 'https://bingx-amarov007.blogspot.com/',
    category: 'portal',
    categoryLabel: { ar: 'بلوجر', en: 'Blogger' },
    platform: { ar: 'Blogger', en: 'Blogger' },
    summary: {
      ar: 'بوابة شروحات بقالب Blogger مخصص.',
      en: 'Custom Blogger portal theme.',
    },
    description: {
      ar: 'قالب Blogger مخصص لتنظيم شروحات التداول والمقالات بوضوح.',
      en: 'Tailored Blogger template for structured guides and articles.',
    },
    stack: ['Blogger', 'SEO'],
    embeddable: true,
    desktopImage: `${import.meta.env.BASE_URL}assets/previews/bingx-desktop.jpg`,
    mobileImage: `${import.meta.env.BASE_URL}assets/previews/bingx-mobile.jpg`,
  },
  {
    id: 'remix-amar-x007',
    index: '05',
    title: 'REMIX AMAR X007',
    domain: 'remix-amar-x007.run.app',
    url: 'https://remix-amar-x007-3373-253209899559.europe-west2.run.app/',
    category: 'webapp',
    categoryLabel: { ar: 'تطبيق سحابي', en: 'Cloud App' },
    platform: { ar: 'Cloud Run', en: 'Cloud Run' },
    summary: {
      ar: 'تطبيق ويب سحابي على Cloud Run.',
      en: 'Cloud-hosted trading & automation app.',
    },
    description: {
      ar: 'تطبيق سحابي على Cloud Run (يفتح في تبويب جديد).',
      en: 'Cloud Run app (opens in a new tab).',
    },
    stack: ['Cloud Run', 'Web App'],
    embeddable: false,
    embedNote: {
      ar: 'هذا الموقع يُفتح في تبويب جديد. اضغط «فتح» للدخول مباشرة.',
      en: 'This site opens in a new tab. Click Open to visit.',
    },
    desktopImage: `${import.meta.env.BASE_URL}assets/previews/remix-desktop.jpg`,
    mobileImage: `${import.meta.env.BASE_URL}assets/previews/remix-mobile.jpg`,
  },
  {
    id: 'amarix007-store',
    index: '06',
    title: 'AMARIX007 STORE',
    domain: 'amarix007.store',
    url: 'https://amarix007.store/',
    category: 'commerce',
    categoryLabel: { ar: 'متجر رقمي', en: 'Digital Store' },
    platform: { ar: '.store', en: '.store' },
    summary: {
      ar: 'متجر الأصول الرقمية والمنصات.',
      en: 'Digital assets online storefront.',
    },
    description: {
      ar: 'AMARIX007 | متجر الأصول الرقمية على نطاق amarix007.store.',
      en: 'AMARIX007 digital assets storefront live on amarix007.store.',
    },
    stack: ['E-Commerce', '.store'],
    embeddable: true,
    desktopImage: `${import.meta.env.BASE_URL}assets/previews/store-desktop.jpg`,
    mobileImage: `${import.meta.env.BASE_URL}assets/previews/store-mobile.jpg`,
  },
  {
    id: 'portfolio',
    index: '07',
    title: 'AMAROV007 PORTFOLIO',
    domain: 'portfolio-amarov007.vercel.app',
    url: 'https://portfolio-amarov007.vercel.app/ar',
    category: 'portfolio',
    categoryLabel: { ar: 'موقع شخصي', en: 'Portfolio' },
    platform: { ar: 'Vercel', en: 'Vercel' },
    summary: {
      ar: 'المشاريع والخبرات والخدمات في موقع واحد.',
      en: 'Projects, experience and services in one place.',
    },
    description: {
      ar: 'المشاريع والخبرات والخدمات في موقع واحد.',
      en: 'Projects, experience and services in one place.',
    },
    stack: ['Portfolio', 'Vercel'],
    embeddable: true,
    desktopImage: `${import.meta.env.BASE_URL}assets/previews/portfolio-desktop.jpg`,
    mobileImage: `${import.meta.env.BASE_URL}assets/previews/portfolio-mobile.jpg`,
  },
  {
    id: 'amarov007-gaming',
    index: '08',
    title: 'AMAROV007 GAMING',
    domain: 'amarov007gaming.blogspot.com',
    url: 'https://amarov007gaming.blogspot.com/',
    category: 'portal',
    categoryLabel: { ar: 'مدونة ألعاب', en: 'Gaming Blog' },
    platform: { ar: 'Blogger', en: 'Blogger' },
    summary: {
      ar: 'لقطات وفيديوهات ألعاب وقصص وحقائق.',
      en: 'Gaming clips, videos, stories and facts.',
    },
    description: {
      ar: 'AMAROV007 Gaming — مدونة على Blogger للقطات وفيديوهات الألعاب، وقصص وحقائق عن Elden Ring و Minecraft و Dark Souls وغيرها.',
      en: 'AMAROV007 Gaming — a Blogger site with gaming clips and videos, plus stories and facts about Elden Ring, Minecraft, Dark Souls and more.',
    },
    stack: ['Blogger', 'Gaming'],
    embeddable: true,
    desktopImage: `${import.meta.env.BASE_URL}assets/previews/gaming-desktop.jpg`,
    mobileImage: `${import.meta.env.BASE_URL}assets/previews/gaming-mobile.jpg`,
  },
];

export const EXPERTISE_LIST = [
  {
    index: '01',
    title: { ar: 'مواقع WordPress', en: 'WordPress Websites' },
    desc: { ar: 'مواقع سريعة وسهلة التعديل والإدارة.', en: 'Fast, manageable WordPress sites.' },
    tag: 'WordPress',
    logos: ['wordpress'],
  },
  {
    index: '02',
    title: { ar: 'المتاجر الإلكترونية', en: 'Online Stores' },
    desc: { ar: 'عرض منظم للمنتجات وسهولة الطلب.', en: 'Clean storefronts built for ordering.' },
    tag: 'E-Commerce',
    logos: ['react', 'supabase'],
  },
  {
    index: '03',
    title: { ar: 'تطبيقات الويب و Vercel', en: 'Web Apps & Vercel' },
    desc: { ar: 'واجهات حديثة جاهزة للرفع عبر GitHub.', en: 'Modern React & GitHub-to-Vercel apps.' },
    tag: 'Web Apps',
    logos: ['react', 'vercel', 'github'],
  },
  {
    index: '04',
    title: { ar: 'قوالب Blogger و SEO', en: 'Blogger & SEO' },
    desc: { ar: 'تخصيص قوالب وتهيئة لمحركات البحث.', en: 'Custom Blogger themes & search setup.' },
    tag: 'Blogger · SEO',
    logos: ['blogger'],
  },
];

export const PRICING_PLANS = [
  {
    id: 'basic',
    badge: 'BASIC',
    title: { ar: 'صفحة هبوط / بورتفوليو', en: 'Landing or Portfolio' },
    price: '12,325',
    features: {
      ar: ['صفحة هبوط أو موقع أعمال شخصي', 'تصميم متجاوب للجوال وسطح المكتب', 'روابط تواصل مباشرة'],
      en: ['One-page landing or portfolio site', 'Responsive mobile & desktop layout', 'Direct contact links'],
    },
    cta: { ar: 'اطلب هذه الباقة', en: 'Request this plan' },
  },
  {
    id: 'professional',
    badge: 'PROFESSIONAL',
    title: { ar: 'موقع تجاري / بلوجر', en: 'Business Site or Blogger' },
    price: '30,450',
    features: {
      ar: ['موقع تجاري متعدد الصفحات أو قالب بلوجر', 'تهيئة أساسية لمحركات البحث', 'حركات انتقالية سلسة'],
      en: ['Multi-page site or custom Blogger theme', 'Basic SEO setup', 'Smooth animations'],
    },
    cta: { ar: 'اطلب هذه الباقة', en: 'Request this plan' },
  },
  {
    id: 'premium',
    badge: 'PREMIUM',
    title: { ar: 'متجر / تطبيق ويب', en: 'Online Store or Web App' },
    price: '52,200',
    features: {
      ar: ['متجر إلكتروني أو تطبيق ويب', 'لوحة تحكم متكاملة', 'إدارة المنتجات والطلبات'],
      en: ['Online store or web app', 'Admin panel included', 'Product and order management'],
    },
    cta: { ar: 'اطلب هذه الباقة', en: 'Request this plan' },
  },
];

export const FAQ_ITEMS = [
  {
    q: { ar: 'هل تساعدني في نشر الموقع؟', en: 'Will you help put the site online?' },
    a: { ar: 'نعم، أجهّز الموقع للنشر المباشر على Vercel.', en: 'Yes, the site is set up ready to deploy on Vercel.' },
  },
  {
    q: { ar: 'لماذا بعض المواقع تفتح خارجياً فقط؟', en: 'Why do some sites open in a new tab?' },
    a: { ar: 'لأن بعض المواقع لا تسمح بعرضها داخل صفحة أخرى لأسباب أمنية، فنفتحها مباشرة.', en: 'Some sites do not allow being shown inside another page for security reasons, so they open directly.' },
  },
  {
    q: { ar: 'هل الأسعار نهائية؟', en: 'Are prices fixed?' },
    a: { ar: 'الأسعار تبدأ من المبلغ المذكور، وتعتمد التكلفة النهائية على نطاق العمل.', en: 'Listed prices are starting-from estimates in new Syrian pounds; final cost depends on scope.' },
  },
  {
    q: { ar: 'كم تستغرق مدة التنفيذ؟', en: 'How long does a project take?' },
    a: { ar: 'من 3 أيام إلى 15 يوماً حسب حجم المشروع، وتُحدَّد المدة قبل البدء.', en: '3 to 15 days depending on project size, agreed before work starts.' },
  },
  {
    q: { ar: 'ما هي شروط الدفع؟', en: 'What are the payment terms?' },
    a: { ar: 'دفعة أولى تعادل 30% من قيمة المشروع المتفق عليها قبل بدء التنفيذ، و70% قبل التسليم النهائي.', en: '30% of the agreed value before work starts, and 70% before final delivery.' },
  },
];
