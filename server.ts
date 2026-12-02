import crypto from 'crypto';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { GoogleGenAI, Type } from '@google/genai';
import {
  AnonymousFeedback,
  BANK_QR_CONFIG,
  BankPaymentSession,
  BREAK_SLOTS,
  BREAK_SLOT_BY_ID,
  BreakSlotId,
  buildBankUpiUri,
  CampusDesignation,
  CanteenOrder,
  CanteenOrderItem,
  CrowdLevel,
  DietaryFilter,
  FeedbackCategory,
  FeedbackSeverity,
  FeedbackStatus,
  FeedbackSummary,
  ItemRatingSummary,
  ItemReview,
  MenuItem,
  MENU_BY_ID,
  MENU_ITEMS,
  OrderMode,
  OrderStatus,
  RecommendedComboOption,
  SeparateRecommendation,
  SlotAvailability,
  WalletAccount,
  WalletTransaction,
} from './src/data/menu.ts';

dotenv.config({ path: ['.env.local', '.env'] });

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json());

const apiKey = process.env.GEMINI_API_KEY;
const ai = apiKey
  ? new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    })
  : null;

function createSeedTime(minutesAgo: number): string {
  return new Date(Date.now() - minutesAgo * 60_000).toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
  });
}

function calculateItemsTotal(items: CanteenOrderItem[]): number {
  return items.reduce((sum, { id, qty }) => sum + (MENU_BY_ID[id]?.price ?? 0) * qty, 0);
}

function makeSeedOrder(
  id: string,
  studentName: string,
  rollNo: string,
  department: string,
  orderMode: OrderMode,
  arrivalTime: string,
  slotId: BreakSlotId,
  items: CanteenOrderItem[],
  status: OrderStatus,
  minutesAgo: number,
  paymentMethodLabel = 'UPI Instant Pay'
): CanteenOrder {
  const ts = createSeedTime(minutesAgo);
  return {
    id,
    studentName,
    rollNo,
    department,
    orderMode,
    arrivalTime,
    slotId,
    slotLabel: orderMode === 'instant' ? 'Instant Counter Pickup' : BREAK_SLOT_BY_ID[slotId].label,
    items,
    total: calculateItemsTotal(items),
    status,
    paymentMethodLabel,
    transactionRef: `TXN${id.replace(/\D/g, '')}9041`,
    createdAt: `Today, ${ts}`,
    updatedAt: `Today, ${ts}`,
  };
}

// Pre-loaded sample orders mixing Instant Canteen Orders (waiting now) and
// Class Pre-Orders (with arrival times) so both student crowd indicators and
// Canteen Authority Console are realistic immediately on startup.
const ordersStore: CanteenOrder[] = [
  makeSeedOrder(
    'CB-8410',
    'Ritwik Saha',
    'GCETTS-TT24-018',
    'TT',
    'instant',
    'Waiting in Canteen',
    'express_15',
    [
      { id: 'puri', qty: 1 },
      { id: 'chai', qty: 1 },
    ],
    'cooking',
    4
  ),
  makeSeedOrder(
    'CB-8412',
    'Moumita Das',
    'GCETTS-CS24-055',
    'CSE',
    'instant',
    'Waiting in Canteen',
    'express_15',
    [
      { id: 'egg_toast', qty: 1 },
      { id: 'cold_coffee', qty: 1 },
    ],
    'queued',
    2
  ),
  makeSeedOrder(
    'CB-8415',
    'Ananya Sen',
    'GCETTS-CS24-042',
    'CSE',
    'class_preorder',
    '10:30 AM',
    'break_1030',
    [
      { id: 'egg_toast', qty: 1 },
      { id: 'coffee', qty: 1 },
    ],
    'queued',
    9
  ),
  makeSeedOrder(
    'CB-8419',
    'Debjit Roy',
    'GCETTS-IT24-011',
    'IT',
    'class_preorder',
    '10:35 AM',
    'break_1030',
    [
      { id: 'samosa', qty: 2 },
      { id: 'chai', qty: 1 },
      { id: 'bourbon', qty: 1 },
    ],
    'cooking',
    7
  ),
  makeSeedOrder(
    'CB-8422',
    'Soham Mukherjee',
    'GCETTS-CS24-087',
    'CSE',
    'class_preorder',
    '12:30 PM',
    'lunch_1230',
    [
      { id: 'veg_thali', qty: 1 },
      { id: 'lime_soda', qty: 1 },
    ],
    'cooking',
    11
  ),
  makeSeedOrder(
    'CB-8425',
    'Priya Mondal',
    'GCETTS-IT23-033',
    'IT',
    'class_preorder',
    '12:32 PM',
    'lunch_1230',
    [
      { id: 'paneer_roll', qty: 1 },
      { id: 'cold_coffee', qty: 1 },
    ],
    'queued',
    8
  ),
  makeSeedOrder(
    'CB-8429',
    'Arka Banerjee',
    'GCETTS-APM24-007',
    'APM',
    'class_preorder',
    '12:35 PM',
    'lunch_1230',
    [
      { id: 'fish_thali', qty: 1 },
      { id: 'bisleri', qty: 1 },
    ],
    'queued',
    6
  ),
  makeSeedOrder(
    'CB-8431',
    'Tania Das',
    'GCETTS-TT23-054',
    'TT',
    'class_preorder',
    '12:40 PM',
    'lunch_1230',
    [
      { id: 'veg_thali', qty: 2 },
      { id: 'cold_coffee', qty: 2 },
    ],
    'queued',
    5
  ),
  makeSeedOrder(
    'CB-8434',
    'Koushik Pal',
    'GCETTS-CS23-061',
    'CSE',
    'class_preorder',
    '12:45 PM',
    'lunch_1230',
    [
      { id: 'paneer_roll', qty: 2 },
      { id: 'cold_coffee', qty: 1 },
    ],
    'queued',
    3
  ),
  makeSeedOrder(
    'CB-8440',
    'Subhamita Ghosh',
    'GCETTS-CS24-029',
    'CSE',
    'class_preorder',
    '1:15 PM',
    'lunch_1315',
    [{ id: 'chicken_thali', qty: 1 }],
    'queued',
    14
  ),
  makeSeedOrder(
    'CB-8442',
    'Sayantan Bose',
    'GCETTS-IT24-051',
    'IT',
    'class_preorder',
    '1:15 PM',
    'lunch_1315',
    [
      { id: 'egg_fried_rice', qty: 1 },
      { id: 'coke', qty: 1 },
    ],
    'queued',
    12
  ),
  makeSeedOrder(
    'CB-8445',
    'Neha Dutta',
    'GCETTS-TT24-039',
    'TT',
    'class_preorder',
    '1:20 PM',
    'lunch_1315',
    [
      { id: 'egg_thali', qty: 1 },
      { id: 'lime_soda', qty: 1 },
    ],
    'queued',
    10
  ),
  makeSeedOrder(
    'CB-8448',
    'Rohan Kar',
    'GCETTS-CS24-114',
    'CSE',
    'class_preorder',
    '1:20 PM',
    'lunch_1315',
    [
      { id: 'chicken_thali', qty: 1 },
      { id: 'orsl', qty: 1 },
    ],
    'queued',
    8
  ),
  makeSeedOrder(
    'CB-8451',
    'Srijita Paul',
    'GCETTS-APM23-015',
    'APM',
    'class_preorder',
    '1:25 PM',
    'lunch_1315',
    [
      { id: 'veg_thali', qty: 1 },
      { id: 'maaza', qty: 1 },
    ],
    'queued',
    6
  ),
  makeSeedOrder(
    'CB-8454',
    'Abhishek Dey',
    'GCETTS-IT23-062',
    'IT',
    'class_preorder',
    '1:25 PM',
    'lunch_1315',
    [
      { id: 'egg_fried_rice', qty: 1 },
      { id: 'egg_fry', qty: 1 },
    ],
    'queued',
    4
  ),
  makeSeedOrder(
    'CB-8457',
    'Meghna Roy',
    'GCETTS-CS24-077',
    'CSE',
    'class_preorder',
    '1:30 PM',
    'lunch_1315',
    [
      { id: 'fish_thali', qty: 1 },
      { id: 'chai', qty: 1 },
    ],
    'queued',
    2
  ),
  makeSeedOrder(
    'CB-8462',
    'Souvik Nandi',
    'GCETTS-TT24-022',
    'TT',
    'class_preorder',
    '3:30 PM',
    'break_1530',
    [
      { id: 'chai', qty: 1 },
      { id: 'britannia_cake', qty: 1 },
      { id: 'samosa', qty: 2 },
    ],
    'ready',
    15
  ),
];

// Live stock store: all items start in stock; Canteen Authority can mark any item Out of Stock.
const outOfStockIdsSet = new Set<string>();

