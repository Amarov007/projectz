import { useEffect, useState } from 'react';
import { X, ArrowUpRight, Monitor, Smartphone, ShieldAlert, RotateCw } from 'lucide-react';
import type { Lang, ProjectItem } from '../data/portfolioData';
import type { PreviewMode } from './LiveDevicePreview';
import { ProjectFallbackVisual } from './LiveDevicePreview';

interface ProjectModalProps {
  project: ProjectItem | null;
  initialMode?: PreviewMode;
  lang: Lang;
  onClose: () => void;
}

export function ProjectModal({
  project,
  initialMode = 'desktop',
  lang,
  onClose,
}: ProjectModalProps) {
  const [mode, setMode] = useState<PreviewMode>(initialMode);
  const [loaded, setLoaded] = useState(false);
  const [reloadTick, setReloadTick] = useState(0);

  useEffect(() => {
    setMode(initialMode);
    setLoaded(false);
    setReloadTick(0);
  }, [project?.id, initialMode]);

  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/90 p-2 sm:p-5 flex items-center justify-center"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="animate-modal-in w-full h-full max-w-[1440px] max-h-[96svh] rounded-[24px] bg-[#0D0D0D] text-[#F4F4F0] border border-white/15 flex flex-col overflow-hidden"
      >
        {/* Top Bar */}
        <div className="px-4 sm:px-6 py-3.5 border-b border-white/12 flex flex-wrap items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <span className="font-mono-tech text-sm text-[#3DFF90] font-semibold tabular-nums">
              {project.index}
            </span>
            <h2 className="font-display font-black text-lg sm:text-xl tracking-tight truncate">
              {project.title}
            </h2>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <div className="hidden sm:inline-flex items-center p-1 rounded-full bg-white/[0.06] border border-white/15">
              <button
                type="button"
                onClick={() => setMode('desktop')}
                className={`h-8 px-3 rounded-full text-sm font-medium inline-flex items-center gap-1.5 cursor-pointer ${
                  mode === 'desktop'
                    ? 'bg-[#3DFF90] text-[#0D0D0D] font-semibold'
                    : 'text-white/70 hover:text-white'
                }`}
              >
                <Monitor className="w-4 h-4" />
                <span>{lang === 'ar' ? 'حاسوب' : 'Desktop'}</span>
              </button>
              <button
                type="button"
                onClick={() => setMode('mobile')}
                className={`h-8 px-3 rounded-full text-sm font-medium inline-flex items-center gap-1.5 cursor-pointer ${
                  mode === 'mobile'
                    ? 'bg-[#3DFF90] text-[#0D0D0D] font-semibold'
                    : 'text-white/70 hover:text-white'
                }`}
              >
                <Smartphone className="w-4 h-4" />
                <span>{lang === 'ar' ? 'هاتف' : 'Mobile'}</span>
              </button>
            </div>

            {project.embeddable && (
              <button
                type="button"
                onClick={() => {
                  setLoaded(false);
                  setReloadTick((t) => t + 1);
                }}
                aria-label="Reload"
                className="w-10 h-10 rounded-full border border-white/25 hover:border-[#3DFF90] hover:text-[#3DFF90] flex items-center justify-center cursor-pointer"
              >
                <RotateCw className="w-4 h-4" />
              </button>
            )}

            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="h-10 px-4 rounded-full bg-[#3DFF90] hover:bg-[#2EEB7F] text-[#0D0D0D] font-semibold text-sm inline-flex items-center gap-1.5 whitespace-nowrap"
            >
              <span>{lang === 'ar' ? 'افتح بتبويب جديد' : 'Open in new tab'}</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="w-10 h-10 rounded-full border border-white/25 hover:border-[#3DFF90] hover:text-[#3DFF90] flex items-center justify-center cursor-pointer shrink-0"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Mobile Device Toggle */}
        <div className="sm:hidden px-4 py-2.5 border-b border-white/10 flex items-center justify-between gap-2 shrink-0 bg-[#121211]">
          <div className="inline-flex items-center p-1 rounded-full bg-white/[0.06] border border-white/15">
            <button
              type="button"
              onClick={() => setMode('desktop')}
              className={`h-8 px-3 rounded-full text-sm font-medium inline-flex items-center gap-1.5 cursor-pointer ${
                mode === 'desktop' ? 'bg-[#3DFF90] text-[#0D0D0D] font-semibold' : 'text-white/70'
              }`}
            >
              <Monitor className="w-4 h-4" />
              <span>{lang === 'ar' ? 'حاسوب' : 'Desktop'}</span>
            </button>
            <button
              type="button"
              onClick={() => setMode('mobile')}
              className={`h-8 px-3 rounded-full text-sm font-medium inline-flex items-center gap-1.5 cursor-pointer ${
                mode === 'mobile' ? 'bg-[#3DFF90] text-[#0D0D0D] font-semibold' : 'text-white/70'
              }`}
            >
              <Smartphone className="w-4 h-4" />
              <span>{lang === 'ar' ? 'هاتف' : 'Mobile'}</span>
            </button>
          </div>
          <span dir="ltr" className="text-sm font-mono-tech text-white/60 truncate">
            {project.domain}
          </span>
        </div>

        {/* Native 1:1 Interactive Iframe Area */}
        <div className="flex-1 overflow-y-auto p-3 sm:p-4 bg-[#0A0A0A] flex flex-col gap-3">
          <div className="flex-1 min-h-[400px] flex items-center justify-center">
            {!project.embeddable ? (
              <div className="w-full max-w-3xl h-full min-h-[380px] rounded-[24px] overflow-hidden border border-white/15">
                <ProjectFallbackVisual project={project} mode={mode} lang={lang} blocked />
              </div>
            ) : (
              <div
                className={`relative h-full min-h-[400px] bg-white overflow-hidden ${
                  mode === 'mobile'
                    ? 'w-[390px] max-w-full rounded-[24px] border-[5px] border-white/25'
                    : 'w-full rounded-[16px] border border-white/20'
                }`}
              >
                {!loaded && (
                  <div className="absolute inset-0 z-10 bg-[#141413] p-6 flex flex-col justify-between">
                    <div className="h-5 w-40 rounded-full bg-white/15 animate-skeleton" />
                    <div className="space-y-3 my-auto">
                      <div className="h-10 w-2/3 rounded-[16px] bg-white/15 animate-skeleton" />
                      <div className="h-4 w-1/2 rounded-full bg-white/10 animate-skeleton" />
                    </div>
                    <div className="h-12 w-full rounded-[16px] bg-white/10 animate-skeleton" />
                  </div>
                )}
                <iframe
                  key={`${project.url}-${reloadTick}`}
                  src={project.url}
                  title={project.title}
                  referrerPolicy="no-referrer-when-downgrade"
                  sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox allow-top-navigation-by-user-activation"
                  onLoad={() => setLoaded(true)}
                  className="w-full h-full border-0 bg-white block"
                />
              </div>
            )}
          </div>

          <div className="rounded-[16px] bg-[#141413] border border-white/12 px-4 py-3 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-white/75 leading-relaxed">{project.description[lang]}</p>
            {!project.embeddable && (
              <span className="inline-flex items-center gap-2 text-sm text-[#3DFF90] shrink-0">
                <ShieldAlert className="w-4 h-4" />
                <span>X-Frame-Options: SAMEORIGIN</span>
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
