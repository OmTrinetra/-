import { AlertCircle, Clock, GraduationCap, Minus, Plus, QrCode, Zap } from 'lucide-react';
import {
  BreakSlotId,
  CrowdLevel,
  MENU_BY_ID,
  OrderMode,
  SlotAvailability,
} from '../data/menu';
import { useLanguage } from '../i18n/LanguageContext';

interface OrderSidebarProps {
  cart: Record<string, number>;
  totalItems: number;
  totalPrice: number;
  outOfStockIds: string[];
  onRemoveOutOfStock: () => void;
  orderMode: OrderMode;
  onChangeOrderMode: (mode: OrderMode) => void;
  arrivalTime: string;
  onChangeArrivalTime: (time: string) => void;
  slots: SlotAvailability[];
  selectedSlotId: BreakSlotId | null;
  onSelectSlot: (slotId: BreakSlotId) => void;
  onIncrement: (id: string) => void;
  onDecrement: (id: string) => void;
  onClear: () => void;
  onPayAndGetBill: () => void;
}

export function getCrowdBadgeStyles(level: CrowdLevel): {
  dot: string;
  pill: string;
} {
  if (level === 'high') {
    return {
      dot: 'bg-red-500',
      pill: 'border-red-500/40 bg-red-950/50 text-red-300',
    };
  }
  if (level === 'medium') {
    return {
      dot: 'bg-amber-400',
      pill: 'border-amber-400/40 bg-amber-950/40 text-amber-200',
    };
  }
  return {
    dot: 'bg-paid-green',
    pill: 'border-paid-green/40 bg-paid-bg/80 text-paid-green',
  };
}

