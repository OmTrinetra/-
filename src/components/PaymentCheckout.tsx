import { FormEvent, useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  Clock,
  CreditCard,
  GraduationCap,
  Loader2,
  Lock,
  ShieldCheck,
  Smartphone,
  Wallet,
  Zap,
} from 'lucide-react';
import { BreakSlotId, MENU_BY_ID, OrderMode, SlotAvailability } from '../data/menu';
import { getCrowdBadgeStyles } from './OrderSidebar';
import { LanguageSwitcher, useLanguage } from '../i18n/LanguageContext';

export type PaymentMethod = 'upi' | 'wallet' | 'card';

export interface PaymentResult {
  method: PaymentMethod;
  methodLabel: string;
  transactionRef: string;
  orderMode: OrderMode;
  arrivalTime: string;
  slotId: BreakSlotId;
}

interface PaymentCheckoutProps {
  cart: Record<string, number>;
  totalItems: number;
  totalPrice: number;
  outOfStockIds: string[];
  onRemoveOutOfStock: () => void;
  draftId: string;
  walletBalance: number;
  onOpenWallet?: () => void;
  studentName: string;
  rollNo: string;
  department: string;
  orderMode: OrderMode;
  onChangeOrderMode: (mode: OrderMode) => void;
  arrivalTime: string;
  onChangeArrivalTime: (time: string) => void;
  slots: SlotAvailability[];
  selectedSlotId: BreakSlotId | null;
  onSelectSlot: (slotId: BreakSlotId) => void;
  onStudentNameChange: (value: string) => void;
  onRollNoChange: (value: string) => void;
  onDepartmentChange: (value: string) => void;
  onBackToMenu: () => void;
  onPaymentSuccess: (result: PaymentResult) => Promise<void> | void;
}

