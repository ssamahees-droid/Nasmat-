import React from 'react';
import { HeartHandshake, Compass, Users, ArrowLeft, ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface AboutScreenProps {
  onNavigate: (tab: string) => void;
}

export const AboutScreen: React.FC<AboutScreenProps> = ({ onNavigate }) => {
  const { t, isRTL } = useLanguage();
  const BackArrow = isRTL ? ArrowLeft : ArrowRight;

  const pillars = [
    {
      title: t('about.share_title', 'نشارك'),
      text: t('about.share_text', 'نتشارك المهام والخبرات ونبني أثرًا جمعيًا بفكرة إنسانية ومسؤولية مشتركة.'),
      icon: Users
    },
    {
      title: t('about.lead_title', 'نقود'),
      text: t('about.lead_text', 'نقود الجهود بروح من التعاون والوضوح، ونساند القادة والمتطوعين في تنظيم الخطوات.'),
      icon: Compass
    },
    {
      title: t('about.follow_title', 'نتابع'),
      text: t('about.follow_text', 'نتابع التطور ونواصل الخطوات خطوة بخطوة، حتى يبقى الأثر واضحًا ومستدامًا.'),
      icon: HeartHandshake
    }
  ];

  return (
    <main
      className="pb-28 px-4 sm:px-6 max-w-5xl mx-auto space-y-6 sm:space-y-8 animate-fade-in font-tajawal"
      dir={isRTL ? 'rtl' : 'ltr'}
    >
      <button
        type="button"
        onClick={() => onNavigate('home')}
        className="min-h-[44px] inline-flex items-center gap-2 text-[#174F3F] dark:text-[#A9C5A0] hover:text-[#23785B] dark:hover:text-[#C4D8BB] font-bold transition-colors cursor-pointer"
        aria-label={t('about.home_link', 'العودة للرئيسية')}
      >
        <BackArrow className="w-4 h-4" aria-hidden="true" />
        <span>{t('about.home_link', 'العودة للرئيسية')}</span>
      </button>

      <section
        className="relative overflow-hidden rounded-3xl border-2 border-[#D5DED7] dark:border-[#A9C5A0]/20 bg-[#E2EFE7] dark:bg-[#14271F] px-5 py-8 sm:px-8 sm:py-12 shadow-sm"
        aria-labelledby="about-page-title"
      >
        <div className="absolute -left-10 -top-10 w-36 h-36 rounded-full bg-[#A9C5A0]/25 dark:bg-[#A9C5A0]/10 blur-2xl" aria-hidden="true" />
        <div className="relative max-w-3xl space-y-4">
          <span className="inline-flex min-h-[32px] items-center px-3 py-1 rounded-full bg-white/90 dark:bg-[#0D1914] border border-[#A9C5A0]/40 text-[#174F3F] dark:text-[#A9C5A0] text-[13px] font-bold">
            {t('nav.about', 'عن نسمة حياة')}
          </span>
          <h1
            id="about-page-title"
            className="text-[32px] sm:text-[46px] font-black leading-tight text-[#174F3F] dark:text-[#F7F3E9]"
          >
            {t('about.title', 'بروح التطوع نُحيي الأثر')}
          </h1>
          <p className="text-[18px] sm:text-[20px] leading-relaxed text-[#35453E] dark:text-[#C7D2CB] font-medium max-w-2xl">
            {t('about.description', 'نسمة حياة مساحة للعمل المجتمعي، تجمع الجهود التطوعية وتدعم تنظيمها وقيادتها ومتابعة خطواتها.')}
          </p>
        </div>
      </section>

      <section className="rounded-3xl border-2 border-[#D5DED7] dark:border-[#A9C5A0]/20 bg-white dark:bg-[#14271F] p-5 sm:p-8 space-y-3" aria-labelledby="about-initiative-title">
        <h2 id="about-initiative-title" className="text-[24px] sm:text-[28px] font-black text-[#174F3F] dark:text-[#F7F3E9]">
          {t('about.section_title', 'عن نسمة حياة')}
        </h2>
        <p className="text-[17px] sm:text-[18px] leading-relaxed text-[#515B55] dark:text-[#C7D2CB] font-medium">
          {t('about.section_text', 'تركّز مبادرة نسمة حياة على دعم المتطوعين، وتمكين القيادة المجتمعية، والمتابعة المستمرة للخطوات والجهود التطوعية.')}
        </p>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-4" aria-label={t('nav.about', 'عن نسمة حياة')}>
        {pillars.map(({ title, text, icon: Icon }) => (
          <article
            key={title}
            className="rounded-3xl border-2 border-[#D5DED7] dark:border-[#A9C5A0]/20 bg-[#F7F3E9] dark:bg-[#14271F] p-5 sm:p-6 space-y-4 shadow-xs"
          >
            <div className="w-12 h-12 rounded-2xl bg-[#E2EFE7] dark:bg-[#A9C5A0]/15 border border-[#A9C5A0]/40 flex items-center justify-center text-[#174F3F] dark:text-[#A9C5A0]">
              <Icon className="w-6 h-6" aria-hidden="true" />
            </div>
            <h2 className="text-[21px] font-black text-[#174F3F] dark:text-[#F7F3E9]">
              {title}
            </h2>
            <p className="text-[16px] leading-relaxed text-[#515B55] dark:text-[#C7D2CB] font-medium">
              {text}
            </p>
          </article>
        ))}
      </section>
    </main>
  );
};
