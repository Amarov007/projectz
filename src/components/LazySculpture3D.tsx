import { Suspense, lazy, useEffect, useRef, useState } from 'react';

const AwardsSculpture3D = lazy(() =>
  import('./AwardsSculpture3D').then((m) => ({ default: m.AwardsSculpture3D })),
);

/**
 * Defers downloading and initializing Three.js completely until the user scrolls near it.
 */
export function LazySculpture3D({ lang }: { lang: 'ar' | 'en' }) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    const el = hostRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShouldLoad(true);
          io.disconnect();
        }
      },
      { rootMargin: '250px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={hostRef} className="w-full min-h-[340px]">
      {shouldLoad ? (
        <Suspense
          fallback={
            <div className="w-full h-[320px] flex items-center justify-center text-sm font-mono-tech text-white/50">
              {lang === 'ar' ? 'جاري التحميل...' : 'Loading 3D...'}
            </div>
          }
        >
          <AwardsSculpture3D lang={lang} />
        </Suspense>
      ) : (
        <div className="w-full h-[320px] flex items-center justify-center text-sm font-mono-tech text-white/40">
          3D
        </div>
      )}
    </div>
  );
}
