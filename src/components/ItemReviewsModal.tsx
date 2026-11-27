import { FormEvent, useEffect, useState } from 'react';
import { CheckCircle2, Loader2, MessageSquare, Send, Star, X } from 'lucide-react';
import { ItemRatingSummary, ItemReview, MenuItem } from '../data/menu';
import { ResilientImage } from './ResilientImage';
import { useLanguage } from '../i18n/LanguageContext';

interface ItemReviewsModalProps {
  item: MenuItem | null;
  studentName: string;
  department: string;
  onSummaryUpdated: (itemId: string, summary: ItemRatingSummary) => void;
  onClose: () => void;
}

const RATING_LABELS: Record<number, string> = {
  1: 'Needs Improvement',
  2: 'Below Average',
  3: 'Good',
  4: 'Very Tasty',
  5: 'Campus Favourite!',
};

const QUICK_FEEDBACK_CHIPS = [
  'Fresh & piping hot',
  'Great student value',
  'Generous portion size',
  'Super fast counter prep',
  'Clean & hygienic packaging',
];

export function ItemReviewsModal({
  item,
  studentName,
  department,
  onSummaryUpdated,
  onClose,
}: ItemReviewsModalProps) {
  const { t, itemName } = useLanguage();
  const [reviews, setReviews] = useState<ItemReview[]>([]);
  const [summary, setSummary] = useState<ItemRatingSummary>({
    averageRating: 0,
    reviewCount: 0,
    recentReviews: [],
  });
  const [loading, setLoading] = useState(false);

  const [rating, setRating] = useState<number>(5);
  const [hoverRating, setHoverRating] = useState<number | null>(null);
  const [comment, setComment] = useState('');
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submittedNotice, setSubmittedNotice] = useState(false);

  useEffect(() => {
    if (!item) return;
    let active = true;
    setLoading(true);
    setError(null);
    setSubmittedNotice(false);
    setRating(5);
    setComment('');

    fetch(`/api/reviews/${encodeURIComponent(item.id)}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { reviews?: ItemReview[]; summary?: ItemRatingSummary } | null) => {
        if (!active || !data) return;
        if (data.reviews) setReviews(data.reviews);
        if (data.summary) setSummary(data.summary);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      active = false;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [item, onClose]);

  if (!item) return null;

  const activeStarDisplay = hoverRating ?? rating;

  function appendChip(chip: string) {
    setComment((prev) => {
      const trimmed = prev.trim();
      if (!trimmed) return chip;
      if (trimmed.toLowerCase().includes(chip.toLowerCase())) return prev;
      return `${trimmed}. ${chip}`;
    });
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!item) return;
    setError(null);

    if (comment.trim().length < 3) {
      setError('Please write a short review or tap one of the quick feedback tags.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch(`/api/reviews/${encodeURIComponent(item.id)}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          rating,
          comment: comment.trim(),
          authorName: studentName,
          department,
          isAnonymous,
        }),
      });
      const data = (await res.json()) as {
        reviews?: ItemReview[];
        summary?: ItemRatingSummary;
        error?: string;
      };
      if (!res.ok || !data.summary) {
        throw new Error(data.error || 'Unable to save rating.');
      }
      if (data.reviews) setReviews(data.reviews);
      setSummary(data.summary);
      onSummaryUpdated(item.id, data.summary);
      setComment('');
      setSubmittedNotice(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to post review.');
    } finally {
      setSubmitting(false);
    }
  }

  // Star breakdown counts (5 down to 1)
  const starCounts = [5, 4, 3, 2, 1].map((star) => ({
    star,
    count: reviews.filter((r) => r.rating === star).length,
  }));

  return (
    <div
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="item-reviews-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[92vh] overflow-y-auto rounded-2xl border border-gold-primary/45 bg-obsidian-elevated p-5 sm:p-6 shadow-2xl flex flex-col gap-5"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Dish Header */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3.5 min-w-0">
            <ResilientImage
              src={item.image}
              alt={item.alt}
              fallbackLabel={item.name}
              className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl object-cover border border-glass-border shrink-0"
            />
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-gold-primary">
                  {t.reviewsModalTag}
                </span>
                <span className="font-mono text-[12px] font-bold text-gold-soft">
                  ₹{item.price}
                </span>
              </div>
              <h2
                id="item-reviews-title"
                className="font-serif text-[20px] sm:text-[23px] font-bold text-cream-text leading-tight mt-0.5"
              >
                {itemName(item.id, item.name)}
              </h2>
              <p className="font-bengali text-[11.5px] text-gold-soft/90 italic mt-0.5">
                “{item.banglaLine}”
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close reviews modal"
            className="w-9 h-9 rounded-full border border-glass-border text-muted-sand hover:text-cream-text flex items-center justify-center cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Summary & Star Breakdown */}
        <div className="rounded-2xl border border-glass-border bg-obsidian/80 p-4 grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
          <div className="sm:col-span-4 flex flex-col items-center justify-center text-center border-b sm:border-b-0 sm:border-r border-glass-border pb-3 sm:pb-0 sm:pr-4">
            <div className="flex items-baseline gap-1.5">
              <span className="font-serif text-[36px] font-bold text-gold-primary leading-none tabular-nums">
                {summary.reviewCount > 0 ? summary.averageRating.toFixed(1) : '—'}
              </span>
              <Star className="w-5 h-5 fill-gold-primary text-gold-primary" aria-hidden="true" />
            </div>
            <p className="text-[12px] text-muted-sand mt-1">
              {summary.reviewCount > 0
                ? `Based on ${summary.reviewCount} ${summary.reviewCount === 1 ? 'review' : 'reviews'}`
                : 'No ratings yet — be first!'}
            </p>
          </div>

          <div className="sm:col-span-8 flex flex-col gap-1.5">
            {starCounts.map(({ star, count }) => {
              const pct = summary.reviewCount > 0 ? Math.round((count / summary.reviewCount) * 100) : 0;
              return (
                <div key={star} className="flex items-center gap-2 text-[11px]">
                  <span className="w-7 text-right font-mono text-gold-soft tabular-nums">
                    {star}★
                  </span>
                  <div className="flex-1 h-2 rounded-full bg-obsidian-elevated overflow-hidden border border-glass-border/60">
                    <div
                      className="h-full bg-gold-primary transition-all duration-300"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <span className="w-7 font-mono text-muted-sand tabular-nums">{count}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Rate & Review Form */}
        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-gold-primary/35 bg-obsidian/70 p-4 flex flex-col gap-3"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-[13px] font-bold text-cream-text">
              {t.rateThisItem}
            </span>
            <span className="text-[12px] font-semibold text-gold-primary">
              {activeStarDisplay}/5 • {RATING_LABELS[activeStarDisplay]}
            </span>
          </div>

          <div className="flex items-center gap-1.5" role="group" aria-label="Star rating">
            {[1, 2, 3, 4, 5].map((star) => {
              const filled = star <= activeStarDisplay;
              return (
                <button
                  key={star}
                  type="button"
                  onMouseEnter={() => setHoverRating(star)}
                  onMouseLeave={() => setHoverRating(null)}
                  onClick={() => setRating(star)}
                  aria-label={`Rate ${star} stars`}
                  className="p-1.5 rounded-lg hover:bg-obsidian-elevated transition-transform active:scale-95 cursor-pointer"
                >
                  <Star
                    className={`w-7 h-7 transition-colors ${
                      filled
                        ? 'fill-gold-primary text-gold-primary'
                        : 'text-muted-sand/50 hover:text-gold-soft'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap gap-1.5">
            {QUICK_FEEDBACK_CHIPS.map((chip) => (
              <button
                key={chip}
                type="button"
                onClick={() => appendChip(chip)}
                className="px-2.5 py-1 rounded-full border border-glass-border bg-obsidian-elevated text-[11px] text-muted-sand hover:border-gold-primary/60 hover:text-gold-soft transition-colors cursor-pointer"
              >
                + {chip}
              </button>
            ))}
          </div>

          <textarea
            rows={2}
            maxLength={400}
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder={`Share how ${item.name} tasted, portion size, spice level or value...`}
            className="rounded-xl border border-glass-border bg-obsidian px-3.5 py-2.5 text-[13px] text-cream-text placeholder:text-muted-sand/70 focus:border-gold-primary focus:outline-none"
            required
          />

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
            <label className="inline-flex items-center gap-2 text-[12px] text-muted-sand cursor-pointer select-none">
              <input
                type="checkbox"
                checked={isAnonymous}
                onChange={(e) => setIsAnonymous(e.target.checked)}
                className="accent-gold-primary w-4 h-4 rounded cursor-pointer"
              />
              <span>{t.postAnonLabel}</span>
            </label>

            <button
              type="submit"
              disabled={submitting}
              className="min-h-[40px] px-5 py-2 rounded-full bg-gold-primary text-obsidian text-[13px] font-bold hover:bg-gold-hover transition-colors inline-flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              {submitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                  <span>...</span>
                </>
              ) : (
                <>
                  <Send className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{t.postReviewBtn}</span>
                </>
              )}
            </button>
          </div>

          {error && (
            <p className="text-[12px] text-rose-300 font-medium">{error}</p>
          )}
          {submittedNotice && (
            <div className="inline-flex items-center gap-1.5 text-[12px] text-paid-green font-semibold">
              <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
              <span>Thanks! Your rating and feedback is now live.</span>
            </div>
          )}
        </form>

        {/* Student Reviews Feed */}
        <div className="flex flex-col gap-2.5">
          <div className="flex items-center gap-2">
            <MessageSquare className="w-4 h-4 text-gold-primary" aria-hidden="true" />
            <h3 className="text-[14px] font-bold text-cream-text">
              {t.studentReviewsHeading} ({reviews.length})
            </h3>
          </div>

          {loading ? (
            <p className="text-[12px] text-muted-sand py-3">Loading student reviews...</p>
          ) : reviews.length === 0 ? (
            <p className="text-[12px] text-muted-sand rounded-xl border border-glass-border bg-obsidian/50 p-4">
              No written feedback yet for {item.name}. Rate it above to help fellow students decide!
            </p>
          ) : (
            <div className="flex flex-col gap-2 max-h-60 overflow-y-auto pr-1">
              {reviews.map((rev) => (
                <div
                  key={rev.id}
                  className="rounded-xl border border-glass-border bg-obsidian/80 p-3 flex flex-col gap-1"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[12px] font-bold text-cream-text">
                      {rev.authorLabel}
                    </span>
                    <div className="flex items-center gap-2">
                      <span className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full bg-gold-primary/15 border border-gold-primary/40 text-gold-primary font-mono text-[11px] font-bold">
                        {rev.rating}.0 ★
                      </span>
                      <span className="text-[10.5px] text-muted-sand">{rev.createdAt}</span>
                    </div>
                  </div>
                  <p className="text-[12.5px] text-muted-sand leading-relaxed">{rev.comment}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
