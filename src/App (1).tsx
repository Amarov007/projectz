import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Globe,
  Check,
  Github,
  Send,
  Briefcase,
  Layers,
  Tag,
  MessageCircle,
  Banknote,
  ArrowLeftRight,
  Wallet,
  Clock,
} from 'lucide-react';
import {
  ASSETS,
  EXPERTISE_LIST,
  FAQ_ITEMS,
  PRICING_PLANS,
  PROJECTS,
  type Lang,
  type ProjectItem,
} from './data/portfolioData';
import { ProjectStage3D } from './components/ProjectStage3D';
import { ProjectModal } from './components/ProjectModal';
import { NavDrawer } from './components/NavDrawer';
import { SocialLinks } from './components/SocialLinks';
import { TechStack, Logo } from './components/TechStack';
import { RoyalPlan } from './components/RoyalPlan';
import type { PreviewMode } from './components/LiveDevicePreview';
import { initEffects } from './effects';

const NAV_AR: Record<string, string> = {
  '#work': 'الأعمال', '#about': 'نبذة', '#expertise': 'الخدمات', '#pricing': 'الأسعار', '#contact': 'تواصل',
};
const FILTER_AR = { all: 'الكل', webapp: 'تطبيقات', commerce: 'متاجر', portfolio: 'بورتفوليو', portal: 'بوابات' };