// Strictly anonymous feedback store: never accepts, stores, or logs student identity, roll number, or IP.
const VALID_FEEDBACK_CATEGORIES: FeedbackCategory[] = [
  'hygiene',
  'food_quality',
  'staff_conduct',
  'other',
];
const VALID_FEEDBACK_SEVERITIES: FeedbackSeverity[] = ['low', 'medium', 'urgent'];
const VALID_FEEDBACK_STATUSES: FeedbackStatus[] = ['new', 'under_review', 'resolved'];

const feedbackStore: AnonymousFeedback[] = [
  {
    id: 'FB-4108',
    category: 'hygiene',
    severity: 'medium',
    areaOrItem: 'Handwash & Drinking Water Corner',
    happenedAt: '12:30 PM Lunch Slot',
    description:
      'Floor near the wash basin gets slippery during peak lunch break; needs regular mopping and soap refill.',
    status: 'under_review',
    authorityNote: 'Cleaning staff notified for 12:15 PM & 1:00 PM mopping checks.',
    createdAt: `Today, ${createSeedTime(42)}`,
    updatedAt: `Today, ${createSeedTime(18)}`,
  },
  {
    id: 'FB-3984',
    category: 'food_quality',
    severity: 'low',
    areaOrItem: 'Samosa',
    happenedAt: '10:30 AM Short Break',
    description:
      'Morning batch samosas tasted slightly lukewarm after 10:40 AM. Keeping them in the warmer tray helps.',
    status: 'resolved',
    authorityNote: 'Adjusted fryer timing for 10:25 AM fresh batch.',
    createdAt: `Today, ${createSeedTime(135)}`,
    updatedAt: `Today, ${createSeedTime(95)}`,
  },
];

function computeFeedbackSummary(): FeedbackSummary {
  let open = 0;
  let urgentOpen = 0;
  let resolved = 0;
  for (const item of feedbackStore) {
    if (item.status === 'resolved') {
      resolved++;
    } else {
      open++;
      if (item.severity === 'urgent') urgentOpen++;
    }
  }
  return {
    total: feedbackStore.length,
    open,
    urgentOpen,
    resolved,
  };
}

function generateFeedbackId(): string {
  for (let i = 0; i < 25; i++) {
    const candidate = `FB-${Math.floor(1000 + Math.random() * 8999)}`;
    if (!feedbackStore.some((f) => f.id === candidate)) {
      return candidate;
    }
  }
  return `FB-${Date.now().toString().slice(-4)}`;
}

// Per-item ratings & student reviews store (pre-seeded with campus favourites)
const itemReviewsStore: Record<string, ItemReview[]> = {
  combo_campus_lunch: [
    {
      id: 'REV-101',
      itemId: 'combo_campus_lunch',
      authorLabel: 'Rupsa • CSE',
      rating: 5,
      comment: 'Best ₹68 lunch on campus — veg thali, cold lassi and rosogolla together saves ₹12.',
      createdAt: `Today, ${createSeedTime(64)}`,
    },
    {
      id: 'REV-102',
      itemId: 'combo_campus_lunch',
      authorLabel: 'Debjit • IT',
      rating: 5,
      comment: 'Super filling after morning labs and always ready right at 12:30 PM.',
      createdAt: `Today, ${createSeedTime(125)}`,
    },
  ],
  combo_post_lab: [
    {
      id: 'REV-103',
      itemId: 'combo_post_lab',
      authorLabel: 'Sayan • EE',
      rating: 5,
      comment: 'Crispy chicken pakora + chicken roll + chilled Sprite for ₹98 is unbeatable.',
      createdAt: `Today, ${createSeedTime(50)}`,
    },
  ],
  veg_thali: [
    {
      id: 'REV-104',
      itemId: 'veg_thali',
      authorLabel: 'Ananya • TT',
      rating: 5,
      comment: 'Feels just like home food, warm rotis and fresh mint chutney every afternoon.',
      createdAt: `Today, ${createSeedTime(90)}`,
    },
    {
      id: 'REV-105',
      itemId: 'veg_thali',
      authorLabel: 'Anonymous Student',
      rating: 4,
      comment: 'Very wholesome portion for ₹50. Slightly more dal would make it 5/5.',
      createdAt: `Today, ${createSeedTime(180)}`,
    },
  ],
  chicken_thali: [
    {
      id: 'REV-106',
      itemId: 'chicken_thali',
      authorLabel: 'Arnab • CSE',
      rating: 5,
      comment: 'Tender chicken curry with alu and generous rice — top pick before afternoon lectures.',
      createdAt: `Today, ${createSeedTime(75)}`,
    },
  ],
  paneer_roll: [
    {
      id: 'REV-107',
      itemId: 'paneer_roll',
      authorLabel: 'Meghna • IT',
      rating: 5,
      comment: 'Soft paneer cubes with crunchy veggies and tangy chutney. Worth every rupee.',
      createdAt: `Today, ${createSeedTime(40)}`,
    },
  ],
  samosa: [
    {
      id: 'REV-108',
      itemId: 'samosa',
      authorLabel: 'Tuhin • APM',
      rating: 5,
      comment: 'Fresh, flaky and piping hot at ₹8 — canteen legend.',
      createdAt: `Today, ${createSeedTime(32)}`,
    },
    {
      id: 'REV-109',
      itemId: 'samosa',
      authorLabel: 'Soumya • CSE',
      rating: 4,
      comment: 'Crunchy crust and tasty green chutney during the 10:30 break.',
      createdAt: `Today, ${createSeedTime(110)}`,
    },
  ],
  chai: [
    {
      id: 'REV-110',
      itemId: 'chai',
      authorLabel: 'Pratik • ECE',
      rating: 5,
      comment: 'Strong ginger-cardamom aroma keeps exam sleep away!',
      createdAt: `Today, ${createSeedTime(22)}`,
    },
  ],
  cold_coffee: [
    {
      id: 'REV-111',
      itemId: 'cold_coffee',
      authorLabel: 'Priya • CSE',
      rating: 5,
      comment: 'Thick froth, perfect sweetness and super chilled on hot afternoons.',
      createdAt: `Today, ${createSeedTime(55)}`,
    },
  ],
  chicken_kosha: [
    {
      id: 'REV-112',
      itemId: 'chicken_kosha',
      authorLabel: 'Subham • IT',
      rating: 5,
      comment: 'Rich dark masala gravy — pairs amazingly with hot parathas.',
      createdAt: `Today, ${createSeedTime(84)}`,
    },
  ],
  paneer_butter_masala: [
    {
      id: 'REV-113',
      itemId: 'paneer_butter_masala',
      authorLabel: 'Riya • TT',
      rating: 4,
      comment: 'Creamy gravy and soft paneer pieces, ideal vegetarian treat.',
      createdAt: `Today, ${createSeedTime(95)}`,
    },
  ],
  cornetto_choc: [
    {
      id: 'REV-114',
      itemId: 'cornetto_choc',
      authorLabel: 'Anonymous Student',
      rating: 5,
      comment: 'Sold right at ₹40 MRP and freezer stays properly cold.',
      createdAt: `Today, ${createSeedTime(48)}`,
    },
  ],
  rosogolla: [
    {
      id: 'REV-115',
      itemId: 'rosogolla',
      authorLabel: 'Niladri • CSE',
      rating: 5,
      comment: 'Warm and super spongy — nothing beats ending lunch with hot rosogollas.',
      createdAt: `Today, ${createSeedTime(70)}`,
    },
  ],
};

function getItemRatingSummary(itemId: string): ItemRatingSummary {
  const list = itemReviewsStore[itemId] ?? [];
  if (list.length === 0) {
    return { averageRating: 0, reviewCount: 0, recentReviews: [] };
  }
  const sum = list.reduce((acc, r) => acc + r.rating, 0);
  const averageRating = Math.round((sum / list.length) * 10) / 10;
  return {
    averageRating,
    reviewCount: list.length,
    recentReviews: list.slice(0, 3),
  };
}

function getAllReviewSummaries(): Record<string, ItemRatingSummary> {
  const summaries: Record<string, ItemRatingSummary> = {};
  for (const item of MENU_ITEMS) {
    const list = itemReviewsStore[item.id];
    if (list && list.length > 0) {
      summaries[item.id] = getItemRatingSummary(item.id);
    }
  }
  return summaries;
}

