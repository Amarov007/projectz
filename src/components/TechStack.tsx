import type { Lang } from '../data/portfolioData';

export function Logo({ name, size = 16 }: { name: string; size?: number }) {
  return <img src={`${import.meta.env.BASE_URL}assets/tech/${name}.svg`} alt="" width={size} height={size} loading="lazy" decoding="async" style={{ width: size, height: size }} className="shrink-0 object-contain" />;
}

const GROUPS = [
  { ar: 'لغات البرمجة', en: 'Languages', items: [['html5', 'HTML5'], ['css3', 'CSS3'], ['javascript', 'JavaScript'], ['typescript', 'TypeScript'], ['python', 'Python']] },
  { ar: 'الأطر وأدوات الكود', en: 'Frameworks and coding tools', items: [['react', 'React'], ['tailwindcss', 'Tailwind'], ['vitejs', 'Vite'], ['nodejs', 'Node.js'], ['git', 'Git'], ['github', 'GitHub'], ['vscode', 'VS Code']] },
  { ar: 'البيانات والمنصات', en: 'Data and platforms', items: [['postgresql', 'PostgreSQL'], ['supabase', 'Supabase'], ['vercel', 'Vercel'], ['googlecloud', 'Google Cloud'], ['wordpress', 'WordPress'], ['blogger', 'Blogger']] },
  { ar: 'الذكاء الاصطناعي', en: 'AI tools', items: [['openai', 'ChatGPT'], ['claude', 'Claude'], ['gemini', 'Gemini'], ['copilot', 'GitHub Copilot'], ['cursor', 'Cursor'], ['deepseek', 'DeepSeek']] },
];

export function TechStack({ lang }: { lang: Lang }) {
  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-14 mt-14">
      <h2 className="font-display font-black text-3xl sm:text-4xl tracking-tight mb-6">
        {lang === 'ar' ? 'التقنيات وأدوات الذكاء الاصطناعي' : 'Tech and AI tools'}
      </h2>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {GROUPS.map((group) => (
          <div key={group.en} className="rounded-[20px] bg-white border border-[#E2E2DC] p-4 sm:p-5">
            <h3 className="font-display font-bold text-base mb-3">{group[lang]}</h3>
            <ul dir="ltr" className="grid grid-cols-3 sm:grid-cols-4 gap-2">
              {group.items.map(([icon, name]) => (
                <li key={icon} className="flex flex-col items-center gap-2 rounded-[14px] bg-[#F6F6F4] px-1 py-3 text-xs font-semibold text-center">
                  <Logo name={icon} size={32} />
                  <span>{name}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