export default function App() {
  const [lang, setLang] = useState<Lang>('ar');
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => initEffects(), []);
  const [modalState, setModalState] = useState<{
    project: ProjectItem | null;
    mode: PreviewMode;
  }>({ project: null, mode: 'desktop' });
  const [activeFilter, setActiveFilter] = useState<'all' | ProjectItem['category']>('all');
  const [activeSlide, setActiveSlide] = useState(0);
  const [openFaq, setOpenFaq] = useState<number>(0);
  const [selectedPlan, setSelectedPlan] = useState<string>('professional');
  const [activeSection, setActiveSection] = useState<string>('#work');

  // At most 2 on-demand live iframes mounted simultaneously
  const [mountedIframeIds, setMountedIframeIds] = useState<string[]>([]);

  // Contact form state
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    budget: '',
    message: '',
  });
  const [formError, setFormError] = useState<string | null>(null);
  const [formSubmitted, setFormSubmitted] = useState(false);

  const carouselRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);

  // Active section spy: the last section whose top passed 40% of the screen (works for very tall sections)
  useEffect(() => {
    const ids = ['work', 'about', 'expertise', 'pricing', 'contact'];
    let frame = 0;
    const update = () => {
      frame = 0;
      let current = '';
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.4) current = `#${id}`;
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) current = '#contact';
      setActiveSection(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  const filteredProjects =
    activeFilter === 'all'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeFilter);

  // Sync dot indicator on mobile swipe
  useEffect(() => {
    const root = carouselRef.current;
    if (!root || window.innerWidth >= 768) return;
    const cards = Array.from(root.querySelectorAll('[data-slide-index]'));
    if (cards.length === 0) return;

    const io = new IntersectionObserver(
      (entries) => {
        let bestIdx = -1;
        let bestRatio = 0;
        for (const entry of entries) {
          if (entry.isIntersecting && entry.intersectionRatio > bestRatio) {
            bestRatio = entry.intersectionRatio;
            bestIdx = Number((entry.target as HTMLElement).dataset.slideIndex);
          }
        }
        if (bestIdx >= 0) setActiveSlide(bestIdx);
      },
      { root, threshold: [0.6] },
    );
    cards.forEach((card) => io.observe(card));
    return () => io.disconnect();
  }, [filteredProjects.length, activeFilter]);

  const scrollToSection = useCallback((href: string) => {
    const id = href.replace(/^#/, '');
    const target = document.getElementById(id);
    if (!target) return;
    const y = target.getBoundingClientRect().top + window.scrollY - 64;
    window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
  }, []);

  const requestIframeMount = useCallback((id: string) => {
    setMountedIframeIds((prev) => {
      if (prev.includes(id)) return prev;
      const next = [...prev, id];
      return next.length > 2 ? next.slice(next.length - 2) : next;
    });
  }, []);

  const unmountIframe = useCallback((id: string) => {
    setMountedIframeIds((prev) => prev.filter((item) => item !== id));
  }, []);

  const handleFilterChange = (next: 'all' | ProjectItem['category']) => {
    setActiveFilter(next);
    setActiveSlide(0);
    setMountedIframeIds([]);
  };

  const jumpToSlide = (idx: number) => {
    const clamped = Math.max(0, Math.min(idx, filteredProjects.length - 1));
    setActiveSlide(clamped);
    const el = carouselRef.current;
    if (!el) return;
    const child = el.children[clamped] as HTMLElement | undefined;
    if (child) {
      child.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
  };

  const scrollCarousel = (direction: 'prev' | 'next') => {
    const delta = direction === 'next' ? 1 : -1;
    jumpToSlide((activeSlide + delta + filteredProjects.length) % filteredProjects.length);
  };

  const toggleLang = () => setLang((prev) => (prev === 'ar' ? 'en' : 'ar'));

  const handleSelectPlanForForm = (planTitle: string, price: string) => {
    setFormData((prev) => ({
      ...prev,
      budget: `${price} ${lang === 'ar' ? 'ل.س' : 'SYP'} (${planTitle})`,
    }));
    scrollToSection('#contact');
  };

  const briefUrl = () =>
    `${ASSETS.telegramUrl}?text=${encodeURIComponent(
      [formData.name, formData.email, formData.budget, formData.message].filter(Boolean).join('\n'),
    )}`;

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setFormError(
        lang === 'ar'
          ? 'يرجى تعبئة الاسم والبريد والرسالة.'
          : 'Please fill in your name, email, and message.',
      );
      return;
    }
    if (!/^\S+@\S+\.\S+$/.test(formData.email.trim())) {
      setFormError(lang === 'ar' ? 'اكتب بريداً إلكترونياً صحيحاً.' : 'Enter a valid email address.');
      return;
    }
    setFormError(null);
    window.open(briefUrl(), '_blank', 'noopener,noreferrer');
    setFormSubmitted(true);
  };

  const DirArrow = lang === 'ar' ? ChevronLeft : ChevronRight;

  return (
    <div className="min-h-[100svh] bg-[#F6F6F4] text-[#0D0D0D] relative overflow-x-clip">
      {/* Crisp Solid Sticky Header */}
      <header className="sticky top-0 z-40 h-16 bg-[#0D0D0D] border-b border-white/10">
        <div className="max-w-[1440px] h-full mx-auto px-4 sm:px-8 lg:px-14 flex items-center justify-between gap-4">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('#top');
            }}
            className="font-display font-black text-xl tracking-tight text-white whitespace-nowrap shrink-0"
          >
            AMAROV007<span className="text-[#3DFF90]">›</span>
          </a>

          <SocialLinks className="flex md:hidden xl:flex shrink-0" />

          <nav className="hidden md:flex items-center gap-1.5 text-sm font-medium text-white/75">
            {[
              { href: '#work', label: 'Work' },
              { href: '#about', label: 'About' },
              { href: '#expertise', label: 'Services' },
              { href: '#pricing', label: 'Pricing' },
              { href: '#contact', label: 'Contact' },
            ].map((link) => {
              const isActive = activeSection === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(link.href);
                  }}
                  className={`h-9 px-3.5 rounded-full inline-flex items-center transition-colors whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-[#3DFF90]/15 text-[#3DFF90] font-semibold'
                      : 'hover:text-white'
                  }`}
                >
                  {lang === 'ar' ? NAV_AR[link.href] : link.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={toggleLang}
              className="hidden sm:inline-flex h-10 px-4 rounded-full border border-white/20 hover:border-[#3DFF90] text-sm font-medium text-white items-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
            >
              <Globe className="w-4 h-4 text-[#3DFF90]" />
              <span>{lang === 'ar' ? 'English' : 'العربية'}</span>
            </button>
            <a
              href={ASSETS.telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex items-center h-10 px-5 rounded-full bg-[#3DFF90] hover:bg-[#2EEB7F] active:scale-[0.96] text-[#0D0D0D] font-semibold text-sm transition-colors whitespace-nowrap shrink-0"
            >
              {lang === 'ar' ? 'ابدأ مشروعك' : 'Start a project'}
            </a>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              className="md:hidden w-11 h-11 rounded-full bg-white/10 border border-white/20 active:scale-[0.94] flex flex-col items-center justify-center gap-1.5 cursor-pointer"
            >
              <span className="w-5 h-[2px] rounded-full bg-white" />
              <span className="w-3.5 h-[2px] rounded-full bg-[#3DFF90]" />
            </button>
          </div>
        </div>
      </header>

      <main id="top">
        {/* 1. CONCISE HERO */}
        <section className="bg-[#FFFFFF] border-b border-[#E2E2DC]">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-14 py-10 sm:py-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-center justify-between gap-3 sm:justify-start">
                <button
                  type="button"
                  onClick={toggleLang}
                  className="sm:hidden h-9 px-3.5 rounded-full bg-[#F6F6F4] border border-[#0D0D0D]/15 text-sm font-medium inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Globe className="w-4 h-4" />
                  <span>{lang === 'ar' ? 'English' : 'العربية'}</span>
                </button>
              </div>

              <h1 className="font-display font-black text-[clamp(2.2rem,5vw,4.35rem)] leading-[1.05] tracking-[-0.03em] text-[#0D0D0D]">
                {lang === 'ar' ? (
                  <>
                    مواقع <span className="inline-block bg-[#3DFF90] px-2.5 rounded-[12px]">احترافية</span> سريعة ومتقنة.
                  </>
                ) : (
                  <>
                    High-craft <span className="inline-block bg-[#3DFF90] px-2.5 rounded-[12px]">websites</span> built for speed.
                  </>
                )}
              </h1>

              <p className="text-base sm:text-lg text-[#52524E] max-w-xl leading-relaxed">
                {lang === 'ar'
                  ? 'أصمّم وأطوّر مواقع ووردبريس ومتاجر إلكترونية وتطبيقات ويب تعمل بسلاسة على الهاتف والحاسوب.'
                  : 'I design and build WordPress sites, online stores and web apps that work well on phones and desktops.'}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href="#work"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('#work');
                  }}
                  className="h-12 px-7 rounded-full bg-[#3DFF90] hover:bg-[#2EEB7F] active:scale-[0.97] text-[#0D0D0D] font-display font-bold text-sm sm:text-base inline-flex items-center gap-2 transition-colors whitespace-nowrap"
                >
                  <DirArrow className="w-5 h-5" />
                  <span>{lang === 'ar' ? 'شاهد الأعمال' : 'See the work'}</span>
                </a>
                <a
                  href={ASSETS.telegramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-12 px-6 rounded-full bg-[#0D0D0D] hover:bg-[#222220] active:scale-[0.97] text-white font-semibold text-sm sm:text-base inline-flex items-center gap-2 transition-colors whitespace-nowrap"
                >
                  <span>Telegram</span>
                  <ArrowUpRight className="w-4 h-4 text-[#3DFF90]" />
                </a>
                <a
                  href={ASSETS.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-12 px-5 rounded-full bg-white border border-[#0D0D0D]/20 hover:border-[#0D0D0D] active:scale-[0.97] text-[#0D0D0D] font-medium text-sm sm:text-base inline-flex items-center gap-2 transition-colors whitespace-nowrap"
                >
                  <Github className="w-4 h-4" />
                  <span>GitHub</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col items-center gap-5">
              <div className="relative w-full max-w-[300px] sm:max-w-[400px] aspect-square">
                <div aria-hidden="true" className="hero-ring absolute inset-0 rounded-full" />
                <div className="absolute inset-[10px] rounded-full overflow-hidden bg-[#0D0D0D] border-[6px] border-white">
                  <img src={ASSETS.dispersionArt} alt="AMAROV007 portrait artwork" loading="eager" decoding="async" className="w-full h-full object-cover object-center" />
                </div>
                {([['react', 'top-[8%] left-[4%]'], ['typescript', 'top-[8%] right-[4%]'], ['openai', 'bottom-[8%] left-[4%]'], ['claude', 'bottom-[8%] right-[4%]']] as const).map(([icon, pos]) => (
                  <span key={icon} aria-hidden="true" className={`absolute ${pos} w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-white border border-[#E2E2DC] shadow-lg flex items-center justify-center`}>
                    <Logo name={icon} size={28} />
                  </span>
                ))}
              </div>
              <p className="font-display font-black text-lg sm:text-xl">
                {lang === 'ar' ? 'طوّر بواسطة AMAROV007' : 'Developed by AMAROV007'}
              </p>
            </div>
          </div>
        </section>

        {/* 2. PORTFOLIO GRID (DESKTOP) + SWIPE CAROUSEL (MOBILE) */}
        <section id="work" className="work-glass bg-[#0D0D0D]/80 backdrop-blur-xl text-[#F4F4F0] py-14 sm:py-20">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-14">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-8">
              <div className="space-y-2">
                <h2 className="font-display font-black text-3xl sm:text-5xl tracking-tight text-white">
                  {lang === 'ar' ? 'المواقع والمشاريع' : 'Live websites'}
                </h2>
                <p className="inline-flex items-center gap-2 text-sm text-white/70">
                  <span className="w-2 h-2 rounded-full bg-[#3DFF90]" />
                  {lang === 'ar' ? 'عدد المشاريع المعروضة:' : 'Projects shown:'}
                  <span className="font-mono-tech font-semibold text-white tabular-nums">{PROJECTS.length}</span>
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Filter projects">
                {(
                  [
                    { key: 'all', label: 'All' },
                    { key: 'webapp', label: 'Web apps' },
                    { key: 'commerce', label: 'Stores' },
                    { key: 'portfolio', label: 'Portfolios' },
                    { key: 'portal', label: 'Portals' },
                  ] as const
                ).map((item) => {
                  const active = activeFilter === item.key;
                  return (
                    <button
                      key={item.key}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => handleFilterChange(item.key)}
                      className={`h-10 px-4 rounded-full text-sm font-mono-tech font-medium transition-colors active:scale-[0.96] cursor-pointer whitespace-nowrap ${
                        active
                          ? 'bg-[#3DFF90] text-[#0D0D0D] font-semibold'
                          : 'bg-white/[0.06] text-white/75 border border-white/10 hover:text-white hover:border-white/30'
                      }`}
                    >
                      {lang === 'ar' ? FILTER_AR[item.key] : item.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Responsive: Fast 2-col Grid on Desktop (zero drag stutter!) & Snap Carousel on Mobile */}
            <div
              ref={carouselRef}
              className="flex md:grid md:grid-cols-2 gap-5 sm:gap-6 overflow-x-auto md:overflow-visible snap-x snap-mandatory md:snap-none no-scrollbar pb-4 md:pb-0 -mx-4 px-4 md:mx-0 md:px-0"
            >
              {filteredProjects.map((project, idx) => (
                <div
                  key={project.id}
                  data-slide-index={idx}
                  className="w-[88vw] max-w-[380px] md:w-auto md:max-w-none shrink-0 md:shrink snap-center"
                >
                  <ProjectStage3D
                    project={project}
                    lang={lang}
                    isIframeMounted={mountedIframeIds.includes(project.id)}
                    onRequestMount={requestIframeMount}
                    onUnmount={unmountIframe}
                    onPreview={(proj, mode) => setModalState({ project: proj, mode })}
                  />
                </div>
              ))}
            </div>

            {/* Mobile Carousel Controls */}
            <div className="md:hidden flex items-center justify-between pt-4">
              <div className="flex items-center gap-1.5">
                {filteredProjects.map((proj, idx) => (
                  <button
                    key={proj.id}
                    type="button"
                    onClick={() => jumpToSlide(idx)}
                    aria-label={`Go to ${proj.title}`}
                    className={`h-2 rounded-full transition-all cursor-pointer ${
                      activeSlide === idx ? 'w-7 bg-[#3DFF90]' : 'w-2 bg-white/25'
                    }`}
                  />
                ))}
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => scrollCarousel('prev')}
                  aria-label="Previous project"
                  className="w-10 h-10 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white cursor-pointer"
                >
                  {lang === 'ar' ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
                </button>
                <button
                  type="button"
                  onClick={() => scrollCarousel('next')}
                  aria-label="Next project"
                  className="w-10 h-10 rounded-full bg-[#3DFF90] text-[#0D0D0D] flex items-center justify-center cursor-pointer"
                >
                  {lang === 'ar' ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* 3. ABOUT + INFINITY ARTWORK */}
        <section id="about" className="bg-[#F6F6F4] py-14 sm:py-20">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-4">
              <div className="w-full max-w-[320px] mx-auto aspect-square rounded-full overflow-hidden bg-[#0D0D0D] border-4 border-[#3DFF90]">
                <img
                  src={ASSETS.profileStudio}
                  alt="AMAROV007"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <p className="mt-4 text-center font-display font-bold">
                AMAROV007 · {lang === 'ar' ? 'مطوّر ويب' : 'Web developer'}
              </p>
            </div>

            <div className="lg:col-span-4 space-y-5">
              <h2 className="font-display font-black text-3xl sm:text-4xl tracking-tight leading-tight text-[#0D0D0D]">
                {lang === 'ar' ? 'AMAROV007، مطوّر ويب يبني تجارب واضحة وسريعة.' : 'AMAROV007, a web developer building clear, fast experiences.'}
              </h2>
              <p className="text-sm sm:text-base text-[#52524E] leading-relaxed">
                {lang === 'ar'
                  ? 'أصمم وأطوّر وأستضيف منصات ويب متجاوبة ومتعددة اللغات، مهيأة لمحركات البحث، مع اهتمام بدقة البيانات وأمان المستخدم. من مشاريعي: منصة مهام ومكافآت، متجر أصول رقمية، ودليل لمقارنة شركات التمويل.'
                  : 'I design, build and host responsive, multilingual, SEO-ready web platforms with care for data integrity and user security. My work includes a micro-task rewards platform, a digital-assets store and a funding-firms comparison hub.'}
              </p>
              <p className="text-sm sm:text-base text-[#52524E] leading-relaxed">
                {lang === 'ar'
                  ? 'أكتب بلغات HTML وCSS وJavaScript وTypeScript وPython، وأبني الواجهات بـ React وTailwind وVite، مع قواعد بيانات PostgreSQL وSupabase، وأنظمة إدارة المحتوى مثل WordPress.'
                  : 'I write HTML, CSS, JavaScript, TypeScript and Python, build interfaces with React, Tailwind and Vite, work with PostgreSQL and Supabase, and use content systems such as WordPress.'}
              </p>
              
              <div className="flex flex-wrap gap-3">
                <a
                  href={ASSETS.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-11 px-5 rounded-full bg-[#0D0D0D] hover:bg-[#222220] text-white font-semibold text-sm inline-flex items-center gap-2 transition-colors"
                >
                  <Github className="w-4 h-4 text-[#3DFF90]" />
                  <span>GitHub</span>
                </a>
                <a
                  href={ASSETS.telegramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-11 px-5 rounded-full bg-[#3DFF90] hover:bg-[#2EEB7F] text-[#0D0D0D] font-semibold text-sm inline-flex items-center gap-2 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Telegram</span>
                </a>
              </div>
            </div>

            <figure className="infinity-card group lg:col-span-4 relative isolate aspect-square w-full max-w-[420px] mx-auto rounded-[24px] bg-black overflow-hidden border border-white/10 shadow-[0_24px_60px_-20px_rgba(61,255,144,0.45)]">
              <img
                src={`${import.meta.env.BASE_URL}assets/infinity-v2.jpg`}
                alt={lang === 'ar' ? 'رمز اللانهاية وسط مخطط رقمي' : 'Infinity symbol in a digital schematic'}
                width={736}
                height={736}
                loading="lazy"
                decoding="async"
                className="infinity-art w-full h-full object-cover"
              />
              <div aria-hidden="true" className="infinity-glow absolute inset-0 pointer-events-none" />
              <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-black to-transparent pointer-events-none" />
              <figcaption className="absolute bottom-4 inset-x-0 flex justify-center">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/60 backdrop-blur-sm px-4 py-2 font-display font-bold text-white text-sm">
                  <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-[#3DFF90]" />
                  {lang === 'ar' ? 'أفكار بلا حدود' : 'Ideas without limits'}
                </span>
              </figcaption>
            </figure>
          </div>
          <TechStack lang={lang} />
        </section>

        {/* 4. SERVICES */}
        <section id="expertise" className="bg-white py-14 sm:py-20 border-y border-[#E2E2DC]">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-14">
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2 className="font-display font-black text-3xl sm:text-4xl tracking-tight text-[#0D0D0D] mt-1">
                  {lang === 'ar' ? 'الخدمات' : 'Services'}
                </h2>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {EXPERTISE_LIST.map((item) => (
                <div
                  key={item.index}
                  className="rounded-[16px] bg-[#F6F6F4] border border-[#E2E2DC] hover:border-[#0D0D0D] p-5 flex flex-col justify-between gap-3 transition-colors"
                >
                  <div className="flex items-center justify-between text-sm font-mono-tech">
                    <span className="bg-[#3DFF90] text-[#0D0D0D] rounded-full px-2.5 py-0.5 font-semibold tabular-nums">
                      {item.index}
                    </span>
                    <span className="text-[#52524E]">{item.tag}</span>
                  </div>
                  <div className="flex gap-2">
                    {item.logos.map((logo) => (
                      <span key={logo} className="w-12 h-12 rounded-full bg-white border border-[#E2E2DC] flex items-center justify-center"><Logo name={logo} size={26} /></span>
                    ))}
                  </div>
                  <h3 className="font-display font-bold text-lg text-[#0D0D0D]">
                    {item.title[lang]}
                  </h3>
                  <p className="text-sm text-[#52524E] leading-relaxed">{item.desc[lang]}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* HOW WE WORK */}
        <section id="process" className="bg-white py-14 sm:py-20">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-14">
            <h2 className="font-display font-black text-3xl sm:text-5xl tracking-tight text-[#0D0D0D] mb-8">
              {lang === 'ar' ? 'كيف نشتغل' : 'How we work'}
            </h2>
            <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {(lang === 'ar'
                ? [
                    ['الطلب', 'ترسل فكرة مشروعك عبر تيليجرام أو نموذج التواصل.'],
                    ['الاتفاق', 'نحدد النطاق والسعر والمدة (3 إلى 15 يوماً)، وتُسدَّد الدفعة الأولى 30%.'],
                    ['التنفيذ', 'أصمم وأطوّر، وتتابع التقدم وتبدي ملاحظاتك.'],
                    ['التسليم', 'تُسدَّد الـ70% المتبقية ثم تستلم الملفات والصلاحيات.'],
                  ]
                : [
                    ['Request', 'Send your idea on Telegram or through the contact form.'],
                    ['Agreement', 'We agree scope, price and timeline (3 to 15 days); the 30% first payment is made.'],
                    ['Build', 'I design and develop while you follow progress and give feedback.'],
                    ['Handover', 'The remaining 70% is paid, then you receive files and access.'],
                  ]
              ).map(([title, text], i) => (
                <li key={title} className="rounded-[20px] bg-[#F6F6F4] border border-[#E2E2DC] p-5">
                  <span className="inline-flex w-10 h-10 items-center justify-center rounded-full bg-[#0D0D0D] text-[#3DFF90] font-display font-black">{i + 1}</span>
                  <h3 className="mt-4 font-display font-bold text-lg text-[#0D0D0D]">{title}</h3>
                  <p className="mt-1.5 text-sm text-[#52524E] leading-relaxed">{text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 5. PRICING (prices in new Syrian pounds) */}
        <section id="pricing" className="bg-[#F6F6F4] py-14 sm:py-20">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-14">
            <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2 className="font-display font-black text-3xl sm:text-5xl tracking-tight text-[#0D0D0D] mt-1">
                  {lang === 'ar' ? 'الباقات والأسعار' : 'Pricing Plans'}
                </h2>
              </div>
              <p className="text-sm text-[#52524E]">
                {lang === 'ar'
                  ? 'الأسعار تبدأ من المبلغ المذكور، وتعتمد التكلفة النهائية على نطاق المشروع.'
                  : 'Starting-from prices in new Syrian pounds. Final cost depends on project scope.'}
              </p>
            </div>

            <div role="note" className="mb-8 rounded-[24px] bg-[#0D0D0D] text-white border border-[#3DFF90]/40 p-5 sm:p-7 space-y-5">
              <div className="flex items-center gap-4">
                <span aria-hidden="true" className="w-16 h-16 shrink-0 rounded-full bg-[#3DFF90] text-[#0D0D0D] ring-4 ring-[#3DFF90]/25 flex flex-col items-center justify-center">
                  <Banknote className="w-6 h-6" />
                  <span className="text-xs font-black leading-none mt-0.5">ل.س</span>
                </span>
                <div>
                  <p className="font-display font-black text-xl sm:text-2xl">{lang === 'ar' ? 'الدفع بالليرة السورية' : 'Payment in Syrian pounds'}</p>
                  <p className="text-sm text-white/70">{lang === 'ar' ? 'لباقات التصميم والتطوير. شاكرين تفهمكم.' : 'For design and development packages. Thank you.'}</p>
                </div>
              </div>
              <ul className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm">
                {([
                  [ArrowLeftRight, lang === 'ar' ? 'الأسعار بالليرة السورية الجديدة وقابلة للتحديث حسب سعر الصرف' : 'Prices are in new Syrian pounds and may be updated with the exchange rate'],
                  [Wallet, lang === 'ar' ? 'دفعة أولى 30% والباقي 70% قبل التسليم' : '30% first, 70% before delivery'],
                  [Clock, lang === 'ar' ? 'مدة التنفيذ من 3 إلى 15 يوماً حسب حجم المشروع' : 'Delivery in 3 to 15 days, depending on project size'],
                ] as const).map(([Icon, text]) => (
                  <li key={text} className="flex items-center gap-3 rounded-[16px] bg-white/[0.06] border border-white/10 p-3">
                    <span className="w-10 h-10 shrink-0 rounded-full bg-[#3DFF90]/15 text-[#3DFF90] flex items-center justify-center"><Icon className="w-5 h-5" /></span>
                    <span>{text}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
              {PRICING_PLANS.map((plan) => {
                const isSelected = selectedPlan === plan.id;
                return (
                  <div
                    key={plan.id}
                    onClick={() => setSelectedPlan(plan.id)}
                    className={`rounded-[24px] p-6 sm:p-7 flex flex-col justify-between gap-6 border cursor-pointer transition-colors ${
                      isSelected
                        ? 'bg-[#0D0D0D] text-[#F4F4F0] border-[#3DFF90]'
                        : 'bg-white text-[#0D0D0D] border-[#E2E2DC] hover:border-[#0D0D0D]'
                    }`}
                  >
                    <div className="space-y-4">
                      <span
                        className={`inline-block rounded-full px-3 py-1 text-sm font-mono-tech font-semibold ${
                          isSelected ? 'bg-[#3DFF90] text-[#0D0D0D]' : 'bg-[#F6F6F4] text-[#0D0D0D]'
                        }`}
                      >
                        {plan.badge}
                      </span>

                      <h3 className="font-display font-bold text-xl leading-snug">
                        {plan.title[lang]}
                      </h3>

                      <div>
                        <div className={`text-sm font-mono-tech ${isSelected ? 'text-white/60' : 'text-[#52524E]'}`}>
                          {lang === 'ar' ? 'يبدأ من' : 'Starting from'}
                        </div>
                        <div className="font-display font-black text-4xl sm:text-5xl tracking-tight tabular-nums mt-0.5">
                          {plan.price}
                          <span className={`text-base font-mono-tech font-medium ms-2 ${isSelected ? 'text-white/60' : 'text-[#52524E]'}`}>
                            {lang === 'ar' ? 'ل.س' : 'SYP'}
                          </span>
                        </div>
                      </div>

                      <ul className="space-y-2.5 pt-4 border-t border-current/12">
                        {plan.features[lang].map((feat, fIdx) => (
                          <li key={fIdx} className="flex items-start gap-2 text-sm">
                            <Check className={`w-4 h-4 mt-0.5 shrink-0 ${isSelected ? 'text-[#3DFF90]' : 'text-[#0D0D0D]'}`} />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex flex-col gap-2">
                      <a
                        href={`${ASSETS.telegramUrl}?text=${encodeURIComponent(
                          lang === 'ar'
                            ? `مرحباً، أرغب بطلب باقة: ${plan.title.ar} (تبدأ من ${plan.price} ل.س)`
                            : `Hi, I would like the plan: ${plan.title.en} (from ${plan.price} SYP)`,
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className={`h-11 w-full rounded-full font-semibold text-sm flex items-center justify-center gap-2 active:scale-[0.97] transition-colors ${
                          isSelected
                            ? 'bg-[#3DFF90] hover:bg-[#2EEB7F] text-[#0D0D0D]'
                            : 'bg-[#0D0D0D] hover:bg-[#222220] text-white'
                        }`}
                      >
                        <span>{plan.cta[lang]}</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </a>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleSelectPlanForForm(plan.badge, plan.price);
                        }}
                        className={`h-10 w-full rounded-full text-sm font-mono-tech font-medium border active:scale-[0.97] transition-colors cursor-pointer ${
                          isSelected
                            ? 'border-white/20 text-white/80 hover:border-[#3DFF90] hover:text-[#3DFF90]'
                            : 'border-[#0D0D0D]/15 text-[#52524E] hover:border-[#0D0D0D] hover:text-[#0D0D0D]'
                        }`}
                      >
                        {lang === 'ar' ? 'أضفها للنموذج' : 'Add to the form'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            <RoyalPlan lang={lang} />
            <div className="mt-8 rounded-[24px] bg-white border border-[#E2E2DC] p-6 sm:p-8">
              <h3 className="font-display font-bold text-xl text-[#0D0D0D]">
                {lang === 'ar' ? 'شروط الدفع والتسليم' : 'Payment and delivery terms'}
              </h3>
              <p className="mt-1 text-sm text-[#52524E]">
                {lang === 'ar' ? 'تنطبق على باقات تصميم وتطوير المواقع، أما اشتراكات الخطة الملكية فتُدفع عبر منصة يوتوبيك.' : 'These apply to design and development packages; Royal Plan subscriptions are paid through Utoppick.'}
              </p>
              <ol className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
                {(lang === 'ar'
                  ? [
                      ['الاتفاق', 'يُحدَّد نطاق العمل وقيمة المشروع ومدة التنفيذ (من 3 إلى 15 يوماً حسب حجم المشروع) باتفاق واضح بين الطرفين قبل البدء.'],
                      ['الدفعة الأولى 30%', 'يسدّد العميل دفعة أولى تعادل 30% من قيمة المشروع المتفق عليها قبل بدء التنفيذ.'],
                      ['التسليم النهائي', 'يُسدَّد المبلغ المتبقي (70%) قبل التسليم النهائي، ثم تُسلَّم الملفات والصلاحيات كاملة.'],
                    ]
                  : [
                      ['Agreement', 'Scope, price and timeline (3 to 15 days by project size) are clearly agreed by both sides before work starts.'],
                      ['30% first payment', 'The client pays a first instalment of 30% of the agreed project value before work starts.'],
                      ['Final delivery', 'The remaining 70% is paid before final delivery, then all files and access are handed over.'],
                    ]
                ).map(([title, text]) => (
                  <li key={title} className="rounded-[16px] bg-[#F6F6F4] border border-[#E2E2DC] p-4">
                    <p className="font-display font-bold text-[#0D0D0D]">{title}</p>
                    <p className="mt-1.5 text-sm text-[#52524E] leading-relaxed">{text}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* 6. COMPACT FAQ & CONTACT */}
        <section id="contact" className="bg-white py-14 sm:py-20 border-t border-[#E2E2DC]">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div>
                <h2 className="font-display font-black text-3xl sm:text-4xl tracking-tight text-[#0D0D0D] mt-1">
                  {lang === 'ar' ? 'ابدأ مشروعك' : 'Start a Project'}
                </h2>
              </div>

              <div className="space-y-2.5">
                {FAQ_ITEMS.map((item, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div
                      key={idx}
                      className={`rounded-[16px] border px-4 transition-colors ${
                        isOpen
                          ? 'bg-[#0D0D0D] text-white border-[#0D0D0D]'
                          : 'bg-[#F6F6F4] text-[#0D0D0D] border-[#E2E2DC] hover:border-[#0D0D0D]'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                        aria-expanded={isOpen}
                        className="w-full py-3.5 flex items-center justify-between gap-3 text-start cursor-pointer"
                      >
                        <span className="font-display font-bold text-sm sm:text-base">{item.q[lang]}</span>
                        <ChevronDown
                          className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
                            isOpen ? 'rotate-180 text-[#3DFF90]' : ''
                          }`}
                        />
                      </button>
                      <div className="accordion-content" data-open={isOpen ? 'true' : 'false'}>
                        <div className="accordion-inner">
                          <p className={`pb-3.5 text-sm leading-relaxed ${isOpen ? 'text-white/75' : 'text-[#52524E]'}`}>
                            {item.a[lang]}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a href={ASSETS.telegramUrl} target="_blank" rel="noopener noreferrer" className="rounded-[16px] bg-[#F6F6F4] border border-[#E2E2DC] hover:border-[#0D0D0D] p-3.5 flex items-center justify-between text-sm font-mono-tech font-medium text-[#0D0D0D]">
                  <span>t.me/Amarov007</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <a href={ASSETS.githubUrl} target="_blank" rel="noopener noreferrer" className="rounded-[16px] bg-[#F6F6F4] border border-[#E2E2DC] hover:border-[#0D0D0D] p-3.5 flex items-center justify-between text-sm font-mono-tech font-medium text-[#0D0D0D]">
                  <span>github/Amarov007</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              {formSubmitted ? (
                <div className="rounded-[24px] bg-[#0D0D0D] text-white p-8 space-y-5">
                  <div className="w-11 h-11 rounded-full bg-[#3DFF90] text-[#0D0D0D] flex items-center justify-center">
                    <Check className="w-5 h-5" />
                  </div>
                  <h3 className="font-display font-bold text-2xl">
                    {lang === 'ar' ? 'بقيت خطوة: اضغط «إرسال» داخل تيليجرام.' : 'One more step: press Send in Telegram.'}
                  </h3>
                  <div className="flex flex-wrap gap-3">
                    <a href={briefUrl()} target="_blank" rel="noopener noreferrer" className="h-11 px-6 rounded-full bg-[#3DFF90] hover:bg-[#2EEB7F] text-[#0D0D0D] font-semibold text-sm inline-flex items-center gap-2">
                      <span>{lang === 'ar' ? 'افتح تيليجرام' : 'Open Telegram'}</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setFormSubmitted(false);
                        setFormData({ name: '', email: '', budget: '', message: '' });
                      }}
                      className="h-11 px-6 rounded-full border border-white/25 hover:border-[#3DFF90] text-sm font-medium cursor-pointer"
                    >
                      {lang === 'ar' ? 'رسالة جديدة' : 'Write another'}
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} noValidate className="rounded-[24px] bg-[#F6F6F4] border border-[#E2E2DC] p-6 sm:p-8 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input type="text" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} aria-label={lang === 'ar' ? 'الاسم الكامل' : 'Your name'} placeholder={lang === 'ar' ? 'الاسم الكامل' : 'Your name'} className="h-12 w-full rounded-[16px] bg-white border border-[#E2E2DC] focus:border-[#0D0D0D] px-4 text-sm sm:text-base outline-none" />
                    <input type="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} aria-label={lang === 'ar' ? 'البريد الإلكتروني' : 'Your email'} placeholder={lang === 'ar' ? 'البريد الإلكتروني' : 'Your email'} className="h-12 w-full rounded-[16px] bg-white border border-[#E2E2DC] focus:border-[#0D0D0D] px-4 text-sm sm:text-base outline-none" />
                  </div>
                  <input type="text" value={formData.budget} onChange={(e) => setFormData({ ...formData, budget: e.target.value })} aria-label={lang === 'ar' ? 'الباقة أو الميزانية (ل.س)' : 'Plan / Budget (SYP)'} placeholder={lang === 'ar' ? 'الباقة أو الميزانية (ل.س)' : 'Plan / Budget (SYP)'} className="h-12 w-full rounded-[16px] bg-white border border-[#E2E2DC] focus:border-[#0D0D0D] px-4 text-sm sm:text-base outline-none" />
                  <textarea rows={4} value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} aria-label={lang === 'ar' ? 'تفاصيل المشروع...' : 'Project details...'} placeholder={lang === 'ar' ? 'تفاصيل المشروع...' : 'Project details...'} className="w-full rounded-[16px] bg-white border border-[#E2E2DC] focus:border-[#0D0D0D] p-4 text-sm sm:text-base outline-none resize-none" />
                  {formError && (
                    <p className="text-sm font-medium text-red-700 bg-red-50 border border-red-200 rounded-[16px] px-4 py-3">
                      {formError}
                    </p>
                  )}
                  <button type="submit" className="w-full h-12 rounded-full bg-[#3DFF90] hover:bg-[#2EEB7F] active:scale-[0.98] text-[#0D0D0D] font-display font-bold text-base inline-flex items-center justify-center gap-2 transition-colors cursor-pointer">
                    <Send className="w-4 h-4" />
                    <span>{lang === 'ar' ? 'إرسال عبر تيليجرام' : 'Send via Telegram'}</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="bg-[#0D0D0D] text-[#F4F4F0] pt-16 pb-28 md:pb-10">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-14">
          <div className="flex flex-col items-center text-center gap-4">
            <p dir="ltr" className="font-display font-black text-3xl text-white">
              AMAROV007<span className="text-[#3DFF90]">›</span>
            </p>
            <p className="max-w-md text-sm text-white/65">
              {lang === 'ar' ? 'مواقع ومتاجر وتطبيقات ويب واضحة، سريعة ومتقنة.' : 'Clear, fast, well-crafted websites, stores and web apps.'}
            </p>
            <SocialLinks size="lg" className="justify-center" />
          </div>

          <div className="mt-10 grid grid-cols-2 gap-6 border-t border-white/10 pt-8 max-w-xl mx-auto text-sm">
            <nav aria-label={lang === 'ar' ? 'أقسام الموقع' : 'Sections'}>
              <p className="font-display font-bold text-white mb-3">{lang === 'ar' ? 'أقسام الموقع' : 'Sections'}</p>
              <ul className="space-y-2 text-white/65">
                {['#work', '#about', '#expertise', '#pricing', '#contact'].map((href) => (
                  <li key={href}>
                    <a href={href} onClick={(e) => { e.preventDefault(); scrollToSection(href); }} className="hover:text-[#3DFF90]">
                      {lang === 'ar' ? NAV_AR[href] : href.slice(1).replace(/^./, (c) => c.toUpperCase())}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <div>
              <p className="font-display font-bold text-white mb-3">{lang === 'ar' ? 'المشاريع' : 'Projects'}</p>
              <ul className="space-y-2 text-white/65">
                {PROJECTS.map((project) => (
                  <li key={project.id}>
                    <a dir="ltr" href={project.url} target="_blank" rel="noopener noreferrer" className="hover:text-[#3DFF90]">{project.title}</a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <p className="mt-10 border-t border-white/10 pt-5 text-center text-xs text-white/50">
            © {new Date().getFullYear()} AMAROV007 · {lang === 'ar' ? 'جميع الحقوق محفوظة' : 'All rights reserved'}
          </p>
        </div>
      </footer>

      {/* Floating Telegram button */}
      <a
        href={ASSETS.telegramUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={lang === 'ar' ? 'تواصل عبر تيليجرام' : 'Contact on Telegram'}
        className="fixed end-4 bottom-24 md:bottom-6 z-40 w-13 h-13 rounded-full bg-[#3DFF90] text-[#0D0D0D] flex items-center justify-center shadow-[0_10px_30px_-8px_rgba(61,255,144,0.8)] active:scale-95 transition-transform"
      >
        <Send className="w-5 h-5" />
      </a>

      {/* Mobile Floating Bottom Nav */}
      <nav
        aria-label="Mobile navigation"
        className="md:hidden fixed bottom-3 inset-x-3 z-40 max-w-[360px] mx-auto rounded-full bg-[#0D0D0D]/60 backdrop-blur-md border border-white/20 shadow-lg px-2 py-1.5 flex items-center justify-between gap-1"
      >
        {[
          { href: '#work', icon: Briefcase, label: 'Work' },
          { href: '#expertise', icon: Layers, label: 'Services' },
          { href: '#pricing', icon: Tag, label: 'Pricing' },
          { href: '#contact', icon: MessageCircle, label: 'Contact' },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeSection === tab.href;
          return (
            <button
              key={tab.href}
              type="button"
              onClick={() => scrollToSection(tab.href)}
              className={`flex-1 min-w-0 py-1.5 px-1 rounded-full text-sm font-medium flex flex-col items-center justify-center gap-0.5 leading-tight cursor-pointer transition-colors ${
                isActive
                  ? 'bg-[#3DFF90] text-[#0D0D0D] font-semibold'
                  : 'text-white hover:text-[#3DFF90] active:bg-white/10'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span className="truncate max-w-full">{lang === 'ar' ? NAV_AR[tab.href] : tab.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Modals & Drawer */}
      <NavDrawer open={menuOpen} lang={lang} onClose={() => setMenuOpen(false)} onToggleLang={toggleLang} onNavigate={scrollToSection} />
      <ProjectModal project={modalState.project} initialMode={modalState.mode} lang={lang} onClose={() => setModalState((prev) => ({ ...prev, project: null }))} />
    </div>
  );
}
