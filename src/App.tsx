import { useCallback, useEffect, useMemo, useState } from 'react';
import { QrCode, ReceiptText, ShieldAlert } from 'lucide-react';
import {
  AppRole,
  BREAK_SLOTS,
  BreakSlotId,
  CanteenOrder,
  DietaryFilter,
  ItemRatingSummary,
  MENU_BY_ID,
  MenuCategory,
  MenuItem,
  OrderMode,
  SlotAvailability,
  StudentProfile,
  WalletAccount,
} from './data/menu';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { AiMealAssistant } from './components/AiMealAssistant';
import { MenuSection } from './components/MenuSection';
import { OrderSidebar } from './components/OrderSidebar';
import { MealPassModal } from './components/MealPassModal';
import { PaymentCheckout, PaymentResult } from './components/PaymentCheckout';
import { StudentAuthModal } from './components/StudentAuthModal';
import { ActivePassesDrawer } from './components/ActivePassesDrawer';
import { KitchenDashboard } from './components/KitchenDashboard';
import { LoginPortal } from './components/LoginPortal';
import { AnonymousFeedbackModal } from './components/AnonymousFeedbackModal';
import { ItemReviewsModal } from './components/ItemReviewsModal';
import { WalletModal } from './components/WalletModal';
import { useLanguage } from './i18n/LanguageContext';

const STUDENT_PROFILE_KEY = 'abarton_student_profile';
const ACTIVE_ORDER_IDS_KEY = 'abarton_active_order_ids';
const SESSION_ROLE_KEY = 'abarton_session_role';
const AUTHORITY_NAME_KEY = 'abarton_authority_name';

const DEFAULT_SLOTS: SlotAvailability[] = BREAK_SLOTS.map((slot) => ({
  ...slot,
  activeOrders: 0,
  crowdLevel: 'low',
  crowdLabel: 'Low Crowd • 2 min wait',
  waitMinutes: 2,
}));

function generateDraftCode(): string {
  return `CB-${Math.floor(1000 + Math.random() * 8999)}`;
}

