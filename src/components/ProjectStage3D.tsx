import { useState } from 'react';
import { ArrowUpRight, Maximize2 } from 'lucide-react';
import type { Lang, ProjectItem } from '../data/portfolioData';
import { Logo } from './TechStack';
import { LiveDevicePreview, type PreviewMode } from './LiveDevicePreview';

const LOGOS: Record<string, string> = { Vercel: 'vercel', Blogger: 'blogger', 'Cloud Run': 'googlecloud' };

interface ProjectStage3DProps {
  project: ProjectItem;
  lang: Lang;
  isIframeMounted: boolean;
  onRequestMount: (id: string) => void;
  onUnmount: (id: string) => void;
  onPreview: (project: ProjectItem, mode: PreviewMode) => void;
}

export function ProjectStage3D({
  project,
  lang,
  isIframeMounted,
  onRequestMount,
  onUnmount,
  onPreview,
}: ProjectStage3DProps) {
  const [mode, setMode] = useState<PreviewMode>('desktop');

  return (
    <article className="h-full rounded-[24px] bg-white/[0.05] backdrop-blur-md border border-white/15 shadow-[0_20px_50px_-30px_rgba(0,0,0,0.8)] hover:border-[#3DFF90]/60 p-5 sm:p-6 flex flex-col gap-4 justify-between transition-colors duration-150">
      <div className="space-y-1.5">
        <div className="flex items-center justify-between gap-2 text-sm text-white/60">
          <div className="inline-flex items-center gap-2">
            <span className="font-mono-tech text-[#3DFF90] font-semibold tabular-nums">
              {project.index}
            </span>
            <span aria-hidden="true">·</span>
            <span>{project.categoryLabel[lang]}</span>
          </div>
          <span className="text-sm font-mono-tech text-white/50">{project.platform[lang]}</span>
        </div>

        <h3 className="font-display font-black text-xl sm:text-2xl tracking-tight text-white">
          {project.title}
        </h3>

        <p className="text-sm text-white/70 leading-relaxed line-clamp-1">
          {project.summary[lang]}
        </p>
      </div>

      <LiveDevicePreview
        project={project}
        lang={lang}
        mode={mode}
        onModeChange={setMode}
        isMounted={isIframeMounted}
        onRequestMount={() => onRequestMount(project.id)}
        onUnmount={() => onUnmount(project.id)}
      />

      <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-white/10">
        <div className="flex items-center gap-2 text-sm font-mono-tech text-white/55">
          {project.stack.map((tech, idx) => (
            <span key={tech} className="inline-flex items-center gap-2">
              {LOGOS[tech] && (
                <span className="w-6 h-6 rounded-full bg-white flex items-center justify-center"><Logo name={LOGOS[tech]} size={14} /></span>
              )}
              <span>{tech}</span>
              {idx < project.stack.length - 1 && (
                <span aria-hidden="true" className="text-white/25">·</span>
              )}
            </span>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onPreview(project, mode)}
            className="h-10 px-4 rounded-full bg-[#3DFF90] hover:bg-[#2EEB7F] active:scale-[0.96] text-[#0D0D0D] font-semibold text-sm inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
          >
            <Maximize2 className="w-4 h-4" />
            <span>{lang === 'ar' ? 'معاينة' : 'Preview'}</span>
          </button>

          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="h-10 px-4 rounded-full border border-white/20 hover:border-[#3DFF90] hover:text-[#3DFF90] active:scale-[0.96] text-white font-medium text-sm inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
          >
            <span>{lang === 'ar' ? 'فتح' : 'Open'}</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </article>
  );
}
