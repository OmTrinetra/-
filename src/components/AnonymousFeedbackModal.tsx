import { FormEvent, useEffect, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  ClipboardCheck,
  EyeOff,
  Loader2,
  Lock,
  MessageSquareWarning,
  Search,
  Send,
  ShieldCheck,
  Sparkles,
  Trash2,
  UserX,
  Utensils,
  X,
} from 'lucide-react';
import {
  AnonymousFeedback,
  BREAK_SLOTS,
  FeedbackCategory,
  FeedbackSeverity,
  MENU_ITEMS,
} from '../data/menu';
import { useLanguage } from '../i18n/LanguageContext';

interface AnonymousFeedbackModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const ANON_CODES_STORAGE_KEY = 'abartan_anon_feedback_ids_v1';

const CATEGORY_OPTIONS: Array<{
  id: FeedbackCategory;
  label: string;
  sub: string;
  icon: typeof ShieldCheck;
}> = [
  {
    id: 'hygiene',
    label: 'Hygiene Issue',
    sub: 'Cleanliness, utensils, water or surroundings',
    icon: Sparkles,
  },
  {
    id: 'food_quality',
    label: 'Poor Food Quality',
    sub: 'Taste, staleness, oil, temp or portion',
    icon: Utensils,
  },
  {
    id: 'staff_conduct',
    label: 'Staff / Counter Issue',
    sub: 'Behaviour, billing rudeness or delay',
    icon: MessageSquareWarning,
  },
  {
    id: 'other',
    label: 'Other Concern',
    sub: 'Pricing, seating or facility feedback',
    icon: AlertTriangle,
  },
];

const SEVERITY_OPTIONS: Array<{
  id: FeedbackSeverity;
  label: string;
  tone: string;
}> = [
  {
    id: 'low',
    label: 'Normal',
    tone: 'border-glass-border bg-obsidian text-cream-text',
  },
  {
    id: 'medium',
    label: 'Important',
    tone: 'border-amber-accent/50 bg-amber-950/35 text-amber-200',
  },
  {
    id: 'urgent',
    label: 'Urgent',
    tone: 'border-rose-500/60 bg-rose-950/45 text-rose-200',
  },
];