// Per-user Canteen Wallet Store (keyed by uppercase Roll No / Employee ID)
const walletStore: Record<string, WalletAccount> = {
  'GCETTS-CS24-109': {
    rollNo: 'GCETTS-CS24-109',
    balance: 250,
    transactions: [
      {
        id: 'WTX-9001',
        type: 'credit',
        amount: 250,
        title: 'Starter Canteen Wallet Balance',
        methodLabel: 'Campus UPI Top-up',
        createdAt: `Today, ${createSeedTime(140)}`,
      },
    ],
  },
  'GCETTS-FAC-014': {
    rollNo: 'GCETTS-FAC-014',
    balance: 500,
    transactions: [
      {
        id: 'WTX-9002',
        type: 'credit',
        amount: 500,
        title: 'Faculty Canteen Wallet Balance',
        methodLabel: 'Campus Counter Recharge',
        createdAt: `Today, ${createSeedTime(180)}`,
      },
    ],
  },
  'GCETTS-STF-032': {
    rollNo: 'GCETTS-STF-032',
    balance: 300,
    transactions: [
      {
        id: 'WTX-9003',
        type: 'credit',
        amount: 300,
        title: 'Staff Canteen Wallet Balance',
        methodLabel: 'Campus UPI Top-up',
        createdAt: `Today, ${createSeedTime(160)}`,
      },
    ],
  },
};

function getOrCreateWallet(rawRollNo: string): WalletAccount {
  const rollNo = rawRollNo.trim().toUpperCase() || 'CAMPUS-GUEST';
  if (!walletStore[rollNo]) {
    walletStore[rollNo] = {
      rollNo,
      balance: 200,
      transactions: [
        {
          id: `WTX-${Math.floor(1000 + Math.random() * 8999)}`,
          type: 'credit',
          amount: 200,
          title: 'Starter Canteen Wallet Credit',
          methodLabel: 'Campus Onboarding Credit',
          createdAt: `Today, ${createSeedTime(5)}`,
        },
      ],
    };
  }
  return walletStore[rollNo];
}

const PAYMENT_HMAC_SECRET =
  process.env.PAYMENT_HMAC_SECRET ||
  process.env.GEMINI_API_KEY ||
  'abartan-gcetts-ippb-session-hmac-key';

interface StoredPaymentSession {
  sessionId: string;
  rollNo: string;
  expectedAmount: number;
  itemsKey: string;
  expiresAt: number;
  used: boolean;
  verifiedUtr?: string;
}

const paymentSessions = new Map<string, StoredPaymentSession>();
const usedUtrSet = new Set<string>();

function normalizeUtr(raw: unknown): string {
  return typeof raw === 'string' ? raw.replace(/[\s-]/g, '').toUpperCase() : '';
}

function isValidUtr(utr: string): boolean {
  return /^\d{12}$/.test(utr);
}

function sanitizeOrderItems(rawItems: unknown): CanteenOrderItem[] {
  const list = Array.isArray(rawItems) ? rawItems : [];
  const clean: CanteenOrderItem[] = [];
  for (const entry of list) {
    const id = typeof entry?.id === 'string' ? entry.id : '';
    const qty = Math.max(0, Math.min(20, Math.round(Number(entry?.qty) || 0)));
    if (MENU_BY_ID[id] && qty > 0) {
      clean.push({ id, qty });
    }
  }
  return clean;
}

function buildItemsKey(items: CanteenOrderItem[]): string {
  return [...items]
    .sort((a, b) => a.id.localeCompare(b.id))
    .map((item) => `${item.id}:${item.qty}`)
    .join('|');
}

interface PaymentTokenPayload {
  sessionId: string;
  rollNo: string;
  expectedAmount: number;
  itemsKey: string;
  expiresAt: number;
}

function signPaymentSession(payload: PaymentTokenPayload): string {
  const encoded = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const sig = crypto
    .createHmac('sha256', PAYMENT_HMAC_SECRET)
    .update(encoded)
    .digest('base64url');
  return `${encoded}.${sig}`;
}

