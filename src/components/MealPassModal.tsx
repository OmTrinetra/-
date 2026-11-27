import { useEffect, useMemo, useRef } from 'react';
import {
  BadgeCheck,
  CheckCircle2,
  Clock,
  Flame,
  GraduationCap,
  Printer,
  ShoppingBag,
  X,
  Zap,
} from 'lucide-react';
import { CanteenOrder, getDesignationBadge, MENU_BY_ID, OrderStatus } from '../data/menu';
import { useLanguage } from '../i18n/LanguageContext';

interface MealPassModalProps {
  order: CanteenOrder | null;
  onOrderUpdated?: (order: CanteenOrder) => void;
  onClose: () => void;
}

declare global {
  interface Window {
    QRCode?: new (
      element: HTMLElement,
      options: {
        text: string;
        width?: number;
        height?: number;
        colorDark?: string;
        colorLight?: string;
        correctLevel?: number;
      }
    ) => unknown;
  }
}

function generateFallbackQrCells(seedText: string): boolean[][] {
  const size = 25;
  const grid: boolean[][] = Array.from({ length: size }, () => Array(size).fill(false));

  const drawFinder = (r0: number, c0: number) => {
    for (let r = 0; r < 7; r++) {
      for (let c = 0; c < 7; c++) {
        const isBorder = r === 0 || r === 6 || c === 0 || c === 6;
        const isCenter = r >= 2 && r <= 4 && c >= 2 && c <= 4;
        grid[r0 + r][c0 + c] = isBorder || isCenter;
      }
    }
  };

  drawFinder(0, 0);
  drawFinder(0, size - 7);
  drawFinder(size - 7, 0);

  let hash = 2166136261;
  for (let i = 0; i < seedText.length; i++) {
    hash ^= seedText.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }

  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      const inTopLeft = r < 8 && c < 8;
      const inTopRight = r < 8 && c >= size - 8;
      const inBottomLeft = r >= size - 8 && c < 8;
      if (inTopLeft || inTopRight || inBottomLeft) continue;

      hash ^= (r * 31 + c * 17) & 0xff;
      hash = Math.imul(hash, 16777619);
      grid[r][c] = (hash >>> 24) % 2 === 0;
    }
  }

  return grid;
}

export function getStatusDisplay(status: OrderStatus): {
  label: string;
  classes: string;
  icon: 'queued' | 'cooking' | 'ready' | 'collected';
} {
  if (status === 'collected') {
    return {
      label: '🛍️ Collected at Canteen Counter',
      classes: 'border-glass-border bg-obsidian-elevated text-muted-sand',
      icon: 'collected',
    };
  }
  if (status === 'ready') {
    return {
      label: '✅ Ready for Instant Pickup',
      classes: 'border-paid-green bg-paid-bg text-paid-green shadow-sm',
      icon: 'ready',
    };
  }
  if (status === 'cooking') {
    return {
      label: '🔥 Cooking Now in Kitchen',
      classes: 'border-amber-accent/60 bg-amber-950/50 text-amber-200',
      icon: 'cooking',
    };
  }
  return {
    label: '🕒 Preparing in Kitchen',
    classes: 'border-gold-primary/50 bg-obsidian-elevated text-gold-soft',
    icon: 'queued',
  };
}