function loadSavedAnonCodes(): string[] {
  try {
    const raw = window.localStorage.getItem(ANON_CODES_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.filter((id): id is string => typeof id === 'string')
      : [];
  } catch {
    return [];
  }
}

export function getFeedbackCategoryLabel(category: FeedbackCategory): string {
  switch (category) {
    case 'hygiene':
      return 'Hygiene Issue';
    case 'food_quality':
      return 'Food Quality';
    case 'staff_conduct':
      return 'Staff / Counter';
    default:
      return 'General Concern';
  }
}

export function AnonymousFeedbackModal({ isOpen, onClose }: AnonymousFeedbackModalProps) {
  const { t } = useLanguage();
  const [tab, setTab] = useState<'submit' | 'track'>('submit');
  const [category, setCategory] = useState<FeedbackCategory>('hygiene');
  const [severity, setSeverity] = useState<FeedbackSeverity>('medium');
  const [areaOrItem, setAreaOrItem] = useState<string>('General Canteen Counter');
  const [happenedAt, setHappenedAt] = useState<string>('Just now');
  const [description, setDescription] = useState<string>('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submittedReport, setSubmittedReport] = useState<AnonymousFeedback | null>(null);

  const [savedCodes, setSavedCodes] = useState<string[]>(() => loadSavedAnonCodes());
  const [trackCodeInput, setTrackCodeInput] = useState('');
  const [trackingLoading, setTrackingLoading] = useState(false);
  const [trackError, setTrackError] = useState<string | null>(null);
  const [trackedReport, setTrackedReport] = useState<AnonymousFeedback | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    if (description.trim().length < 10) {
      setError('Please share at least 10 characters so the Canteen Authority can investigate.');
      return;
    }

    setSubmitting(true);
    try {
      // Strictly strip any student profile / roll no / identity fields from payload.
      const res = await fetch('/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          category,
          severity,
          areaOrItem,
          happenedAt,
          description: description.trim(),
        }),
      });
      const data = (await res.json()) as { report?: AnonymousFeedback; error?: string };
      if (!res.ok || !data.report) {
        throw new Error(data.error || 'Could not submit your anonymous report.');
      }

      setSubmittedReport(data.report);
      setDescription('');
      const nextCodes = [
        data.report.id,
        ...savedCodes.filter((code) => code !== data.report!.id),
      ].slice(0, 10);
      setSavedCodes(nextCodes);
      window.localStorage.setItem(ANON_CODES_STORAGE_KEY, JSON.stringify(nextCodes));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to send report right now.');
    } finally {
      setSubmitting(false);
    }
  }

  async function handleTrackLookup(codeOverride?: string) {
    const code = (codeOverride ?? trackCodeInput).replace(/^#/, '').trim().toUpperCase();
    if (!code) {
      setTrackError('Enter an anonymous report code like FB-4108.');
      return;
    }

    setTrackCodeInput(code);
    setTrackError(null);
    setTrackingLoading(true);
    try {
      const res = await fetch(`/api/feedback/track/${encodeURIComponent(code)}`);
      const data = (await res.json()) as { report?: AnonymousFeedback; error?: string };
      if (!res.ok || !data.report) {
        setTrackedReport(null);
        throw new Error(data.error || 'Report code not found.');
      }
      setTrackedReport(data.report);
    } catch (err) {
      setTrackError(err instanceof Error ? err.message : 'Lookup failed.');
    } finally {
      setTrackingLoading(false);
    }
  }

  function handleClearLocalCodes() {
    setSavedCodes([]);
    setTrackedReport(null);
    window.localStorage.removeItem(ANON_CODES_STORAGE_KEY);
  }

  return (
    <div
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="anon-feedback-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[92vh] overflow-y-auto rounded-2xl border border-gold-primary/50 bg-obsidian-elevated p-5 sm:p-6 shadow-2xl flex flex-col gap-4"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            <div className="w-11 h-11 rounded-2xl border border-paid-green/50 bg-paid-bg flex items-center justify-center text-paid-green shrink-0">
              <EyeOff className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-paid-green">
                <Lock className="w-3 h-3" aria-hidden="true" />
                <span>{t.anonDropBoxTag}</span>
              </span>
              <h2
                id="anon-feedback-title"
                className="font-serif text-[22px] sm:text-[24px] font-bold text-cream-text leading-tight mt-0.5"
              >
                {t.anonTitle}
              </h2>
              <p className="font-bengali text-[12px] text-gold-soft mt-0.5">
                পরিচয় গোপন রেখেই জানান — পরিচ্ছন্নতা, খাবারের মান বা ব্যবহার সংক্রান্ত যেকোনো অভিযোগ
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close anonymous feedback modal"
            className="w-9 h-9 rounded-full border border-glass-border text-muted-sand hover:text-cream-text flex items-center justify-center cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Privacy Guarantee Banner */}
        <div className="rounded-xl border border-paid-green/40 bg-paid-bg/70 px-3.5 py-2.5 flex items-start gap-2.5 text-[12px] text-emerald-100">
          <UserX className="w-4 h-4 text-paid-green shrink-0 mt-0.5" aria-hidden="true" />
          <p className="leading-relaxed">
            <strong className="text-paid-green">Privacy Protected:</strong> Your logged-in Name,
            College Roll Number, and Department are{' '}
            <strong>stripped before sending and never stored on the server</strong>. Only Canteen
            Authority sees the issue details to fix it — nothing is ever shown publicly.
          </p>
        </div>

        {/* Mode Tabs */}
        <div className="grid grid-cols-2 gap-2 rounded-xl border border-glass-border bg-obsidian p-1">
          <button
            type="button"
            onClick={() => setTab('submit')}
            className={`min-h-[38px] rounded-lg text-[13px] font-semibold transition-colors cursor-pointer inline-flex items-center justify-center gap-1.5 ${
              tab === 'submit'
                ? 'bg-gold-primary text-obsidian font-bold'
                : 'text-muted-sand hover:text-cream-text'
            }`}
          >
            <Send className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t.anonTabSubmit}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setTab('track');
              if (!trackCodeInput && savedCodes[0]) {
                void handleTrackLookup(savedCodes[0]);
              }
            }}
            className={`min-h-[38px] rounded-lg text-[13px] font-semibold transition-colors cursor-pointer inline-flex items-center justify-center gap-1.5 ${
              tab === 'track'
                ? 'bg-gold-primary text-obsidian font-bold'
                : 'text-muted-sand hover:text-cream-text'
            }`}
          >
            <ClipboardCheck className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t.anonTabTrack} {savedCodes.length > 0 ? `(${savedCodes.length})` : ''}</span>
          </button>
        </div>

        {tab === 'submit' ? (
          submittedReport ? (
            <div className="rounded-2xl border border-paid-green/50 bg-paid-bg/50 p-5 flex flex-col gap-3">
              <div className="flex items-center gap-2.5 text-paid-green">
                <CheckCircle2 className="w-6 h-6 shrink-0" aria-hidden="true" />
                <div>
                  <h3 className="text-[16px] font-bold">
                    Anonymous Report Sent Safely
                  </h3>
                  <p className="text-[12px] text-emerald-100/90">
                    Delivered to the Canteen Authority inbox with zero student identity attached.
                  </p>
                </div>
              </div>

              <div className="rounded-xl border border-glass-border bg-obsidian/90 p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-muted-sand">
                    Private Tracking Code (Anonymous)
                  </p>
                  <p className="font-mono text-[20px] font-bold text-gold-primary">
                    #{submittedReport.id}
                  </p>
                </div>
                <span className="text-[11px] px-2.5 py-1 rounded-full border border-gold-primary/40 bg-gold-primary/10 text-gold-soft self-start sm:self-center">
                  Save code to check action taken later
                </span>
              </div>

              <div className="flex flex-wrap gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    const id = submittedReport.id;
                    setSubmittedReport(null);
                    setTab('track');
                    void handleTrackLookup(id);
                  }}
                  className="min-h-[40px] px-4 py-2 rounded-full border border-paid-green/60 text-paid-green text-[12px] font-bold hover:bg-paid-green hover:text-obsidian transition-colors cursor-pointer"
                >
                  Track Resolution Status
                </button>
                <button
                  type="button"
                  onClick={() => setSubmittedReport(null)}
                  className="min-h-[40px] px-4 py-2 rounded-full bg-gold-primary text-obsidian text-[12px] font-bold hover:bg-gold-hover transition-colors cursor-pointer"
                >
                  Submit Another Report
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              {/* Category Selection */}
              <div>
                <p className="text-[12px] font-semibold uppercase tracking-wider text-gold-soft mb-2">
                  1. What type of issue are you reporting?
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {CATEGORY_OPTIONS.map((opt) => {
                    const Icon = opt.icon;
                    const active = category === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setCategory(opt.id)}
                        className={`text-left rounded-xl border px-3 py-2.5 transition-all cursor-pointer flex items-start gap-2.5 ${
                          active
                            ? 'border-gold-primary bg-gold-primary/12 shadow-sm'
                            : 'border-glass-border bg-obsidian/70 hover:border-gold-primary/45'
                        }`}
                      >
                        <Icon
                          className={`w-4 h-4 mt-0.5 shrink-0 ${
                            active ? 'text-gold-primary' : 'text-muted-sand'
                          }`}
                          aria-hidden="true"
                        />
                        <div className="min-w-0">
                          <p
                            className={`text-[13px] font-bold ${
                              active ? 'text-gold-primary' : 'text-cream-text'
                            }`}
                          >
                            {opt.label}
                          </p>
                          <p className="text-[11px] text-muted-sand leading-snug">{opt.sub}</p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Dish/Location & When */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label className="flex flex-col gap-1">
                  <span className="text-[12px] text-muted-sand font-medium">
                    2. Dish or Area Involved
                  </span>
                  <select
                    value={areaOrItem}
                    onChange={(e) => setAreaOrItem(e.target.value)}
                    className="min-h-[42px] rounded-xl border border-glass-border bg-obsidian px-3 py-2 text-[13px] text-cream-text focus:border-gold-primary focus:outline-none"
                  >
                    <option value="General Canteen Counter">General Canteen Counter</option>
                    <option value="Kitchen & Cooking Area">Kitchen &amp; Cooking Area</option>
                    <option value="Handwash & Drinking Water Corner">
                      Handwash &amp; Drinking Water Corner
                    </option>
                    <option value="Dining Tables & Seating">Dining Tables &amp; Seating</option>
                    <option value="Billing / Serving Staff Counter">
                      Billing / Serving Staff Counter
                    </option>
                    <optgroup label="Specific Menu Items">
                      {MENU_ITEMS.map((item) => (
                        <option key={item.id} value={item.name}>
                          {item.name}
                        </option>
                      ))}
                    </optgroup>
                  </select>
                </label>

                <label className="flex flex-col gap-1">
                  <span className="text-[12px] text-muted-sand font-medium">
                    3. When Did It Happen?
                  </span>
                  <select
                    value={happenedAt}
                    onChange={(e) => setHappenedAt(e.target.value)}
                    className="min-h-[42px] rounded-xl border border-glass-border bg-obsidian px-3 py-2 text-[13px] text-cream-text focus:border-gold-primary focus:outline-none"
                  >
                    <option value="Just now">Just now</option>
                    {BREAK_SLOTS.filter((s) => s.id !== 'express_15').map((slot) => (
                      <option key={slot.id} value={slot.label}>
                        {slot.label}
                      </option>
                    ))}
                    <option value="Yesterday / Earlier this week">
                      Yesterday / Earlier this week
                    </option>
                  </select>
                </label>
              </div>

              {/* Urgency */}
              <div>
                <span className="text-[12px] text-muted-sand font-medium block mb-1.5">
                  4. Urgency Level
                </span>
                <div className="grid grid-cols-3 gap-2">
                  {SEVERITY_OPTIONS.map((sev) => {
                    const active = severity === sev.id;
                    return (
                      <button
                        key={sev.id}
                        type="button"
                        onClick={() => setSeverity(sev.id)}
                        className={`min-h-[38px] rounded-xl border text-[12px] font-bold transition-all cursor-pointer ${
                          active
                            ? `${sev.tone} ring-1 ring-gold-primary/60`
                            : 'border-glass-border bg-obsidian/60 text-muted-sand hover:text-cream-text'
                        }`}
                      >
                        {sev.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Description */}
              <label className="flex flex-col gap-1">
                <span className="text-[12px] text-muted-sand font-medium">
                  5. Describe What Happened (Do NOT type your name or roll number)
                </span>
                <textarea
                  rows={3}
                  maxLength={1000}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="E.g. Oil on the snack counter tray looked stale, or staff spoke rudely during the 12:30 PM rush..."
                  className="rounded-xl border border-glass-border bg-obsidian px-3.5 py-2.5 text-[13px] text-cream-text placeholder:text-muted-sand/70 focus:border-gold-primary focus:outline-none resize-y"
                  required
                />
                <span className="text-[11px] text-muted-sand text-right">
                  {description.trim().length}/1000 characters
                </span>
              </label>

              {error && (
                <div className="rounded-xl border border-rose-500/50 bg-rose-950/40 px-3 py-2 text-[12px] text-rose-200">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full min-h-[46px] rounded-full bg-paid-green text-obsidian font-bold text-[14px] hover:bg-paid-green/90 transition-colors inline-flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                    <span>Sending Anonymously...</span>
                  </>
                ) : (
                  <>
                    <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                    <span>{t.anonSubmitBtn}</span>
                  </>
                )}
              </button>
            </form>
          )
        ) : (
          <div className="flex flex-col gap-4">
            <div className="flex flex-col sm:flex-row gap-2">
              <div className="relative flex-1">
                <Search
                  className="w-4 h-4 text-muted-sand absolute left-3 top-1/2 -translate-y-1/2"
                  aria-hidden="true"
                />
                <input
                  type="text"
                  value={trackCodeInput}
                  onChange={(e) => setTrackCodeInput(e.target.value)}
                  placeholder="Enter code (e.g. FB-4108)"
                  className="w-full min-h-[42px] rounded-xl border border-glass-border bg-obsidian pl-9 pr-3 py-2 text-[13px] text-cream-text font-mono focus:border-gold-primary focus:outline-none"
                />
              </div>
              <button
                type="button"
                disabled={trackingLoading}
                onClick={() => void handleTrackLookup()}
                className="min-h-[42px] px-5 rounded-xl bg-gold-primary text-obsidian font-bold text-[13px] hover:bg-gold-hover transition-colors cursor-pointer disabled:opacity-50"
              >
                {trackingLoading ? 'Checking...' : 'Check Status'}
              </button>
            </div>

            {savedCodes.length > 0 && (
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-glass-border bg-obsidian/70 px-3 py-2">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-[11px] text-muted-sand mr-1">Saved on this device:</span>
                  {savedCodes.map((code) => (
                    <button
                      key={code}
                      type="button"
                      onClick={() => void handleTrackLookup(code)}
                      className="px-2.5 py-1 rounded-full border border-gold-primary/40 bg-gold-primary/10 text-gold-soft font-mono text-[11px] font-semibold hover:bg-gold-primary hover:text-obsidian transition-colors cursor-pointer"
                    >
                      #{code}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={handleClearLocalCodes}
                  className="text-[11px] text-muted-sand hover:text-rose-300 inline-flex items-center gap-1 cursor-pointer"
                >
                  <Trash2 className="w-3 h-3" aria-hidden="true" />
                  <span>Clear Local History</span>
                </button>
              </div>
            )}

            {trackError && (
              <div className="rounded-xl border border-rose-500/45 bg-rose-950/35 px-3 py-2 text-[12px] text-rose-200">
                {trackError}
              </div>
            )}

            {trackedReport && (
              <div className="rounded-2xl border border-gold-primary/40 bg-obsidian/90 p-4 flex flex-col gap-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[14px] font-bold text-gold-primary">
                      #{trackedReport.id}
                    </span>
                    <span className="text-[11px] px-2 py-0.5 rounded-full border border-glass-border text-cream-text">
                      {getFeedbackCategoryLabel(trackedReport.category)}
                    </span>
                  </div>
                  <span
                    className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${
                      trackedReport.status === 'resolved'
                        ? 'border-paid-green/50 bg-paid-bg text-paid-green'
                        : trackedReport.status === 'under_review'
                          ? 'border-amber-accent/50 bg-amber-950/40 text-amber-200'
                          : 'border-gold-primary/50 bg-gold-primary/15 text-gold-soft'
                    }`}
                  >
                    {trackedReport.status === 'resolved'
                      ? 'Resolved'
                      : trackedReport.status === 'under_review'
                        ? 'Under Authority Review'
                        : 'Received by Authority'}
                  </span>
                </div>

                <p className="text-[12px] text-muted-sand">
                  Area/Dish: <strong className="text-cream-text">{trackedReport.areaOrItem}</strong>{' '}
                  • {trackedReport.happenedAt}
                </p>
                <p className="text-[13px] text-cream-text leading-relaxed">
                  {trackedReport.description}
                </p>

                {trackedReport.authorityNote && (
                  <div className="rounded-xl border border-paid-green/40 bg-paid-bg/50 px-3 py-2 text-[12px] text-emerald-100">
                    <span className="font-bold text-paid-green">Authority Action Note: </span>
                    {trackedReport.authorityNote}
                  </div>
                )}

                <p className="text-[11px] text-muted-sand">
                  Last updated: {trackedReport.updatedAt} • Submitter Identity: Not Recorded
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
