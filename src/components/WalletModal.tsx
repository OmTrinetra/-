import { FormEvent, useEffect, useState } from 'react';
import {
  ArrowDownLeft,
  ArrowUpRight,
  CheckCircle2,
  CreditCard,
  History,
  Loader2,
  Plus,
  Smartphone,
  Store,
  Wallet,
  X,
} from 'lucide-react';
import { WalletAccount } from '../data/menu';
import { useLanguage } from '../i18n/LanguageContext';

interface WalletModalProps {
  isOpen: boolean;
  wallet: WalletAccount;
  memberName: string;
  onWalletUpdated: (wallet: WalletAccount) => void;
  onClose: () => void;
}

const QUICK_AMOUNTS = [50, 100, 200, 500];

const RECHARGE_SOURCES = [
  { id: 'UPI (GPay / PhonePe)', label: 'UPI (GPay / PhonePe)', icon: Smartphone },
  { id: 'Debit / Campus Card', label: 'Debit Card', icon: CreditCard },
  { id: 'Canteen Cash Counter', label: 'Cash Counter', icon: Store },
] as const;

export function WalletModal({
  isOpen,
  wallet,
  memberName,
  onWalletUpdated,
  onClose,
}: WalletModalProps) {
  const { t } = useLanguage();
  const [amountInput, setAmountInput] = useState('100');
  const [sourceLabel, setSourceLabel] = useState<string>(RECHARGE_SOURCES[0].id);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successNotice, setSuccessNotice] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    setError(null);
    setSuccessNotice(null);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  async function handleTopUp(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setSuccessNotice(null);

    const amount = Math.round(Number(amountInput));
    if (!Number.isFinite(amount) || amount < 10 || amount > 5000) {
      setError('Please enter an amount between ₹10 and ₹5,000.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch(`/api/wallet/${encodeURIComponent(wallet.rollNo)}/topup`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ amount, methodLabel: sourceLabel }),
      });
      const data = (await res.json()) as { wallet?: WalletAccount; error?: string };
      if (!res.ok || !data.wallet) {
        throw new Error(data.error || 'Could not add money to wallet.');
      }
      onWalletUpdated(data.wallet);
      setSuccessNotice(`${t.walletSuccessMsg} (+₹${amount})`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to top up wallet.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="wallet-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg max-h-[92vh] overflow-y-auto rounded-2xl border border-gold-primary/50 bg-obsidian-elevated p-5 sm:p-6 shadow-2xl flex flex-col gap-5"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            <div className="w-11 h-11 rounded-2xl border border-gold-primary/50 bg-gold-primary/15 flex items-center justify-center text-gold-primary shrink-0">
              <Wallet className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-gold-primary">
                {t.walletModalTag}
              </span>
              <h2
                id="wallet-modal-title"
                className="font-serif text-[22px] font-bold text-cream-text leading-tight mt-0.5"
              >
                {t.walletTitle}
              </h2>
              <p className="text-[12px] text-muted-sand mt-0.5">{t.walletSub}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close wallet modal"
            className="w-9 h-9 rounded-full border border-glass-border text-muted-sand hover:text-cream-text flex items-center justify-center cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Golden Wallet Balance Card */}
        <div className="rounded-2xl border border-gold-primary/50 bg-gradient-to-br from-obsidian-card via-obsidian to-obsidian-elevated p-5 flex items-center justify-between gap-4 shadow-lg">
          <div className="min-w-0">
            <p className="text-[11px] uppercase tracking-wider text-gold-soft font-semibold">
              {t.walletAvailableBal}
            </p>
            <p className="font-serif text-[36px] leading-none font-bold text-gold-primary tabular-nums mt-1.5">
              ₹{wallet.balance}
            </p>
            <p className="text-[11.5px] text-muted-sand font-mono mt-2 truncate">
              {memberName} · {wallet.rollNo}
            </p>
          </div>
          <div className="px-3 py-1.5 rounded-full border border-paid-green/50 bg-paid-bg text-paid-green text-[11px] font-bold shrink-0">
            ACTIVE
          </div>
        </div>

        {/* Add Money Form */}
        <form
          onSubmit={handleTopUp}
          className="rounded-2xl border border-glass-border bg-obsidian/70 p-4 flex flex-col gap-3.5"
        >
          <span className="text-[13px] font-bold text-cream-text">
            {t.walletAddMoneyHeading}
          </span>

          <div className="grid grid-cols-4 gap-2">
            {QUICK_AMOUNTS.map((amt) => {
              const selected = Number(amountInput) === amt;
              return (
                <button
                  key={amt}
                  type="button"
                  onClick={() => setAmountInput(String(amt))}
                  className={`min-h-[38px] rounded-xl border font-mono text-[13px] font-bold transition-colors cursor-pointer ${
                    selected
                      ? 'border-gold-primary bg-gold-primary text-obsidian'
                      : 'border-glass-border bg-obsidian-elevated text-gold-soft hover:border-gold-primary/60'
                  }`}
                >
                  +₹{amt}
                </button>
              );
            })}
          </div>

          <div className="relative flex items-center">
            <span className="absolute left-3.5 text-gold-primary font-bold" aria-hidden="true">
              ₹
            </span>
            <input
              type="number"
              min={10}
              max={5000}
              value={amountInput}
              onChange={(e) => setAmountInput(e.target.value)}
              placeholder={t.walletAmountPlaceholder}
              className="w-full min-h-[44px] rounded-xl border border-glass-border bg-obsidian pl-8 pr-3 py-2 text-[14px] font-mono text-cream-text focus:border-gold-primary focus:outline-none"
            />
          </div>

          <div>
            <span className="text-[11.5px] font-semibold text-muted-sand block mb-1.5">
              {t.walletRechargeSource}
            </span>
            <div className="grid grid-cols-3 gap-1.5">
              {RECHARGE_SOURCES.map((src) => {
                const Icon = src.icon;
                const active = sourceLabel === src.id;
                return (
                  <button
                    key={src.id}
                    type="button"
                    onClick={() => setSourceLabel(src.id)}
                    className={`min-h-[38px] px-2 py-1.5 rounded-xl border text-[11px] font-semibold inline-flex items-center justify-center gap-1 transition-colors cursor-pointer ${
                      active
                        ? 'border-paid-green bg-paid-bg text-paid-green'
                        : 'border-glass-border bg-obsidian text-muted-sand hover:text-cream-text'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span className="truncate">{src.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {error && <p className="text-[12px] text-rose-300 font-medium">{error}</p>}
          {successNotice && (
            <div className="inline-flex items-center gap-1.5 text-[12px] text-paid-green font-semibold">
              <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{successNotice}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full min-h-[44px] rounded-full bg-gold-primary text-obsidian text-[13.5px] font-bold hover:bg-gold-hover transition-colors inline-flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
          >
            {submitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                <span>{t.walletAddingBtn}</span>
              </>
            ) : (
              <>
                <Plus className="w-4 h-4" aria-hidden="true" />
                <span>
                  {t.walletAddMoneyBtn} (+₹{Math.max(0, Number(amountInput) || 0)})
                </span>
              </>
            )}
          </button>
        </form>

        {/* Recent Wallet Activity */}
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2">
            <History className="w-4 h-4 text-gold-primary" aria-hidden="true" />
            <h3 className="text-[13.5px] font-bold text-cream-text">{t.walletRecentTx}</h3>
          </div>

          {wallet.transactions.length === 0 ? (
            <p className="text-[12px] text-muted-sand py-2">{t.walletNoTx}</p>
          ) : (
            <div className="flex flex-col gap-1.5 max-h-52 overflow-y-auto pr-1">
              {wallet.transactions.map((tx) => {
                const isCredit = tx.type === 'credit';
                return (
                  <div
                    key={tx.id}
                    className="rounded-xl border border-glass-border bg-obsidian/80 px-3 py-2 flex items-center justify-between gap-2"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span
                        className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 ${
                          isCredit
                            ? 'bg-paid-bg border border-paid-green/40 text-paid-green'
                            : 'bg-amber-950/50 border border-amber-accent/40 text-amber-300'
                        }`}
                      >
                        {isCredit ? (
                          <ArrowDownLeft className="w-3.5 h-3.5" aria-hidden="true" />
                        ) : (
                          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                        )}
                      </span>
                      <div className="min-w-0">
                        <p className="text-[12.5px] font-semibold text-cream-text truncate">
                          {tx.title}
                        </p>
                        <p className="text-[10.5px] text-muted-sand truncate">
                          {tx.methodLabel} · {tx.createdAt}
                        </p>
                      </div>
                    </div>

                    <span
                      className={`font-mono text-[13px] font-bold tabular-nums shrink-0 ${
                        isCredit ? 'text-paid-green' : 'text-amber-300'
                      }`}
                    >
                      {isCredit ? '+' : '-'}₹{tx.amount}
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
