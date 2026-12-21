const SOCIALS = [
  { icon: 'telegram', name: 'Telegram', url: 'https://t.me/Amarov007' },
  { icon: 'instagram', name: 'Instagram', url: 'https://www.instagram.com/aliksandarxmr' },
  { icon: 'x', name: 'X', url: 'https://x.com/amarov0077' },
  { icon: 'github', name: 'GitHub', url: 'https://github.com/Amarov007' },
];

export function SocialLinks({ size = 'sm', className = '' }: { size?: 'sm' | 'lg'; className?: string }) {
  const large = size === 'lg';
  return (
    <ul dir="ltr" className={`items-center ${large ? 'flex gap-3' : 'gap-1'} ${className}`}>
      {SOCIALS.map((social) => {
        const mask = `url(${import.meta.env.BASE_URL}assets/social/${social.icon}.svg) center / contain no-repeat`;
        return (
          <li key={social.icon}>
            <a
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.name}
              title={social.name}
              className={`rounded-full border border-white/20 text-white flex items-center justify-center transition-all hover:bg-[#3DFF90] hover:border-[#3DFF90] hover:text-[#0D0D0D] active:scale-95 ${large ? 'w-12 h-12 bg-white/[0.06] hover:-translate-y-1' : 'w-8 h-8'}`}
            >
              <span aria-hidden="true" className={`bg-current ${large ? 'w-5 h-5' : 'w-4 h-4'}`} style={{ mask, WebkitMask: mask }} />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
