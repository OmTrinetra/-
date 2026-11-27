import { AlertCircle, Clock, MessageSquare, Minus, Plus, Sparkles, Star } from 'lucide-react';
import {
  DietaryFilter,
  ItemRatingSummary,
  MENU_CATEGORIES,
  MENU_ITEMS,
  MenuCategory,
  MenuItem,
} from '../data/menu';
import { ResilientImage } from './ResilientImage';
import { useLanguage } from '../i18n/LanguageContext';

interface MenuSectionProps {
  selectedCategory: 'all' | MenuCategory;
  onSelectCategory: (category: 'all' | MenuCategory) => void;
  dietFilter: DietaryFilter;
  onSelectDiet: (diet: DietaryFilter) => void;
  cart: Record<string, number>;
  outOfStockIds: string[];
  reviewSummaries: Record<string, ItemRatingSummary>;
  onOpenItemReviews: (item: MenuItem) => void;
  onAddItem: (id: string) => void;
  onDecrementItem: (id: string) => void;
}

function DietaryMark({ isVeg }: { isVeg: boolean }) {
  return (
    <span
      title={isVeg ? 'Vegetarian' : 'Non-Vegetarian'}
      aria-label={isVeg ? 'Vegetarian' : 'Non-Vegetarian'}
      className={`inline-flex items-center justify-center w-4 h-4 rounded-[3px] border shrink-0 ${
        isVeg
          ? 'border-emerald-400 bg-emerald-950/80'
          : 'border-rose-400 bg-rose-950/80'
      }`}
    >
      <span
        className={`w-2 h-2 rounded-full ${isVeg ? 'bg-emerald-400' : 'bg-rose-400'}`}
      />
    </span>
  );
}

