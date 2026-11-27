import { ArrowRight, Coffee, HeartHandshake, IndianRupee, Utensils } from 'lucide-react';
import { HERO_MEMORY_GALLERY } from '../data/menu';
import { BanglaAddaIllustration } from './BanglaAddaIllustration';
import { ResilientImage } from './ResilientImage';
import { useLanguage } from '../i18n/LanguageContext';

export function Hero() {
  const { t } = useLanguage();
  const [, secondMemory, thirdMemory] = HERO_MEMORY_GALLERY;

  return (
    <>
      <section className="rounded-3xl border border-gold-primary/30 bg-gradient-to-br from-obsidian-card via-obsidian-card to-obsidian-elevated overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch shadow-2xl">
        <div className="lg:col-span-6 p-6 sm:p-9 lg:p-10 flex flex-col justify-center gap-4">
          <div className="inline-flex items-center gap-2 self-start px-3.5 py-1 rounded-full border border-gold-primary/40 bg-obsidian/80">
            <span className="w-2 h-2 rounded-full bg-gold-primary" aria-hidden="true" />
            <span className="text-[11px] font-semibold tracking-widest uppercase text-gold-soft">
              {t.heroPill}
            </span>
          </div>

          <div>
            <h1 className="font-serif text-[32px] leading-[1.15] sm:text-[42px] sm:leading-[1.12] tracking-[-0.02em] font-bold text-cream-text text-balance">
              <span className="font-bengali text-gold-primary">আবর্তন</span> — {t.heroTitleSuffix}
            </h1>

            <p className="font-bengali text-[17px] sm:text-[19px] text-gold-soft italic mt-2.5 border-l-2 border-gold-primary/70 pl-3.5">
              “{t.brandCaption}”
            </p>
          </div>

          <p className="text-[14px] leading-[1.6] text-muted-sand max-w-prose text-pretty">
            {t.heroStory}
          </p>

          <p className="text-[12.5px] leading-[1.5] text-gold-soft/85 italic">{t.heroSubNote}</p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href="#menu-section"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gold-primary text-obsidian text-[13px] font-bold hover:bg-gold-hover transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-primary"
            >
              <span>{t.heroExploreBtn}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
            <span className="inline-flex items-center gap-1.5 font-mono text-[12px] text-muted-sand px-3.5 py-2 rounded-full border border-glass-border bg-obsidian/70 whitespace-nowrap">
              <Coffee className="w-3.5 h-3.5 text-gold-primary" aria-hidden="true" />
              <span>{t.heroOpenHours}</span>
            </span>
          </div>
        </div>

        <div className="lg:col-span-6 p-4 sm:p-5 bg-obsidian/55 border-t lg:border-t-0 lg:border-l border-glass-border flex flex-col gap-3 justify-center">
          <figure className="relative rounded-2xl overflow-hidden border-2 border-gold-primary/45 h-56 sm:h-64 shadow-xl">
            <BanglaAddaIllustration />
          </figure>

          <div className="grid grid-cols-2 gap-3">
            <figure className="relative rounded-2xl overflow-hidden border border-glass-border h-32 sm:h-36 group">
              <ResilientImage
                src={secondMemory.src}
                alt={secondMemory.alt}
                fallbackLabel={t.gallerySecondCaption}
                className="w-full h-full object-cover sepia-[.12] group-hover:scale-[1.03] transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian/85 via-transparent to-transparent pointer-events-none" />
              <figcaption className="absolute bottom-2.5 left-2.5 right-2.5">
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-obsidian/80 border border-glass-border text-[10.5px] font-medium text-cream-text">
                  {t.gallerySecondCaption}
                </span>
              </figcaption>
            </figure>

            <figure className="relative rounded-2xl overflow-hidden border border-glass-border h-32 sm:h-36 group">
              <ResilientImage
                src={thirdMemory.src}
                alt={thirdMemory.alt}
                fallbackLabel={t.galleryThirdCaption}
                className="w-full h-full object-cover sepia-[.1] group-hover:scale-[1.03] transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian/85 via-transparent to-transparent pointer-events-none" />
              <figcaption className="absolute bottom-2.5 left-2.5 right-2.5">
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-obsidian/80 border border-glass-border text-[10.5px] font-medium text-cream-text">
                  {t.galleryThirdCaption}
                </span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section id="heritage-strip" className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 scroll-mt-24">
        <div className="rounded-xl border border-glass-border bg-obsidian-card/90 p-4 flex items-center gap-3">
          <HeartHandshake className="w-6 h-6 text-gold-primary shrink-0" aria-hidden="true" />
          <div>
            <p className="font-bengali text-[13px] font-semibold text-cream-text">
              {t.heritageAddaTitle}
            </p>
            <p className="text-[12px] text-muted-sand">{t.heritageAddaSub}</p>
          </div>
        </div>
        <div className="rounded-xl border border-glass-border bg-obsidian-card/90 p-4 flex items-center gap-3">
          <Utensils className="w-6 h-6 text-gold-primary shrink-0" aria-hidden="true" />
          <div>
            <p className="text-[13px] font-semibold text-cream-text">{t.heritageKitchenTitle}</p>
            <p className="text-[12px] text-muted-sand">{t.heritageKitchenSub}</p>
          </div>
        </div>
        <div className="rounded-xl border border-glass-border bg-obsidian-card/90 p-4 flex items-center gap-3">
          <IndianRupee className="w-6 h-6 text-gold-primary shrink-0" aria-hidden="true" />
          <div>
            <p className="text-[13px] font-semibold text-cream-text">{t.heritagePriceTitle}</p>
            <p className="text-[12px] text-muted-sand">{t.heritagePriceSub}</p>
          </div>
        </div>
        <div className="rounded-xl border border-glass-border bg-obsidian-card/90 p-4 flex items-center gap-3">
          <Coffee className="w-6 h-6 text-gold-primary shrink-0" aria-hidden="true" />
          <div>
            <p className="text-[13px] font-semibold text-cream-text">{t.heritageQueueTitle}</p>
            <p className="text-[12px] text-muted-sand">{t.heritageQueueSub}</p>
          </div>
        </div>
      </section>
    </>
  );
}