export function MealPassModal({ order, onOrderUpdated, onClose }: MealPassModalProps) {
  const { t } = useLanguage();
  const qrContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!order) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [order, onClose]);

  useEffect(() => {
    if (!order || !onOrderUpdated) return;
    const orderId = order.id;

    const interval = window.setInterval(async () => {
      try {
        const res = await fetch(`/api/orders/${encodeURIComponent(orderId)}`);
        if (!res.ok) return;
        const data = (await res.json()) as { order?: CanteenOrder };
        if (data.order && data.order.status !== order.status) {
          onOrderUpdated(data.order);
        }
      } catch {
        // Ignore transient polling errors
      }
    }, 2500);

    return () => window.clearInterval(interval);
  }, [order, onOrderUpdated]);

  const qrPayload = useMemo(() => {
    if (!order) return '';
    return JSON.stringify({
      orderId: `#${order.id}`,
      rollNo: order.rollNo,
      student: order.studentName,
      mode: order.orderMode,
      arrivalTime: order.arrivalTime,
      slot: order.slotLabel,
      status: 'PAID',
      total: order.total,
    });
  }, [order]);

  const hasCdnQr = Boolean(typeof window !== 'undefined' && window.QRCode);

  useEffect(() => {
    if (!order || !qrContainerRef.current || !window.QRCode) return;
    qrContainerRef.current.innerHTML = '';
    new window.QRCode(qrContainerRef.current, {
      text: qrPayload,
      width: 148,
      height: 148,
      colorDark: '#0E0C0A',
      colorLight: '#FAF6EE',
    });
  }, [order, qrPayload]);

  const fallbackCells = useMemo(
    () => generateFallbackQrCells(qrPayload || 'CB-8492'),
    [qrPayload]
  );

  if (!order) return null;

  const statusMeta = getStatusDisplay(order.status);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="meal-pass-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-2xl border border-gold-primary/50 bg-obsidian-card text-cream-text shadow-2xl overflow-hidden max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="bg-obsidian-elevated border-b border-glass-border px-5 py-4 flex items-start justify-between gap-3 shrink-0">
          <div>
            <div className="flex items-center gap-2">
              <span id="meal-pass-title" className="font-bengali text-[20px] font-bold text-gold-primary">
                আবর্তন
              </span>
              <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full border border-paid-green/40 bg-paid-bg text-paid-green">
                {t.officialBillTag}
              </span>
            </div>
            <p className="text-[12px] text-muted-sand mt-0.5">
              {order.orderMode === 'instant'
                ? 'Wait in canteen — show this bill when status is Ready'
                : 'Show this bill upon entering canteen for instant pickup'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close meal pass"
            className="w-9 h-9 rounded-full border border-glass-border text-muted-sand hover:text-cream-text flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </header>

        <div className="p-5 flex flex-col gap-4 overflow-y-auto">
          <div className="flex items-center justify-between pb-3 border-b border-dashed border-glass-border">
            <div>
              <span className="text-[11px] uppercase tracking-wider text-muted-sand block">
                Digital Bill &amp; Pass ID
              </span>
              <span className="font-mono text-[22px] font-bold text-cream-text tabular-nums">
                #{order.id}
              </span>
              <span className="block text-[11px] text-muted-sand font-mono mt-0.5">
                {order.createdAt}
              </span>
            </div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded border-2 border-paid-green bg-paid-bg text-paid-green -rotate-3">
              <BadgeCheck className="w-4 h-4" aria-hidden="true" />
              <span className="font-mono text-[14px] font-bold tracking-wider">PAID</span>
            </div>
          </div>

          {/* Order Mode & Arrival Banner */}
          <div className="rounded-xl border border-glass-border bg-obsidian-elevated px-3.5 py-2.5 flex items-center justify-between gap-2 text-[12px]">
            <span className="inline-flex items-center gap-1.5 font-semibold text-cream-text">
              {order.orderMode === 'instant' ? (
                <>
                  <Zap className="w-4 h-4 text-amber-accent shrink-0" aria-hidden="true" />
                  <span>Instant Canteen Order</span>
                </>
              ) : (
                <>
                  <GraduationCap className="w-4 h-4 text-paid-green shrink-0" aria-hidden="true" />
                  <span>
                    {getDesignationBadge(order.memberType)} Pre-Order
                  </span>
                </>
              )}
            </span>
            <span className="font-mono font-bold text-gold-soft">
              {order.orderMode === 'instant' ? 'Waiting in Canteen' : `Arrive: ${order.arrivalTime}`}
            </span>
          </div>

          {/* Live Kitchen Status Pill */}
          <div
            className={`rounded-xl border px-3.5 py-2.5 flex items-center justify-between gap-2 ${statusMeta.classes}`}
          >
            <div className="flex items-center gap-2 text-[13px] font-bold">
              {statusMeta.icon === 'collected' ? (
                <ShoppingBag className="w-4 h-4 shrink-0" aria-hidden="true" />
              ) : statusMeta.icon === 'ready' ? (
                <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
              ) : statusMeta.icon === 'cooking' ? (
                <Flame className="w-4 h-4 shrink-0" aria-hidden="true" />
              ) : (
                <Clock className="w-4 h-4 shrink-0" aria-hidden="true" />
              )}
              <span>{statusMeta.label}</span>
            </div>
            <span className="text-[10px] font-mono uppercase opacity-80">Live Sync</span>
          </div>

          {/* QR Code Box */}
          <div className="rounded-xl border border-glass-border bg-obsidian-elevated p-4 flex flex-col items-center gap-2">
            <div className="bg-cream-text p-2.5 rounded-xl shadow-inner">
              {hasCdnQr ? (
                <div ref={qrContainerRef} aria-label={`QR Code for #${order.id}`} />
              ) : (
                <svg
                  width="148"
                  height="148"
                  viewBox="0 0 29 29"
                  shapeRendering="crispEdges"
                  role="img"
                  aria-label={`QR Code for #${order.id}`}
                >
                  <rect width="29" height="29" fill="#FAF6EE" />
                  {fallbackCells.map((row, r) =>
                    row.map((filled, c) =>
                      filled ? (
                        <rect key={`${r}-${c}`} x={c + 2} y={r + 2} width="1" height="1" fill="#0E0C0A" />
                      ) : null
                    )
                  )}
                </svg>
              )}
            </div>
            <span className="font-mono text-[11px] text-gold-soft text-center">
              {order.slotLabel}
            </span>
          </div>

          {/* Student & Slot Metadata */}
          <div className="rounded-xl border border-glass-border bg-obsidian/70 px-3.5 py-2.5 flex flex-col gap-1.5 text-[12px]">
            <div className="flex items-center justify-between gap-2">
              <span className="text-muted-sand">Student</span>
              <span className="text-cream-text font-semibold text-right">
                {order.studentName}
                <span className="font-mono text-gold-soft font-normal">
                  {' '}
                  · {order.rollNo} ({order.department})
                </span>
              </span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-muted-sand">Arrival / Pickup</span>
              <span className="text-paid-green font-semibold text-right">{order.arrivalTime}</span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-muted-sand">Paid via</span>
              <span className="text-cream-text font-medium text-right truncate">
                {order.paymentMethodLabel}
              </span>
            </div>
          </div>

          {/* Items Breakdown */}
          <div className="flex flex-col gap-1.5 text-[13px] border-t border-glass-border pt-3">
            {order.items.map(({ id, qty }) => {
              const item = MENU_BY_ID[id];
              if (!item) return null;
              return (
                <div key={id} className="flex justify-between gap-3">
                  <span className="text-cream-text">
                    {item.name} × {qty}
                  </span>
                  <span className="font-semibold tabular-nums text-cream-text shrink-0">
                    ₹{item.price * qty}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="pt-2 border-t border-glass-border flex items-center justify-between">
            <span className="font-semibold text-cream-text">Total Paid</span>
            <span className="font-serif text-[22px] font-bold text-paid-green tabular-nums">
              ₹{order.total}
            </span>
          </div>
        </div>

        <footer className="px-5 py-3.5 bg-obsidian-elevated border-t border-glass-border flex items-center justify-between gap-3 shrink-0">
          <span className="text-[11px] text-muted-sand font-mono">Ref: {order.transactionRef}</span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-glass-border text-muted-sand hover:text-cream-text text-[12px] font-semibold transition-colors cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Print</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2 rounded-full bg-gold-primary text-obsidian text-[13px] font-bold hover:bg-gold-hover transition-colors cursor-pointer"
            >
              Done
            </button>
          </div>
        </footer>
      </div>
    </div>
  );
}