export function MenuSection({
  selectedCategory,
  onSelectCategory,
  dietFilter,
  onSelectDiet,
  cart,
  outOfStockIds,
  reviewSummaries,
  onOpenItemReviews,
  onAddItem,
  onDecrementItem,
}: MenuSectionProps) {
  const { t, catLabel, itemName } = useLanguage();
  const visibleItems = MENU_ITEMS.filter((item) => {
    if (selectedCategory !== 'all' && item.category !== selectedCategory) return false;
    if (dietFilter === 'veg' && !item.isVeg) return false;
    if (dietFilter === 'non_veg' && item.isVeg) return false;
    return true;
  });

  return (
    <section className="lg:col-span-8 flex flex-col gap-5">
      {/* Header + Veg/Non-Veg Dietary Selector */}
      <div className="flex flex-col gap-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <span className="text-[11px] font-semibold tracking-widest uppercase text-gold-primary">
              {t.menuOverline}
            </span>
            <h2 className="font-serif text-[26px] sm:text-[28px] leading-[1.25] tracking-[-0.01em] font-bold text-cream-text">
              {t.menuHeading}
            </h2>
          </div>

          {/* Student Veg / Non-Veg Dietary Option */}
          <div
            className="inline-flex items-center gap-1 rounded-full border border-glass-border bg-obsidian-elevated p-1 self-start sm:self-auto"
            role="group"
            aria-label="Dietary preference"
          >
            <button
              type="button"
              onClick={() => onSelectDiet('all')}
              className={`min-h-[34px] px-3 py-1 rounded-full text-[12px] font-semibold transition-colors cursor-pointer ${
                dietFilter === 'all'
                  ? 'bg-gold-primary text-obsidian font-bold'
                  : 'text-muted-sand hover:text-cream-text'
              }`}
            >
              {t.dietAllFood}
            </button>
            <button
              type="button"
              onClick={() => onSelectDiet('veg')}
              className={`min-h-[34px] px-3 py-1 rounded-full text-[12px] font-semibold transition-colors cursor-pointer inline-flex items-center gap-1.5 ${
                dietFilter === 'veg'
                  ? 'bg-emerald-500 text-obsidian font-bold'
                  : 'text-emerald-200 hover:bg-emerald-950/60'
              }`}
            >
              <DietaryMark isVeg={true} />
              <span>{t.dietVegOnly}</span>
            </button>
            <button
              type="button"
              onClick={() => onSelectDiet('non_veg')}
              className={`min-h-[34px] px-3 py-1 rounded-full text-[12px] font-semibold transition-colors cursor-pointer inline-flex items-center gap-1.5 ${
                dietFilter === 'non_veg'
                  ? 'bg-rose-500 text-obsidian font-bold'
                  : 'text-rose-200 hover:bg-rose-950/60'
              }`}
            >
              <DietaryMark isVeg={false} />
              <span>{t.dietNonVeg}</span>
            </button>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          className="flex flex-wrap items-center gap-1.5"
          role="tablist"
          aria-label="Menu categories"
        >
          {MENU_CATEGORIES.map((cat) => {
            const active = selectedCategory === cat.id;
            const isCombos = cat.id === 'combos';
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onSelectCategory(cat.id)}
                className={`min-h-[36px] px-3.5 py-1.5 rounded-full text-[12px] font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer inline-flex items-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-primary ${
                  active
                    ? isCombos
                      ? 'bg-paid-green text-obsidian font-bold'
                      : 'bg-gold-primary text-obsidian font-bold'
                    : isCombos
                      ? 'border border-paid-green/50 bg-paid-bg/60 text-paid-green hover:bg-paid-bg'
                      : 'border border-glass-border bg-obsidian-card text-muted-sand hover:border-gold-primary hover:text-cream-text'
                }`}
              >
                {isCombos && <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />}
                <span>{catLabel(cat.id)}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Empty Filter State */}
      {visibleItems.length === 0 ? (
        <div className="rounded-2xl border border-glass-border bg-obsidian-card/85 p-8 text-center flex flex-col items-center gap-3">
          <p className="font-serif text-[19px] font-semibold text-cream-text">
            {dietFilter === 'non_veg' ? t.menuEmptyTitleNonVeg : t.menuEmptyTitleVeg}
          </p>
          <p className="text-[13px] text-muted-sand max-w-md">{t.menuEmptyBody}</p>
          <button
            type="button"
            onClick={() => onSelectDiet('all')}
            className="min-h-[40px] px-5 rounded-full bg-gold-primary text-obsidian text-[13px] font-bold hover:bg-gold-hover transition-colors cursor-pointer"
          >
            {t.menuEmptyReset}
          </button>
        </div>
      ) : (
        /* Food Cards Grid */
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 items-stretch">
          {visibleItems.map((item) => {
            const qty = cart[item.id] ?? 0;
            const isOutOfStock = outOfStockIds.includes(item.id);
            const reviewSummary = reviewSummaries[item.id];
            const latestReview = reviewSummary?.recentReviews[0];
            const savings =
              item.regularPrice && item.regularPrice > item.price
                ? item.regularPrice - item.price
                : 0;

            return (
              <article
                key={item.id}
                className={`h-full rounded-xl border bg-obsidian-card/90 backdrop-blur-sm overflow-hidden flex flex-col justify-between transition-colors ${
                  isOutOfStock
                    ? 'border-red-500/40 opacity-90'
                    : item.category === 'combos'
                      ? 'border-paid-green/45 hover:border-paid-green'
                      : 'border-glass-border hover:border-gold-primary/70'
                }`}
              >
                <div>
                  <div className="relative h-44 bg-obsidian-elevated overflow-hidden">
                    <ResilientImage
                      src={item.image}
                      alt={item.alt}
                      fallbackLabel={item.name}
                      className={`w-full h-44 object-cover ${
                        isOutOfStock ? 'grayscale opacity-50' : ''
                      }`}
                    />
                    <span
                      className={`absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-obsidian/88 border border-glass-border text-[11px] font-semibold ${
                        item.tagTone === 'green' ? 'text-paid-green' : 'text-gold-soft'
                      }`}
                    >
                      {item.tag}
                    </span>
                    <span className="absolute top-2.5 right-2.5 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-obsidian/90 border border-glass-border text-[11px] font-mono font-semibold text-cream-text">
                      <Clock className="w-3 h-3 text-amber-accent" aria-hidden="true" />
                      <span>{item.prepTimeMins} min</span>
                    </span>

                    {isOutOfStock && (
                      <div className="absolute inset-0 bg-obsidian/45 flex items-center justify-center p-3">
                        <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-red-950/95 border border-red-400/60 text-red-200 text-[12px] font-bold tracking-wide shadow-lg">
                          <AlertCircle className="w-3.5 h-3.5 text-red-400" aria-hidden="true" />
                          <span>{t.outOfStockBadge}</span>
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="p-4 flex flex-col gap-1.5">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-serif text-[17px] leading-[1.35] font-semibold text-cream-text">
                        {itemName(item.id, item.name)}
                      </h3>
                      <DietaryMark isVeg={item.isVeg} />
                    </div>

                    <p className="text-[12px] leading-[1.45] text-muted-sand">
                      {item.description}
                    </p>

                    {item.comboIncludes && item.comboIncludes.length > 0 && (
                      <div className="flex flex-wrap gap-1 pt-0.5">
                        {item.comboIncludes.map((inc) => (
                          <span
                            key={inc}
                            className="px-2 py-0.5 rounded-md border border-paid-green/35 bg-paid-bg/45 text-[10.5px] font-medium text-emerald-100"
                          >
                            {inc}
                          </span>
                        ))}
                      </div>
                    )}

                    {isOutOfStock ? (
                      <p className="font-bengali text-[11.5px] leading-[1.45] text-red-300 font-semibold pt-0.5 border-t border-red-500/30">
                        {t.outOfStockBnNotice}
                      </p>
                    ) : (
                      <p className="font-bengali text-[11.5px] leading-[1.45] text-gold-soft/90 italic pt-0.5 border-t border-glass-border/60">
                        “{item.banglaLine}”
                      </p>
                    )}

                    {/* Item Rating & Student Feedback Button */}
                    <button
                      type="button"
                      onClick={() => onOpenItemReviews(item)}
                      className="mt-1 rounded-lg border border-glass-border/80 bg-obsidian/60 hover:border-gold-primary/60 px-2.5 py-1.5 flex flex-col gap-0.5 text-left transition-colors cursor-pointer group"
                    >
                      <div className="flex items-center justify-between gap-2 w-full">
                        <span className="inline-flex items-center gap-1 text-[11.5px] font-semibold text-gold-primary">
                          <Star
                            className={`w-3.5 h-3.5 ${
                              reviewSummary && reviewSummary.reviewCount > 0
                                ? 'fill-gold-primary text-gold-primary'
                                : 'text-gold-soft'
                            }`}
                            aria-hidden="true"
                          />
                          {reviewSummary && reviewSummary.reviewCount > 0 ? (
                            <span className="tabular-nums">
                              {reviewSummary.averageRating.toFixed(1)} ({reviewSummary.reviewCount})
                            </span>
                          ) : (
                            <span className="text-muted-sand group-hover:text-gold-soft">
                              {t.beFirstToRate}
                            </span>
                          )}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[10.5px] font-semibold text-muted-sand group-hover:text-cream-text">
                          <MessageSquare className="w-3 h-3" aria-hidden="true" />
                          <span>{t.rateFeedbackBtn}</span>
                        </span>
                      </div>
                      {latestReview && (
                        <p className="text-[11px] text-muted-sand line-clamp-1">
                          “{latestReview.comment}” — {latestReview.authorLabel}
                        </p>
                      )}
                    </button>
                  </div>
                </div>

                <footer className="px-4 pb-4 pt-2 flex items-center justify-between gap-2">
                  <div className="flex items-baseline gap-2 flex-wrap">
                    <span
                      className={`text-[18px] font-bold tabular-nums ${
                        isOutOfStock ? 'text-muted-sand line-through' : 'text-gold-primary'
                      }`}
                    >
                      ₹{item.price}
                    </span>
                    {savings > 0 && item.regularPrice && (
                      <>
                        <span className="text-[12px] text-muted-sand line-through tabular-nums">
                          ₹{item.regularPrice}
                        </span>
                        <span className="font-mono text-[10px] font-bold px-1.5 py-0.5 rounded bg-paid-bg border border-paid-green/45 text-paid-green">
                          {t.saveLabel} ₹{savings}
                        </span>
                      </>
                    )}
                    {item.mrp !== undefined && (
                      <span className="font-mono text-[10px] uppercase tracking-wide px-1.5 py-0.5 rounded border border-paid-green/40 bg-paid-bg/70 text-paid-green">
                        MRP ₹{item.mrp}
                      </span>
                    )}
                  </div>

                  {isOutOfStock ? (
                    qty > 0 ? (
                      <button
                        type="button"
                        onClick={() => onDecrementItem(item.id)}
                        className="min-h-[36px] px-3 rounded-full border border-red-400/50 bg-red-950/60 text-red-200 text-[11px] font-bold hover:bg-red-500 hover:text-obsidian transition-colors cursor-pointer"
                      >
                        {t.removeText} ({qty})
                      </button>
                    ) : (
                      <span className="min-h-[38px] px-3 rounded-full border border-red-500/40 bg-red-950/35 text-red-300 text-[11px] font-bold inline-flex items-center cursor-not-allowed">
                        {t.outOfStockText}
                      </span>
                    )
                  ) : qty > 0 ? (
                    <div className="inline-flex items-center rounded-full border border-gold-primary/60 bg-obsidian-elevated">
                      <button
                        type="button"
                        onClick={() => onDecrementItem(item.id)}
                        aria-label={`Remove one ${item.name}`}
                        className="min-w-[36px] min-h-[36px] flex items-center justify-center text-cream-text hover:text-gold-primary transition-colors cursor-pointer"
                      >
                        <Minus className="w-4 h-4" aria-hidden="true" />
                      </button>
                      <span className="px-2 font-mono text-[13px] font-bold text-gold-soft tabular-nums">
                        {qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => onAddItem(item.id)}
                        aria-label={`Add one more ${item.name}`}
                        className="min-w-[36px] min-h-[36px] flex items-center justify-center text-obsidian bg-gold-primary rounded-full hover:bg-gold-hover transition-colors cursor-pointer"
                      >
                        <Plus className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onAddItem(item.id)}
                      aria-label={`Add ${item.name}`}
                      className="min-h-[40px] px-3.5 rounded-full bg-gold-primary text-obsidian flex items-center justify-center gap-1 text-[12px] font-bold hover:bg-gold-hover active:scale-95 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-primary"
                    >
                      <Plus className="w-4 h-4" aria-hidden="true" />
                      <span>{t.addText}</span>
                    </button>
                  )}
                </footer>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
