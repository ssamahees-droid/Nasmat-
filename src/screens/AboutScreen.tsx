import React from 'react';
import { useLanguage } from '../context/LanguageContext';

const LeafMark: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 120 120" fill="none" aria-hidden="true">
    <path
      d="M60 100V51m0 22C38 73 24 59 24 37c22 0 36 14 36 36Zm0-14c0-22 14-36 36-36 0 22-14 36-36 36Z"
      stroke="currentColor"
      strokeWidth="7"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path d="M40 100h40" stroke="currentColor" strokeWidth="7" strokeLinecap="round" />
  </svg>
);

export const AboutScreen: React.FC = () => {
  const { t, isRTL, language } = useLanguage();

  const steps = [
    { number: language === 'en' ? '1' : '١', title: t('about.share_title'), text: t('about.share_text') },
    { number: language === 'en' ? '2' : '٢', title: t('about.lead_title'), text: t('about.lead_text') },
    { number: language === 'en' ? '3' : '٣', title: t('about.follow_title'), text: t('about.follow_text') }
  ];

  return (
    <div
      className="bg-[#f6f8f2] dark:bg-[#0D1914] text-[#183d37] dark:text-[#F7F3E9] font-tajawal"
      dir={isRTL ? 'rtl' : 'ltr'}
    >
      <section className="relative overflow-hidden py-7 sm:py-12 lg:py-[76px]">
        <div className="absolute -left-[170px] top-12 h-[320px] w-[320px] rounded-full bg-[#e7f0e5] dark:bg-[#A9C5A0]/10 sm:top-3 sm:h-[470px] sm:w-[470px]" aria-hidden="true" />
        <div className="absolute -left-[10px] top-[132px] h-[145px] w-[145px] rounded-full border border-[#2e7868]/20 sm:left-[42px] sm:top-[135px] sm:h-[210px] sm:w-[210px]" aria-hidden="true" />
        <div className="relative z-10 mx-auto grid w-[min(1120px,calc(100%-40px))] grid-cols-1 items-center gap-6 sm:gap-10 md:grid-cols-[1.16fr_.84fr] md:gap-[54px]">
          <div className="space-y-0">
            <div className="inline-flex items-center gap-[9px] text-[.9rem] font-bold text-[#205f53] dark:text-[#A9C5A0]">
              <span className="h-0.5 w-7 bg-[#dfb66c]" aria-hidden="true" />
              {t('about.community')}
            </div>
            <h1 className="my-4 max-w-[650px] text-[clamp(2.4rem,5vw,4.5rem)] font-black leading-[1.28] tracking-[-.04em]">
              {t('about.title_first')}<br />
              <span className="text-[#2e7868] dark:text-[#A9C5A0]">{t('about.title_second')}</span>
            </h1>
            <p className="max-w-[620px] text-[clamp(1rem,1.65vw,1.2rem)] leading-[1.8] text-[#5e746d] dark:text-[#C7D2CB]">
              {t('about.description')}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="#about"
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-[#2e7868] bg-[#2e7868] px-[22px] py-2.5 font-bold text-white transition-transform hover:-translate-y-0.5 hover:bg-[#205f53] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2e7868]"
              >
                {t('about.discover')}
              </a>
              <a
                href="#approach"
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-[#2e7868] bg-white/40 px-[22px] py-2.5 font-bold text-[#205f53] transition-transform hover:-translate-y-0.5 dark:bg-white/5 dark:text-[#A9C5A0] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2e7868]"
              >
                {t('about.how_we_work')}
              </a>
            </div>
          </div>

          <div className="relative order-first grid min-h-[285px] place-items-center sm:min-h-[350px] md:order-none" aria-hidden="true">
            <span className="absolute right-0 top-[35px] rounded-[15px] border border-[#183d37]/10 bg-white/90 px-4 py-[11px] font-bold text-[#205f53] shadow-[0_10px_30px_rgba(24,61,55,.07)] dark:bg-[#14271F] dark:text-[#A9C5A0] sm:right-[5px]">
              {t('about.floating_start')}
            </span>
            <div className="grid aspect-square w-[min(240px,75vw)] rotate-[-5deg] place-items-center rounded-[47%_53%_51%_49%/49%_46%_54%_51%] bg-[linear-gradient(145deg,#dbece0,#eef3df)] shadow-[0_22px_60px_rgba(24,61,55,.10)] sm:w-[min(310px,75vw)]">
              <div className="grid aspect-square w-[69%] rotate-[5deg] place-items-center rounded-full bg-[#2e7868] text-white">
                <LeafMark className="h-[47%] w-[47%]" />
              </div>
            </div>
            <span className="absolute bottom-[27px] left-0 rounded-[15px] border border-[#183d37]/10 bg-white/90 px-4 py-[11px] font-bold text-[#205f53] shadow-[0_10px_30px_rgba(24,61,55,.07)] dark:bg-[#14271F] dark:text-[#A9C5A0]">
              {t('about.floating_steps')}
            </span>
          </div>
        </div>
      </section>

      <section id="about" className="py-[52px] sm:py-[74px]">
        <div className="mx-auto grid w-[min(1120px,calc(100%-40px))] grid-cols-1 items-center gap-6 md:grid-cols-[.8fr_1.2fr] md:gap-[46px]">
          <blockquote className="m-0 rounded-[18px] border-r-4 border-[#dfb66c] bg-white p-[30px] shadow-[0_22px_60px_rgba(24,61,55,.10)] dark:bg-[#14271F]">
            <p className="m-0 text-[1.22rem] font-bold leading-[1.9]">{t('about.quote')}</p>
          </blockquote>
          <div>
            <div className="inline-flex items-center gap-[9px] text-[.9rem] font-bold text-[#205f53] dark:text-[#A9C5A0]">
              <span className="h-0.5 w-7 bg-[#dfb66c]" aria-hidden="true" />
              {t('about.about_eyebrow')}
            </div>
            <div className="mb-8 mt-2 max-w-[670px]">
              <h2 className="m-0 text-[clamp(1.8rem,3vw,2.6rem)] font-black leading-[1.4]">{t('about.about_heading')}</h2>
            </div>
            <p className="mb-[14px] mt-0 text-[#5e746d] dark:text-[#C7D2CB]">{t('about.about_paragraph_one')}</p>
            <p className="m-0 text-[#5e746d] dark:text-[#C7D2CB]">{t('about.about_paragraph_two')}</p>
          </div>
        </div>
      </section>

      <section id="approach" className="bg-[#edf3eb] py-[52px] dark:bg-[#12241D] sm:py-[74px]">
        <div className="mx-auto w-[min(1120px,calc(100%-40px))]">
          <div className="mb-8 max-w-[670px]">
            <div className="inline-flex items-center gap-[9px] text-[.9rem] font-bold text-[#205f53] dark:text-[#A9C5A0]">
              <span className="h-0.5 w-7 bg-[#dfb66c]" aria-hidden="true" />
              {t('about.approach_eyebrow')}
            </div>
            <h2 className="mb-[10px] mt-2 text-[clamp(1.8rem,3vw,2.6rem)] font-black leading-[1.4]">{t('about.approach_heading')}</h2>
            <p className="m-0 text-[#5e746d] dark:text-[#C7D2CB]">{t('about.approach_description')}</p>
          </div>
          <div className="grid grid-cols-1 gap-[18px] md:grid-cols-3">
            {steps.map(({ number, title, text }) => (
              <article key={number} className="min-h-0 rounded-[20px] border border-[#183d37]/10 bg-white p-[26px] dark:border-[#A9C5A0]/20 dark:bg-[#14271F] md:min-h-[218px]">
                <div className="grid h-[42px] w-[42px] place-items-center rounded-[14px] bg-[#e5f1e9] font-extrabold text-[#205f53] dark:bg-[#A9C5A0]/15 dark:text-[#A9C5A0]">
                  {number}
                </div>
                <h3 className="mb-[7px] mt-4 text-xl font-black">{title}</h3>
                <p className="m-0 text-[#5e746d] dark:text-[#C7D2CB]">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-[68px] text-center">
        <div className="mx-auto w-[min(1120px,100%)] rounded-[26px] bg-[#205f53] px-6 py-[42px] text-white">
          <h2 className="mb-[7px] mt-0 text-[clamp(1.8rem,3.6vw,2.7rem)] font-black">{t('about.closing_heading')}</h2>
          <p className="m-0 text-white/80">{t('about.closing_description')}</p>
        </div>
      </section>

    </div>
  );
};