export function PaymentCheckout({
  cart,
  totalItems,
  totalPrice,
  outOfStockIds,
  onRemoveOutOfStock,
  draftId,
  walletBalance,
  onOpenWallet,
  studentName,
  rollNo,
  department,
  orderMode,
  onChangeOrderMode,
  arrivalTime,
  onChangeArrivalTime,
  slots,
  selectedSlotId,
  onSelectSlot,
  onStudentNameChange,
  onRollNoChange,
  onDepartmentChange,
  onBackToMenu,
  onPaymentSuccess,
}: PaymentCheckoutProps) {
  const { t, itemName } = useLanguage();
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('upi');
  const [upiId, setUpiId] = useState('student.gcetts@okicici');
  const [cardNumber, setCardNumber] = useState('4532 •••• •••• 8914');
  const [cardExpiry, setCardExpiry] = useState('08/29');
  const [cardCvv, setCardCvv] = useState('412');
  const [error, setError] = useState<string | null>(null);
  const [status, setStatus] = useState<'idle' | 'processing' | 'success'>('idle');

  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const entries = Object.entries(cart).filter(([, qty]) => qty > 0);
  const outOfStockSet = new Set(outOfStockIds);
  const outOfStockInCart = entries
    .map(([id]) => MENU_BY_ID[id])
    .filter((item): item is NonNullable<typeof item> => Boolean(item && outOfStockSet.has(item.id)));
  const hasOutOfStock = outOfStockInCart.length > 0;
  const insufficientWallet = paymentMethod === 'wallet' && walletBalance < totalPrice;

  function validateCommon(): boolean {
    if (entries.length === 0) return false;
    if (hasOutOfStock) {
      setError(
        `Out of stock: ${outOfStockInCart.map((i) => i.name).join(', ')}. Please remove unavailable items before paying.`
      );
      return false;
    }
    if (!studentName.trim()) {
      setError('Please enter your student name for counter pickup.');
      return false;
    }
    if (!rollNo.trim()) {
      setError('Please enter your College Roll Number.');
      return false;
    }
    if (orderMode === 'class_preorder') {
      if (!selectedSlotId) {
        setError('Please select a Pickup Break Slot.');
        return false;
      }
      if (!arrivalTime.trim()) {
        setError('Please enter your expected arrival time at the canteen.');
        return false;
      }
    }
    return true;
  }

  async function finalizeOrder(method: PaymentMethod, methodLabel: string) {
    const resolvedSlotId = orderMode === 'instant' ? 'express_15' : selectedSlotId ?? 'express_15';
    const resolvedArrival =
      orderMode === 'instant' ? 'Waiting in Canteen' : arrivalTime.trim() || '12:30 PM';
    const transactionRef = `TXN${Math.floor(10000000 + Math.random() * 89999999)}`;
    setStatus('success');
    try {
      await onPaymentSuccess({
        method,
        methodLabel,
        transactionRef,
        orderMode,
        arrivalTime: resolvedArrival,
        slotId: resolvedSlotId,
      });
    } catch (err) {
      setStatus('idle');
      setError(err instanceof Error ? err.message : 'Unable to confirm order on server.');
    }
  }

  function handlePaySubmit(e: FormEvent) {
    e.preventDefault();
    if (status !== 'idle' || !validateCommon()) return;

    if (paymentMethod === 'upi' && !upiId.trim().includes('@')) {
      setError('Please enter a valid UPI ID (e.g. name@okicici).');
      return;
    }
    if (paymentMethod === 'wallet' && walletBalance < totalPrice) {
      setError(`Insufficient Smart Card balance (₹${walletBalance}). Choose UPI or Card.`);
      return;
    }
    if (paymentMethod === 'card') {
      if (cardNumber.trim().length < 12 || !cardExpiry.trim() || cardCvv.trim().length < 3) {
        setError('Please enter valid card details.');
        return;
      }
    }

    setError(null);
    setStatus('processing');

    const methodLabel =
      paymentMethod === 'upi'
        ? `UPI (${upiId.trim()})`
        : paymentMethod === 'wallet'
          ? 'Campus Smart Card'
          : `Campus Card (•••• ${cardNumber.replace(/\D/g, '').slice(-4) || '8914'})`;

    const t1 = window.setTimeout(() => {
      void finalizeOrder(paymentMethod, methodLabel);
    }, 800);
    timersRef.current.push(t1);
  }

  function handleInstantSimulate() {
    if (status !== 'idle' || !validateCommon()) return;
    setError(null);
    setStatus('processing');

    const t1 = window.setTimeout(() => {
      void finalizeOrder('upi', 'Simulated GPay / Campus UPI');
    }, 450);
    timersRef.current.push(t1);
  }

  return (
    <div className="min-h-screen flex flex-col bg-obsidian text-cream-text">
      <header className="border-b border-glass-border bg-obsidian/95 backdrop-blur-md sticky top-0 z-30">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBackToMenu}
            disabled={status !== 'idle'}
            className="inline-flex items-center gap-2 text-[13px] font-semibold text-muted-sand hover:text-gold-primary transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-40"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>{t.backToMenu}</span>
          </button>

          <div className="flex items-center gap-2 shrink-0">
            <span className="font-bengali text-[18px] font-bold text-gold-primary leading-none">
              আবর্তন
            </span>
            <span className="hidden sm:inline text-[11px] text-muted-sand">
              • {t.checkoutBadge}
            </span>
          </div>

          <LanguageSwitcher compact={true} />
        </div>
      </header>

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8">
        <form onSubmit={handlePaySubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left: Student Details, Mode & Arrival Time, Payment */}
          <section className="lg:col-span-7 flex flex-col gap-5">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-widest text-gold-primary">
                {t.step2Label}
              </span>
              <h1 className="font-serif text-[26px] sm:text-[32px] leading-[1.18] font-bold text-cream-text mt-1">
                {orderMode === 'instant'
                  ? t.checkoutTitleInstant
                  : t.checkoutTitlePreorder}
              </h1>
            </div>

            {/* Order Mode & Arrival Time */}
            <div className="rounded-2xl border border-glass-border bg-obsidian-card/90 p-5 flex flex-col gap-4">
              <h2 className="font-serif text-[18px] font-bold text-cream-text">
                {t.secOrderMode}
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  disabled={status !== 'idle'}
                  onClick={() => {
                    onChangeOrderMode('instant');
                    setError(null);
                  }}
                  className={`rounded-xl border p-3.5 text-left transition-colors cursor-pointer flex items-start gap-2.5 ${
                    orderMode === 'instant'
                      ? 'border-amber-accent bg-amber-950/35 ring-1 ring-amber-accent/50'
                      : 'border-glass-border bg-obsidian hover:border-gold-primary/50'
                  }`}
                >
                  <Zap className="w-4 h-4 text-amber-accent shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-[13px] font-bold text-cream-text">
                      Instant (Wait in Canteen)
                    </p>
                    <p className="text-[11px] text-muted-sand mt-0.5">
                      In canteen now • Cooks start preparing right away
                    </p>
                  </div>
                </button>

                <button
                  type="button"
                  disabled={status !== 'idle'}
                  onClick={() => {
                    onChangeOrderMode('class_preorder');
                    setError(null);
                  }}
                  className={`rounded-xl border p-3.5 text-left transition-colors cursor-pointer flex items-start gap-2.5 ${
                    orderMode === 'class_preorder'
                      ? 'border-paid-green bg-paid-bg/50 ring-1 ring-paid-green/50'
                      : 'border-glass-border bg-obsidian hover:border-gold-primary/50'
                  }`}
                >
                  <GraduationCap
                    className="w-4 h-4 text-paid-green shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-[13px] font-bold text-cream-text">
                      Class Pre-Order (Set Arrival Time)
                    </p>
                    <p className="text-[11px] text-muted-sand mt-0.5">
                      Pay from class • Show bill on entry for instant pickup
                    </p>
                  </div>
                </button>
              </div>

              {orderMode === 'class_preorder' && (
                <div className="flex flex-col gap-3 pt-1">
                  <label className="flex flex-col gap-1.5">
                    <span className="text-[12px] font-semibold text-gold-soft">
                      Exact Arrival Time at Canteen *
                    </span>
                    <div className="flex flex-wrap items-center gap-2">
                      <input
                        type="text"
                        value={arrivalTime}
                        onChange={(e) => onChangeArrivalTime(e.target.value)}
                        disabled={status !== 'idle'}
                        placeholder="e.g. 12:35 PM"
                        className="flex-1 min-w-[140px] min-h-[44px] rounded-xl border border-glass-border bg-obsidian px-3.5 py-2 font-mono text-[13px] text-cream-text focus:border-paid-green focus:outline-none"
                      />
                      {['10:30 AM', '12:30 PM', '1:15 PM', '3:30 PM'].map((t) => (
                        <button
                          key={t}
                          type="button"
                          disabled={status !== 'idle'}
                          onClick={() => onChangeArrivalTime(t)}
                          className={`min-h-[38px] px-2.5 rounded-lg border font-mono text-[11px] font-semibold cursor-pointer ${
                            arrivalTime === t
                              ? 'border-paid-green bg-paid-bg text-paid-green'
                              : 'border-glass-border bg-obsidian text-muted-sand hover:text-cream-text'
                          }`}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                  </label>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {slots.map((slot) => {
                      const selected = selectedSlotId === slot.id;
                      const badge = getCrowdBadgeStyles(slot.crowdLevel);
                      return (
                        <button
                          key={slot.id}
                          type="button"
                          disabled={status !== 'idle'}
                          onClick={() => {
                            onSelectSlot(slot.id);
                            if (slot.id !== 'express_15') {
                              onChangeArrivalTime(slot.shortLabel);
                            }
                            setError(null);
                          }}
                          className={`text-left rounded-xl border p-3 transition-colors cursor-pointer flex flex-col gap-1.5 ${
                            selected
                              ? 'border-gold-primary bg-obsidian-elevated ring-1 ring-gold-primary/50'
                              : 'border-glass-border bg-obsidian/70 hover:border-gold-primary/50'
                          }`}
                        >
                          <span className="text-[12px] font-semibold text-cream-text">
                            {slot.label}
                          </span>
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[11px] text-muted-sand">
                              {slot.activeOrders} queued
                            </span>
                            <span
                              className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full border text-[10px] font-semibold ${badge.pill}`}
                            >
                              <span
                                className={`w-1.5 h-1.5 rounded-full ${badge.dot}`}
                                aria-hidden="true"
                              />
                              <span>{slot.crowdLabel}</span>
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Student / Faculty / Staff Pickup Details */}
            <div className="rounded-2xl border border-glass-border bg-obsidian-card/90 p-5 flex flex-col gap-4">
              <h2 className="font-serif text-[18px] font-bold text-cream-text">
                {t.secMemberDetails}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <label className="flex flex-col gap-1.5">
                  <span className="text-[12px] font-semibold text-muted-sand">Full Name</span>
                  <input
                    type="text"
                    value={studentName}
                    onChange={(e) => onStudentNameChange(e.target.value)}
                    disabled={status !== 'idle'}
                    placeholder="Full name"
                    className="min-h-[44px] rounded-xl border border-glass-border bg-obsidian px-3 py-2 text-[14px] text-cream-text focus:border-gold-primary focus:outline-none"
                  />
                </label>
                <label className="flex flex-col gap-1.5">
                  <span className="text-[12px] font-semibold text-muted-sand">
                    Roll No / Faculty / Staff ID
                  </span>
                  <input
                    type="text"
                    value={rollNo}
                    onChange={(e) => onRollNoChange(e.target.value)}
                    disabled={status !== 'idle'}
                    placeholder="GCETTS-CS24-109"
                    className="min-h-[44px] rounded-xl border border-glass-border bg-obsidian px-3 py-2 font-mono text-[13px] text-cream-text focus:border-gold-primary focus:outline-none"
                  />
                </label>
                <label className="flex flex-col gap-1.5">
                  <span className="text-[12px] font-semibold text-muted-sand">Department</span>
                  <input
                    type="text"
                    value={department}
                    onChange={(e) => onDepartmentChange(e.target.value)}
                    disabled={status !== 'idle'}
                    placeholder="CSE"
                    className="min-h-[44px] rounded-xl border border-glass-border bg-obsidian px-3 py-2 text-[13px] text-cream-text uppercase focus:border-gold-primary focus:outline-none"
                  />
                </label>
              </div>
            </div>

            {/* Mobile Payment Methods */}
            <div className="rounded-2xl border border-glass-border bg-obsidian-card/90 p-5 flex flex-col gap-4">
              <h2 className="font-serif text-[18px] font-bold text-cream-text">
                3. Select Payment Method
              </h2>

              <div className="flex flex-col gap-3">
                <label
                  className={`rounded-xl border p-4 flex items-start gap-3.5 cursor-pointer transition-colors ${
                    paymentMethod === 'upi'
                      ? 'border-gold-primary bg-obsidian-elevated'
                      : 'border-glass-border bg-obsidian hover:border-gold-primary/50'
                  }`}
                >
                  <input
                    type="radio"
                    name="paymethod"
                    value="upi"
                    checked={paymentMethod === 'upi'}
                    onChange={() => {
                      setPaymentMethod('upi');
                      setError(null);
                    }}
                    disabled={status !== 'idle'}
                    className="mt-1 accent-[#E2B455] w-4 h-4 shrink-0 cursor-pointer"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-semibold text-[15px] text-cream-text inline-flex items-center gap-2">
                        <Smartphone className="w-4 h-4 text-gold-primary shrink-0" aria-hidden="true" />
                        <span>GPay / PhonePe / Campus UPI</span>
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-paid-bg border border-paid-green/40 text-paid-green text-[11px] font-semibold">
                        Zero Fee
                      </span>
                    </div>
                    {paymentMethod === 'upi' && (
                      <div className="mt-3">
                        <input
                          type="text"
                          value={upiId}
                          onChange={(e) => setUpiId(e.target.value)}
                          disabled={status !== 'idle'}
                          aria-label="UPI ID"
                          placeholder="yourname@okicici"
                          className="w-full min-h-[42px] rounded-lg border border-glass-border bg-obsidian px-3 py-2 text-[13px] text-cream-text focus:border-gold-primary focus:outline-none"
                        />
                      </div>
                    )}
                  </div>
                </label>

                <label
                  className={`rounded-xl border p-4 flex items-start gap-3.5 cursor-pointer transition-colors ${
                    paymentMethod === 'wallet'
                      ? 'border-gold-primary bg-obsidian-elevated'
                      : 'border-glass-border bg-obsidian hover:border-gold-primary/50'
                  }`}
                >
                  <input
                    type="radio"
                    name="paymethod"
                    value="wallet"
                    checked={paymentMethod === 'wallet'}
                    onChange={() => {
                      setPaymentMethod('wallet');
                      setError(null);
                    }}
                    disabled={status !== 'idle'}
                    className="mt-1 accent-[#E2B455] w-4 h-4 shrink-0 cursor-pointer"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-semibold text-[15px] text-cream-text inline-flex items-center gap-2">
                        <Wallet className="w-4 h-4 text-gold-primary shrink-0" aria-hidden="true" />
                        <span>{t.walletCheckoutName}</span>
                      </span>
                      <div className="flex items-center gap-2">
                        <span
                          className={`font-mono text-[12px] tabular-nums ${
                            walletBalance < totalPrice ? 'text-amber-accent' : 'text-gold-soft'
                          }`}
                        >
                          ₹{walletBalance}
                        </span>
                        {onOpenWallet && (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.preventDefault();
                              onOpenWallet();
                            }}
                            className="px-2.5 py-1 rounded-full border border-gold-primary/50 bg-gold-primary/10 text-gold-soft text-[11px] font-bold hover:bg-gold-primary hover:text-obsidian transition-colors cursor-pointer"
                          >
                            {t.walletTopupShortBtn}
                          </button>
                        )}
                      </div>
                    </div>
                    {insufficientWallet && (
                      <p className="text-[12px] text-amber-accent mt-2 font-medium">
                        Balance is below ₹{totalPrice}. Top up your wallet or use UPI / Card.
                      </p>
                    )}
                  </div>
                </label>

                <label
                  className={`rounded-xl border p-4 flex items-start gap-3.5 cursor-pointer transition-colors ${
                    paymentMethod === 'card'
                      ? 'border-gold-primary bg-obsidian-elevated'
                      : 'border-glass-border bg-obsidian hover:border-gold-primary/50'
                  }`}
                >
                  <input
                    type="radio"
                    name="paymethod"
                    value="card"
                    checked={paymentMethod === 'card'}
                    onChange={() => {
                      setPaymentMethod('card');
                      setError(null);
                    }}
                    disabled={status !== 'idle'}
                    className="mt-1 accent-[#E2B455] w-4 h-4 shrink-0 cursor-pointer"
                  />
                  <div className="flex-1 min-w-0">
                    <span className="font-semibold text-[15px] text-cream-text inline-flex items-center gap-2">
                      <CreditCard className="w-4 h-4 text-gold-primary shrink-0" aria-hidden="true" />
                      <span>Debit / Credit Card</span>
                    </span>
                    {paymentMethod === 'card' && (
                      <div className="mt-3 grid grid-cols-1 sm:grid-cols-12 gap-2.5">
                        <input
                          type="text"
                          value={cardNumber}
                          onChange={(e) => setCardNumber(e.target.value)}
                          disabled={status !== 'idle'}
                          aria-label="Card number"
                          className="sm:col-span-6 rounded-lg border border-glass-border bg-obsidian px-3 py-2 font-mono text-[13px] text-cream-text"
                        />
                        <input
                          type="text"
                          value={cardExpiry}
                          onChange={(e) => setCardExpiry(e.target.value)}
                          disabled={status !== 'idle'}
                          aria-label="Expiry date"
                          className="sm:col-span-3 rounded-lg border border-glass-border bg-obsidian px-3 py-2 font-mono text-[13px] text-cream-text"
                        />
                        <input
                          type="password"
                          value={cardCvv}
                          onChange={(e) => setCardCvv(e.target.value)}
                          disabled={status !== 'idle'}
                          aria-label="CVV"
                          maxLength={4}
                          className="sm:col-span-3 rounded-lg border border-glass-border bg-obsidian px-3 py-2 font-mono text-[13px] text-cream-text"
                        />
                      </div>
                    )}
                  </div>
                </label>
              </div>

              {error && (
                <p role="alert" className="text-[13px] text-amber-accent font-medium pt-1">
                  {error}
                </p>
              )}
            </div>
          </section>

          {/* Right: Summary & One-Tap Payment */}
          <aside className="lg:col-span-5 lg:sticky lg:top-24">
            <div className="rounded-2xl border border-gold-primary/40 bg-obsidian-elevated/95 p-6 flex flex-col gap-4 shadow-xl lg:max-h-[calc(100vh-7rem)] lg:overflow-y-auto lg:overscroll-contain">
              <header className="border-b border-glass-border pb-3 flex items-center justify-between gap-2">
                <div>
                  <h2 className="font-serif text-[20px] font-bold text-cream-text">
                    {t.orderSummary}
                  </h2>
                  <p className="text-[12px] text-muted-sand">
                    {totalItems} {totalItems === 1 ? 'item' : 'items'} •{' '}
                    {orderMode === 'instant'
                      ? 'Instant Counter Prep'
                      : `Arrive at ${arrivalTime || 'Selected Slot'}`}
                  </p>
                </div>
                <span className="font-mono text-[12px] text-gold-soft tabular-nums shrink-0">
                  #{draftId}
                </span>
              </header>

              <div className="rounded-xl border border-glass-border bg-obsidian/70 px-3 py-2 text-[12px] flex items-center justify-between gap-2">
                <span className="text-muted-sand inline-flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-gold-primary" aria-hidden="true" />
                  <span>Timing</span>
                </span>
                <span className="font-semibold text-gold-soft">
                  {orderMode === 'instant'
                    ? '⚡ Wait in Canteen (Preparing Now)'
                    : `🎓 Arriving at ${arrivalTime || '—'}`}
                </span>
              </div>

              <div className="flex flex-col gap-2 text-[14px] max-h-48 overflow-y-auto pr-0.5">
                {entries.map(([id, qty]) => {
                  const item = MENU_BY_ID[id];
                  if (!item) return null;
                  const isOos = outOfStockSet.has(id);
                  return (
                    <div key={id} className="flex justify-between gap-3 items-start">
                      <span className={isOos ? 'text-rose-300 line-through' : 'text-cream-text'}>
                        {itemName(item.id, item.name)} × {qty}
                        {isOos && (
                          <span className="ml-1.5 inline-block text-[10px] font-bold uppercase tracking-wide text-rose-400 no-underline">
                            ({t.outOfStockText})
                          </span>
                        )}
                      </span>
                      <span
                        className={`font-semibold tabular-nums shrink-0 ${
                          isOos ? 'text-rose-300 line-through' : 'text-gold-primary'
                        }`}
                      >
                        ₹{item.price * qty}
                      </span>
                    </div>
                  );
                })}
              </div>

              {hasOutOfStock && (
                <div className="rounded-xl border border-rose-500/40 bg-rose-500/10 p-3 flex flex-col gap-2">
                  <div className="flex items-start gap-2 text-[12px] text-rose-300">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="font-semibold">
                        Out of Stock: {outOfStockInCart.map((i) => i.name).join(', ')}
                      </p>
                      <p className="text-[11px] text-rose-200/80">
                        Please remove out-of-stock items to complete your order.
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={onRemoveOutOfStock}
                    className="self-start text-[11px] font-bold px-3 py-1.5 rounded-full bg-rose-500/20 border border-rose-400/50 text-rose-200 hover:bg-rose-500/30 transition-colors cursor-pointer"
                  >
                    Remove Out-of-Stock Items
                  </button>
                </div>
              )}

              <div className="border-t border-glass-border pt-3 flex flex-col gap-2 text-[14px]">
                <div className="flex justify-between items-center">
                  <span className="font-semibold text-cream-text">{t.amountPayable}</span>
                  <span className="font-serif text-[26px] font-bold text-gold-primary tabular-nums">
                    ₹{totalPrice}
                  </span>
                </div>
              </div>

              {status === 'success' ? (
                <div className="rounded-xl border border-paid-green/50 bg-paid-bg px-4 py-3.5 flex items-center justify-center gap-2.5 text-paid-green">
                  <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span className="text-[14px] font-semibold">
                    {t.paymentVerified}
                  </span>
                </div>
              ) : (
                <div className="flex flex-col gap-2.5">
                  <button
                    type="button"
                    onClick={handleInstantSimulate}
                    disabled={status !== 'idle' || entries.length === 0 || hasOutOfStock}
                    className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 py-3 px-5 rounded-full bg-paid-green text-obsidian font-bold text-[14px] hover:bg-paid-green/90 transition-colors cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed"
                  >
                    {status === 'processing' ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                        <span>{t.paymentVerified}</span>
                      </>
                    ) : (
                      <>
                        <Zap className="w-4 h-4" aria-hidden="true" />
                        <span>
                          {t.simulatePayBtn} (₹{totalPrice})
                        </span>
                      </>
                    )}
                  </button>

                  <button
                    type="submit"
                    disabled={
                      status !== 'idle' || entries.length === 0 || insufficientWallet || hasOutOfStock
                    }
                    className="w-full min-h-[46px] inline-flex items-center justify-center gap-2 py-3 px-5 rounded-full border border-gold-primary text-gold-primary font-bold text-[14px] hover:bg-gold-primary hover:text-obsidian transition-colors cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed"
                  >
                    <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                    <span>
                      {t.payViaMethodBtn} (₹{totalPrice})
                    </span>
                  </button>
                </div>
              )}

              <p className="text-[11px] text-center text-muted-sand">
                {orderMode === 'instant'
                  ? 'Show your Digital Bill at the counter when your status turns Ready.'
                  : 'Food will be prepared for your arrival time—show your Digital Bill upon entering the canteen.'}
              </p>
            </div>
          </aside>
        </form>
      </main>
    </div>
  );
}
