import { ArrowUpRight, Lock, Play, ShieldAlert } from 'lucide-react';
import type { Lang, ProjectItem } from '../data/portfolioData';

interface SitePreviewArtworkProps {
  project: ProjectItem;
  mode: 'desktop' | 'mobile';
  lang: Lang;
  blocked?: boolean;
  onLoadLive?: () => void;
}

/**
 * Displays the REAL captured desktop (1280x800) or mobile (390x680) screenshot
 * of each live website inside a clean device chrome frame.
 */
export function SitePreviewArtwork({
  project,
  mode,
  lang,
  blocked,
  onLoadLive,
}: SitePreviewArtworkProps) {
  const isMobile = mode === 'mobile';
  const imgSrc = isMobile ? project.mobileImage : project.desktopImage;

  return (
    <div className="w-full h-full flex items-center justify-center p-2.5 sm:p-3.5 bg-[#0A0A09] relative overflow-hidden">
      {/* Clean Device Frame */}
      <div
        className={`relative flex flex-col overflow-hidden bg-[#141413] ${
          isMobile
            ? 'w-[180px] sm:w-[192px] h-full rounded-[22px] border-[4px] border-[#282826]'
            : 'w-full h-full rounded-[14px] border border-white/15'
        }`}
      >
        {/* Browser Chrome / Phone Top Bar */}
        {isMobile ? (
          <div className="h-5 bg-[#171716] flex items-center justify-center shrink-0 relative">
            <div className="w-12 h-2.5 rounded-full bg-black/80" />
            <div className="absolute end-2.5 w-1.5 h-1.5 rounded-full bg-[#3DFF90]" />
          </div>
        ) : (
          <div
            className="h-7 bg-[#181817] border-b border-white/10 px-3 flex items-center justify-between gap-2 shrink-0"
            dir="ltr"
          >
            <div className="flex items-center gap-1.5 shrink-0">
              <span className="w-2 h-2 rounded-full bg-white/20" />
              <span className="w-2 h-2 rounded-full bg-white/20" />
              <span className="w-2 h-2 rounded-full bg-[#3DFF90]/85" />
            </div>
            <div className="flex-1 max-w-[280px] h-4.5 rounded-full bg-black/50 border border-white/10 px-2 flex items-center justify-center gap-1 min-w-0">
              <Lock className="w-2.5 h-2.5 text-[#3DFF90] shrink-0" />
              <span className="text-xs font-mono-tech text-white/75 truncate">
                {project.domain}
              </span>
            </div>
            <span className="text-xs font-mono-tech text-white/45 shrink-0">
              {project.platform.en}
            </span>
          </div>
        )}

        {/* Real Website Screenshot */}
        <div className="flex-1 relative overflow-hidden bg-[#0D0D0D]">
          {imgSrc ? (
            <img
              src={imgSrc}
              alt={`${project.title} ${isMobile ? 'mobile' : 'desktop'} screenshot`}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover object-top block"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center gap-2 px-3 pb-10 text-center bg-[radial-gradient(circle_at_50%_40%,rgba(61,255,144,0.18),transparent_65%)]">
              <span className="font-display font-black text-lg text-white break-words">{project.title}</span>
              <span dir="ltr" className="text-xs font-mono-tech text-white/60 break-all">{project.domain}</span>
            </div>
          )}

          {/* Bottom Bar with Quick Action */}
          <div className="absolute inset-x-0 bottom-0 p-2 bg-gradient-to-t from-black/85 via-black/40 to-transparent flex items-center justify-between gap-2">
            {blocked ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-[#0D0D0D]/90 border border-white/20 px-2.5 py-0.5 text-xs font-mono-tech text-[#3DFF90]">
                <ShieldAlert className="w-3 h-3 shrink-0" />
                <span>{project.id === 'github' ? 'GitHub' : 'SAMEORIGIN'}</span>
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0D0D0D]/85 border border-white/15 px-2.5 py-0.5 text-xs font-mono-tech text-white/90">
                <span className="w-1.5 h-1.5 rounded-full bg-[#3DFF90]" />
                <span>{isMobile ? '390px' : '1280px'}</span>
              </span>
            )}

            <div className="flex items-center gap-1.5">
              {!blocked && onLoadLive && (
                <button
                  type="button"
                  onClick={onLoadLive}
                  className="h-8 px-3 rounded-full bg-[#3DFF90] hover:bg-[#2EEB7F] active:scale-95 text-[#0D0D0D] text-sm font-bold inline-flex items-center gap-1 cursor-pointer transition-colors"
                >
                  <Play className="w-3 h-3 fill-current" />
                  <span>{lang === 'ar' ? 'تفاعل حي' : 'Live'}</span>
                </button>
              )}
              {blocked && (
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-8 px-3 rounded-full bg-[#3DFF90] hover:bg-[#2EEB7F] active:scale-95 text-[#0D0D0D] text-xs font-bold inline-flex items-center gap-1 transition-colors"
                >
                  <span>{lang === 'ar' ? 'فتح' : 'Open'}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