function loadStoredProfile(): StudentProfile | null {
  try {
    const raw = window.localStorage.getItem(STUDENT_PROFILE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<StudentProfile>;
    if (parsed.name && parsed.rollNo) {
      return {
        name: parsed.name,
        rollNo: parsed.rollNo,
        department: parsed.department || 'CSE',
      };
    }
  } catch {
    // Ignore storage read issues
  }
  return null;
}

function loadStoredRole(): AppRole | null {
  if (
    window.location.pathname.startsWith('/kitchen') ||
    window.location.pathname.startsWith('/authority')
  ) {
    return 'authority';
  }
  try {
    const saved = window.localStorage.getItem(SESSION_ROLE_KEY);
    if (saved === 'student' || saved === 'authority') {
      return saved;
    }
  } catch {
    // Ignore
  }
  return null;
}

function loadStoredOrderIds(): string[] {
  try {
    const raw = window.localStorage.getItem(ACTIVE_ORDER_IDS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

export default function App() {
  const { t } = useLanguage();
  const [studentProfile, setStudentProfile] = useState<StudentProfile | null>(() => loadStoredProfile());
  const [sessionRole, setSessionRole] = useState<AppRole | null>(() => {
    const initial = loadStoredRole();
    if (initial === 'student' && !loadStoredProfile()) return null;
    return initial;
  });
  const [authorityName, setAuthorityName] = useState<string>(
    () => window.localStorage.getItem(AUTHORITY_NAME_KEY) || 'Canteen Counter Lead'
  );

  const [view, setView] = useState<'menu' | 'checkout'>('menu');
  const [selectedCategory, setSelectedCategory] = useState<'all' | MenuCategory>('all');
  const [dietFilter, setDietFilter] = useState<DietaryFilter>('all');
  const [profileEditModalOpen, setProfileEditModalOpen] = useState(false);

  const [cart, setCart] = useState<Record<string, number>>({
    paneer_roll: 1,
    lime_soda: 1,
  });

  const [orderMode, setOrderMode] = useState<OrderMode>('class_preorder');
  const [arrivalTime, setArrivalTime] = useState<string>('12:30 PM');
  const [slots, setSlots] = useState<SlotAvailability[]>(DEFAULT_SLOTS);
  const [outOfStockIds, setOutOfStockIds] = useState<string[]>([]);
  const [selectedSlotId, setSelectedSlotId] = useState<BreakSlotId | null>('lunch_1230');

  const [draftId, setDraftId] = useState<string>('CB-8492');
  const [studentName, setStudentName] = useState<string>(
    () => loadStoredProfile()?.name ?? 'Arnab Chatterjee'
  );
  const [rollNo, setRollNo] = useState<string>(
    () => loadStoredProfile()?.rollNo ?? 'GCETTS-CS24-109'
  );
  const [department, setDepartment] = useState<string>(
    () => loadStoredProfile()?.department ?? 'CSE'
  );
  const [walletAccount, setWalletAccount] = useState<WalletAccount>({
    rollNo: loadStoredProfile()?.rollNo ?? 'GCETTS-CS24-109',
    balance: 250,
    transactions: [],
  });
  const [walletModalOpen, setWalletModalOpen] = useState(false);

  const [myOrderIds, setMyOrderIds] = useState<string[]>(() => loadStoredOrderIds());
  const [activePasses, setActivePasses] = useState<CanteenOrder[]>([]);
  const [passesDrawerOpen, setPassesDrawerOpen] = useState(false);
  const [activePassModal, setActivePassModal] = useState<CanteenOrder | null>(null);
  const [feedbackModalOpen, setFeedbackModalOpen] = useState(false);
  const [reviewSummaries, setReviewSummaries] = useState<Record<string, ItemRatingSummary>>({});
  const [activeReviewItem, setActiveReviewItem] = useState<MenuItem | null>(null);

  useEffect(() => {
    const onPopState = () => {
      if (
        window.location.pathname.startsWith('/kitchen') ||
        window.location.pathname.startsWith('/authority')
      ) {
        setSessionRole('authority');
      } else if (studentProfile) {
        setSessionRole('student');
      }
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, [studentProfile]);

  const refreshLiveState = useCallback(async () => {
    try {
      const cleanRoll = rollNo.trim().toUpperCase() || 'GCETTS-CS24-109';
      const [slotsRes, ordersRes, reviewsRes, walletRes] = await Promise.all([
        fetch('/api/slots'),
        fetch('/api/orders'),
        fetch('/api/reviews'),
        fetch(`/api/wallet/${encodeURIComponent(cleanRoll)}`),
      ]);
      if (walletRes.ok) {
        const wData = (await walletRes.json()) as { wallet?: WalletAccount };
        if (wData.wallet) setWalletAccount(wData.wallet);
      }
      if (slotsRes.ok) {
        const sData = (await slotsRes.json()) as {
          slots?: SlotAvailability[];
          outOfStockIds?: string[];
        };
        if (sData.slots) setSlots(sData.slots);
        if (sData.outOfStockIds) setOutOfStockIds(sData.outOfStockIds);
      }
      if (reviewsRes.ok) {
        const rData = (await reviewsRes.json()) as {
          summaries?: Record<string, ItemRatingSummary>;
        };
        if (rData.summaries) setReviewSummaries(rData.summaries);
      }
      if (ordersRes.ok) {
        const oData = (await ordersRes.json()) as {
          orders?: CanteenOrder[];
          outOfStockIds?: string[];
        };
        if (oData.outOfStockIds) setOutOfStockIds(oData.outOfStockIds);
        if (oData.orders) {
          const rollLower = rollNo.trim().toLowerCase();
          const mine = oData.orders.filter(
            (o) => myOrderIds.includes(o.id) || (rollLower && o.rollNo.toLowerCase() === rollLower)
          );
          setActivePasses(mine);
          setActivePassModal((current) =>
            current ? mine.find((m) => m.id === current.id) ?? current : null
          );
        }
      }
    } catch {
      // Ignore transient offline errors
    }
  }, [myOrderIds, rollNo]);

  useEffect(() => {
    if (!sessionRole) return;
    void refreshLiveState();
    const timer = window.setInterval(() => {
      void refreshLiveState();
    }, 3000);
    return () => window.clearInterval(timer);
  }, [refreshLiveState, sessionRole]);

  const { totalItems, totalPrice } = useMemo(() => {
    let items = 0;
    let price = 0;
    for (const [id, qty] of Object.entries(cart)) {
      if (qty > 0 && MENU_BY_ID[id]) {
        items += qty;
        price += MENU_BY_ID[id].price * qty;
      }
    }
    return { totalItems: items, totalPrice: price };
  }, [cart]);

  function handleLoginStudent(profile: StudentProfile) {
    setStudentProfile(profile);
    setStudentName(profile.name);
    setRollNo(profile.rollNo);
    setDepartment(profile.department);
    setSessionRole('student');
    window.localStorage.setItem(STUDENT_PROFILE_KEY, JSON.stringify(profile));
    window.localStorage.setItem(SESSION_ROLE_KEY, 'student');
    setProfileEditModalOpen(false);
    if (window.location.pathname !== '/') {
      window.history.pushState({}, '', '/');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleLoginAuthority(staff: string) {
    setAuthorityName(staff);
    setSessionRole('authority');
    setView('menu');
    window.localStorage.setItem(AUTHORITY_NAME_KEY, staff);
    window.localStorage.setItem(SESSION_ROLE_KEY, 'authority');
    if (window.location.pathname !== '/authority') {
      window.history.pushState({}, '', '/authority');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleSwitchRole() {
    if (sessionRole === 'authority') {
      if (studentProfile) {
        setSessionRole('student');
        window.localStorage.setItem(SESSION_ROLE_KEY, 'student');
        window.history.pushState({}, '', '/');
      } else {
        setSessionRole(null);
        window.localStorage.removeItem(SESSION_ROLE_KEY);
        window.history.pushState({}, '', '/');
      }
    } else {
      handleLoginAuthority(authorityName);
    }
  }

  function handleLogout() {
    setSessionRole(null);
    setView('menu');
    window.localStorage.removeItem(SESSION_ROLE_KEY);
    if (window.location.pathname !== '/') {
      window.history.pushState({}, '', '/');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleAddItem(id: string) {
    if (outOfStockIds.includes(id)) return;
    setCart((prev) => ({
      ...prev,
      [id]: (prev[id] ?? 0) + 1,
    }));
  }

  function handleAddCombo(itemIds: string[]) {
    setCart((prev) => {
      const next = { ...prev };
      for (const id of itemIds) {
        if (MENU_BY_ID[id] && !outOfStockIds.includes(id)) {
          next[id] = (next[id] ?? 0) + 1;
        }
      }
      return next;
    });
  }

  function handleRemoveOutOfStock() {
    setCart((prev) => {
      const next = { ...prev };
      for (const id of outOfStockIds) {
        delete next[id];
      }
      return next;
    });
  }

  function handleDecrement(id: string) {
    setCart((prev) => {
      const current = prev[id] ?? 0;
      if (current <= 1) {
        const next = { ...prev };
        delete next[id];
        return next;
      }
      return { ...prev, [id]: current - 1 };
    });
  }

  function handleClearCart() {
    setCart({});
  }

  function handleProceedToCheckout() {
    if (totalItems === 0) return;
    setDraftId(generateDraftCode());
    setView('checkout');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  async function handlePaymentSuccess(result: PaymentResult) {
    const items = Object.entries(cart)
      .filter(([, qty]) => qty > 0)
      .map(([id, qty]) => ({ id, qty }));

    const response = await fetch('/api/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        studentName: studentName.trim(),
        rollNo: rollNo.trim(),
        department: department.trim() || 'CSE',
        memberType: studentProfile?.memberType ?? 'student',
        orderMode: result.orderMode,
        arrivalTime: result.arrivalTime,
        slotId: result.slotId,
        items,
        paymentMethod: result.method,
        paymentMethodLabel: result.methodLabel,
        transactionRef: result.transactionRef,
        paymentSessionId: result.paymentSessionId,
        paymentSessionToken: result.paymentSessionToken,
        utr: result.utr,
        paidAmount: result.paidAmount,
      }),
    });

    const data = (await response.json()) as {
      order?: CanteenOrder;
      slots?: SlotAvailability[];
      wallet?: WalletAccount;
      error?: string;
    };

    if (!response.ok || !data.order) {
      throw new Error(data.error || 'Failed to save your order.');
    }

    if (data.wallet) {
      setWalletAccount(data.wallet);
    }

    const updatedIds = [data.order.id, ...myOrderIds.filter((id) => id !== data.order!.id)];
    setMyOrderIds(updatedIds);
    window.localStorage.setItem(ACTIVE_ORDER_IDS_KEY, JSON.stringify(updatedIds));

    if (data.slots) setSlots(data.slots);
    setActivePasses((prev) => [data.order!, ...prev.filter((p) => p.id !== data.order!.id)]);
    setActivePassModal(data.order);
    setCart({});
    setView('menu');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // First-Screen Login Gate
  if (!sessionRole) {
    return (
      <LoginPortal
        initialStudent={studentProfile}
        onLoginStudent={handleLoginStudent}
        onLoginAuthority={handleLoginAuthority}
      />
    );
  }

  const readyPassCount = activePasses.filter((p) => p.status === 'ready').length;
  const selectedSlot = slots.find((s) => s.id === selectedSlotId) ?? null;

  // Canteen Authority Perspective Interface
  if (sessionRole === 'authority') {
    return (
      <div className="min-h-screen flex flex-col bg-obsidian text-cream-text">
        <Header
          role="authority"
          studentProfile={studentProfile}
          authorityName={authorityName}
          onOpenProfileModal={() => setProfileEditModalOpen(true)}
          onOpenActivePasses={() => setPassesDrawerOpen(true)}
          activePassCount={activePasses.length}
          readyPassCount={readyPassCount}
          onSwitchRole={handleSwitchRole}
          onLogout={handleLogout}
        />
        <KitchenDashboard
          onSlotsSynced={setSlots}
          onOutOfStockSynced={setOutOfStockIds}
        />
      </div>
    );
  }

  const outOfStockInCart = Object.entries(cart).some(
    ([id, qty]) => qty > 0 && outOfStockIds.includes(id)
  );

  // Student Checkout View
  if (view === 'checkout') {
    return (
      <>
        <PaymentCheckout
          cart={cart}
          totalItems={totalItems}
          totalPrice={totalPrice}
          outOfStockIds={outOfStockIds}
          onRemoveOutOfStock={handleRemoveOutOfStock}
          draftId={draftId}
          walletBalance={walletAccount.balance}
          onOpenWallet={() => setWalletModalOpen(true)}
          studentName={studentName}
          rollNo={rollNo}
          department={department}
          orderMode={orderMode}
          onChangeOrderMode={setOrderMode}
          arrivalTime={arrivalTime}
          onChangeArrivalTime={setArrivalTime}
          slots={slots}
          selectedSlotId={selectedSlotId}
          onSelectSlot={setSelectedSlotId}
          onStudentNameChange={setStudentName}
          onRollNoChange={setRollNo}
          onDepartmentChange={setDepartment}
          onBackToMenu={() => {
            setView('menu');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onPaymentSuccess={handlePaymentSuccess}
        />
        <WalletModal
          isOpen={walletModalOpen}
          wallet={walletAccount}
          memberName={studentName}
          onWalletUpdated={setWalletAccount}
          onClose={() => setWalletModalOpen(false)}
        />
      </>
    );
  }

  // Student Main Interface
  return (
    <div className="min-h-screen flex flex-col bg-obsidian text-cream-text">
      <Header
        role="student"
        studentProfile={studentProfile}
        authorityName={authorityName}
        walletBalance={walletAccount.balance}
        onOpenWallet={() => setWalletModalOpen(true)}
        onOpenProfileModal={() => setProfileEditModalOpen(true)}
        onOpenActivePasses={() => setPassesDrawerOpen(true)}
        onOpenFeedback={() => setFeedbackModalOpen(true)}
        activePassCount={activePasses.length}
        readyPassCount={readyPassCount}
        onSwitchRole={handleSwitchRole}
        onLogout={handleLogout}
      />

      <main
        id="top"
        className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-5 sm:py-8 pb-32 lg:pb-10 flex flex-col gap-6 sm:gap-8"
      >
        <Hero />

        <AiMealAssistant
          outOfStockIds={outOfStockIds}
          dietFilter={dietFilter}
          onAddCombo={handleAddCombo}
        />

        <div
          id="menu-section"
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start scroll-mt-24"
        >
          <MenuSection
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            dietFilter={dietFilter}
            onSelectDiet={setDietFilter}
            cart={cart}
            outOfStockIds={outOfStockIds}
            reviewSummaries={reviewSummaries}
            onOpenItemReviews={setActiveReviewItem}
            onAddItem={handleAddItem}
            onDecrementItem={handleDecrement}
          />

          <OrderSidebar
            cart={cart}
            totalItems={totalItems}
            totalPrice={totalPrice}
            outOfStockIds={outOfStockIds}
            onRemoveOutOfStock={handleRemoveOutOfStock}
            orderMode={orderMode}
            onChangeOrderMode={setOrderMode}
            arrivalTime={arrivalTime}
            onChangeArrivalTime={setArrivalTime}
            slots={slots}
            selectedSlotId={selectedSlotId}
            onSelectSlot={setSelectedSlotId}
            onIncrement={handleAddItem}
            onDecrement={handleDecrement}
            onClear={handleClearCart}
            onPayAndGetBill={handleProceedToCheckout}
          />
        </div>

        <footer className="border-t border-glass-border pt-6 pb-4 flex flex-col sm:flex-row items-center justify-between gap-4 text-[12px] text-muted-sand">
          <div className="flex items-center gap-3">
            <span className="font-bengali text-[18px] font-bold text-gold-primary">আবর্তন</span>
            <span>• {t.footerTagline}</span>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setFeedbackModalOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-paid-green/45 bg-paid-bg/70 text-paid-green font-semibold hover:bg-paid-green hover:text-obsidian transition-colors cursor-pointer"
            >
              <ShieldAlert className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t.footerAnonBtn}</span>
            </button>
            <p className="font-bengali text-gold-soft">“{t.brandCaption}”</p>
          </div>
        </footer>
      </main>

      {/* Mobile Sticky Cart Bar */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-obsidian-elevated/95 backdrop-blur-md border-t border-glass-border px-4 py-3 flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[11px] text-muted-sand truncate">
            {totalItems} ·{' '}
            <span className="text-gold-soft font-semibold">
              {orderMode === 'instant'
                ? t.instantWaitShort
                : arrivalTime || selectedSlot?.shortLabel || t.setArrivalShort}
            </span>
          </p>
          <p className="font-serif text-[20px] font-bold text-gold-primary tabular-nums leading-tight">
            ₹{totalPrice}
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {activePasses.length > 0 && (
            <button
              type="button"
              onClick={() => setPassesDrawerOpen(true)}
              aria-label={t.myBillsPassesBtn}
              className="min-h-[44px] px-3 rounded-full border border-paid-green/50 bg-paid-bg text-paid-green text-[12px] font-bold inline-flex items-center gap-1 cursor-pointer"
            >
              <QrCode className="w-4 h-4" aria-hidden="true" />
              <span>{activePasses.length}</span>
            </button>
          )}
          {outOfStockInCart ? (
            <button
              type="button"
              onClick={handleRemoveOutOfStock}
              className="min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-rose-500/20 border border-rose-400/60 text-rose-200 text-[12px] font-bold hover:bg-rose-500/30 transition-colors cursor-pointer"
            >
              <span>{t.removeOosBtn}</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={handleProceedToCheckout}
              disabled={totalItems === 0}
              className="min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-gold-primary text-obsidian text-[13px] font-bold hover:bg-gold-hover transition-colors disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            >
              <ReceiptText className="w-4 h-4" aria-hidden="true" />
              <span>{orderMode === 'instant' ? t.instantOrder : t.btnPayAndArrive}</span>
            </button>
          )}
        </div>
      </div>

      <StudentAuthModal
        isOpen={profileEditModalOpen}
        canClose={true}
        initialProfile={studentProfile}
        onSave={handleLoginStudent}
        onClose={() => setProfileEditModalOpen(false)}
      />

      <ActivePassesDrawer
        isOpen={passesDrawerOpen}
        passes={activePasses}
        onSelectPass={(order) => {
          setPassesDrawerOpen(false);
          setActivePassModal(order);
        }}
        onClose={() => setPassesDrawerOpen(false)}
      />

      <MealPassModal
        order={activePassModal}
        onOrderUpdated={(updated) => {
          setActivePassModal(updated);
          setActivePasses((prev) => prev.map((o) => (o.id === updated.id ? updated : o)));
        }}
        onClose={() => setActivePassModal(null)}
      />

      <AnonymousFeedbackModal
        isOpen={feedbackModalOpen}
        onClose={() => setFeedbackModalOpen(false)}
      />

      <ItemReviewsModal
        item={activeReviewItem}
        studentName={studentName}
        department={department}
        onSummaryUpdated={(itemId, summary) =>
          setReviewSummaries((prev) => ({ ...prev, [itemId]: summary }))
        }
        onClose={() => setActiveReviewItem(null)}
      />

      <WalletModal
        isOpen={walletModalOpen}
        wallet={walletAccount}
        memberName={studentName}
        onWalletUpdated={setWalletAccount}
        onClose={() => setWalletModalOpen(false)}
      />
    </div>
  );
}
