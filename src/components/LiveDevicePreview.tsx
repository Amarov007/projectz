import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Monitor,
  Smartphone,
  Play,
  RotateCw,
  Square,
  Eye,
} from 'lucide-react';
import type { Lang, ProjectItem } from '../data/portfolioData';
import { SitePreviewArtwork } from './SitePreviewArtwork';

export type PreviewMode = 'desktop' | 'mobile';

interface FallbackVisualProps {
  project: ProjectItem;
  lang: Lang;
  mode?: PreviewMode;
  blocked?: boolean;
  onLoadLive?: () => void;
}

export function ProjectFallbackVisual({
  project,
  lang,
  mode = 'desktop',
  blocked,
  onLoadLive,
}: FallbackVisualProps) {
  return (
    <SitePreviewArtwork
      project={project}
      mode={mode}
      lang={lang}
      blocked={blocked}
      onLoadLive={onLoadLive}
    />
  );
}

interface LiveDevicePreviewProps {
  project: ProjectItem;
  lang: Lang;
  mode: PreviewMode;
  onModeChange: (mode: PreviewMode) => void;
  isMounted: boolean;
  onRequestMount: () => void;
  onUnmount: () => void;
}

export function LiveDevicePreview({
  project,
  lang,
  mode,
  onModeChange,
  isMounted,
  onRequestMount,
  onUnmount,
}: LiveDevicePreviewProps) {
  const [loadedKey, setLoadedKey] = useState<string | null>(null);
  const [reloadTick, setReloadTick] = useState(0);
  const currentKey = `${project.url}-${reloadTick}`;
  const isLoaded = loadedKey === currentKey && isMounted;

  useEffect(() => {
    if (!isMounted) {
      setLoadedKey(null);
    }
  }, [isMounted]);

  return (
    <div className="flex flex-col gap-3 w-full">
      {/* Control Switcher: Desktop / Mobile instantly morphs the always-visible exterior preview OR mounted live iframe */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div
          className="inline-flex items-center p-1 rounded-full bg-white/[0.06] border border-white/15"
          role="group"
          aria-label="Preview mode"
        >
          <button
            type="button"
            onClick={() => onModeChange('desktop')}
            className={`h-9 px-3.5 rounded-full text-sm font-medium inline-flex items-center gap-1.5 active:scale-[0.96] transition-colors cursor-pointer whitespace-nowrap ${
              mode === 'desktop'
                ? 'bg-[#3DFF90] text-[#0D0D0D] font-semibold'
                : 'text-white/75 hover:text-white'
            }`}
          >
            <Monitor className="w-4 h-4" />
            <span>{lang === 'ar' ? 'حاسوب' : 'Desktop'}</span>
          </button>

          <button
            type="button"
            onClick={() => onModeChange('mobile')}
            className={`h-9 px-3.5 rounded-full text-sm font-medium inline-flex items-center gap-1.5 active:scale-[0.96] transition-colors cursor-pointer whitespace-nowrap ${
              mode === 'mobile'
                ? 'bg-[#3DFF90] text-[#0D0D0D] font-semibold'
                : 'text-white/75 hover:text-white'
            }`}
          >
            <Smartphone className="w-4 h-4" />
            <span>{lang === 'ar' ? 'هاتف' : 'Mobile'}</span>
          </button>
        </div>

        <div className="inline-flex items-center gap-1.5">
          {project.embeddable && !isMounted && (
            <button
              type="button"
              onClick={onRequestMount}
              className="h-9 px-3.5 rounded-full border border-[#3DFF90]/45 bg-[#3DFF90]/10 hover:bg-[#3DFF90] hover:text-[#0D0D0D] text-[#3DFF90] text-sm font-medium inline-flex items-center gap-1.5 active:scale-[0.96] transition-colors cursor-pointer whitespace-nowrap"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>{lang === 'ar' ? 'مباشر' : 'Live'}</span>
            </button>
          )}

          {isMounted && project.embeddable && (
            <>
              <button
                type="button"
                onClick={() => {
                  setLoadedKey(null);
                  setReloadTick((t) => t + 1);
                }}
                aria-label="Reload preview"
                className="w-9 h-9 rounded-full border border-white/20 hover:border-[#3DFF90] hover:text-[#3DFF90] flex items-center justify-center text-white/80 cursor-pointer transition-colors"
              >
                <RotateCw className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={onUnmount}
                aria-label="Return to snapshot preview"
                className="h-9 px-3 rounded-full border border-white/20 hover:border-[#3DFF90] hover:text-[#3DFF90] text-sm text-white/80 inline-flex items-center gap-1.5 cursor-pointer transition-colors"
              >
                <Square className="w-3 h-3" />
                <span>{lang === 'ar' ? 'إيقاف' : 'Stop'}</span>
              </button>
            </>
          )}

          {!project.embeddable && (
            <span className="h-9 px-3 rounded-full bg-white/[0.06] border border-white/12 text-sm font-mono-tech text-white/65 inline-flex items-center gap-1.5">
              <Eye className="w-3.5 h-3.5 text-[#3DFF90]" />
              <span>{lang === 'ar' ? 'لقطة' : 'Snapshot'}</span>
            </span>
          )}
        </div>
      </div>

      {/* Always-visible Exterior Preview OR Native 1:1 Scale Live Device Frame */}
      <div
        className={`relative w-full overflow-hidden rounded-[24px] border border-white/15 bg-[#0A0A09] ${
          isMounted ? 'h-[430px] sm:h-[470px]' : 'h-[290px] sm:h-[350px]'
        }`}
      >
        {!project.embeddable ? (
          <SitePreviewArtwork project={project} mode={mode} lang={lang} blocked />
        ) : !isMounted ? (
          <SitePreviewArtwork
            project={project}
            mode={mode}
            lang={lang}
            onLoadLive={onRequestMount}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-[#0A0A09] relative">
            {!isLoaded && (
              <div className="absolute inset-0 z-10 p-6 flex flex-col justify-between bg-[#141413]">
                <div className="flex items-center justify-between">
                  <div className="h-4 w-36 rounded-full bg-white/15 animate-skeleton" />
                  <div className="h-4 w-20 rounded-full bg-[#3DFF90]/40 animate-skeleton" />
                </div>
                <div className="space-y-3 my-auto">
                  <div className="h-7 w-2/3 rounded-[12px] bg-white/15 animate-skeleton" />
                  <div className="h-4 w-1/2 rounded-full bg-white/10 animate-skeleton" />
                  <p className="text-sm text-white/55 pt-2">
                    {lang === 'ar' ? 'جاري تحميل الموقع المباشر...' : 'Loading live site...'}
                  </p>
                </div>
                <div className="flex justify-end">
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="h-9 px-4 rounded-full bg-[#3DFF90] text-[#0D0D0D] font-semibold text-sm inline-flex items-center gap-1.5"
                  >
                    <span>{lang === 'ar' ? 'افتح الموقع' : 'Open Site'}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            )}

            <div
              className={`h-full bg-white overflow-hidden transition-all duration-300 ${
                mode === 'mobile'
                  ? 'w-[390px] max-w-full rounded-[20px] border-[4px] border-white/25'
                  : 'w-full'
              }`}
            >
              <iframe
                key={currentKey}
                src={project.url}
                title={project.title}
                referrerPolicy="no-referrer-when-downgrade"
                sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox allow-top-navigation-by-user-activation"
                onLoad={() => setLoadedKey(currentKey)}
                className="w-full h-full border-0 bg-white block"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
