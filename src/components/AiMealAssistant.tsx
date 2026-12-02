import { FormEvent, useEffect, useState } from 'react';
import {
  Check,
  Clock,
  Layers,
  Loader2,
  Plus,
  Shuffle,
  Sparkles,
  UtensilsCrossed,
} from 'lucide-react';
import {
  DietaryFilter,
  MENU_BY_ID,
  RecommendedComboOption,
  SeparateRecommendation,
} from '../data/menu';
import { useLanguage } from '../i18n/LanguageContext';

interface AiMealAssistantProps {
  outOfStockIds: string[];
  dietFilter: DietaryFilter;
  onAddCombo: (itemIds: string[]) => void;
}

const QUICK_PROMPTS = [
  { budget: 70, label: '10-min break • ₹70', query: 'Quick 10-minute break meal under ₹70, fast prep' },
  { budget: 40, label: 'Chai & snack • ₹40', query: 'Rainy adda vibe with hot chai or coffee and crispy snack' },
  { budget: 90, label: 'Meal + drink • ₹90', query: 'Comfort filling lunch thali or curry with a refreshing drink' },
  { budget: 110, label: 'Treat + dessert • ₹110', query: 'Celebration treat mood with roll, cold drink or ice cream dessert' },
];

const MOOD_CHIPS = [
  { label: 'Spicy & Crispy', prompt: 'Spicy crispy snacks, pakora, cutlet or chilli chicken mood' },
  { label: 'Comfort & Filling', prompt: 'Comfort filling meal with thali, rice, paratha or warm curry' },
  { label: 'Chai & Adda', prompt: 'Relaxed chai or coffee adda mood with light campus snacks' },
  { label: 'Cool & Refreshing', prompt: 'Cool refreshing cold drink, lassi, cold coffee or lime soda mood' },
  { label: 'Sweet Treat', prompt: 'Happy celebration mood with Bengali sweets, brownie or ice cream' },
  { label: 'Fast 5-Min', prompt: 'Urgent short break, fastest 1 to 4 minute ready items' },
];

const INITIAL_OPTIONS: RecommendedComboOption[] = [
  {
    title: 'Break-Time Express Saver',
    itemIds: ['puri', 'egg_fry', 'lime_soda'],
    total: 60,
    totalPrepMins: 3,
    note: 'Fast-prep ₹60 combo ready in ~3 mins so you never miss your next class.',
    benefits: [
      'Egg fry & puris deliver instant protein + energy in just 3 minutes.',
      'Fresh lime soda restores hydration and vitamin C between lectures.',
      'Fits smoothly inside a tight 10-minute break at ₹60 total.',
    ],
  },
  {
    title: 'Budget Canteen Lunch Combo',
    itemIds: ['combo_campus_lunch'],
    total: 68,
    totalPrepMins: 5,
    note: 'Complete Veg Thali + Amul Lassi + 1 Rosogolla at student-saver pricing.',
    benefits: [
      'Balanced homestyle carbs, lentils & probiotic lassi.',
      'Saves ₹12 compared to ordering items separately.',
      'Prepared fresh and handed over smoothly on arrival.',
    ],
  },
];

const INITIAL_SEPARATE: SeparateRecommendation[] = [
  { id: 'egg_roll', reason: 'Popular street-style wrap • ~4m' },
  { id: 'veg_thali', reason: 'Complete filling meal • ~4m' },
  { id: 'samosa', reason: 'Crispy tea-time favourite • ~2m' },
  { id: 'cold_coffee', reason: 'Chilled mood refresher • ₹35' },
  { id: 'chai', reason: 'Warm ginger-cardamom brew • ~2m' },
  { id: 'amul_butterscotch', reason: 'Sweet ice cream cup • ₹25' },
];