function verifyPaymentSessionToken(token: string): PaymentTokenPayload | null {
  if (!token || !token.includes('.')) return null;
  const [encoded, sig] = token.split('.');
  if (!encoded || !sig) return null;
  const expectedSig = crypto
    .createHmac('sha256', PAYMENT_HMAC_SECRET)
    .update(encoded)
    .digest('base64url');
  const sigBuf = Buffer.from(sig);
  const expectedBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expectedBuf.length || !crypto.timingSafeEqual(sigBuf, expectedBuf)) {
    return null;
  }
  try {
    const parsed = JSON.parse(Buffer.from(encoded, 'base64url').toString('utf8')) as PaymentTokenPayload;
    if (
      typeof parsed?.sessionId !== 'string' ||
      typeof parsed?.rollNo !== 'string' ||
      typeof parsed?.expectedAmount !== 'number' ||
      typeof parsed?.itemsKey !== 'string' ||
      typeof parsed?.expiresAt !== 'number'
    ) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

function validateBankQrSubmission(params: {
  sessionId: string;
  sessionToken: string;
  rollNo: string;
  orderTotal: number;
  itemsKey: string;
  utr: string;
  paidAmount: number;
}): { ok: true; sessionId: string; utr: string } | { ok: false; status: number; error: string } {
  const { sessionId, sessionToken, rollNo, orderTotal, itemsKey, utr, paidAmount } = params;

  const decoded = verifyPaymentSessionToken(sessionToken);
  if (!decoded || decoded.sessionId !== sessionId) {
    return {
      ok: false,
      status: 400,
      error: 'Payment QR session is invalid or missing. Please refresh the payment QR and try again.',
    };
  }

  if (Date.now() > decoded.expiresAt) {
    return {
      ok: false,
      status: 400,
      error: 'Payment QR session expired. Please generate a fresh exact-amount QR.',
    };
  }

  if (decoded.rollNo !== rollNo) {
    return {
      ok: false,
      status: 400,
      error: 'Roll / Employee ID changed after generating the payment QR. Please verify with updated ID.',
    };
  }

  if (decoded.expectedAmount !== orderTotal || decoded.itemsKey !== itemsKey) {
    return {
      ok: false,
      status: 409,
      error: `Order items or bill changed (current bill ₹${orderTotal}). Please pay the exact ₹${orderTotal} QR.`,
    };
  }

  const stored = paymentSessions.get(sessionId);
  if (stored && stored.used) {
    return {
      ok: false,
      status: 409,
      error: 'This payment session has already been used to generate a bill.',
    };
  }

  if (!isValidUtr(utr)) {
    return {
      ok: false,
      status: 400,
      error: 'Enter the valid 12-digit UPI UTR / Reference number from your payment receipt.',
    };
  }

  if (usedUtrSet.has(utr)) {
    return {
      ok: false,
      status: 409,
      error: `UTR ${utr} has already been used for an earlier order or top-up.`,
    };
  }

  if (!Number.isFinite(paidAmount) || Math.round(paidAmount * 100) !== Math.round(orderTotal * 100)) {
    return {
      ok: false,
      status: 400,
      error: `Exact payment check failed: ordered bill is ₹${orderTotal}, but entered paid amount is ₹${
        Number.isFinite(paidAmount) ? paidAmount : 0
      }.`,
    };
  }

  return { ok: true, sessionId, utr };
}

function isItemInStock(id: string): boolean {
  return !outOfStockIdsSet.has(id);
}

function getOutOfStockIds(): string[] {
  return Array.from(outOfStockIdsSet);
}

function computeSlotsAvailability(): SlotAvailability[] {
  const counts: Record<BreakSlotId, number> = {
    express_15: 0,
    break_1030: 0,
    lunch_1230: 0,
    lunch_1315: 0,
    break_1530: 0,
  };

  for (const order of ordersStore) {
    if (order.status === 'queued' || order.status === 'cooking') {
      counts[order.slotId] = (counts[order.slotId] ?? 0) + 1;
    }
  }

  return BREAK_SLOTS.map((slot) => {
    const activeOrders = counts[slot.id] ?? 0;
    let crowdLevel: CrowdLevel = 'low';
    let crowdLabel = 'Low Crowd • 2 min wait';
    let waitMinutes = 2;

    if (activeOrders >= 7) {
      crowdLevel = 'high';
      crowdLabel = 'High Rush • 9 min wait';
      waitMinutes = 9;
    } else if (activeOrders >= 4) {
      crowdLevel = 'medium';
      crowdLabel = 'Filling Fast • 5 min wait';
      waitMinutes = 5;
    }

    return {
      ...slot,
      activeOrders,
      crowdLevel,
      crowdLabel,
      waitMinutes,
    };
  });
}

function generateOrderId(): string {
  for (let i = 0; i < 20; i++) {
    const candidate = `CB-${Math.floor(1000 + Math.random() * 8999)}`;
    if (!ordersStore.some((o) => o.id === candidate)) {
      return candidate;
    }
  }
  return `CB-${Date.now().toString().slice(-4)}`;
}

function estimateComboPrepMins(itemIds: string[]): number {
  const times = itemIds.map((id) => MENU_BY_ID[id]?.prepTimeMins ?? 3);
  return times.length > 0 ? Math.max(...times) : 3;
}

function matchesDiet(isVeg: boolean, diet: DietaryFilter): boolean {
  if (diet === 'veg') return isVeg;
  if (diet === 'non_veg') return !isVeg;
  return true;
}

function shuffleArray<T>(list: T[]): T[] {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function makeComboOption(
  title: string,
  itemIds: string[],
  budget: number,
  note: string,
  benefits: string[]
): RecommendedComboOption | null {
  const validIds = itemIds.filter((id) => Boolean(MENU_BY_ID[id]));
  if (validIds.length === 0) return null;
  const total = validIds.reduce((sum, id) => sum + MENU_BY_ID[id].price, 0);
  if (total > budget) return null;
  return {
    title,
    itemIds: validIds,
    total,
    totalPrepMins: estimateComboPrepMins(validIds),
    note,
    benefits,
  };
}

function scoreItemByMoodAndPreference(item: MenuItem, craving: string, budget: number): number {
  const text = craving.toLowerCase();
  const hay = `${item.name} ${item.description} ${item.tag} ${item.category}`.toLowerCase();
  let score = 0;

  // Direct token overlap with menu name/description/tag
  const tokens = text
    .split(/[^a-z0-9]+/)
    .filter((tok) => tok.length >= 3 && !['the', 'and', 'for', 'with', 'under', 'want', 'mood', 'eat', 'meal', 'some', 'have'].includes(tok));
  for (const tok of tokens) {
    if (hay.includes(tok)) score += 9;
  }

  // Mood / craving semantic buckets
  if (/spicy|crispy|chilli|fried|masala|tangy|pakora|cutlet|roll|samosa|kosha/.test(text)) {
    if (/chilli|kosha|pakora|cutlet|samosa|roll|aloo_dum|chana|egg_fry|lime/.test(item.id) || /spicy|crispy|masala/.test(hay)) {
      score += 8;
    }
  }
  if (/filling|heavy|hungry|lunch|dinner|thali|comfort|full|rice|meal/.test(text)) {
    if (item.category === 'main_course' || item.category === 'combos' || item.category === 'curry') {
      score += 8;
    }
  }
  if (/light|quick|fast|urgent|rush|5\s*min|10\s*min|break|snack/.test(text)) {
    if (item.prepTimeMins <= 4) score += 7;
    if (item.category === 'starter' || item.category === 'beverages' || item.category === 'desserts') score += 4;
  }
  if (/chai|tea|coffee|adda|rain|rainy|evening|chill|friends|story|stories/.test(text)) {
    if (/chai|coffee|samosa|cutlet|pakora|toast|cake|biscuit|parle|bourbon/.test(item.id) || item.category === 'beverages') {
      score += 9;
    }
  }
  if (/cool|cold|refresh|thirsty|summer|drink|hot weather|lassi|soda/.test(text)) {
    if (item.category === 'soft_drinks' || item.category === 'ice_cream' || item.id === 'cold_coffee' || item.id === 'lime_soda' || item.id === 'amul_lassi') {
      score += 9;
    }
  }
  if (/sweet|dessert|happy|treat|celebrat|ice|chocolate|brownie|doi|rosogolla|gulab/.test(text)) {
    if (item.category === 'desserts' || item.category === 'ice_cream') {
      score += 9;
    }
  }
  if (/protein|gym|energy|tired|study|exam|focus|brain/.test(text)) {
    if (/egg|chicken|fish|paneer|lassi|coffee|brain|protein|orsl/.test(item.id)) {
      score += 8;
    }
  }

  // Value relevance so ₹5 packets don't crowd out real meals on larger budgets
  if (budget >= 60 && item.price >= Math.min(20, budget * 0.3)) {
    score += 3;
  }

  // Subtle random jitter for variety on shuffle
  return score + Math.random() * 2.5;
}

function buildPreferenceReason(item: MenuItem, craving: string): string {
  const text = craving.toLowerCase();
  if (/spicy|crispy/.test(text) && (item.category === 'starter' || item.category === 'curry')) {
    return `Bold flavour • ~${item.prepTimeMins}m prep`;
  }
  if (/chai|coffee|adda|rain|evening|chill/.test(text) && (item.category === 'beverages' || item.category === 'starter')) {
    return `Adda classic • ~${item.prepTimeMins}m`;
  }
  if (/sweet|treat|cool|cold|ice/.test(text) && (item.category === 'ice_cream' || item.category === 'desserts' || item.category === 'soft_drinks')) {
    return `Mood refresher • ₹${item.price}`;
  }
  if (item.prepTimeMins <= 3) {
    return `Fastest ~${item.prepTimeMins}m pickup`;
  }
  return `${item.tag || item.category.replace('_', ' ')} • ~${item.prepTimeMins}m`;
}

function buildSeparateRecommendations(
  budget: number,
  craving: string,
  diet: DietaryFilter,
  preferredIds: string[] = [],
  preferredReasons: Record<string, string> = {}
): SeparateRecommendation[] {
  const text = craving.toLowerCase();
  const inferredVeg =
    diet === 'veg' ||
    (/(\bpure veg\b|\bveg only\b|\bvegetarian\b|\bsattvic\b)/.test(text) &&
      !/non-?veg|egg|chicken|fish/.test(text));
  const inferredNonVeg =
    diet === 'non_veg' ||
    (/non-?veg|\begg\b|\bchicken\b|\bfish\b/.test(text) && !/\bveg only\b|\bpure veg\b/.test(text));
  const effectiveDiet: DietaryFilter = inferredVeg ? 'veg' : inferredNonVeg ? 'non_veg' : diet;

  let pool = MENU_ITEMS.filter(
    (item) =>
      item.price <= budget &&
      item.category !== 'combos' &&
      isItemInStock(item.id) &&
      matchesDiet(item.isVeg, effectiveDiet)
  );
  if (pool.length === 0) {
    pool = MENU_ITEMS.filter(
      (item) => item.price <= budget && isItemInStock(item.id) && matchesDiet(item.isVeg, effectiveDiet)
    );
  }
  if (pool.length === 0) {
    pool = MENU_ITEMS.filter((item) => item.price <= budget && isItemInStock(item.id));
  }

  const ranked = [...pool].sort(
    (a, b) => scoreItemByMoodAndPreference(b, craving, budget) - scoreItemByMoodAndPreference(a, craving, budget)
  );

  const result: SeparateRecommendation[] = [];
  const usedIds = new Set<string>();

  for (const id of preferredIds) {
    const item = MENU_BY_ID[id];
    if (
      !item ||
      usedIds.has(id) ||
      item.price > budget ||
      !isItemInStock(id) ||
      !matchesDiet(item.isVeg, effectiveDiet)
    ) {
      continue;
    }
    usedIds.add(id);
    result.push({
      id,
      reason: preferredReasons[id]?.trim() || buildPreferenceReason(item, craving),
    });
    if (result.length >= 6) return result;
  }

  // Pick diverse categories first so user sees mains/starters/drinks/desserts separately
  const seenCats = new Set<string>();
  for (const item of ranked) {
    if (usedIds.has(item.id) || seenCats.has(item.category)) continue;
    usedIds.add(item.id);
    seenCats.add(item.category);
    result.push({ id: item.id, reason: buildPreferenceReason(item, craving) });
    if (result.length >= 6) return result;
  }

  for (const item of ranked) {
    if (usedIds.has(item.id)) continue;
    usedIds.add(item.id);
    result.push({ id: item.id, reason: buildPreferenceReason(item, craving) });
    if (result.length >= 6) break;
  }

  return result;
}

function buildShuffledComboOptions(
  budget: number,
  craving: string,
  diet: DietaryFilter = 'all',
  primaryOptions: RecommendedComboOption[] = []
): {
  itemIds: string[];
  total: number;
  note: string;
  benefits: string[];
  options: RecommendedComboOption[];
  separateItems: SeparateRecommendation[];
} {
  const text = craving.toLowerCase();
  const inferredVeg =
    diet === 'veg' ||
    (/(\bpure veg\b|\bveg only\b|\bvegetarian\b|paneer|samosa|puri|chai|coffee|biscuit|cake|lime|ice|dessert)/.test(text) &&
      !/egg|chicken|fish|non-?veg/.test(text));
  const inferredNonVeg =
    diet === 'non_veg' ||
    (/non-?veg|\begg\b|\bchicken\b|\bfish\b/.test(text) && !/\bveg only\b|\bpure veg\b/.test(text));
  const effectiveDiet: DietaryFilter = inferredVeg ? 'veg' : inferredNonVeg ? 'non_veg' : 'all';

  let available = MENU_ITEMS.filter(
    (item) =>
      item.price <= budget &&
      isItemInStock(item.id) &&
      matchesDiet(item.isVeg, effectiveDiet)
  );
  if (available.length === 0) {
    available = MENU_ITEMS.filter((item) => item.price <= budget && isItemInStock(item.id));
  }

  available = [...available].sort(
    (a, b) => scoreItemByMoodAndPreference(b, craving, budget) - scoreItemByMoodAndPreference(a, craving, budget)
  );

  const isDrinkOrSweet = (cat: string) =>
    cat === 'soft_drinks' || cat === 'beverages' || cat === 'ice_cream' || cat === 'desserts';

  // Keep mood-best items at the top while adding variety via partial bucket shuffling
  const topMains = available.filter(
    (i) =>
      i.category === 'combos' ||
      i.category === 'main_course' ||
      i.category === 'curry' ||
      i.category === 'starter'
  );
  const popularMain = [...topMains.slice(0, 4), ...shuffleArray(topMains.slice(4))];
  const fastExpress = shuffleArray(available.filter((i) => i.prepTimeMins <= 4));
  const allSides = available.filter((i) => isDrinkOrSweet(i.category));
  const sides = [...allSides.slice(0, 3), ...shuffleArray(allSides.slice(3))];
  const curries = shuffleArray(available.filter((i) => i.category === 'curry'));
  const breads = shuffleArray(
    available.filter((i) => i.id === 'paratha_curry' || i.id === 'puri')
  );
  const prebuiltCombos = shuffleArray(available.filter((i) => i.category === 'combos'));

  const options: RecommendedComboOption[] = [];
  const seenKeys = new Set<string>();

  const tryPush = (opt: RecommendedComboOption | null) => {
    if (!opt || opt.itemIds.length === 0) return;
    const key = [...opt.itemIds].sort().join('+');
    if (seenKeys.has(key)) return;
    seenKeys.add(key);
    options.push(opt);
  };

  for (const prim of primaryOptions) {
    tryPush(prim);
  }

  // Candidate 1: Student Saver Pre-built Combo + optional small side/drink
  if (prebuiltCombos[0]) {
    const base = prebuiltCombos[0];
    const rem = budget - base.price;
    const extra = sides.find((s) => s.price <= rem && s.id !== base.id);
    const ids = extra ? [base.id, extra.id] : [base.id];
    const prep = estimateComboPrepMins(ids);
    tryPush(
      makeComboOption(
        'Campus Value Combo',
        ids,
        budget,
        `Shuffled popular student combo ready in ~${prep} mins.`,
        [
          `Includes bundled canteen favourites ready in ~${prep} mins.`,
          'Pre-bundled pricing saves money compared to single orders.',
          'Ideal balanced pick within your campus budget.',
        ]
      )
    );
  }

  // Candidate 2: Popular Main/Starter + Refreshing Drink / Ice Cream / Dessert
  for (const main of popularMain.slice(0, 6)) {
    if (options.length >= 4) break;
    const rem = budget - main.price;
    const side = sides.find((s) => s.price <= rem && s.id !== main.id);
    const ids = side ? [main.id, side.id] : [main.id];
    const prep = estimateComboPrepMins(ids);
    tryPush(
      makeComboOption(
        side ? `${main.name.split(' ')[0]} & Refreshment` : `Popular ${main.name}`,
        ids,
        budget,
        side
          ? `${main.name} paired with ${side.name} for ₹${main.price + side.price}.`
          : `Satisfying single favourite ready in ~${prep} mins.`,
        [
          `Freshly prepared in ~${prep} mins to fit campus schedules.`,
          'Balances hearty energy with refreshing beverage or sweet finish.',
          `Fits comfortably under your ₹${budget} cap.`,
        ]
      )
    );
  }

  // Candidate 3: Curry + Paratha/Puri pairing if budget allows
  if (options.length < 4 && curries[0]) {
    const c = curries[0];
    const b = breads.find((br) => br.price <= budget - c.price);
    const ids = b ? [c.id, b.id] : [c.id];
    const prep = estimateComboPrepMins(ids);
    tryPush(
      makeComboOption(
        b ? 'Curry & Bread Pairing' : 'Fresh Kitchen Curry Pick',
        ids,
        budget,
        b ? `Hot ${c.name} teamed up with ${b.name}.` : `Fresh ${c.name} from today's kettle.`,
        [
          `Warm homestyle curry prepared fresh in ~${prep} mins.`,
          'Great comfort meal option for students, faculty & staff.',
          'Provides steady energy for afternoon classes or office hours.',
        ]
      )
    );
  }

  // Candidate 4: Ultra-fast 1-4 min Express Pick + second fast item
  if (options.length < 4 && fastExpress[0]) {
    const f1 = fastExpress[0];
    const f2 = fastExpress.find((x) => x.id !== f1.id && x.price <= budget - f1.price);
    const ids = f2 ? [f1.id, f2.id] : [f1.id];
    const prep = estimateComboPrepMins(ids);
    tryPush(
      makeComboOption(
        'Express Grab-and-Go',
        ids,
        budget,
        `Quick ~${prep} min pickup option when rushing between sessions.`,
        [
          `Ready in ~${prep} mins — zero counter delay.`,
          'Light, energising break pairing that keeps focus sharp.',
          'Transparent canteen & MRP rates.',
        ]
      )
    );
  }

  // Ensure up to 4 varied picks using any remaining shuffled combinations
  const shuffledAll = shuffleArray(available);
  for (let i = 0; i < shuffledAll.length && options.length < 4; i++) {
    const first = shuffledAll[i];
    const second = shuffledAll.find(
      (cand) => cand.id !== first.id && first.price + cand.price <= budget
    );
    const ids = second ? [first.id, second.id] : [first.id];
    const prep = estimateComboPrepMins(ids);
    tryPush(
      makeComboOption(
        'Shuffled Canteen Favourite',
        ids,
        budget,
        `Popular campus pick ready in ~${prep} mins.`,
        [
          `Prepared in ~${prep} mins for quick break turnaround.`,
          'Freshly selected from popular in-stock items.',
          `Fits within your ₹${budget} budget cleanly.`,
        ]
      )
    );
  }

  const firstOpt = options[0] ?? {
    title: 'Quick Campus Pick',
    itemIds: [],
    total: 0,
    totalPrepMins: 3,
    note: 'No in-stock items matched your exact budget.',
    benefits: [
      'Try increasing your budget slightly for more options.',
      'Check Veg/Non-Veg filter settings on the menu.',
      'Browse Special Combos for bundled student savings.',
    ],
  };

  return {
    itemIds: firstOpt.itemIds,
    total: firstOpt.total,
    note: firstOpt.note,
    benefits: firstOpt.benefits,
    options: options.slice(0, 4),
    separateItems: buildSeparateRecommendations(budget, craving, effectiveDiet),
  };
}

app.get('/api/health', (_req, res) => {
  res.json({ ok: true });
});

app.get('/api/slots', (_req, res) => {
  res.json({ slots: computeSlotsAvailability(), outOfStockIds: getOutOfStockIds() });
});

app.get('/api/stock', (_req, res) => {
  res.json({ outOfStockIds: getOutOfStockIds() });
});

app.patch('/api/stock/:id', (req, res) => {
  const id = req.params.id;
  if (!MENU_BY_ID[id]) {
    res.status(404).json({ error: 'Menu item not found.' });
    return;
  }
  const inStock = req.body?.inStock;
  if (typeof inStock !== 'boolean') {
    res.status(400).json({ error: 'Boolean "inStock" field is required.' });
    return;
  }
  if (inStock) {
    outOfStockIdsSet.delete(id);
  } else {
    outOfStockIdsSet.add(id);
  }
  res.json({
    id,
    inStock,
    outOfStockIds: getOutOfStockIds(),
  });
});

app.get('/api/orders', (req, res) => {
  const rollNo = typeof req.query.rollNo === 'string' ? req.query.rollNo.trim().toLowerCase() : '';
  const slotId = typeof req.query.slotId === 'string' ? req.query.slotId.trim() : '';

  let list = [...ordersStore];
  if (rollNo) {
    list = list.filter((order) => order.rollNo.toLowerCase() === rollNo);
  }
  if (slotId) {
    list = list.filter((order) => order.slotId === slotId);
  }

  res.json({
    orders: list,
    slots: computeSlotsAvailability(),
    outOfStockIds: getOutOfStockIds(),
  });
});

app.get('/api/orders/:id', (req, res) => {
  const id = req.params.id.replace(/^#/, '').toUpperCase();
  const order = ordersStore.find((o) => o.id.toUpperCase() === id);
  if (!order) {
    res.status(404).json({ error: 'Order pass not found.' });
    return;
  }
  res.json({ order });
});

app.get('/api/wallet/:rollNo', (req, res) => {
  const rollNo = decodeURIComponent(req.params.rollNo || '').trim().toUpperCase();
  if (!rollNo) {
    res.status(400).json({ error: 'Roll Number or Employee ID is required.' });
    return;
  }
  const wallet = getOrCreateWallet(rollNo);
  res.json({ wallet });
});

app.post('/api/wallet/:rollNo/topup', (req, res) => {
  const rollNo = decodeURIComponent(req.params.rollNo || '').trim().toUpperCase();
  if (!rollNo) {
    res.status(400).json({ error: 'Roll Number or Employee ID is required.' });
    return;
  }
  const rawAmount = Math.round(Number(req.body?.amount));
  if (!Number.isFinite(rawAmount) || rawAmount < 10 || rawAmount > 5000) {
    res.status(400).json({ error: 'Top-up amount must be between ₹10 and ₹5,000.' });
    return;
  }
  const methodLabel =
    typeof req.body?.methodLabel === 'string' && req.body.methodLabel.trim()
      ? req.body.methodLabel.trim().slice(0, 60)
      : 'IPPB Bank QR (UPI)';
  const requiresUtr = Boolean(req.body?.requiresUtr);
  const utr = normalizeUtr(req.body?.utr);
  const paidAmount = Number(req.body?.paidAmount ?? rawAmount);

  if (requiresUtr || utr.length > 0) {
    if (!isValidUtr(utr)) {
      res.status(400).json({ error: 'Please enter the valid 12-digit UPI UTR number after paying via Bank QR.' });
      return;
    }
    if (usedUtrSet.has(utr)) {
      res.status(409).json({ error: `UTR ${utr} has already been used. Please enter a new transaction UTR.` });
      return;
    }
    if (!Number.isFinite(paidAmount) || Math.round(paidAmount) !== rawAmount) {
      res.status(400).json({
        error: `Exact amount mismatch: top-up is ₹${rawAmount}, but paid amount is ₹${
          Number.isFinite(paidAmount) ? paidAmount : 0
        }.`,
      });
      return;
    }
    usedUtrSet.add(utr);
  }

  const wallet = getOrCreateWallet(rollNo);
  const nowStr = `Today, ${new Date().toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
  })}`;

  wallet.balance += rawAmount;
  const tx: WalletTransaction = {
    id: `WTX-${Math.floor(1000 + Math.random() * 8999)}`,
    type: 'credit',
    amount: rawAmount,
    title: `Added ₹${rawAmount} to Wallet`,
    methodLabel: utr ? `${methodLabel} • UTR ${utr}` : methodLabel,
    createdAt: nowStr,
  };
  wallet.transactions.unshift(tx);

  res.status(200).json({ wallet, transaction: tx });
});

app.post('/api/payments/session', (req, res) => {
  const rollNo = typeof req.body?.rollNo === 'string' ? req.body.rollNo.trim().toUpperCase() : '';
  if (!rollNo) {
    res.status(400).json({ error: 'Roll Number or Employee ID is required to lock your payment QR.' });
    return;
  }

  const cleanItems = sanitizeOrderItems(req.body?.items);
  if (cleanItems.length === 0) {
    res.status(400).json({ error: 'Cart must contain at least one valid menu item.' });
    return;
  }

  const unavailableItems = cleanItems
    .filter(({ id }) => !isItemInStock(id))
    .map(({ id }) => MENU_BY_ID[id]?.name ?? id);
  if (unavailableItems.length > 0) {
    res.status(409).json({
      error: `Out of Stock: ${unavailableItems.join(', ')}. Please remove unavailable items first.`,
      outOfStockIds: getOutOfStockIds(),
    });
    return;
  }

  const expectedAmount = calculateItemsTotal(cleanItems);
  const itemsKey = buildItemsKey(cleanItems);
  const sessionId = `ABPAY-${Math.floor(100000 + Math.random() * 899999)}`;
  const expiresAt = Date.now() + 30 * 60_000;

  const sessionToken = signPaymentSession({
    sessionId,
    rollNo,
    expectedAmount,
    itemsKey,
    expiresAt,
  });

  paymentSessions.set(sessionId, {
    sessionId,
    rollNo,
    expectedAmount,
    itemsKey,
    expiresAt,
    used: false,
  });

  const session: BankPaymentSession = {
    sessionId,
    sessionToken,
    expectedAmount,
    upiDeepLink: buildBankUpiUri(expectedAmount, sessionId, 'Abartan Bill'),
    bankName: BANK_QR_CONFIG.bankName,
    accountHolder: BANK_QR_CONFIG.accountHolder,
    maskedUpiId: BANK_QR_CONFIG.maskedUpiId,
    staticQrImage: BANK_QR_CONFIG.staticQrImage,
    expiresAt,
  };

  res.status(201).json({ session });
});

app.post('/api/payments/verify', (req, res) => {
  const rollNo = typeof req.body?.rollNo === 'string' ? req.body.rollNo.trim().toUpperCase() : '';
  const sessionId = typeof req.body?.sessionId === 'string' ? req.body.sessionId.trim() : '';
  const sessionToken = typeof req.body?.sessionToken === 'string' ? req.body.sessionToken.trim() : '';
  const utr = normalizeUtr(req.body?.utr);
  const paidAmount = Number(req.body?.paidAmount);
  const cleanItems = sanitizeOrderItems(req.body?.items);

  if (!rollNo || cleanItems.length === 0) {
    res.status(400).json({ error: 'Roll Number and valid order items are required.' });
    return;
  }

  const orderTotal = calculateItemsTotal(cleanItems);
  const check = validateBankQrSubmission({
    sessionId,
    sessionToken,
    rollNo,
    orderTotal,
    itemsKey: buildItemsKey(cleanItems),
    utr,
    paidAmount,
  });

  if (!check.ok) {
    res.status(check.status).json({ verified: false, error: check.error });
    return;
  }

  res.status(200).json({
    verified: true,
    sessionId: check.sessionId,
    utr: check.utr,
    expectedAmount: orderTotal,
    bankName: BANK_QR_CONFIG.bankName,
    accountHolder: BANK_QR_CONFIG.accountHolder,
  });
});

app.post('/api/orders', (req, res) => {
  const studentName = typeof req.body?.studentName === 'string' ? req.body.studentName.trim() : '';
  const rollNo = typeof req.body?.rollNo === 'string' ? req.body.rollNo.trim().toUpperCase() : '';
  const department =
    typeof req.body?.department === 'string' ? req.body.department.trim().toUpperCase() : 'GEN';
  const memberType: CampusDesignation =
    req.body?.memberType === 'professor' || req.body?.memberType === 'staff'
      ? req.body.memberType
      : 'student';
  const orderMode: OrderMode = req.body?.orderMode === 'instant' ? 'instant' : 'class_preorder';
  const requestedSlotId = (req.body?.slotId as BreakSlotId) || 'express_15';
  const slot = BREAK_SLOT_BY_ID[requestedSlotId] ?? BREAK_SLOT_BY_ID.express_15;
  const rawArrival = typeof req.body?.arrivalTime === 'string' ? req.body.arrivalTime.trim() : '';
  const arrivalTime =
    orderMode === 'instant' ? 'Waiting in Canteen' : rawArrival || slot.shortLabel;

  const paymentMethod = req.body?.paymentMethod === 'wallet' ? 'wallet' : 'upi';
  let paymentMethodLabel =
    typeof req.body?.paymentMethodLabel === 'string' && req.body.paymentMethodLabel.trim()
      ? req.body.paymentMethodLabel.trim()
      : 'IPPB Bank QR (UPI Verified)';
  let transactionRef =
    typeof req.body?.transactionRef === 'string' && req.body.transactionRef.trim()
      ? req.body.transactionRef.trim()
      : `TXN${Math.floor(10000000 + Math.random() * 89999999)}`;

  if (!studentName || !rollNo) {
    res.status(400).json({ error: 'Student Name and College Roll Number are required.' });
    return;
  }

  if (orderMode === 'class_preorder' && !BREAK_SLOT_BY_ID[requestedSlotId]) {
    res.status(400).json({ error: 'Please select a valid Break Slot for Class Pre-Order.' });
    return;
  }

  const cleanItems = sanitizeOrderItems(req.body?.items);

  if (cleanItems.length === 0) {
    res.status(400).json({ error: 'Your order must include at least one valid menu item.' });
    return;
  }

  const unavailableItems = cleanItems
    .filter(({ id }) => !isItemInStock(id))
    .map(({ id }) => MENU_BY_ID[id]?.name ?? id);

  if (unavailableItems.length > 0) {
    res.status(409).json({
      error: `Out of Stock: ${unavailableItems.join(', ')}. Please remove unavailable items and try again.`,
      outOfStockIds: getOutOfStockIds(),
    });
    return;
  }

  const orderTotal = calculateItemsTotal(cleanItems);
  const nowStr = new Date().toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
  });

  const orderId = generateOrderId();
  let updatedWallet: WalletAccount | undefined;

  if (paymentMethod === 'wallet') {
    const wallet = getOrCreateWallet(rollNo);
    if (wallet.balance < orderTotal) {
      res.status(409).json({
        error: `Insufficient Canteen Wallet balance (₹${wallet.balance}). Add ₹${
          orderTotal - wallet.balance
        } more or pay via IPPB Bank QR.`,
        wallet,
      });
      return;
    }
    wallet.balance -= orderTotal;
    wallet.transactions.unshift({
      id: `WTX-${Math.floor(1000 + Math.random() * 8999)}`,
      type: 'debit',
      amount: orderTotal,
      title: `Paid for Order #${orderId}`,
      methodLabel: 'Canteen Wallet',
      orderId,
      createdAt: `Today, ${nowStr}`,
    });
    updatedWallet = wallet;
    paymentMethodLabel = 'Canteen Wallet (Verified)';
  } else {
    const sessionId =
      typeof req.body?.paymentSessionId === 'string' ? req.body.paymentSessionId.trim() : '';
    const sessionToken =
      typeof req.body?.paymentSessionToken === 'string' ? req.body.paymentSessionToken.trim() : '';
    const utr = normalizeUtr(req.body?.utr);
    const paidAmount = Number(req.body?.paidAmount);

    const check = validateBankQrSubmission({
      sessionId,
      sessionToken,
      rollNo,
      orderTotal,
      itemsKey: buildItemsKey(cleanItems),
      utr,
      paidAmount,
    });

    if (!check.ok) {
      res.status(check.status).json({ error: check.error });
      return;
    }

    usedUtrSet.add(check.utr);
    const stored = paymentSessions.get(check.sessionId);
    if (stored) {
      stored.used = true;
      stored.verifiedUtr = check.utr;
    }
    paymentMethodLabel = `${BANK_QR_CONFIG.bankName} QR • Exact ₹${orderTotal} Verified`;
    transactionRef = `UTR-${check.utr}`;
  }

  const newOrder: CanteenOrder = {
    id: orderId,
    studentName,
    rollNo,
    department: department || 'GEN',
    memberType,
    orderMode,
    arrivalTime,
    slotId: orderMode === 'instant' ? 'express_15' : slot.id,
    slotLabel: orderMode === 'instant' ? 'Instant Counter Pickup' : slot.label,
    items: cleanItems,
    total: orderTotal,
    status: 'queued',
    paymentMethodLabel,
    transactionRef,
    createdAt: `Today, ${nowStr}`,
    updatedAt: `Today, ${nowStr}`,
  };

  ordersStore.unshift(newOrder);

  res.status(201).json({
    order: newOrder,
    slots: computeSlotsAvailability(),
    ...(updatedWallet ? { wallet: updatedWallet } : {}),
  });
});

app.patch('/api/orders/:id/status', (req, res) => {
  const id = req.params.id.replace(/^#/, '').toUpperCase();
  const nextStatus = req.body?.status as OrderStatus;

  if (!['queued', 'cooking', 'ready', 'collected'].includes(nextStatus)) {
    res.status(400).json({ error: 'Invalid status. Must be queued, cooking, ready, or collected.' });
    return;
  }

  const order = ordersStore.find((o) => o.id.toUpperCase() === id);
  if (!order) {
    res.status(404).json({ error: 'Order not found.' });
    return;
  }

  order.status = nextStatus;
  order.updatedAt = `Today, ${new Date().toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
  })}`;

  res.json({
    order,
    slots: computeSlotsAvailability(),
  });
});

// Anonymous Feedback Routes (zero student identity fields accepted or exposed)
app.get('/api/feedback', (req, res) => {
  const category = typeof req.query.category === 'string' ? req.query.category.trim() : '';
  const status = typeof req.query.status === 'string' ? req.query.status.trim() : '';

  let reports = [...feedbackStore];
  if (category && VALID_FEEDBACK_CATEGORIES.includes(category as FeedbackCategory)) {
    reports = reports.filter((r) => r.category === category);
  }
  if (status && VALID_FEEDBACK_STATUSES.includes(status as FeedbackStatus)) {
    reports = reports.filter((r) => r.status === status);
  }

  res.json({
    reports,
    summary: computeFeedbackSummary(),
  });
});

app.get('/api/feedback/track/:id', (req, res) => {
  const id = req.params.id.replace(/^#/, '').trim().toUpperCase();
  const report = feedbackStore.find((f) => f.id.toUpperCase() === id);
  if (!report) {
    res.status(404).json({ error: 'Anonymous report code not found.' });
    return;
  }
  res.json({ report });
});

app.post('/api/feedback', (req, res) => {
  const category = req.body?.category as FeedbackCategory;
  const severity = (req.body?.severity as FeedbackSeverity) || 'medium';
  const rawArea = typeof req.body?.areaOrItem === 'string' ? req.body.areaOrItem.trim() : '';
  const rawHappenedAt = typeof req.body?.happenedAt === 'string' ? req.body.happenedAt.trim() : '';
  const rawDescription =
    typeof req.body?.description === 'string' ? req.body.description.trim() : '';

  if (!VALID_FEEDBACK_CATEGORIES.includes(category)) {
    res.status(400).json({ error: 'Please select a valid issue category.' });
    return;
  }
  if (!VALID_FEEDBACK_SEVERITIES.includes(severity)) {
    res.status(400).json({ error: 'Please select a valid severity level.' });
    return;
  }
  if (rawDescription.length < 10) {
    res.status(400).json({
      error: 'Please describe the issue in at least 10 characters so the canteen team can fix it.',
    });
    return;
  }

  const nowStr = `Today, ${new Date().toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
  })}`;

  const report: AnonymousFeedback = {
    id: generateFeedbackId(),
    category,
    severity,
    areaOrItem: rawArea.slice(0, 80) || 'General Canteen Counter',
    happenedAt: rawHappenedAt.slice(0, 60) || 'Recent Visit',
    description: rawDescription.slice(0, 1000),
    status: 'new',
    createdAt: nowStr,
    updatedAt: nowStr,
  };

  feedbackStore.unshift(report);

  res.status(201).json({
    report,
    summary: computeFeedbackSummary(),
  });
});

app.patch('/api/feedback/:id/status', (req, res) => {
  const id = req.params.id.replace(/^#/, '').trim().toUpperCase();
  const nextStatus = req.body?.status as FeedbackStatus;
  const rawNote =
    typeof req.body?.authorityNote === 'string' ? req.body.authorityNote.trim().slice(0, 240) : '';

  if (!VALID_FEEDBACK_STATUSES.includes(nextStatus)) {
    res.status(400).json({ error: 'Invalid status. Must be new, under_review, or resolved.' });
    return;
  }

  const report = feedbackStore.find((f) => f.id.toUpperCase() === id);
  if (!report) {
    res.status(404).json({ error: 'Feedback report not found.' });
    return;
  }

  report.status = nextStatus;
  if (rawNote) {
    report.authorityNote = rawNote;
  }
  report.updatedAt = `Today, ${new Date().toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
  })}`;

  res.json({
    report,
    summary: computeFeedbackSummary(),
  });
});

// Item Ratings & Student Feedback Routes
app.get('/api/reviews', (_req, res) => {
  res.json({ summaries: getAllReviewSummaries() });
});

app.get('/api/reviews/:itemId', (req, res) => {
  const itemId = req.params.itemId;
  if (!MENU_BY_ID[itemId]) {
    res.status(404).json({ error: 'Menu item not found.' });
    return;
  }
  const reviews = itemReviewsStore[itemId] ?? [];
  res.json({
    itemId,
    summary: getItemRatingSummary(itemId),
    reviews,
  });
});

app.post('/api/reviews/:itemId', (req, res) => {
  const itemId = req.params.itemId;
  if (!MENU_BY_ID[itemId]) {
    res.status(404).json({ error: 'Menu item not found.' });
    return;
  }

  const rawRating = Math.round(Number(req.body?.rating));
  if (!Number.isFinite(rawRating) || rawRating < 1 || rawRating > 5) {
    res.status(400).json({ error: 'Rating must be between 1 and 5 stars.' });
    return;
  }

  const isAnonymous = Boolean(req.body?.isAnonymous);
  const rawName = typeof req.body?.authorName === 'string' ? req.body.authorName.trim() : '';
  const rawDept = typeof req.body?.department === 'string' ? req.body.department.trim() : '';
  const firstName = rawName.split(/\s+/)[0] || 'Student';
  const authorLabel = isAnonymous
    ? 'Anonymous Student'
    : rawDept
      ? `${firstName} • ${rawDept.toUpperCase()}`
      : firstName;

  const rawComment = typeof req.body?.comment === 'string' ? req.body.comment.trim() : '';
  if (rawComment.length < 3) {
    res.status(400).json({ error: 'Please share a short comment (at least 3 characters).' });
    return;
  }

  const nowStr = `Today, ${new Date().toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
  })}`;

  const review: ItemReview = {
    id: `REV-${Math.floor(1000 + Math.random() * 8999)}`,
    itemId,
    authorLabel: authorLabel.slice(0, 50),
    rating: rawRating,
    comment: rawComment.slice(0, 400),
    createdAt: nowStr,
  };

  if (!itemReviewsStore[itemId]) {
    itemReviewsStore[itemId] = [];
  }
  itemReviewsStore[itemId].unshift(review);

  res.status(201).json({
    review,
    summary: getItemRatingSummary(itemId),
    reviews: itemReviewsStore[itemId],
  });
});

async function handleRecommendCombo(req: express.Request, res: express.Response) {
  const rawBudget = Number(req.body?.budget);
  const budget = Number.isFinite(rawBudget) ? Math.max(5, Math.min(1000, Math.round(rawBudget))) : 100;
  const craving =
    typeof req.body?.craving === 'string'
      ? req.body.craving.trim()
      : typeof req.body?.preference === 'string'
        ? req.body.preference.trim()
        : '';
  const diet: DietaryFilter =
    req.body?.diet === 'veg' ? 'veg' : req.body?.diet === 'non_veg' ? 'non_veg' : 'all';

  if (!ai) {
    const fallback = buildShuffledComboOptions(budget, craving, diet);
    res.json({
      budget,
      ...fallback,
      totalPrepMins: estimateComboPrepMins(fallback.itemIds),
      source: 'fallback',
    });
    return;
  }

  const availableMenu = shuffleArray(
    MENU_ITEMS.filter((item) => item.price <= budget && isItemInStock(item.id) && matchesDiet(item.isVeg, diet))
  );
  if (availableMenu.length === 0) {
    const fallback = buildShuffledComboOptions(budget, craving, diet);
    res.json({
      budget,
      ...fallback,
      totalPrepMins: estimateComboPrepMins(fallback.itemIds),
      source: 'fallback',
    });
    return;
  }

  const menuCatalog = availableMenu
    .map(
      (item) =>
        `- id: "${item.id}", name: "${item.name}", dietary: "${item.isVeg ? 'Veg' : 'Non-Veg'}", price: ₹${item.price}, prepTime: ${item.prepTimeMins} mins, category: "${item.category}", tag: "${item.tag}"`
    )
    .join('\n');

  const dietNote =
    diet === 'veg'
      ? 'STRICTLY VEGETARIAN (only pick dietary: "Veg" items).'
      : diet === 'non_veg'
        ? 'PREFER NON-VEG ITEMS (highlight egg/fish/chicken options from dietary: "Non-Veg").'
        : 'Any Veg or Non-Veg items matching the customer preference & mood.';

  const prompt = `You are a helpful College Canteen Meal Planner for আবর্তন (GCETTS College Canteen).
Only pick items from this official menu (all <= ₹${budget} and in stock):
${menuCatalog}

Customer budget: ₹${budget}
Dietary preference: ${dietNote}
Customer mood, craving & details: "${craving || 'Popular balanced campus meal & snack under budget'}"

Instructions:
1. Return BOTH:
   - "combos": 2 to 3 distinct multi-item meal combinations tailored to the customer's mood/craving. Each combo's total price MUST be <= ₹${budget}.
   - "separateItems": 4 to 6 individual standalone menu items (itemId + short reason <= 8 words) matching the mood/craving & <= ₹${budget} each, across varied categories (e.g. main/starter, drink, dessert) when available.
2. Only use valid item IDs from the list above.
3. For each combo give "title", "itemIds", "summary" (1 sentence), and 3 short "benefits" (max 10 words each).`;

  try {
    const geminiCall = ai.models.generateContent({
      model: 'gemini-3.5-flash-lite',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            combos: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  title: { type: Type.STRING },
                  itemIds: { type: Type.ARRAY, items: { type: Type.STRING } },
                  summary: { type: Type.STRING },
                  benefits: { type: Type.ARRAY, items: { type: Type.STRING } },
                },
                required: ['title', 'itemIds', 'summary', 'benefits'],
              },
            },
            separateItems: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.STRING },
                  reason: { type: Type.STRING },
                },
                required: ['id', 'reason'],
              },
            },
          },
          required: ['combos', 'separateItems'],
        },
      },
    });

    const timeoutPromise = new Promise<null>((resolve) => {
      setTimeout(() => resolve(null), 5500);
    });

    const response = await Promise.race([geminiCall, timeoutPromise]);

    if (!response) {
      const fallback = buildShuffledComboOptions(budget, craving, diet);
      res.json({
        budget,
        ...fallback,
        totalPrepMins: estimateComboPrepMins(fallback.itemIds),
        source: 'fallback',
      });
      return;
    }

    const parsed = JSON.parse((response.text ?? '{}').trim()) as {
      combos?: Array<{
        title?: string;
        itemIds?: string[];
        summary?: string;
        benefits?: string[];
      }>;
      separateItems?: Array<{ id?: string; reason?: string }>;
    };

    const fallbackBenefits = [
      'Balanced campus energy to keep you focused through classes.',
      'Freshly prepared canteen pairing tailored to your mood & budget.',
      'Transparent student-friendly rates directly from our kitchen.',
    ];

    const aiCombos: RecommendedComboOption[] = [];
    for (const rawCombo of parsed.combos ?? []) {
      const validIds = (rawCombo.itemIds ?? []).filter(
        (id) =>
          Boolean(MENU_BY_ID[id]) &&
          isItemInStock(id) &&
          matchesDiet(MENU_BY_ID[id].isVeg, diet)
      );
      const boundedIds: string[] = [];
      let runningTotal = 0;
      for (const id of validIds) {
        const price = MENU_BY_ID[id].price;
        if (runningTotal + price <= budget) {
          boundedIds.push(id);
          runningTotal += price;
        }
      }
      if (boundedIds.length === 0) continue;

      const rawBenefits = Array.isArray(rawCombo.benefits)
        ? rawCombo.benefits
            .map((b) => (typeof b === 'string' ? b.replace(/^[-•*\s]+/, '').trim() : ''))
            .filter(Boolean)
            .slice(0, 3)
        : [];
      const benefits =
        rawBenefits.length === 3
          ? rawBenefits
          : [...rawBenefits, ...fallbackBenefits].slice(0, 3);

      aiCombos.push({
        title: rawCombo.title?.trim() || 'AI Mood Pick',
        itemIds: boundedIds,
        total: runningTotal,
        totalPrepMins: estimateComboPrepMins(boundedIds),
        note: rawCombo.summary?.trim() || 'Paired from the আবর্তন menu for your mood & budget.',
        benefits,
      });
    }

    const preferredSepIds: string[] = [];
    const preferredSepReasons: Record<string, string> = {};
    for (const entry of parsed.separateItems ?? []) {
      const id = typeof entry?.id === 'string' ? entry.id.trim() : '';
      if (!id) continue;
      preferredSepIds.push(id);
      if (typeof entry?.reason === 'string' && entry.reason.trim()) {
        preferredSepReasons[id] = entry.reason.trim();
      }
    }

    const multi = buildShuffledComboOptions(budget, craving, diet, aiCombos);
    const mergedSeparate = buildSeparateRecommendations(
      budget,
      craving,
      diet,
      preferredSepIds,
      preferredSepReasons
    );

    const lead = multi.options[0];
    res.json({
      budget,
      itemIds: lead?.itemIds ?? [],
      total: lead?.total ?? 0,
      totalPrepMins: lead?.totalPrepMins ?? 3,
      note: lead?.note ?? 'Freshly paired from the আবর্তন menu.',
      benefits: lead?.benefits ?? fallbackBenefits,
      options: multi.options,
      separateItems: mergedSeparate,
      source: aiCombos.length > 0 || preferredSepIds.length > 0 ? 'gemini' : 'fallback',
    });
  } catch {
    const fallback = buildShuffledComboOptions(budget, craving, diet);
    res.json({
      budget,
      ...fallback,
      totalPrepMins: estimateComboPrepMins(fallback.itemIds),
      source: 'fallback',
    });
  }
}

app.post('/api/recommend', handleRecommendCombo);
app.post('/api/suggest-combo', handleRecommendCombo);

async function startServer() {
  const isProd = process.env.NODE_ENV === 'production';

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    const assetsPath = path.resolve(__dirname, 'src', 'assets');
    app.use('/src/assets', express.static(assetsPath));
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`আবর্তন GCETTS Canteen server running on http://0.0.0.0:${PORT}`);
  });
}

if (!process.env.VERCEL) {
  startServer();
}

export { app };
export default app;
