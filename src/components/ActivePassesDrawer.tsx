import { QrCode, X } from 'lucide-react';
import { CanteenOrder, MENU_BY_ID } from '../data/menu';
import { getStatusDisplay } from './MealPassModal';
import { useLanguage } from '../i18n/LanguageContext';

interface ActivePassesDrawerProps {
  isOpen: boolean;
  passes: CanteenOrder[];
  onSelectPass: (order: CanteenOrder) => void;
  onClose: () => void;
}

export function ActivePassesDrawer({
  isOpen,
  passes,
  onSelectPass,
  onClose,
}: ActivePassesDrawerProps) {
  const { t, itemName } = useLanguage();
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="active-passes-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md h-full bg-obsidian-card border-l border-glass-border shadow-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="px-5 py-4 bg-obsidian-elevated border-b border-glass-border flex items-center justify-between gap-3">
          <div>
            <h2 id="active-passes-title" className="font-serif text-[20px] font-bold text-cream-text">
              {t.activeBillsTitle}
            </h2>
            <p className="text-[12px] text-muted-sand">
              {t.activeBillsSub}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close active passes"
            className="w-9 h-9 rounded-full border border-glass-border text-muted-sand hover:text-cream-text flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </header>

        <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3">
          {passes.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-glass-border p-8 text-center flex flex-col items-center gap-2 my-auto">
              <QrCode className="w-9 h-9 text-gold-primary/60" aria-hidden="true" />
              <p className="text-[14px] font-semibold text-cream-text">{t.noActiveBills}</p>
              <p className="text-[12px] text-muted-sand max-w-xs">
                {t.activeBillsSub}
              </p>
            </div>
          ) : (
            passes.map((order) => {
              const statusMeta = getStatusDisplay(order.status);
              const itemSummary = order.items
                .map(({ id, qty }) => `${qty}× ${itemName(id, MENU_BY_ID[id]?.name ?? id)}`)
                .join(', ');

              return (
                <article
                  key={order.id}
                  className="rounded-2xl border border-glass-border bg-obsidian-elevated/90 p-4 flex flex-col gap-3 hover:border-gold-primary/60 transition-colors"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[16px] font-bold text-gold-primary">
                          #{order.id}
                        </span>
                        <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full border border-glass-border bg-obsidian text-gold-soft">
                          {order.orderMode === 'instant'
                            ? '⚡ Instant'
                            : `🎓 Arrive ${order.arrivalTime}`}
                        </span>
                      </div>
                      <p className="text-[12px] text-muted-sand mt-0.5">{order.slotLabel}</p>
                    </div>
                    <span className="font-serif text-[18px] font-bold text-cream-text tabular-nums">
                      ₹{order.total}
                    </span>
                  </div>

                  <div className={`rounded-lg border px-2.5 py-1.5 text-[12px] font-bold ${statusMeta.classes}`}>
                    {statusMeta.label}
                  </div>

                  <p className="text-[12px] text-muted-sand line-clamp-2">{itemSummary}</p>

                  <button
                    type="button"
                    onClick={() => onSelectPass(order)}
                    className="w-full min-h-[42px] inline-flex items-center justify-center gap-2 rounded-full bg-gold-primary text-obsidian text-[13px] font-bold hover:bg-gold-hover transition-colors cursor-pointer"
                  >
                    <QrCode className="w-4 h-4" aria-hidden="true" />
                    <span>{t.showQrBtn}</span>
                  </button>
                </article>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