export function OrderSidebar({
  cart,
  totalItems,
  totalPrice,
  outOfStockIds,
  onRemoveOutOfStock,
  orderMode,
  onChangeOrderMode,
  arrivalTime,
  onChangeArrivalTime,
  slots,
  selectedSlotId,
  onSelectSlot,
  onIncrement,
  onDecrement,
  onClear,
  onPayAndGetBill,
}: OrderSidebarProps) {
  const { t, itemName } = useLanguage();
  const entries = Object.entries(cart).filter(([, qty]) => qty > 0);
  const outOfStockInCart = entries
    .filter(([id]) => outOfStockIds.includes(id))
    .map(([id]) => MENU_BY_ID[id]?.name ?? id);
  const estimatedPrepMins = entries.reduce((max, [id]) => {
    const mins = MENU_BY_ID[id]?.prepTimeMins ?? 2;
    return Math.max(max, mins);
  }, 0);

  const canProceed =
    entries.length > 0 &&
    outOfStockInCart.length === 0 &&
    (orderMode === 'instant' || (selectedSlotId !== null && arrivalTime.trim().length > 0));

  return (
    <aside id="order-sidebar" className="lg:col-span-4 lg:sticky lg:top-24 scroll-mt-24">
      <div className="rounded-2xl border border-glass-border bg-obsidian-elevated/95 backdrop-blur-md p-5 flex flex-col gap-4 shadow-xl lg:max-h-[calc(100vh-7rem)] lg:overflow-hidden">
        <header className="flex items-center justify-between border-b border-glass-border pb-3 shrink-0">
          <div>
            <h2 className="font-serif text-[20px] font-bold text-cream-text">{t.yourOrder}</h2>
            <p className="text-[12px] text-muted-sand">
              {totalItems} {totalItems === 1 ? 'item' : 'items'}
              {estimatedPrepMins > 0 ? ` • ~${estimatedPrepMins} min` : ''}
            </p>
          </div>
          <button
            type="button"
            onClick={onClear}
            disabled={entries.length === 0}
            className="text-[12px] font-semibold text-muted-sand hover:text-gold-primary transition-colors disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
          >
            {t.clearBtn}
          </button>
        </header>

        <div className="flex flex-col gap-4 lg:flex-1 lg:min-h-0 lg:overflow-y-auto lg:overscroll-contain lg:pr-1">

        {/* Order Mode Toggle */}
        <div className="flex flex-col gap-2">
          <span className="text-[12px] font-semibold text-gold-soft">{t.howOrdering}</span>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => onChangeOrderMode('instant')}
              className={`rounded-xl border p-2.5 text-left transition-colors cursor-pointer flex flex-col gap-1 ${
                orderMode === 'instant'
                  ? 'border-amber-accent bg-amber-950/35 ring-1 ring-amber-accent/50'
                  : 'border-glass-border bg-obsidian/60 hover:border-gold-primary/50'
              }`}
            >
              <span className="inline-flex items-center gap-1.5 text-[12px] font-bold text-cream-text">
                <Zap className="w-3.5 h-3.5 text-amber-accent shrink-0" aria-hidden="true" />
                <span>{t.instantOrder}</span>
              </span>
              <span className="text-[11px] leading-[1.3] text-muted-sand">
                {t.instantOrderSub}
              </span>
            </button>

            <button
              type="button"
              onClick={() => onChangeOrderMode('class_preorder')}
              className={`rounded-xl border p-2.5 text-left transition-colors cursor-pointer flex flex-col gap-1 ${
                orderMode === 'class_preorder'
                  ? 'border-paid-green bg-paid-bg/50 ring-1 ring-paid-green/50'
                  : 'border-glass-border bg-obsidian/60 hover:border-gold-primary/50'
              }`}
            >
              <span className="inline-flex items-center gap-1.5 text-[12px] font-bold text-cream-text">
                <GraduationCap className="w-3.5 h-3.5 text-paid-green shrink-0" aria-hidden="true" />
                <span>{t.fromClass}</span>
              </span>
              <span className="text-[11px] leading-[1.3] text-muted-sand">
                {t.fromClassSub}
              </span>
            </button>
          </div>
        </div>

        {orderMode === 'instant' ? (
          <div className="rounded-xl border border-amber-accent/35 bg-amber-950/20 px-3.5 py-2.5 text-[12px] text-amber-100">
            <p className="font-semibold flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-amber-accent shrink-0" aria-hidden="true" />
              <span>{t.instantCounterMode}</span>
            </p>
            <p className="text-[11px] text-muted-sand mt-0.5">{t.instantCounterDesc}</p>
          </div>
        ) : (
          <div className="flex flex-col gap-2.5">
            <label className="flex flex-col gap-1">
              <span className="text-[12px] font-semibold text-gold-soft">
                {t.arrivalTimeLabel}
              </span>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={arrivalTime}
                  onChange={(e) => onChangeArrivalTime(e.target.value)}
                  placeholder="e.g. 12:35 PM"
                  className="flex-1 min-h-[40px] rounded-xl border border-glass-border bg-obsidian px-3 py-1.5 font-mono text-[13px] text-cream-text focus:border-paid-green focus:outline-none"
                />
                <div className="flex gap-1">
                  {['10:30 AM', '12:30 PM', '1:15 PM'].map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => onChangeArrivalTime(preset)}
                      className={`px-2 py-1.5 rounded-lg border text-[10px] font-mono font-semibold cursor-pointer ${
                        arrivalTime === preset
                          ? 'border-paid-green bg-paid-bg text-paid-green'
                          : 'border-glass-border bg-obsidian text-muted-sand hover:text-cream-text'
                      }`}
                    >
                      {preset.replace(' AM', 'a').replace(' PM', 'p')}
                    </button>
                  ))}
                </div>
              </div>
            </label>

            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-gold-soft">
                <Clock className="w-3.5 h-3.5 text-gold-primary" aria-hidden="true" />
                <span>{t.breakSlotStatus}</span>
              </span>
              {!selectedSlotId && (
                <span className="text-[11px] font-semibold text-amber-accent">{t.requiredLabel}</span>
              )}
            </div>

            <div className="flex flex-col gap-1.5">
              {slots.map((slot) => {
                const selected = selectedSlotId === slot.id;
                const badge = getCrowdBadgeStyles(slot.crowdLevel);
                return (
                  <button
                    key={slot.id}
                    type="button"
                    onClick={() => {
                      onSelectSlot(slot.id);
                      if (slot.id !== 'express_15') {
                        onChangeArrivalTime(slot.shortLabel);
                      } else {
                        onChangeArrivalTime('In 15 Mins');
                      }
                    }}
                    className={`w-full text-left rounded-xl border px-3 py-2 transition-colors cursor-pointer flex items-center justify-between gap-2 ${
                      selected
                        ? 'border-gold-primary bg-obsidian/90 ring-1 ring-gold-primary/50'
                        : 'border-glass-border bg-obsidian/50 hover:border-gold-primary/50'
                    }`}
                  >
                    <div className="min-w-0">
                      <p className="text-[12px] font-semibold text-cream-text truncate">
                        {slot.label}
                      </p>
                      <p className="text-[11px] text-muted-sand">
                        {slot.activeOrders} {slot.activeOrders === 1 ? 'order' : 'orders'} booked
                      </p>
                    </div>
                    <span
                      className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full border text-[10px] font-semibold shrink-0 ${badge.pill}`}
                    >
                      <span className={`w-1.5 h-1.5 rounded-full ${badge.dot}`} aria-hidden="true" />
                      <span>{slot.crowdLabel}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Cart Items */}
        <div className="flex flex-col gap-2 border-t border-glass-border pt-3">
          {outOfStockInCart.length > 0 && (
            <div className="rounded-xl border border-red-500/50 bg-red-950/40 p-3 flex flex-col gap-2 text-[12px]">
              <p className="font-semibold text-red-200 flex items-start gap-1.5">
                <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  Out of Stock: {outOfStockInCart.join(', ')}. Remove unavailable items to continue.
                </span>
              </p>
              <button
                type="button"
                onClick={onRemoveOutOfStock}
                className="self-start px-3 py-1 rounded-full bg-red-500/20 border border-red-400/50 text-red-200 text-[11px] font-bold hover:bg-red-500 hover:text-obsidian transition-colors cursor-pointer"
              >
                {t.removeOosBtn}
              </button>
            </div>
          )}

          {entries.length === 0 ? (
            <p className="text-[12px] text-muted-sand py-4 text-center">{t.emptyCartHint}</p>
          ) : (
            entries.map(([id, qty]) => {
              const item = MENU_BY_ID[id];
              if (!item) return null;
              const sub = item.price * qty;
              const isOut = outOfStockIds.includes(id);

              return (
                <div
                  key={id}
                  className={`flex items-center justify-between gap-2 py-1.5 border-b border-glass-border last:border-b-0 ${
                    isOut ? 'opacity-75' : ''
                  }`}
                >
                  <div className="min-w-0">
                    <p className="text-[13px] font-semibold text-cream-text truncate">
                      {itemName(item.id, item.name)}
                    </p>
                    <p className="text-[11px] text-muted-sand tabular-nums">
                      {isOut ? (
                        <span className="text-red-300 font-semibold">{t.outOfStockText}</span>
                      ) : (
                        <>₹{item.price} • {item.prepTimeMins}m</>
                      )}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <div className="inline-flex items-center rounded-full border border-glass-border bg-obsidian">
                      <button
                        type="button"
                        onClick={() => onDecrement(id)}
                        aria-label={`Decrease ${item.name} quantity`}
                        className="px-2.5 py-1.5 text-cream-text hover:text-gold-primary transition-colors cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                      <span className="px-1.5 font-mono text-[12px] tabular-nums">{qty}</span>
                      <button
                        type="button"
                        disabled={isOut}
                        onClick={() => onIncrement(id)}
                        aria-label={`Increase ${item.name} quantity`}
                        className="px-2.5 py-1.5 text-cream-text hover:text-gold-primary transition-colors cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed"
                      >
                        <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                    <span className="font-semibold text-gold-primary tabular-nums w-11 text-right text-[13px]">
                      ₹{sub}
                    </span>
                  </div>
                </div>
              );
            })
          )}
        </div>

        </div>

        <div className="border-t border-glass-border pt-3 flex flex-col gap-3 shrink-0">
          <div className="flex flex-col gap-2 text-[14px]">
            <div className="flex items-center justify-between text-muted-sand">
              <span>Subtotal</span>
              <span className="tabular-nums text-cream-text">₹{totalPrice}</span>
            </div>
            <div className="flex items-center justify-between pt-2 border-t border-glass-border">
              <span className="font-semibold text-cream-text">{t.totalPayable}</span>
              <span className="font-serif text-[22px] font-bold text-gold-primary tabular-nums">
                ₹{totalPrice}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={onPayAndGetBill}
            disabled={!canProceed}
            className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 py-3 px-5 rounded-full bg-gold-primary text-obsidian text-[14px] font-bold hover:bg-gold-hover transition-colors disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-primary"
          >
            <QrCode className="w-4 h-4" aria-hidden="true" />
            <span>
              {entries.length === 0
                ? t.emptyCartHint.split('.')[0]
                : outOfStockInCart.length > 0
                  ? t.removeOosBtn
                  : orderMode === 'instant'
                    ? `${t.btnOrderInstant} • ₹${totalPrice}`
                    : `${t.btnPayAndArrive} • ₹${totalPrice}`}
            </span>
          </button>
        </div>
      </div>
    </aside>
  );
}
