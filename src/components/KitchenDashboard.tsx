import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  ChefHat,
  Clock,
  EyeOff,
  Flame,
  GraduationCap,
  Layers,
  MessageSquareWarning,
  RefreshCw,
  Search,
  ShoppingBag,
  Zap,
} from 'lucide-react';
import {
  AnonymousFeedback,
  BREAK_SLOTS,
  BreakSlotId,
  CanteenOrder,
  FeedbackCategory,
  FeedbackStatus,
  FeedbackSummary,
  getDesignationBadge,
  MENU_BY_ID,
  MENU_ITEMS,
  OrderStatus,
  SlotAvailability,
} from '../data/menu';
import { getFeedbackCategoryLabel } from './AnonymousFeedbackModal';
import { getCrowdBadgeStyles } from './OrderSidebar';
import { useLanguage } from '../i18n/LanguageContext';

interface KitchenDashboardProps {
  onSlotsSynced?: (slots: SlotAvailability[]) => void;
  onOutOfStockSynced?: (outOfStockIds: string[]) => void;
}

type AuthorityViewFilter = 'all_active' | 'instant' | 'class_preorder' | 'ready' | 'collected';

export function KitchenDashboard({
  onSlotsSynced,
  onOutOfStockSynced,
}: KitchenDashboardProps) {
  const { t, itemName } = useLanguage();
  const [orders, setOrders] = useState<CanteenOrder[]>([]);
  const [slots, setSlots] = useState<SlotAvailability[]>([]);
  const [outOfStockIds, setOutOfStockIds] = useState<string[]>([]);
  const [stockPanelOpen, setStockPanelOpen] = useState(false);
  const [stockSearch, setStockSearch] = useState('');
  const [togglingStockId, setTogglingStockId] = useState<string | null>(null);
  const [feedbackReports, setFeedbackReports] = useState<AnonymousFeedback[]>([]);
  const [feedbackSummary, setFeedbackSummary] = useState<FeedbackSummary>({
    total: 0,
    open: 0,
    urgentOpen: 0,
    resolved: 0,
  });
  const [feedbackPanelOpen, setFeedbackPanelOpen] = useState(false);
  const [feedbackCategoryFilter, setFeedbackCategoryFilter] = useState<'all' | FeedbackCategory>(
    'all'
  );
  const [noteDrafts, setNoteDrafts] = useState<Record<string, string>>({});
  const [updatingFeedbackId, setUpdatingFeedbackId] = useState<string | null>(null);
  const [modeFilter, setModeFilter] = useState<AuthorityViewFilter>('all_active');
  const [selectedSlotFilter, setSelectedSlotFilter] = useState<'all' | BreakSlotId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchKitchenData = useCallback(async () => {
    try {
      const [ordersRes, feedbackRes] = await Promise.all([
        fetch('/api/orders'),
        fetch('/api/feedback'),
      ]);
      if (ordersRes.ok) {
        const data = (await ordersRes.json()) as {
          orders?: CanteenOrder[];
          slots?: SlotAvailability[];
          outOfStockIds?: string[];
        };
        if (data.orders) setOrders(data.orders);
        if (data.slots) {
          setSlots(data.slots);
          onSlotsSynced?.(data.slots);
        }
        if (data.outOfStockIds) {
          setOutOfStockIds(data.outOfStockIds);
          onOutOfStockSynced?.(data.outOfStockIds);
        }
      }
      if (feedbackRes.ok) {
        const fbData = (await feedbackRes.json()) as {
          reports?: AnonymousFeedback[];
          summary?: FeedbackSummary;
        };
        if (fbData.reports) setFeedbackReports(fbData.reports);
        if (fbData.summary) setFeedbackSummary(fbData.summary);
      }
    } finally {
      setLoading(false);
    }
  }, [onSlotsSynced, onOutOfStockSynced]);

  async function handleUpdateFeedbackStatus(reportId: string, nextStatus: FeedbackStatus) {
    setUpdatingFeedbackId(reportId);
    try {
      const note = (noteDrafts[reportId] ?? '').trim();
      const res = await fetch(`/api/feedback/${encodeURIComponent(reportId)}/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          status: nextStatus,
          ...(note ? { authorityNote: note } : {}),
        }),
      });
      if (!res.ok) return;
      const data = (await res.json()) as {
        report?: AnonymousFeedback;
        summary?: FeedbackSummary;
      };
      if (data.report) {
        setFeedbackReports((prev) =>
          prev.map((r) => (r.id === data.report!.id ? data.report! : r))
        );
      }
      if (data.summary) setFeedbackSummary(data.summary);
    } finally {
      setUpdatingFeedbackId(null);
    }
  }

  async function handleToggleStock(itemId: string) {
    const currentlyOut = outOfStockIds.includes(itemId);
    setTogglingStockId(itemId);
    try {
      const res = await fetch(`/api/stock/${encodeURIComponent(itemId)}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ inStock: currentlyOut }),
      });
      if (!res.ok) return;
      const data = (await res.json()) as { outOfStockIds?: string[] };
      if (data.outOfStockIds) {
        setOutOfStockIds(data.outOfStockIds);
        onOutOfStockSynced?.(data.outOfStockIds);
      }
    } finally {
      setTogglingStockId(null);
    }
  }

  useEffect(() => {
    void fetchKitchenData();
    const timer = window.setInterval(() => {
      void fetchKitchenData();
    }, 3000);
    return () => window.clearInterval(timer);
  }, [fetchKitchenData]);

  async function handleStatusChange(orderId: string, nextStatus: OrderStatus) {
    setUpdatingId(orderId);
    try {
      const res = await fetch(`/api/orders/${encodeURIComponent(orderId)}/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: nextStatus }),
      });
      if (!res.ok) return;
      const data = (await res.json()) as {
        order?: CanteenOrder;
        slots?: SlotAvailability[];
      };
      if (data.order) {
        setOrders((prev) => prev.map((o) => (o.id === data.order!.id ? data.order! : o)));
      }
      if (data.slots) {
        setSlots(data.slots);
        onSlotsSynced?.(data.slots);
      }
    } finally {
      setUpdatingId(null);
    }
  }

  const counts = useMemo(() => {
    let queued = 0;
    let cooking = 0;
    let ready = 0;
    let collected = 0;
    let instantActive = 0;
    let classActive = 0;
    for (const o of orders) {
      if (o.status === 'queued') queued++;
      else if (o.status === 'cooking') cooking++;
      else if (o.status === 'ready') ready++;
      else if (o.status === 'collected') collected++;

      if (o.status !== 'collected') {
        if (o.orderMode === 'instant') instantActive++;
        else classActive++;
      }
    }
    return { queued, cooking, ready, collected, instantActive, classActive };
  }, [orders]);

  const batchSummary = useMemo(() => {
    const activeOrders = orders.filter((o) => o.status === 'queued' || o.status === 'cooking');
    const scopedOrders =
      selectedSlotFilter === 'all'
        ? activeOrders
        : activeOrders.filter((o) => o.slotId === selectedSlotFilter);

    const itemCounts: Record<string, number> = {};
    for (const order of scopedOrders) {
      for (const item of order.items) {
        itemCounts[item.id] = (itemCounts[item.id] ?? 0) + item.qty;
      }
    }

    const sortedItems = Object.entries(itemCounts)
      .map(([id, qty]) => ({
        id,
        name: MENU_BY_ID[id]?.name ?? id,
        qty,
      }))
      .sort((a, b) => b.qty - a.qty);

    return {
      orderCount: scopedOrders.length,
      items: sortedItems,
    };
  }, [orders, selectedSlotFilter]);

  const filteredOrders = useMemo(() => {
    const q = searchQuery.trim().toLowerCase().replace(/^#/, '');
    return orders.filter((order) => {
      if (q) {
        const matchId = order.id.toLowerCase().includes(q);
        const matchRoll = order.rollNo.toLowerCase().includes(q);
        const matchName = order.studentName.toLowerCase().includes(q);
        if (!matchId && !matchRoll && !matchName) return false;
      }

      if (selectedSlotFilter !== 'all' && order.slotId !== selectedSlotFilter) {
        return false;
      }

      if (modeFilter === 'all_active') return order.status !== 'collected';
      if (modeFilter === 'instant') return order.orderMode === 'instant' && order.status !== 'collected';
      if (modeFilter === 'class_preorder')
        return order.orderMode === 'class_preorder' && order.status !== 'collected';
      if (modeFilter === 'ready') return order.status === 'ready';
      if (modeFilter === 'collected') return order.status === 'collected';
      return true;
    });
  }, [orders, modeFilter, selectedSlotFilter, searchQuery]);

  const slotGroups = useMemo(() => {
    const slotList =
      selectedSlotFilter === 'all'
        ? BREAK_SLOTS
        : BREAK_SLOTS.filter((s) => s.id === selectedSlotFilter);

    return slotList
      .map((slot) => {
        const slotMeta = slots.find((s) => s.id === slot.id);
        const slotOrders = filteredOrders.filter((o) => o.slotId === slot.id);
        return {
          slot,
          slotMeta,
          orders: slotOrders,
        };
      })
      .filter((group) => group.orders.length > 0);
  }, [filteredOrders, slots, selectedSlotFilter]);

  return (
    <main id="top" className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 flex flex-col gap-6">
      {/* Authority Console Header & Live KPIs */}
      <section className="rounded-2xl border border-amber-accent/40 bg-obsidian-elevated/95 backdrop-blur-md p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex items-start gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-amber-950/70 border border-amber-accent/50 flex items-center justify-center text-amber-accent shrink-0">
            <ChefHat className="w-6 h-6" aria-hidden="true" />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="font-serif text-[24px] sm:text-[28px] font-bold text-cream-text leading-tight">
                {t.kitchenTitle}
              </h1>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-paid-bg border border-paid-green/40 text-paid-green text-[11px] font-semibold">
                <span className="w-1.5 h-1.5 rounded-full bg-paid-green animate-pulse" />
                {t.liveSync}
              </span>
            </div>
            <p className="text-[13px] text-muted-sand mt-1">{t.kitchenSub}</p>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 shrink-0">
          <div className="rounded-xl border border-amber-accent/40 bg-obsidian px-3 py-2 text-center">
            <p className="text-[11px] text-amber-200">{t.kpiInstant}</p>
            <p className="font-mono text-[20px] font-bold text-amber-accent tabular-nums">
              {counts.instantActive}
            </p>
          </div>
          <div className="rounded-xl border border-paid-green/40 bg-obsidian px-3 py-2 text-center">
            <p className="text-[11px] text-paid-green">{t.kpiClassPreorder}</p>
            <p className="font-mono text-[20px] font-bold text-paid-green tabular-nums">
              {counts.classActive}
            </p>
          </div>
          <div className="rounded-xl border border-gold-primary/40 bg-obsidian px-3 py-2 text-center">
            <p className="text-[11px] text-gold-soft">{t.kpiCooking}</p>
            <p className="font-mono text-[20px] font-bold text-gold-primary tabular-nums">
              {counts.cooking}
            </p>
          </div>
          <div className="rounded-xl border border-paid-green/50 bg-paid-bg/60 px-3 py-2 text-center">
            <p className="text-[11px] text-paid-green">{t.kpiReady}</p>
            <p className="font-mono text-[20px] font-bold text-paid-green tabular-nums">
              {counts.ready}
            </p>
          </div>
        </div>
      </section>

      {/* Counter Digital Bill Verification + Perspective Filter Tabs */}
      <section className="rounded-2xl border border-glass-border bg-obsidian-card/95 p-4 sm:p-5 flex flex-col gap-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="relative flex-1 max-w-md">
            <Search
              className="w-4 h-4 text-muted-sand absolute left-3.5 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.searchBillPlaceholder}
              className="w-full min-h-[42px] rounded-xl border border-glass-border bg-obsidian pl-10 pr-3 py-2 text-[13px] text-cream-text placeholder:text-muted-sand focus:border-amber-accent focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2 self-start md:self-auto">
            <button
              type="button"
              onClick={() => setFeedbackPanelOpen((v) => !v)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border text-[12px] font-semibold transition-colors cursor-pointer ${
                feedbackPanelOpen || feedbackSummary.urgentOpen > 0
                  ? 'border-amber-accent/60 bg-amber-950/45 text-amber-200 hover:bg-amber-950/70'
                  : 'border-glass-border text-muted-sand hover:text-cream-text'
              }`}
            >
              <MessageSquareWarning className="w-3.5 h-3.5" aria-hidden="true" />
              <span>
                {t.anonFeedbackInboxBtn} ({feedbackSummary.open}
                {feedbackSummary.urgentOpen > 0 ? ` · ${feedbackSummary.urgentOpen} !` : ''})
              </span>
            </button>
            <button
              type="button"
              onClick={() => setStockPanelOpen((v) => !v)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border text-[12px] font-semibold transition-colors cursor-pointer ${
                stockPanelOpen || outOfStockIds.length > 0
                  ? 'border-red-500/50 bg-red-950/40 text-red-200 hover:bg-red-950/60'
                  : 'border-glass-border text-muted-sand hover:text-cream-text'
              }`}
            >
              <span>
                {t.menuStockControlBtn} ({outOfStockIds.length})
              </span>
            </button>
            <button
              type="button"
              onClick={() => void fetchKitchenData()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-glass-border text-[12px] font-semibold text-muted-sand hover:text-cream-text cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t.refreshQueueBtn}</span>
            </button>
          </div>
        </div>

        {feedbackPanelOpen && (
          <div className="rounded-xl border border-amber-accent/40 bg-obsidian-elevated/85 p-4 flex flex-col gap-3.5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="text-[15px] font-bold text-cream-text">
                    Anonymous Student Hygiene, Food Quality &amp; Staff Reports
                  </h3>
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full border border-paid-green/40 bg-paid-bg text-paid-green text-[10px] font-bold uppercase tracking-wider">
                    <EyeOff className="w-3 h-3" aria-hidden="true" />
                    <span>Identity Never Recorded</span>
                  </span>
                </div>
                <p className="text-[11px] text-muted-sand mt-0.5">
                  Student names and roll numbers are stripped from all reports. Review issues privately and add an action note.
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {(
                  [
                    { id: 'all', label: `All (${feedbackReports.length})` },
                    { id: 'hygiene', label: 'Hygiene' },
                    { id: 'food_quality', label: 'Food Quality' },
                    { id: 'staff_conduct', label: 'Staff / Counter' },
                    { id: 'other', label: 'Other' },
                  ] as const
                ).map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setFeedbackCategoryFilter(cat.id)}
                    className={`px-2.5 py-1 rounded-full text-[11px] font-semibold transition-colors cursor-pointer ${
                      feedbackCategoryFilter === cat.id
                        ? 'bg-amber-accent text-obsidian font-bold'
                        : 'border border-glass-border bg-obsidian text-muted-sand hover:text-cream-text'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-2.5 max-h-96 overflow-y-auto pr-1">
              {feedbackReports
                .filter(
                  (r) => feedbackCategoryFilter === 'all' || r.category === feedbackCategoryFilter
                )
                .map((report) => {
                  const busy = updatingFeedbackId === report.id;
                  return (
                    <div
                      key={report.id}
                      className={`rounded-xl border p-3.5 flex flex-col gap-2.5 ${
                        report.severity === 'urgent' && report.status !== 'resolved'
                          ? 'border-rose-500/50 bg-rose-950/20'
                          : report.status === 'resolved'
                            ? 'border-paid-green/35 bg-obsidian/65'
                            : 'border-glass-border bg-obsidian/85'
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-mono text-[13px] font-bold text-gold-primary">
                            #{report.id}
                          </span>
                          <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full border border-glass-border text-cream-text">
                            {getFeedbackCategoryLabel(report.category)}
                          </span>
                          <span
                            className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border ${
                              report.severity === 'urgent'
                                ? 'border-rose-500/60 bg-rose-950/60 text-rose-200'
                                : report.severity === 'medium'
                                  ? 'border-amber-accent/50 bg-amber-950/40 text-amber-200'
                                  : 'border-glass-border text-muted-sand'
                            }`}
                          >
                            {report.severity}
                          </span>
                          <span className="text-[11px] text-muted-sand">
                            • {report.areaOrItem} · {report.happenedAt}
                          </span>
                        </div>
                        <span
                          className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${
                            report.status === 'resolved'
                              ? 'border-paid-green/50 bg-paid-bg text-paid-green'
                              : report.status === 'under_review'
                                ? 'border-amber-accent/50 bg-amber-950/40 text-amber-200'
                                : 'border-gold-primary/50 bg-gold-primary/15 text-gold-soft'
                          }`}
                        >
                          {report.status === 'resolved'
                            ? 'Resolved'
                            : report.status === 'under_review'
                              ? 'Under Review'
                              : 'New Report'}
                        </span>
                      </div>

                      <p className="text-[13px] text-cream-text leading-relaxed">
                        {report.description}
                      </p>

                      {report.authorityNote && (
                        <p className="text-[11px] text-paid-green bg-paid-bg/40 border border-paid-green/30 rounded-lg px-2.5 py-1.5">
                          Action Taken: {report.authorityNote}
                        </p>
                      )}

                      <div className="flex flex-col sm:flex-row sm:items-center gap-2 pt-1 border-t border-glass-border/60">
                        <input
                          type="text"
                          value={noteDrafts[report.id] ?? ''}
                          onChange={(e) =>
                            setNoteDrafts((prev) => ({ ...prev, [report.id]: e.target.value }))
                          }
                          placeholder="Optional action taken note for student status check..."
                          className="flex-1 min-h-[34px] rounded-lg border border-glass-border bg-obsidian px-2.5 py-1 text-[12px] text-cream-text placeholder:text-muted-sand/70 focus:border-amber-accent focus:outline-none"
                        />
                        <div className="flex items-center gap-1.5 shrink-0">
                          {report.status !== 'under_review' && report.status !== 'resolved' && (
                            <button
                              type="button"
                              disabled={busy}
                              onClick={() =>
                                void handleUpdateFeedbackStatus(report.id, 'under_review')
                              }
                              className="px-3 py-1.5 rounded-full border border-amber-accent/60 text-amber-200 text-[11px] font-bold hover:bg-amber-accent hover:text-obsidian transition-colors cursor-pointer disabled:opacity-50"
                            >
                              Mark Under Review
                            </button>
                          )}
                          {report.status !== 'resolved' && (
                            <button
                              type="button"
                              disabled={busy}
                              onClick={() => void handleUpdateFeedbackStatus(report.id, 'resolved')}
                              className="px-3 py-1.5 rounded-full border border-paid-green/60 bg-paid-bg text-paid-green text-[11px] font-bold hover:bg-paid-green hover:text-obsidian transition-colors cursor-pointer disabled:opacity-50"
                            >
                              Mark Resolved
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
            </div>
          </div>
        )}

        {stockPanelOpen && (
          <div className="rounded-xl border border-glass-border bg-obsidian-elevated/80 p-4 flex flex-col gap-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h3 className="text-[14px] font-bold text-cream-text">
                  Menu Availability Control
                </h3>
                <p className="text-[11px] text-muted-sand">
                  Mark sold-out dishes Out of Stock — students will see an immediate Out of Stock notice and cannot order them.
                </p>
              </div>
              <input
                type="text"
                value={stockSearch}
                onChange={(e) => setStockSearch(e.target.value)}
                placeholder="Filter menu item..."
                className="min-h-[38px] sm:w-56 rounded-lg border border-glass-border bg-obsidian px-3 py-1.5 text-[12px] text-cream-text focus:border-amber-accent focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 max-h-64 overflow-y-auto pr-1">
              {MENU_ITEMS.filter((item) =>
                item.name.toLowerCase().includes(stockSearch.trim().toLowerCase())
              ).map((item) => {
                const isOut = outOfStockIds.includes(item.id);
                const busy = togglingStockId === item.id;
                return (
                  <div
                    key={item.id}
                    className={`rounded-xl border px-3 py-2 flex items-center justify-between gap-2 ${
                      isOut
                        ? 'border-red-500/45 bg-red-950/25'
                        : 'border-glass-border bg-obsidian/70'
                    }`}
                  >
                    <div className="min-w-0">
                      <p className="text-[12px] font-semibold text-cream-text truncate">
                        {item.name}
                      </p>
                      <p className="text-[11px] text-muted-sand">₹{item.price}</p>
                    </div>
                    <button
                      type="button"
                      disabled={busy}
                      onClick={() => void handleToggleStock(item.id)}
                      className={`px-2.5 py-1 rounded-full text-[11px] font-bold border transition-colors shrink-0 cursor-pointer disabled:opacity-50 ${
                        isOut
                          ? 'border-paid-green/50 bg-paid-bg text-paid-green hover:bg-paid-green hover:text-obsidian'
                          : 'border-red-500/45 bg-red-950/50 text-red-200 hover:bg-red-500 hover:text-obsidian'
                      }`}
                    >
                      {isOut ? 'Out of Stock · Restock' : 'In Stock · Mark Out'}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        <div className="flex flex-wrap gap-2">
          {(
            [
              { id: 'all_active', label: `All Active (${counts.instantActive + counts.classActive})` },
              { id: 'instant', label: `⚡ Instant Waiting in Canteen (${counts.instantActive})` },
              { id: 'class_preorder', label: `🎓 Class Pre-Orders (${counts.classActive})` },
              { id: 'ready', label: `✅ Ready for Pickup (${counts.ready})` },
              { id: 'collected', label: `🛍️ Handed Over (${counts.collected})` },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setModeFilter(tab.id)}
              className={`min-h-[36px] px-3.5 py-1.5 rounded-full text-[12px] font-semibold transition-colors cursor-pointer ${
                modeFilter === tab.id
                  ? 'bg-amber-accent text-obsidian font-bold'
                  : 'border border-glass-border bg-obsidian text-muted-sand hover:text-cream-text'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </section>

      {/* Batch Prep Summary */}
      <section className="rounded-2xl border border-gold-primary/40 bg-obsidian-card/95 p-5 flex flex-col gap-4 shadow-lg">
        <div className="flex items-center gap-2">
          <Layers className="w-5 h-5 text-gold-primary shrink-0" aria-hidden="true" />
          <h2 className="font-serif text-[20px] font-bold text-cream-text">
            Batch Prep Summary (Cooks&apos; View)
          </h2>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedSlotFilter('all')}
            className={`min-h-[36px] px-3.5 py-1.5 rounded-full text-[12px] font-semibold transition-colors cursor-pointer ${
              selectedSlotFilter === 'all'
                ? 'bg-gold-primary text-obsidian'
                : 'border border-glass-border bg-obsidian text-muted-sand hover:text-cream-text'
            }`}
          >
            All Upcoming Slots
          </button>
          {BREAK_SLOTS.map((slot) => {
            const slotMeta = slots.find((s) => s.id === slot.id);
            const active = selectedSlotFilter === slot.id;
            return (
              <button
                key={slot.id}
                type="button"
                onClick={() => setSelectedSlotFilter(slot.id)}
                className={`min-h-[36px] px-3.5 py-1.5 rounded-full text-[12px] font-semibold transition-colors cursor-pointer inline-flex items-center gap-1.5 ${
                  active
                    ? 'bg-gold-primary text-obsidian'
                    : 'border border-glass-border bg-obsidian text-muted-sand hover:text-cream-text'
                }`}
              >
                <span>{slot.shortLabel}</span>
                {slotMeta && (
                  <span
                    className={`px-1.5 py-0.2 rounded-full text-[10px] font-mono ${
                      active ? 'bg-obsidian/20 text-obsidian' : 'bg-obsidian-elevated text-gold-soft'
                    }`}
                  >
                    {slotMeta.activeOrders}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <div className="rounded-xl border border-glass-border bg-obsidian-elevated/70 p-4">
          <p className="text-[12px] font-semibold text-gold-soft mb-2.5">
            {selectedSlotFilter === 'all'
              ? `Total Items to Cook Across Active Orders (${batchSummary.orderCount} pending tickets):`
              : `${BREAK_SLOTS.find((s) => s.id === selectedSlotFilter)?.label} Total (${batchSummary.orderCount} pending):`}
          </p>

          {batchSummary.items.length === 0 ? (
            <p className="text-[13px] text-paid-green font-medium">
              All orders in this slot are cooked &amp; ready for pickup!
            </p>
          ) : (
            <div className="flex flex-wrap gap-2">
              {batchSummary.items.map((item) => (
                <div
                  key={item.id}
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl border border-gold-primary/35 bg-obsidian text-[13px]"
                >
                  <span className="font-mono font-bold text-gold-primary tabular-nums">
                    {item.qty}×
                  </span>
                  <span className="font-semibold text-cream-text">{item.name}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Incoming Paid Order Cards Grouped by Slot */}
      {loading ? (
        <div className="py-12 text-center text-muted-sand text-[14px]">Loading live orders...</div>
      ) : slotGroups.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-glass-border p-10 text-center text-muted-sand text-[14px]">
          No orders match your current filter or search query.
        </div>
      ) : (
        <div className="flex flex-col gap-6">
          {slotGroups.map(({ slot, slotMeta, orders: slotOrders }) => {
            const badge = slotMeta ? getCrowdBadgeStyles(slotMeta.crowdLevel) : null;
            return (
              <section key={slot.id} className="flex flex-col gap-3">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-glass-border pb-2">
                  <div className="flex items-center gap-2.5">
                    <Clock className="w-4 h-4 text-gold-primary" aria-hidden="true" />
                    <h3 className="font-serif text-[20px] font-bold text-cream-text">
                      {slot.label}
                    </h3>
                    <span className="text-[12px] text-muted-sand font-mono">
                      ({slotOrders.length} {slotOrders.length === 1 ? 'order' : 'orders'})
                    </span>
                  </div>
                  {slotMeta && badge && (
                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-[11px] font-semibold ${badge.pill}`}
                    >
                      <span className={`w-2 h-2 rounded-full ${badge.dot}`} aria-hidden="true" />
                      <span>{slotMeta.crowdLabel}</span>
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                  {slotOrders.map((order) => {
                    const isUpdating = updatingId === order.id;
                    return (
                      <article
                        key={order.id}
                        className={`rounded-2xl border p-4 flex flex-col justify-between gap-3.5 transition-colors ${
                          order.status === 'collected'
                            ? 'border-glass-border bg-obsidian/60 opacity-75'
                            : order.status === 'ready'
                              ? 'border-paid-green/60 bg-paid-bg/25'
                              : order.status === 'cooking'
                                ? 'border-amber-accent/60 bg-obsidian-card'
                                : 'border-glass-border bg-obsidian-card'
                        }`}
                      >
                        <div className="flex flex-col gap-2.5">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <div className="flex items-center gap-2">
                                <span className="font-mono text-[16px] font-bold text-gold-primary">
                                  #{order.id}
                                </span>
                                <span className="text-[11px] font-mono text-paid-green font-semibold">
                                  PAID ₹{order.total}
                                </span>
                              </div>
                              <div className="flex items-center gap-2 flex-wrap mt-0.5">
                                <p className="text-[14px] font-semibold text-cream-text">
                                  {order.studentName}
                                </p>
                                <span
                                  className={`px-1.5 py-0.5 rounded text-[10px] font-bold border ${
                                    order.memberType === 'professor'
                                      ? 'border-amber-accent/50 bg-amber-950/50 text-amber-200'
                                      : order.memberType === 'staff'
                                        ? 'border-paid-green/50 bg-paid-bg text-paid-green'
                                        : 'border-glass-border bg-obsidian text-muted-sand'
                                  }`}
                                >
                                  {getDesignationBadge(order.memberType)}
                                </span>
                              </div>
                              <p className="text-[11px] font-mono text-muted-sand">
                                {order.rollNo} · {order.department}
                              </p>
                            </div>

                            <span
                              className={`px-2.5 py-1 rounded-full border text-[11px] font-bold shrink-0 ${
                                order.status === 'collected'
                                  ? 'border-glass-border bg-obsidian-elevated text-muted-sand'
                                  : order.status === 'ready'
                                    ? 'border-paid-green bg-paid-bg text-paid-green'
                                    : order.status === 'cooking'
                                      ? 'border-amber-accent bg-amber-950/60 text-amber-200'
                                      : 'border-glass-border bg-obsidian-elevated text-gold-soft'
                              }`}
                            >
                              {order.status === 'collected'
                                ? '🛍️ Collected'
                                : order.status === 'ready'
                                  ? '✅ Ready'
                                  : order.status === 'cooking'
                                    ? '🔥 Cooking'
                                    : '🕒 Queued'}
                            </span>
                          </div>

                          {/* Instant vs Class Arrival Time Badge */}
                          <div
                            className={`rounded-lg border px-2.5 py-1.5 text-[11px] font-bold flex items-center justify-between gap-2 ${
                              order.orderMode === 'instant'
                                ? 'border-amber-accent/40 bg-amber-950/35 text-amber-200'
                                : 'border-paid-green/40 bg-paid-bg/50 text-paid-green'
                            }`}
                          >
                            <span className="inline-flex items-center gap-1.5">
                              {order.orderMode === 'instant' ? (
                                <>
                                  <Zap className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                                  <span>WAITING IN CANTEEN</span>
                                </>
                              ) : (
                                <>
                                  <GraduationCap className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                                  <span>ARRIVING FROM CLASS</span>
                                </>
                              )}
                            </span>
                            <span className="font-mono">{order.arrivalTime}</span>
                          </div>

                          <ul className="border-t border-glass-border pt-2.5 flex flex-col gap-1 text-[13px]">
                            {order.items.map(({ id, qty }) => (
                              <li key={id} className="flex justify-between gap-2">
                                <span className="text-cream-text font-medium">
                                  <span className="font-mono text-gold-soft font-bold">{qty}×</span>{' '}
                                  {itemName(id, MENU_BY_ID[id]?.name ?? id)}
                                </span>
                                <span className="font-mono text-[11px] text-muted-sand">
                                  {MENU_BY_ID[id]?.prepTimeMins ?? 2}m
                                </span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="pt-2 border-t border-glass-border flex items-center gap-2">
                          {order.status === 'queued' && (
                            <button
                              type="button"
                              disabled={isUpdating}
                              onClick={() => void handleStatusChange(order.id, 'cooking')}
                              className="flex-1 min-h-[42px] inline-flex items-center justify-center gap-1.5 rounded-xl bg-amber-accent text-obsidian text-[12px] font-bold hover:bg-amber-accent/90 transition-colors cursor-pointer disabled:opacity-50"
                            >
                              <Flame className="w-4 h-4" aria-hidden="true" />
                              <span>{t.startCookingBtn}</span>
                            </button>
                          )}

                          {(order.status === 'queued' || order.status === 'cooking') && (
                            <button
                              type="button"
                              disabled={isUpdating}
                              onClick={() => void handleStatusChange(order.id, 'ready')}
                              className="flex-1 min-h-[42px] inline-flex items-center justify-center gap-1.5 rounded-xl bg-paid-green text-obsidian text-[12px] font-bold hover:bg-paid-green/90 transition-colors cursor-pointer disabled:opacity-50"
                            >
                              <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                              <span>{t.markReadyBtn}</span>
                            </button>
                          )}

                          {order.status === 'ready' && (
                            <button
                              type="button"
                              disabled={isUpdating}
                              onClick={() => void handleStatusChange(order.id, 'collected')}
                              className="flex-1 min-h-[42px] inline-flex items-center justify-center gap-1.5 rounded-xl border border-paid-green bg-paid-bg text-paid-green text-[12px] font-bold hover:bg-paid-green hover:text-obsidian transition-colors cursor-pointer disabled:opacity-50"
                            >
                              <ShoppingBag className="w-4 h-4" aria-hidden="true" />
                              <span>{t.verifyHandOverBtn}</span>
                            </button>
                          )}

                          {order.status === 'collected' && (
                            <div className="flex-1 min-h-[40px] inline-flex items-center justify-center gap-1.5 rounded-xl border border-glass-border bg-obsidian text-muted-sand text-[12px] font-semibold">
                              <ShoppingBag className="w-4 h-4" aria-hidden="true" />
                              <span>{t.handedOverLabel}</span>
                            </div>
                          )}
                        </div>
                      </article>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      )}
    </main>
  );
}
