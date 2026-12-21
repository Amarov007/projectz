import { useState } from 'react';
import { ArrowUpRight, Check, Crown, X } from 'lucide-react';
import type { Lang } from '../data/portfolioData';

const LINK = 'https://www.utoppick.com/register?ref=742221';

const FEATURES = {
  ar: ['نطاق مخصص', 'نطاق فرعي', 'تطبيق المتجر', 'إعداد طرق الشحن', 'واجهة بلغة واحدة أو بلغتين (عربي وإنجليزي)'],
  en: ['Custom domain', 'Subdomain', 'Store app', 'Shipping methods', 'One or two languages (Arabic and English)'],
};

const PLANS = [
  { id: 'pro', name: { ar: 'احترافية', en: 'Professional' }, month: 20, year: 190, ai: false, stores: 1, staff: 3, products: 500, storage: 10, top: true },
  { id: 'business', name: { ar: 'أعمال', en: 'Business' }, month: 35, year: 330, ai: true, stores: 2, staff: 5, products: 700, storage: 25, top: false },
  { id: 'enterprise', name: { ar: 'مؤسسات', en: 'Enterprise' }, month: 45, year: 430, ai: true, stores: 3, staff: 10, products: 1000, storage: 50, top: false },
];

export function RoyalPlan({ lang }: { lang: Lang }) {
  const [yearly, setYearly] = useState(false);
  const ar = lang === 'ar';
  const shot = `${import.meta.env.BASE_URL}assets/utoppick/plans-${yearly ? 'yearly' : 'monthly'}.jpg`;

  return (
    <div className="royal-card relative mt-16 pt-14 rounded-[28px] bg-[#0D0D0D]/80 backdrop-blur-xl border border-[#3DFF90]/50 px-5 pb-5 sm:px-8 sm:pb-8 text-white ">
      <div aria-hidden="true" className="royal-crown absolute -top-10 left-1/2 -translate-x-1/2 w-20 h-20 rounded-full bg-[#0D0D0D]/80 backdrop-blur-xl border-2 border-[#3DFF90] flex items-center justify-center">
        <Crown className="w-10 h-10 text-[#3DFF90] fill-[#3DFF90]/30" />
      </div>
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
        <div className="space-y-3 max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#3DFF90] text-[#0D0D0D] px-4 py-1.5 text-sm font-bold">
            <Crown className="w-4 h-4" />
            {ar ? 'الخطة الملكية' : 'The Royal Plan'}
          </span>
          <h3 className="font-display font-black text-2xl sm:text-4xl leading-snug">
            {ar ? 'متجر إلكتروني كامل بدون تعلّم البرمجة' : 'A complete online store, no coding needed'}
          </h3>
          <p className="text-sm sm:text-base text-white/70">
            {ar
              ? 'أنشئ متجرك على منصة يوتوبيك باشتراك شهري أو سنوي، واختر الخطة التي تناسب حجم تجارتك.'
              : 'Build your store on the Utoppick platform with a monthly or yearly subscription that fits your business.'}
          </p>
        </div>
        <div role="group" aria-label={ar ? 'مدة الاشتراك' : 'Billing period'} className="inline-flex self-start md:self-auto p-1 rounded-full bg-white/10 border border-white/15">
          {[false, true].map((value) => (
            <button
              key={String(value)}
              type="button"
              aria-pressed={yearly === value}
              onClick={() => setYearly(value)}
              className={`h-10 px-5 rounded-full text-sm font-semibold cursor-pointer transition-colors ${yearly === value ? 'bg-[#3DFF90] text-[#0D0D0D]' : 'text-white/75'}`}
            >
              {value ? (ar ? 'سنوي' : 'Yearly') : ar ? 'شهري' : 'Monthly'}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        {PLANS.map((plan) => (
          <div key={plan.id} className={`rounded-[20px] p-5 flex flex-col gap-4 border ${plan.top ? 'bg-[#3DFF90]/10 border-[#3DFF90]' : 'bg-white/[0.05] border-white/15'}`}>
            <div className="flex items-center justify-between gap-2">
              <h4 className="font-display font-bold text-lg">{plan.name[lang]}</h4>
              {plan.top && <span className="rounded-full bg-[#3DFF90] text-[#0D0D0D] text-xs font-bold px-2.5 py-1">{ar ? 'الموصى بها' : 'Recommended'}</span>}
            </div>
            <p className="font-display font-black text-4xl tabular-nums">
              ${yearly ? plan.year : plan.month}
              <span className="text-sm font-medium text-white/60 ms-2">{yearly ? (ar ? '/ سنوياً' : '/ year') : ar ? '/ شهرياً' : '/ month'}</span>
            </p>
            <dl className="grid grid-cols-2 gap-2 text-center">
              {[
                [plan.stores, ar ? 'المتاجر' : 'Stores'],
                [plan.staff, ar ? 'موظف لكل متجر' : 'Staff per store'],
                [plan.products, ar ? 'منتج لكل متجر' : 'Products per store'],
                [`${plan.storage} GB`, ar ? 'التخزين' : 'Storage'],
              ].map(([value, label]) => (
                <div key={label} className="flex flex-col-reverse rounded-[14px] bg-black/40 border border-white/10 p-2">
                  <dt className="text-xs text-white/60">{label}</dt>
                  <dd dir="ltr" className="font-display font-black text-lg">{value}</dd>
                </div>
              ))}
            </dl>
            <ul className="space-y-2 text-sm">
              {[...FEATURES[lang].map((text) => ({ text, on: true })), { text: ar ? '7 قوالب' : '7 templates', on: true }, { text: ar ? 'مساعد الذكاء الاصطناعي' : 'AI assistant', on: plan.ai }].map((f) => (
                <li key={f.text} className={`flex items-start gap-2 ${f.on ? '' : 'text-white/40 line-through'}`}>
                  {f.on ? <Check className="w-4 h-4 mt-1 shrink-0 text-[#3DFF90]" /> : <X className="w-4 h-4 mt-1 shrink-0" />}
                  <span>{f.text}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <figure className="mt-6 rounded-[20px] overflow-hidden border border-white/15 bg-white max-w-xl mx-auto">
        <img src={shot} alt={ar ? 'لقطة من صفحة خطط منصة يوتوبيك' : 'Screenshot of the Utoppick plans page'} width={1050} height={1212} loading="lazy" decoding="async" className="w-full h-auto" />
        <figcaption className="bg-[#0D0D0D] text-center text-xs text-white/60 py-2">
          {ar ? 'لمحة من داخل المنصة' : 'A look inside the platform'}
        </figcaption>
      </figure>

      <div className="mt-6 flex flex-col items-center gap-3">
        <a href={LINK} target="_blank" rel="noopener noreferrer" className="h-13 py-3.5 px-8 rounded-full bg-[#3DFF90] hover:bg-[#2EEB7F] active:scale-[0.97] text-[#0D0D0D] font-display font-black inline-flex items-center gap-2 transition-colors shadow-[0_14px_40px_-12px_rgba(61,255,144,0.8)]">
          {ar ? 'أنشئ متجرك الآن' : 'Create your store now'}
          <ArrowUpRight className="w-5 h-5" />
        </a>
        <p className="text-xs text-white/55 text-center">
          {ar ? 'الاشتراك والدفع عبر منصة يوتوبيك، والأسعار والمزايا قابلة للتغيير من المنصة.' : 'Subscription and payment are handled by Utoppick; prices and features may change.'}
        </p>
      </div>
    </div>
  );
}
