import { useEffect, useMemo } from 'react';
import { BadgeCheck, Printer, X } from 'lucide-react';
import { MENU_BY_ID } from '../data/menu';

export interface BillData {
  id: string;
  items: { id: string; qty: number }[];
  total: number;
  issuedAt: string;
  studentName?: string;
  rollNo?: string;
  paymentMethodLabel?: string;
  transactionRef?: string;
}

interface BillModalProps {
  bill: BillData | null;
  onClose: () => void;
}

function generateQrCells(seedText: string): boolean[][] {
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

export function BillModal({ bill, onClose }: BillModalProps) {
  useEffect(() => {
    if (!bill) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [bill, onClose]);

  const qrCells = useMemo(
    () => generateQrCells(bill ? `${bill.id}-${bill.total}-${bill.issuedAt}` : 'AB-4829'),
    [bill]
  );

  if (!bill) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="bill-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-2xl border border-gold-primary/50 bg-obsidian-card text-cream-text shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="bg-obsidian-elevated border-b border-glass-border px-6 py-4 flex items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <span id="bill-modal-title" className="font-bengali text-[20px] font-bold text-gold-primary">
                আবর্তন
              </span>
              <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full border border-gold-primary/40 text-gold-soft">
                GCETTS
              </span>
            </div>
            <p className="font-bengali text-[12px] text-muted-sand mt-0.5">
              ফিরে আসুক বারবার, ফেলে যাওয়া দিনগুলো
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close bill"
            className="w-8 h-8 rounded-full border border-glass-border text-muted-sand hover:text-cream-text flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </header>

        <div className="p-6 flex flex-col gap-4">
          <div className="flex items-center justify-between pb-3 border-b border-dashed border-glass-border">
            <div>
              <span className="text-[11px] uppercase tracking-wider text-muted-sand block">
                Official Canteen Bill
              </span>
              <span className="font-mono text-[20px] font-semibold text-cream-text tabular-nums">
                {bill.id}
              </span>
              <span className="block text-[11px] text-muted-sand font-mono mt-0.5">
                {bill.issuedAt}
              </span>
            </div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded border-2 border-paid-green bg-paid-bg text-paid-green -rotate-3">
              <BadgeCheck className="w-4 h-4" aria-hidden="true" />
              <span className="font-mono text-[14px] font-bold tracking-wider">PAID</span>
            </div>
          </div>

          {/* QR Code */}
          <div className="rounded-xl border border-glass-border bg-obsidian-elevated p-4 flex flex-col items-center gap-2">
            <svg
              width="136"
              height="136"
              viewBox="0 0 29 29"
              shapeRendering="crispEdges"
              role="img"
              aria-label={`QR Code for bill ${bill.id}`}
              className="bg-cream-text p-2 rounded-lg"
            >
              <rect width="29" height="29" fill="#FAF6EE" />
              {qrCells.map((row, r) =>
                row.map((filled, c) =>
                  filled ? (
                    <rect key={`${r}-${c}`} x={c + 2} y={r + 2} width="1" height="1" fill="#0E0C0A" />
                  ) : null
                )
              )}
            </svg>
            <span className="font-mono text-[12px] text-muted-sand">
              Present QR at GCETTS Canteen Counter
            </span>
          </div>

          {/* Student & Payment Metadata */}
          {(bill.studentName || bill.paymentMethodLabel) && (
            <div className="rounded-lg border border-glass-border bg-obsidian/70 px-3.5 py-2.5 flex flex-col gap-1 text-[12px]">
              {bill.studentName && (
                <div className="flex items-center justify-between gap-2">
                  <span className="text-muted-sand">Student</span>
                  <span className="text-cream-text font-semibold text-right">
                    {bill.studentName}
                    {bill.rollNo ? (
                      <span className="font-mono text-gold-soft font-normal"> · {bill.rollNo}</span>
                    ) : null}
                  </span>
                </div>
              )}
              {bill.paymentMethodLabel && (
                <div className="flex items-center justify-between gap-2">
                  <span className="text-muted-sand">Paid via</span>
                  <span className="text-cream-text font-medium text-right truncate">
                    {bill.paymentMethodLabel}
                  </span>
                </div>
              )}
              {bill.transactionRef && (
                <div className="flex items-center justify-between gap-2">
                  <span className="text-muted-sand">Ref ID</span>
                  <span className="font-mono text-muted-sand tabular-nums">{bill.transactionRef}</span>
                </div>
              )}
            </div>
          )}

          {/* Bill Line Items */}
          <div className="flex flex-col gap-1.5 text-[14px] max-h-40 overflow-y-auto">
            {bill.items.map(({ id, qty }) => {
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

          <div className="pt-3 border-t border-glass-border flex items-center justify-between">
            <span className="font-semibold text-cream-text">Total Paid</span>
            <span className="font-serif text-[22px] font-bold text-paid-green tabular-nums">
              ₹{bill.total}
            </span>
          </div>
        </div>

        <footer className="px-6 py-3.5 bg-obsidian-elevated border-t border-glass-border flex items-center justify-between gap-3">
          <span className="text-[12px] text-muted-sand">Ready in ~8 mins</span>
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
              className="px-5 py-2 rounded-full bg-gold-primary text-obsidian text-[13px] font-semibold hover:bg-gold-hover transition-colors cursor-pointer"
            >
              Done
            </button>
          </div>
        </footer>
      </div>
    </div>
  );
}