export function AiMealAssistant({
  outOfStockIds,
  dietFilter,
  onAddCombo,
}: AiMealAssistantProps) {
  const { t, itemName } = useLanguage();
  const [budgetInput, setBudgetInput] = useState('70');
  const [craving, setCraving] = useState('Popular fast combos & snacks in my budget');
  const [localDiet, setLocalDiet] = useState<DietaryFilter>(dietFilter);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [addedOptionIdx, setAddedOptionIdx] = useState<number | null>(null);
  const [addedSingleId, setAddedSingleId] = useState<string | null>(null);
  const [activeBudget, setActiveBudget] = useState(70);
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [options, setOptions] = useState<RecommendedComboOption[]>(INITIAL_OPTIONS);
  const [separateItems, setSeparateItems] = useState<SeparateRecommendation[]>(INITIAL_SEPARATE);

  useEffect(() => {
    setLocalDiet(dietFilter);
  }, [dietFilter]);

  async function runRecommend(
    numericBudget: number,
    query: string,
    dietToSend: DietaryFilter = localDiet
  ) {
    setLoading(true);
    setError(null);
    setAddedOptionIdx(null);

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 10000);

    try {
      const response = await fetch('/api/recommend', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          budget: numericBudget,
          craving: query,
          diet: dietToSend,
          shuffleSeed: Date.now(),
        }),
      });

      const rawText = await response.text();
      let data: {
        budget?: number;
        itemIds?: string[];
        total?: number;
        totalPrepMins?: number;
        note?: string;
        benefits?: string[];
        options?: RecommendedComboOption[];
        separateItems?: SeparateRecommendation[];
        error?: string;
      } = {};

      try {
        data = JSON.parse(rawText);
      } catch {
        throw new Error('Server took too long to respond. Please try again.');
      }

      const resolvedOptions: RecommendedComboOption[] =
        Array.isArray(data.options) && data.options.length > 0
          ? data.options
          : data.itemIds && data.itemIds.length > 0
            ? [
                {
                  title: 'Recommended Campus Combo',
                  itemIds: data.itemIds,
                  total: data.total ?? 0,
                  totalPrepMins: data.totalPrepMins ?? 3,
                  note: data.note ?? 'Freshly paired within your budget.',
                  benefits: Array.isArray(data.benefits) ? data.benefits.slice(0, 3) : [],
                },
              ]
            : [];

      const resolvedSeparate: SeparateRecommendation[] = Array.isArray(data.separateItems)
        ? data.separateItems.filter((entry) => Boolean(entry?.id && MENU_BY_ID[entry.id]))
        : [];

      if (!response.ok || (resolvedOptions.length === 0 && resolvedSeparate.length === 0)) {
        throw new Error(data.error || 'No matching items found for that budget & preference.');
      }

      setActiveBudget(data.budget ?? numericBudget);
      setOptions(resolvedOptions);
      setSeparateItems(resolvedSeparate);
      setSelectedIdx(0);
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        setError('Request timed out. Please tap Show Combos again.');
      } else {
        setError(err instanceof Error ? err.message : 'Failed to connect to AI Meal Planner.');
      }
    } finally {
      window.clearTimeout(timeoutId);
      setLoading(false);
    }
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const numericBudget = Math.max(5, Math.min(1000, parseInt(budgetInput, 10) || 70));
    await runRecommend(numericBudget, craving, localDiet);
  }

  function handleShuffleOptions() {
    const numericBudget = Math.max(5, Math.min(1000, parseInt(budgetInput, 10) || 70));
    void runRecommend(numericBudget, craving, localDiet);
  }

  function handlePresetClick(preset: (typeof QUICK_PROMPTS)[number]) {
    setBudgetInput(String(preset.budget));
    setCraving(preset.query);
    void runRecommend(preset.budget, preset.query, localDiet);
  }

  function handleMoodClick(mood: (typeof MOOD_CHIPS)[number]) {
    const numericBudget = Math.max(5, Math.min(1000, parseInt(budgetInput, 10) || 70));
    setCraving(mood.prompt);
    void runRecommend(numericBudget, mood.prompt, localDiet);
  }

  function handleDietSwitch(nextDiet: DietaryFilter) {
    setLocalDiet(nextDiet);
    const numericBudget = Math.max(5, Math.min(1000, parseInt(budgetInput, 10) || 70));
    void runRecommend(numericBudget, craving, nextDiet);
  }

  function handleAddSuggestedOption(idx: number, itemIds: string[]) {
    if (!itemIds.length) return;
    onAddCombo(itemIds);
    setSelectedIdx(idx);
    setAddedOptionIdx(idx);
    window.setTimeout(() => setAddedOptionIdx(null), 1800);
  }

  function handleAddSeparateItem(id: string) {
    onAddCombo([id]);
    setAddedSingleId(id);
    window.setTimeout(() => setAddedSingleId(null), 1400);
  }

  const activeOption = options[selectedIdx] ?? options[0];

  return (
    <section
      id="ai-assistant"
      className="rounded-2xl border border-glass-border bg-obsidian-elevated/90 backdrop-blur-md p-4 sm:p-5 scroll-mt-24 shadow-lg"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div className="inline-flex items-center gap-2 flex-wrap">
          <Sparkles className="w-4 h-4 text-gold-primary" aria-hidden="true" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-gold-soft">
            {t.aiTitle}
          </span>
          <div className="inline-flex rounded-full border border-glass-border bg-obsidian p-0.5 gap-0.5">
            {(['all', 'veg', 'non_veg'] as DietaryFilter[]).map((mode) => (
              <button
                key={mode}
                type="button"
                disabled={loading}
                onClick={() => handleDietSwitch(mode)}
                className={`px-2.5 py-0.5 rounded-full text-[10.5px] font-bold transition-colors cursor-pointer ${
                  localDiet === mode
                    ? mode === 'veg'
                      ? 'bg-emerald-500 text-obsidian'
                      : mode === 'non_veg'
                        ? 'bg-rose-500 text-white'
                        : 'bg-gold-primary text-obsidian'
                    : 'text-muted-sand hover:text-cream-text'
                }`}
              >
                {mode === 'all' ? t.dietAllFood : mode === 'veg' ? t.dietVegOnly : t.dietNonVeg}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {QUICK_PROMPTS.map((preset) => (
            <button
              key={preset.label}
              type="button"
              disabled={loading}
              onClick={() => handlePresetClick(preset)}
              className="px-2.5 py-1 rounded-full border border-glass-border bg-obsidian/80 text-[11px] font-medium text-muted-sand hover:border-gold-primary/70 hover:text-gold-soft transition-colors cursor-pointer disabled:opacity-50"
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      {/* Mood & Preference Quick Chips */}
      <div className="flex flex-wrap items-center gap-1.5 mb-3">
        <span className="text-[11px] font-semibold text-muted-sand mr-1">{t.aiMoodLabel}</span>
        {MOOD_CHIPS.map((mood) => (
          <button
            key={mood.label}
            type="button"
            disabled={loading}
            onClick={() => handleMoodClick(mood)}
            className="px-2.5 py-1 rounded-lg border border-gold-primary/25 bg-obsidian/65 text-[11px] font-semibold text-gold-soft hover:border-gold-primary hover:bg-gold-primary/15 transition-colors cursor-pointer disabled:opacity-50"
          >
            {mood.label}
          </button>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-12 gap-2.5 items-end">
        <label className="md:col-span-2 flex flex-col gap-1">
          <span className="text-[12px] font-semibold text-gold-soft">{t.aiBudgetLabel}</span>
          <div className="relative flex items-center">
            <span className="absolute left-3 text-gold-primary font-semibold" aria-hidden="true">
              ₹
            </span>
            <input
              id="ai-budget"
              type="number"
              min={5}
              max={1000}
              value={budgetInput}
              onChange={(e) => setBudgetInput(e.target.value)}
              className="w-full min-h-[44px] rounded-xl border border-glass-border bg-obsidian pl-7 pr-2.5 py-2 text-[14px] text-cream-text tabular-nums focus:border-gold-primary focus:outline-none focus:ring-2 focus:ring-gold-primary/40"
            />
          </div>
        </label>

        <label className="md:col-span-5 flex flex-col gap-1">
          <span className="text-[12px] font-semibold text-gold-soft">{t.aiCravingLabel}</span>
          <input
            id="ai-pref"
            type="text"
            value={craving}
            onChange={(e) => setCraving(e.target.value)}
            placeholder={t.aiCravingPlaceholder}
            className="w-full min-h-[44px] rounded-xl border border-glass-border bg-obsidian px-3 py-2 text-[14px] text-cream-text placeholder:text-muted-sand focus:border-gold-primary focus:outline-none focus:ring-2 focus:ring-gold-primary/40"
          />
        </label>

        <div className="md:col-span-5 flex flex-wrap sm:flex-nowrap gap-2">
          <button
            type="submit"
            disabled={loading}
            className="flex-1 min-h-[44px] inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-gold-primary text-obsidian text-[13px] font-bold hover:bg-gold-hover transition-colors whitespace-nowrap disabled:opacity-60 cursor-pointer"
          >
            {loading ? (
              <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
            ) : (
              <Sparkles className="w-4 h-4" aria-hidden="true" />
            )}
            <span>{loading ? t.aiFindingBtn : t.aiShowCombosBtn}</span>
          </button>

          <button
            type="button"
            disabled={loading}
            onClick={handleShuffleOptions}
            className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl border border-gold-primary/60 bg-obsidian text-gold-soft text-[13px] font-semibold hover:bg-gold-primary hover:text-obsidian transition-colors whitespace-nowrap disabled:opacity-60 cursor-pointer"
          >
            <Shuffle className="w-4 h-4" aria-hidden="true" />
            <span>{t.aiShuffleBtn}</span>
          </button>
        </div>
      </form>

      <div className="mt-3.5 pt-3.5 border-t border-glass-border flex flex-col gap-4">
        {error ? (
          <p role="alert" className="text-[13px] text-amber-accent font-medium">
            {error}
          </p>
        ) : (
          <>
            {/* Section 1: Meal Combinations */}
            <div className="flex flex-col gap-2.5">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <span className="inline-flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-wider text-gold-soft">
                  <Layers className="w-3.5 h-3.5 text-gold-primary" aria-hidden="true" />
                  <span>{t.aiCombosHeading}</span>
                </span>
                <p className="text-[12px] text-muted-sand">
                  {t.aiShowingPrefix}{' '}
                  <span className="font-bold text-cream-text">{options.length}</span>{' '}
                  {t.aiShuffledWithin}{' '}
                  <span className="font-bold text-gold-primary">₹{activeBudget}</span> {t.aiPickBest}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {options.map((opt, idx) => {
                  const validItems = opt.itemIds
                    .map((id) => MENU_BY_ID[id])
                    .filter((item): item is NonNullable<typeof item> => Boolean(item));
                  const hasOos = validItems.some((i) => outOfStockIds.includes(i.id));
                  const comboTotal = validItems.reduce((sum, item) => sum + item.price, 0);
                  const isSelected = selectedIdx === idx;
                  const isAdded = addedOptionIdx === idx;

                  return (
                    <div
                      key={`${opt.title}-${opt.itemIds.join('-')}-${idx}`}
                      onClick={() => setSelectedIdx(idx)}
                      className={`rounded-xl border p-3.5 flex flex-col justify-between gap-2.5 transition-all cursor-pointer ${
                        isSelected
                          ? 'border-gold-primary bg-obsidian/95 ring-1 ring-gold-primary/40 shadow-md'
                          : 'border-glass-border bg-obsidian/65 hover:border-gold-primary/50'
                      }`}
                    >
                      <div className="flex flex-col gap-1.5">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[12px] font-bold text-gold-soft">
                            {t.aiOptionLabel} {idx + 1}: {opt.title}
                          </span>
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-paid-bg border border-paid-green/40 text-paid-green text-[10.5px] font-semibold shrink-0">
                            <Clock className="w-3 h-3" aria-hidden="true" />
                            <span>~{opt.totalPrepMins}m</span>
                          </span>
                        </div>

                        <div className="flex flex-wrap items-center gap-1.5 text-[12px]">
                          {validItems.map((item, itemIdx) => {
                            const isOut = outOfStockIds.includes(item.id);
                            return (
                              <span
                                key={`${item.id}-${itemIdx}`}
                                className={`px-2 py-0.5 rounded-md border text-[11.5px] font-semibold ${
                                  isOut
                                    ? 'border-red-500/45 bg-red-950/35 text-red-300 line-through'
                                    : 'border-glass-border bg-obsidian-elevated text-cream-text'
                                }`}
                              >
                                {itemName(item.id, item.name)} (₹{item.price})
                              </span>
                            );
                          })}
                        </div>

                        <p className="text-[11.5px] text-muted-sand leading-snug">{opt.note}</p>
                      </div>

                      <div className="flex items-center justify-between gap-2 pt-2 border-t border-glass-border/60">
                        <span className="font-serif text-[17px] font-bold text-gold-primary tabular-nums">
                          ₹{comboTotal}{' '}
                          <span className="text-[11px] font-sans font-normal text-muted-sand">
                            / ₹{activeBudget}
                          </span>
                        </span>

                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleAddSuggestedOption(idx, opt.itemIds);
                          }}
                          disabled={validItems.length === 0 || loading || hasOos}
                          className={`min-h-[34px] px-3.5 py-1 rounded-full text-[11.5px] font-bold transition-colors whitespace-nowrap cursor-pointer disabled:opacity-40 inline-flex items-center gap-1 ${
                            isAdded
                              ? 'bg-paid-green text-obsidian'
                              : 'border border-gold-primary text-gold-primary hover:bg-gold-primary hover:text-obsidian'
                          }`}
                        >
                          {hasOos ? (
                            t.aiOutOfStockBtn
                          ) : isAdded ? (
                            <>
                              <Check className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>{t.aiAddedBtn}</span>
                            </>
                          ) : (
                            t.aiAddComboBtn
                          )}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              {activeOption && activeOption.benefits.length > 0 && (
                <ul className="grid grid-cols-1 md:grid-cols-3 gap-2">
                  {activeOption.benefits.map((benefit, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2 rounded-lg border border-glass-border bg-obsidian/60 px-3 py-2 text-[12px] leading-[1.4] text-muted-sand"
                    >
                      <span className="text-paid-green font-bold shrink-0" aria-hidden="true">
                        •
                      </span>
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Section 2: Separate Individual Menu Picks */}
            {separateItems.length > 0 && (
              <div className="pt-3 border-t border-glass-border/70 flex flex-col gap-2.5">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <span className="inline-flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-wider text-gold-soft">
                    <UtensilsCrossed className="w-3.5 h-3.5 text-gold-primary" aria-hidden="true" />
                    <span>{t.aiSeparateHeading}</span>
                  </span>
                  <span className="text-[11.5px] text-muted-sand">
                    {t.aiSeparateSub}
                    {activeBudget}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                  {separateItems.map((sep) => {
                    const item = MENU_BY_ID[sep.id];
                    if (!item) return null;
                    const isOut = outOfStockIds.includes(item.id);
                    const isAdded = addedSingleId === item.id;
                    return (
                      <div
                        key={item.id}
                        className="rounded-xl border border-glass-border bg-obsidian/70 p-2.5 flex items-center justify-between gap-2.5 hover:border-gold-primary/50 transition-colors"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <img
                            src={item.image}
                            alt={item.alt}
                            className="w-11 h-11 rounded-lg object-cover shrink-0 border border-glass-border"
                          />
                          <div className="min-w-0">
                            <div className="flex items-center gap-1.5">
                              <span
                                className={`w-2 h-2 rounded-full shrink-0 ${
                                  item.isVeg ? 'bg-emerald-400' : 'bg-rose-400'
                                }`}
                                title={item.isVeg ? 'Veg' : 'Non-Veg'}
                              />
                              <p className="text-[12.5px] font-bold text-cream-text truncate">
                                {itemName(item.id, item.name)}
                              </p>
                            </div>
                            <p className="text-[11px] text-muted-sand truncate">{sep.reason}</p>
                            <p className="text-[12px] font-mono font-bold text-gold-primary">
                              ₹{item.price}
                            </p>
                          </div>
                        </div>

                        <button
                          type="button"
                          disabled={loading || isOut}
                          onClick={() => handleAddSeparateItem(item.id)}
                          className={`min-h-[32px] px-2.5 py-1 rounded-full text-[11px] font-bold transition-colors shrink-0 inline-flex items-center gap-1 cursor-pointer disabled:opacity-40 ${
                            isAdded
                              ? 'bg-paid-green text-obsidian'
                              : 'border border-gold-primary/70 text-gold-soft hover:bg-gold-primary hover:text-obsidian'
                          }`}
                        >
                          {isOut ? (
                            t.outOfStockText
                          ) : isAdded ? (
                            <>
                              <Check className="w-3 h-3" aria-hidden="true" />
                              <span>{t.aiAddedBtn}</span>
                            </>
                          ) : (
                            <>
                              <Plus className="w-3 h-3" aria-hidden="true" />
                              <span>{t.aiAddSingleBtn.replace(/^\+\s*/, '')}</span>
                            </>
                          )}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
