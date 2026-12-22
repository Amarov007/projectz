import { useEffect } from 'react';
import { X, ArrowUpRight, Globe } from 'lucide-react';
import { ASSETS, type Lang } from '../data/portfolioData';

interface NavDrawerProps {
  open: boolean;
  lang: Lang;
  onClose: () => void;
  onToggleLang: () => void;
  onNavigate: (href: string) => void;
}

export function NavDrawer({ open, lang, onClose, onToggleLang, onNavigate }: NavDrawerProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  const links = [
    { href: '#work', index: '01', ar: 'الأعمال', en: 'WORK' },
    { href: '#about', index: '02', ar: 'نبذة', en: 'ABOUT' },
    { href: '#expertise', index: '03', ar: 'الخدمات', en: 'SERVICES' },
    { href: '#pricing', index: '04', ar: 'الأسعار', en: 'PRICING' },
    { href: '#contact', index: '05', ar: 'تواصل', en: 'CONTACT' },
  ];

  return (
    <div
      className="animate-modal-in fixed inset-0 z-50 bg-[#0D0D0D] text-[#F4F4F0] flex flex-col"
      role="dialog"
      aria-modal="true"
      aria-label="Navigation Menu"
    >
      <div className="h-16 px-5 sm:px-10 border-b border-white/12 flex items-center justify-between">
        <span className="font-display font-black text-xl tracking-tight text-white">
          AMAROV007<span className="text-[#3DFF90]">›</span>
        </span>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close menu"
          className="w-11 h-11 rounded-full border border-white/25 hover:border-[#3DFF90] hover:text-[#3DFF90] flex items-center justify-center cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="flex-1 max-w-[1440px] w-full mx-auto px-5 sm:px-10 py-8 flex flex-col justify-between overflow-y-auto">
        <nav className="flex flex-col gap-3">
          {links.map((item) => (
            <button
              key={item.href}
              type="button"
              onClick={() => {
                onClose();
                onNavigate(item.href);
              }}
              className="group w-full p-5 rounded-[16px] bg-[#141413] border border-white/12 hover:border-[#3DFF90] flex items-center justify-between gap-4 text-start cursor-pointer"
            >
              <div className="flex items-baseline gap-4">
                <span className="font-mono-tech text-sm text-[#3DFF90] tabular-nums">
                  {item.index}
                </span>
                <span className="font-display font-black text-2xl sm:text-4xl tracking-tight text-white group-hover:text-[#3DFF90]">
                  {lang === 'ar' ? item.ar : item.en}
                </span>
              </div>
              <ArrowUpRight className="w-5 h-5 text-white/50 group-hover:text-[#3DFF90]" />
            </button>
          ))}
        </nav>

        <div className="pt-6 mt-6 border-t border-white/12 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-4 text-sm font-mono-tech">
            <a href={ASSETS.githubUrl} target="_blank" rel="noopener noreferrer" className="text-white/75 hover:text-[#3DFF90] inline-flex items-center gap-1.5">
              <span>GitHub</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <a href={ASSETS.telegramUrl} target="_blank" rel="noopener noreferrer" className="text-white/75 hover:text-[#3DFF90] inline-flex items-center gap-1.5">
              <span>Telegram</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>

          <button
            type="button"
            onClick={onToggleLang}
            className="h-11 px-5 rounded-full border border-white/25 hover:border-[#3DFF90] hover:text-[#3DFF90] text-sm font-medium inline-flex items-center gap-2 cursor-pointer"
          >
            <Globe className="w-4 h-4" />
            <span>{lang === 'ar' ? 'English (LTR)' : 'العربية (RTL)'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
