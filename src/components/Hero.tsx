import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Coffee,
  Film,
  HeartHandshake,
  IndianRupee,
  Pause,
  Play,
  Utensils,
} from 'lucide-react';
import { HERO_MEMORY_GALLERY } from '../data/menu';
import { useLanguage } from '../i18n/LanguageContext';

const MEMORY_REEL_INTERVAL_MS = 4600;

export function Hero() {
  const { t } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_MEMORY_GALLERY.length);
    }, MEMORY_REEL_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [isPlaying]);

  const activeMemory = HERO_MEMORY_GALLERY[activeIndex];

  return (
    <>
      <section className="relative rounded-3xl border border-gold-primary/40 bg-obsidian-card overflow-hidden shadow-2xl min-h-[470px] sm:min-h-[530px] flex flex-col justify-between">
        {/* Big-Scale Blurry Nostalgic Festival Mural & Memory Video Reel Background */}
        <div className="absolute inset-0 z-0 overflow-hidden select-none pointer-events-none">
          {HERO_MEMORY_GALLERY.map((item, idx) => {
            const isActive = idx === activeIndex;
            const driftClass = idx % 2 === 0 ? 'animate-memory-a' : 'animate-memory-b';
            return (
              <div
                key={item.src}
                aria-hidden={!isActive}
                className={`absolute inset-0 transition-opacity duration-[2000ms] ease-in-out ${
                  isActive ? 'opacity-100' : 'opacity-0'
                }`}
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  className={`w-full h-full object-cover object-center blur-[3px] sm:blur-[4px] sepia-[0.26] saturate-[1.16] contrast-[1.06] brightness-[0.82] ${driftClass}`}
                />
              </div>
            );
          })}

          {/* Warm Festival Lantern Glow & Vintage Film Vignette Scrim */}
          <div className="absolute inset-0 bg-gradient-to-b from-obsidian/85 via-obsidian/62 to-obsidian/92" />
          <div className="absolute inset-0 bg-gradient-to-r from-obsidian/88 via-obsidian/55 to-obsidian/70" />
          <div
            className="animate-film-glow absolute inset-0"
            style={{
              backgroundImage:
                'radial-gradient(circle at 75% 25%, rgba(226, 180, 85, 0.24), transparent 52%), radial-gradient(circle at 20% 80%, rgba(229, 142, 38, 0.18), transparent 48%)',
            }}
          />
          <div
            className="absolute inset-0 opacity-[0.06] mix-blend-overlay"
            style={{
              backgroundImage:
                'repeating-linear-gradient(0deg, rgba(255,255,255,0.22) 0px, transparent 1px, transparent 3px)',
            }}
          />
        </div>

        {/* Written Content Layered Cleanly On Top */}
        <div className="relative z-10 p-6 sm:p-10 lg:p-14 max-w-4xl flex flex-col justify-center gap-5 my-auto">
          <div className="inline-flex items-center gap-2 self-start px-3.5 py-1.5 rounded-full border border-gold-primary/45 bg-obsidian/75 backdrop-blur-md shadow-sm">
            <span className="w-2 h-2 rounded-full bg-gold-primary animate-pulse" aria-hidden="true" />
            <span className="text-[11px] font-semibold tracking-widest uppercase text-gold-soft">
              {t.heroPill}
            </span>
          </div>

          <div>
            <h1 className="font-serif text-[34px] leading-[1.14] sm:text-[48px] sm:leading-[1.09] tracking-[-0.02em] font-bold text-cream-text text-balance drop-shadow-[0_4px_20px_rgba(0,0,0,0.65)]">
              <span className="font-bengali text-gold-primary">আবর্তন</span> — {t.heroTitleSuffix}
            </h1>

            <p className="font-bengali text-[18px] sm:text-[21px] text-gold-soft italic mt-3 border-l-2 border-gold-primary/80 pl-4 drop-shadow-[0_2px_10px_rgba(0,0,0,0.7)]">
              “{t.brandCaption}”
            </p>
          </div>

          <p className="text-[14.5px] sm:text-[15.5px] leading-[1.68] text-cream-text/90 max-w-2xl text-pretty drop-shadow-[0_2px_10px_rgba(0,0,0,0.7)]">
            {t.heroStory}
          </p>

          <p className="text-[12.5px] sm:text-[13px] leading-[1.5] text-gold-soft/95 italic max-w-2xl">
            {t.heroSubNote}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href="#menu-section"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gold-primary text-obsidian text-[13.5px] font-bold hover:bg-gold-hover transition-colors whitespace-nowrap shrink-0 shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-primary"
            >
              <span>{t.heroExploreBtn}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
            <span className="inline-flex items-center gap-1.5 font-mono text-[12px] text-cream-text/90 px-4 py-2.5 rounded-full border border-gold-primary/30 bg-obsidian/70 backdrop-blur-md whitespace-nowrap">
              <Coffee className="w-3.5 h-3.5 text-gold-primary" aria-hidden="true" />
              <span>{t.heroOpenHours}</span>
            </span>
          </div>
        </div>

        {/* Bottom Nostalgic Memory Video Strip Controls */}
        <div className="relative z-10 px-6 sm:px-10 lg:px-14 pb-5 pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-gold-primary/15 bg-obsidian/45 backdrop-blur-xs">
          <div className="inline-flex items-center gap-2 text-[11.5px] text-gold-soft/90 min-w-0">
            <Film className="w-3.5 h-3.5 text-gold-primary shrink-0" aria-hidden="true" />
            <span className="font-bengali truncate">{activeMemory.caption}</span>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <div className="flex items-center gap-1.5" role="tablist" aria-label="Memory scenes">
              {HERO_MEMORY_GALLERY.map((item, idx) => (
                <button
                  key={item.src}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeIndex}
                  aria-label={`Memory frame ${idx + 1}: ${item.caption}`}
                  onClick={() => setActiveIndex(idx)}
                  className={`h-1.5 rounded-full transition-all cursor-pointer ${
                    idx === activeIndex
                      ? 'w-6 bg-gold-primary'
                      : 'w-2 bg-cream-text/35 hover:bg-cream-text/65'
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() => setIsPlaying((p) => !p)}
              aria-label={isPlaying ? 'Pause memory reel' : 'Play memory reel'}
              className="w-7 h-7 rounded-full border border-gold-primary/35 bg-obsidian/75 text-gold-soft hover:text-gold-primary flex items-center justify-center cursor-pointer"
            >
              {isPlaying ? (
                <Pause className="w-3 h-3" aria-hidden="true" />
              ) : (
                <Play className="w-3 h-3" aria-hidden="true" />
              )}
            </button>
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
