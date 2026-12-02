export type MenuCategory =
  | 'combos'
  | 'main_course'
  | 'starter'
  | 'curry'
  | 'soft_drinks'
  | 'beverages'
  | 'ice_cream'
  | 'desserts';

export type DietaryFilter = 'all' | 'veg' | 'non_veg';

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  banglaLine: string;
  price: number;
  regularPrice?: number;
  comboIncludes?: string[];
  mrp?: number;
  prepTimeMins: number;
  category: MenuCategory;
  isVeg: boolean;
  tag: string;
  tagTone: 'green' | 'gold';
  image: string;
  alt: string;
}

export type BreakSlotId =
  | 'express_15'
  | 'break_1030'
  | 'lunch_1230'
  | 'lunch_1315'
  | 'break_1530';

export interface BreakSlotConfig {
  id: BreakSlotId;
  label: string;
  shortLabel: string;
  window: string;
}

export type CrowdLevel = 'low' | 'medium' | 'high';

export interface SlotAvailability extends BreakSlotConfig {
  activeOrders: number;
  crowdLevel: CrowdLevel;
  crowdLabel: string;
  waitMinutes: number;
}

export type OrderStatus = 'queued' | 'cooking' | 'ready' | 'collected';

export type OrderMode = 'instant' | 'class_preorder';

export type AppRole = 'student' | 'authority';

export type CampusDesignation = 'student' | 'professor' | 'staff';

export function getDesignationBadge(memberType?: CampusDesignation): string {
  if (memberType === 'professor') return 'Professor';
  if (memberType === 'staff') return 'College Staff';
  return 'Student';
}

export interface RecommendedComboOption {
  title: string;
  itemIds: string[];
  total: number;
  totalPrepMins: number;
  note: string;
  benefits: string[];
}

export interface SeparateRecommendation {
  id: string;
  reason: string;
}

export type WalletTransactionType = 'credit' | 'debit';

export interface WalletTransaction {
  id: string;
  type: WalletTransactionType;
  amount: number;
  title: string;
  methodLabel: string;
  orderId?: string;
  createdAt: string;
}

export interface WalletAccount {
  rollNo: string;
  balance: number;
  transactions: WalletTransaction[];
}

export const BANK_QR_CONFIG = {
  bankName: 'India Post Payments Bank',
  accountHolder: 'RUDRA NARAYAN ROY',
  upiId: '8101368117@postbank',
  maskedUpiId: 'XXXXXX8117@postbank',
  staticQrImage: '/src/assets/images/ippb_bank_qr.jpg',
} as const;

export function buildBankUpiUri(
  amount: number,
  referenceId: string,
  notePrefix = 'Abartan Canteen'
): string {
  const safeAmount = Math.max(1, Number(amount) || 0).toFixed(2);
  const params = new URLSearchParams({
    pa: BANK_QR_CONFIG.upiId,
    pn: BANK_QR_CONFIG.accountHolder,
    am: safeAmount,
    cu: 'INR',
    tr: referenceId,
    tn: `${notePrefix} ${referenceId}`,
  });
  return `upi://pay?${params.toString()}`;
}

export interface BankPaymentSession {
  sessionId: string;
  sessionToken: string;
  expectedAmount: number;
  upiDeepLink: string;
  bankName: string;
  accountHolder: string;
  maskedUpiId: string;
  staticQrImage: string;
  expiresAt: number;
}

export interface CanteenOrderItem {
  id: string;
  qty: number;
}

export interface CanteenOrder {
  id: string;
  studentName: string;
  rollNo: string;
  department: string;
  memberType?: CampusDesignation;
  orderMode: OrderMode;
  arrivalTime: string;
  slotId: BreakSlotId;
  slotLabel: string;
  items: CanteenOrderItem[];
  total: number;
  status: OrderStatus;
  paymentMethodLabel: string;
  transactionRef: string;
  createdAt: string;
  updatedAt: string;
}

export interface StudentProfile {
  name: string;
  rollNo: string;
  department: string;
  memberType?: CampusDesignation;
}

export type FeedbackCategory = 'hygiene' | 'food_quality' | 'staff_conduct' | 'other';
export type FeedbackSeverity = 'low' | 'medium' | 'urgent';
export type FeedbackStatus = 'new' | 'under_review' | 'resolved';

export interface AnonymousFeedback {
  id: string;
  category: FeedbackCategory;
  severity: FeedbackSeverity;
  areaOrItem: string;
  happenedAt: string;
  description: string;
  status: FeedbackStatus;
  authorityNote?: string;
  createdAt: string;
  updatedAt: string;
}

export interface FeedbackSummary {
  total: number;
  open: number;
  urgentOpen: number;
  resolved: number;
}

export interface ItemReview {
  id: string;
  itemId: string;
  authorLabel: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface ItemRatingSummary {
  averageRating: number;
  reviewCount: number;
  recentReviews: ItemReview[];
}

export const BREAK_SLOTS: BreakSlotConfig[] = [
  {
    id: 'express_15',
    label: 'In 15 Mins — Express Pickup',
    shortLabel: 'In 15 Mins',
    window: 'Express Counter',
  },
  {
    id: 'break_1030',
    label: '10:30 AM Short Break',
    shortLabel: '10:30 AM',
    window: '10:30 – 10:45 AM',
  },
  {
    id: 'lunch_1230',
    label: '12:30 PM Lunch Slot 1',
    shortLabel: '12:30 PM',
    window: '12:30 – 1:00 PM',
  },
  {
    id: 'lunch_1315',
    label: '1:15 PM Lunch Slot 2',
    shortLabel: '1:15 PM',
    window: '1:15 – 1:45 PM',
  },
  {
    id: 'break_1530',
    label: '3:30 PM Evening Break',
    shortLabel: '3:30 PM',
    window: '3:30 – 3:45 PM',
  },
];

export const BREAK_SLOT_BY_ID: Record<BreakSlotId, BreakSlotConfig> = Object.fromEntries(
  BREAK_SLOTS.map((slot) => [slot.id, slot])
) as Record<BreakSlotId, BreakSlotConfig>;

export const HERO_IMAGE_URL = '/src/assets/images/mural_pujo_feast.jpg';

export const HERO_MEMORY_GALLERY = [
  {
    src: '/src/assets/images/mural_pujo_feast.jpg',
    alt: 'Nostalgic Bengali festival wall painting of college friends sharing a canteen feast under fairy lights',
    caption: 'উৎসবের দেয়ালচিত্র • Campus Fest & Feast',
  },
  {
    src: '/src/assets/images/mural_farewell_memory.jpg',
    alt: 'Festival wall mural painting of college friends clinking earthen tea cups beneath marigold arches',
    caption: 'সোনালি বিকেলের আড্ডা • Tea Cups & Forever Bonds',
  },
  {
    src: '/src/assets/images/mural_adda_chai.jpg',
    alt: 'Bengali Patachitra and Santiniketan wall painting style friends laughing over kulhad chai and snacks',
    caption: 'ভালোবাসার আড্ডা • Stories Over Kulhad Chai',
  },
  {
    src: '/src/assets/images/bengal_adda_2.jpg',
    alt: 'Students and friends chilling, talking, and eating together across canteen tables',
    caption: 'ক্লাসের ফাঁকে আড্ডা • Between Lectures',
  },
  {
    src: '/src/assets/images/kolkata_ch_coffee.jpg',
    alt: 'College friends sharing hot coffee cups and conversations at a wooden canteen table',
    caption: 'এক কাপ কফি • Endless Stories',
  },
  {
    src: '/src/assets/images/friends_chilling.jpg',
    alt: 'Friends laughing and sharing plates of food together during a break',
    caption: 'বন্ধুত্বের স্বাদ • Shared Plates, Lifelong Bonds',
  },
] as const;

export const MENU_CATEGORIES: { id: 'all' | MenuCategory; label: string }[] = [
  { id: 'all', label: 'All Items' },
  { id: 'combos', label: 'Special Combos' },
  { id: 'main_course', label: 'Main Course' },
  { id: 'starter', label: 'Starters & Rolls' },
  { id: 'curry', label: 'Curries (Veg & Non-Veg)' },
  { id: 'soft_drinks', label: 'Soft Drinks' },
  { id: 'beverages', label: 'Beverages' },
  { id: 'ice_cream', label: 'Ice Creams' },
  { id: 'desserts', label: 'Desserts & Bakery' },
];

export const MENU_ITEMS: MenuItem[] = [
  // ==================== SPECIAL STUDENT COMBOS ====================
  {
    id: 'combo_morning_express',
    name: 'Morning Class Express Combo',
    description:
      'Budget breakfast fuel before 9:30 AM lectures: 2 crispy Parathas with Aloo Curry + 1 hot ginger Chai.',
    banglaLine: 'সকাল সাড়ে নয়টার ক্লাসের আগে পকেট-ফ্রেন্ডলি এনার্জি কম্বো।',
    price: 25,
    regularPrice: 30,
    comboIncludes: ['2× Paratha with Curry', '1× Hot Chai'],
    prepTimeMins: 4,
    category: 'combos',
    isVeg: true,
    tag: 'Student Saver • Save ₹5',
    tagTone: 'green',
    image: '/src/assets/images/combo_morning_express.jpg',
    alt: 'Paratha with curry and hot masala chai morning student combo',
  },
  {
    id: 'combo_break_saver',
    name: '10-Min Break Saver Combo',
    description:
      'Built for tight 10-minute gaps between classes: 2 crispy Samosas + Hot Chai + Parle-G Original.',
    banglaLine: 'দশ মিনিটের ছোট্ট ব্রেক, অথচ গল্প আর পেট দুটোই ভরপুর।',
    price: 25,
    regularPrice: 31,
    comboIncludes: ['2× Samosa', '1× Hot Chai', 'Parle-G (₹5)'],
    prepTimeMins: 2,
    category: 'combos',
    isVeg: true,
    tag: 'Fastest Combo • Save ₹6',
    tagTone: 'green',
    image: '/src/assets/images/combo_break_saver.jpg',
    alt: 'Hot samosas, chai and biscuits student break saver combo',
  },
  {
    id: 'combo_campus_lunch',
    name: 'Budget Canteen Lunch Combo',
    description:
      'Balanced campus lunch with Veg Thali + chilled Amul Lassi (200 ml) + 1 fresh Bengali Rosogolla.',
    banglaLine: 'ক্যাম্পাসের ব্যস্ত দুপুরে পূর্ণাঙ্গ তৃপ্তি—ভাত, লস্যি আর শেষ পাতে মিষ্টি।',
    price: 68,
    regularPrice: 80,
    comboIncludes: ['Veg Thali', 'Amul Lassi (200 ml)', '1× Rosogolla'],
    prepTimeMins: 5,
    category: 'combos',
    isVeg: true,
    tag: 'Best Value • Save ₹12',
    tagTone: 'green',
    image: '/src/assets/images/combo_campus_lunch.jpg',
    alt: 'Complete Veg Thali paired with chilled lassi and sweet dessert',
  },
  {
    id: 'combo_brain_boost',
    name: 'Lab & Study Brain-Boost Combo',
    description:
      'High-protein Paneer Roll paired with tall chilled Cold Coffee to power through 3-hour labs.',
    banglaLine: 'ল্যাবের একঘেয়েমি কাটিয়ে চটজলদি ফ্রেশ হওয়ার সেরা জুটি।',
    price: 90,
    regularPrice: 105,
    comboIncludes: ['Paneer Roll', 'Cold Coffee'],
    prepTimeMins: 6,
    category: 'combos',
    isVeg: true,
    tag: 'Lab Special • Save ₹15',
    tagTone: 'gold',
    image: '/src/assets/images/combo_brain_boost.jpg',
    alt: 'Paneer Kathi Roll and chilled Cold Coffee glass combo',
  },
  {
    id: 'combo_protein_egg',
    name: 'Protein Power Egg Combo',
    description:
      'Smart protein & hydration pack: Kolkata Egg Roll + Boiled Egg (1 pc) + Fresh Lime Soda.',
    banglaLine: 'জিমে যাওয়া আর সারাদিনের ক্লাসের জন্য দারুণ প্রোটিন বুস্ট।',
    price: 58,
    regularPrice: 70,
    comboIncludes: ['Egg Roll', 'Boiled Egg (1 pc)', 'Fresh Lime Soda'],
    prepTimeMins: 5,
    category: 'combos',
    isVeg: false,
    tag: 'High Protein • Save ₹12',
    tagTone: 'gold',
    image: '/src/assets/images/combo_protein_egg.jpg',
    alt: 'Kolkata Egg Roll, boiled egg and chilled Fresh Lime Soda',
  },
  {
    id: 'combo_post_lab',
    name: 'Squad Post-Lab Feast Combo',
    description:
      'Celebratory treat after submissions: Chicken Roll + Chicken Pakora (4 pcs) + chilled Sprite (250 ml).',
    banglaLine: 'ভাইভা বা অ্যাসাইনমেন্ট জমা দেওয়ার পর বন্ধুদের স্পেশাল ট্রিট।',
    price: 98,
    regularPrice: 115,
    comboIncludes: ['Chicken Roll', 'Chicken Pakora (4 pcs)', 'Sprite (250 ml)'],
    prepTimeMins: 7,
    category: 'combos',
    isVeg: false,
    tag: 'Squad Hit • Save ₹17',
    tagTone: 'gold',
    image: '/src/assets/images/combo_post_lab.jpg',
    alt: 'Chicken roll, golden chicken pakoras and chilled Sprite bottle',
  },
  {
    id: 'combo_chicken_dinner',
    name: 'Canteen Comfort Chicken Combo',
    description:
      'Hearty campus comfort platter: Chicken Kosha (2 pcs) + 3 hot Parathas + Gulab Jamun (2 pcs).',
    banglaLine: 'বাড়ির মতো চিকেন কষা-পরোটা আর গরম গোলাপজামুনে মন ভরা।',
    price: 95,
    regularPrice: 110,
    comboIncludes: ['Chicken Kosha (2 pcs)', '3× Paratha', 'Gulab Jamun (2 pcs)'],
    prepTimeMins: 7,
    category: 'combos',
    isVeg: false,
    tag: 'Full Feast • Save ₹15',
    tagTone: 'gold',
    image: '/src/assets/images/combo_chicken_dinner.jpg',
    alt: 'Homestyle Chicken Kosha curry served with flaky parathas and gulab jamun',
  },

  // ==================== MAIN COURSE ====================
  {
    id: 'veg_thali',
    name: 'Veg Thali',
    description:
      'Steamed rice, 2 whole-wheat rotis, yellow dal, mixed veg curry, fresh salad & mint chutney.',
    banglaLine: 'কলেজ ক্যান্টিনের দুপুর, এক থালা গরম ভাত আর মায়ের হাতের ছোঁয়া।',
    price: 50,
    prepTimeMins: 5,
    category: 'main_course',
    isVeg: true,
    tag: 'Pure Veg',
    tagTone: 'green',
    image: '/src/assets/images/veg_thali.jpg',
    alt: 'Veg Thali with rice, 2 rotis, yellow dal, mixed veg curry, salad and mint chutney',
  },
  {
    id: 'egg_thali',
    name: 'Egg Thali',
    description: 'Steamed rice, tempered yellow dal, mixed veg sabzi, two-egg curry & fresh lime.',
    banglaLine: 'পকেট হালকা হলেও, ডিম-ভাতেই মেলে দুপুরের তৃপ্তি।',
    price: 65,
    prepTimeMins: 6,
    category: 'main_course',
    isVeg: false,
    tag: 'Protein Rich',
    tagTone: 'gold',
    image: '/src/assets/images/egg_thali_bengali.jpg',
    alt: 'Egg Thali with steamed rice, yellow dal, veg sabzi, two-egg curry and lime',
  },
  {
    id: 'fish_thali',
    name: 'Fish Thali',
    description:
      'Steamed rice, yellow dal, Rui fish curry (2 pcs), crispy potato bhaja & cucumber-onion salad.',
    banglaLine: 'সর্ষে-মাছের ঝোলে লুকিয়ে আছে বাঙালির চিরন্তন দুপুর।',
    price: 70,
    prepTimeMins: 6,
    category: 'main_course',
    isVeg: false,
    tag: 'Full Meal',
    tagTone: 'gold',
    image: '/src/assets/images/fish_thali.jpg',
    alt: 'Fish Thali with steamed rice, yellow dal, 2 pcs fish curry, potato bhaja and salad',
  },
  {
    id: 'chicken_thali',
    name: 'Chicken Thali',
    description: 'Steamed rice, homestyle chicken curry with potatoes & fresh cucumber-tomato salad.',
    banglaLine: 'ক্লাস শেষে বন্ধুদের সাথে ‘আজ একটু স্পেশাল’ খাওয়ার আনন্দ।',
    price: 75,
    prepTimeMins: 7,
    category: 'main_course',
    isVeg: false,
    tag: 'Bestseller',
    tagTone: 'gold',
    image: '/src/assets/images/chicken_thali.jpg',
    alt: 'Chicken Thali with steamed rice, chicken curry with potatoes and cucumber-tomato salad',
  },
  {
    id: 'veg_fried_rice',
    name: 'Veg Fried Rice',
    description:
      'Aromatic wok-tossed basmati rice with beans, sweet carrots, green peas & mild soy pepper.',
    banglaLine: 'সাদামাটা দুপুরেই গরম ভেজ ফ্রাইড রাইসের চেনা সুবাস।',
    price: 55,
    prepTimeMins: 7,
    category: 'main_course',
    isVeg: true,
    tag: 'Pure Veg',
    tagTone: 'green',
    image: '/src/assets/images/veg_fried_rice.jpg',
    alt: 'Wok tossed Veg Fried Rice with green peas and carrots',
  },
  {
    id: 'egg_fried_rice',
    name: 'Egg Fried Rice',
    description: 'Fluffy wok-tossed rice with scrambled eggs, carrots, green peas & spring onions.',
    banglaLine: 'ল্যাবের ক্লান্তি ভুলে এক প্লেট গরম ফ্রাইড রাইসে হাসি ফেরা।',
    price: 70,
    prepTimeMins: 8,
    category: 'main_course',
    isVeg: false,
    tag: 'Hot & Filling',
    tagTone: 'gold',
    image: '/src/assets/images/egg_fried_rice.jpg',
    alt: 'Egg Fried Rice with vegetables and scrambled egg',
  },
  {
    id: 'puri',
    name: 'Puri 1 Plate (4 pcs) with Curry',
    description: 'Four hot puffed puris served with homestyle spiced aloo curry.',
    banglaLine: 'চারটে ফোলা লুচি-তরকারিতেই শুরু হতো আমাদের ক্যাম্পাসের সকাল।',
    price: 20,
    prepTimeMins: 3,
    category: 'main_course',
    isVeg: true,
    tag: 'Pure Veg',
    tagTone: 'green',
    image: '/src/assets/images/puri.jpg',
    alt: 'Puri 1 Plate with spiced aloo curry',
  },
  {
    id: 'paratha_curry',
    name: 'Paratha with Curry (Per Pc)',
    description: 'Flaky pan-cooked triangle paratha served with homestyle aloo curry & pickle.',
    banglaLine: 'দশ টাকার পরোটা-তরকারিতেই জমে ওঠে প্রথম ক্লাসের আগে।',
    price: 10,
    prepTimeMins: 4,
    category: 'main_course',
    isVeg: true,
    tag: 'Pure Veg',
    tagTone: 'green',
    image: '/src/assets/images/paratha_curry.jpg',
    alt: 'Paratha served with homestyle aloo curry, cucumber and pickle',
  },

  // ==================== STARTERS & ROLLS ====================
  {
    id: 'samosa',
    name: 'Samosa',
    description: 'Crispy golden samosa stuffed with spiced potato & peas, served with mint chutney.',
    banglaLine: 'আট টাকার সিঙাড়ায় চার বন্ধুর ভাগ—সবচেয়ে দামি স্মৃতি।',
    price: 8,
    prepTimeMins: 2,
    category: 'starter',
    isVeg: true,
    tag: 'Pure Veg',
    tagTone: 'green',
    image: '/src/assets/images/samosa.jpg',
    alt: 'Crispy Indian Samosa with green mint chutney',
  },
  {
    id: 'veg_cutlet',
    name: 'Crispy Veg Cutlet (2 pcs)',
    description:
      'Bengali-style crunchy vegetable chop fried golden with beetroot, peas, roasted peanuts & kasundi.',
    banglaLine: 'বিকেলের ভেজ চপ আর কাসুন্দিতেই জমে ওঠে কলেজের বারান্দা।',
    price: 20,
    prepTimeMins: 4,
    category: 'starter',
    isVeg: true,
    tag: 'Pure Veg',
    tagTone: 'green',
    image: '/src/assets/images/veg_cutlet.jpg',
    alt: 'Golden crispy Bengali vegetable cutlet with chutney',
  },
  {
    id: 'paneer_roll',
    name: 'Paneer Roll',
    description:
      'Whole-wheat paratha wrap stuffed with grilled paneer cubes, crisp veggies & mint chutney.',
    banglaLine: 'একটা রোল হাতে, আর করিডোর জুড়ে অজস্র গল্পের ঝড়।',
    price: 65,
    prepTimeMins: 6,
    category: 'starter',
    isVeg: true,
    tag: 'Pure Veg',
    tagTone: 'green',
    image: '/src/assets/images/paneer_roll.jpg',
    alt: 'Grilled Paneer Roll with crisp vegetables and mint chutney',
  },
  {
    id: 'egg_roll',
    name: 'Egg Roll',
    description: 'Flaky Kolkata-style paratha layered with beaten egg, crisp onions & lime.',
    banglaLine: 'কলেজ ফেরার পথে কাগজে মোড়া এগ রোল—স্বাদ যেন চিরসবুজ।',
    price: 35,
    prepTimeMins: 5,
    category: 'starter',
    isVeg: false,
    tag: 'Quick Bite',
    tagTone: 'gold',
    image: '/src/assets/images/egg_roll.jpg',
    alt: 'Kolkata style Egg Roll wrapped in flaky paratha',
  },
  {
    id: 'chicken_roll',
    name: 'Chicken Roll',
    description: 'Warm paratha rolled with spiced boneless chicken strips, onions & chutney.',
    banglaLine: 'টিফিন ব্রেকের সেরা ট্রিট—সবার হাতে একটাই চেনা স্বাদ।',
    price: 50,
    prepTimeMins: 6,
    category: 'starter',
    isVeg: false,
    tag: 'Bestseller',
    tagTone: 'gold',
    image: '/src/assets/images/chicken_roll.jpg',
    alt: 'Chicken Kathi Roll served with sliced onions and chutney',
  },
  {
    id: 'egg_chicken_roll',
    name: 'Egg Chicken Roll',
    description: 'Flaky paratha lined with egg, juicy spiced chicken, julienned carrots & onions.',
    banglaLine: 'পরীক্ষার পরে বন্ধুদের ট্রিট মানেই এই রাজকীয় রোল।',
    price: 60,
    prepTimeMins: 6,
    category: 'starter',
    isVeg: false,
    tag: 'Protein Packed',
    tagTone: 'gold',
    image: '/src/assets/images/egg_chicken_roll.jpg',
    alt: 'Egg Chicken Roll packed with spiced chicken and fresh veggies',
  },
  {
    id: 'chicken_pakora',
    name: 'Chicken Pakora (4 pcs)',
    description: 'Crispy golden boneless chicken fritters seasoned with herbs & spices.',
    banglaLine: 'মেঘলা বিকেলে এক প্লেট পকোড়া, আর শেষ না হওয়া আড্ডা।',
    price: 45,
    prepTimeMins: 6,
    category: 'starter',
    isVeg: false,
    tag: 'Evening Hit',
    tagTone: 'gold',
    image: '/src/assets/images/chicken_pakora.jpg',
    alt: 'Crispy golden Chicken Pakora fritters',
  },
  {
    id: 'boiled_egg',
    name: 'Boiled Egg (1 pc)',
    description: 'Freshly boiled egg halved and seasoned with crushed black pepper & salt.',
    banglaLine: 'গোলমরিচ-নুনের ছোঁয়ায় সকালের তাড়াহুড়োর ছোট্ট শক্তি।',
    price: 10,
    prepTimeMins: 2,
    category: 'starter',
    isVeg: false,
    tag: 'High Protein',
    tagTone: 'gold',
    image: '/src/assets/images/boiled_egg.jpg',
    alt: 'Halved boiled eggs seasoned with black pepper',
  },
  {
    id: 'egg_toast',
    name: 'Egg Toast',
    description: 'Pan-toasted bread slices cooked with spiced beaten egg, onions & tomatoes.',
    banglaLine: 'ব্রেকফাস্ট মিস হলেও ক্যান্টিনের গরম ডিম-পাউরুটিতে মন ভরে যায়।',
    price: 25,
    prepTimeMins: 4,
    category: 'starter',
    isVeg: false,
    tag: 'Quick Bite',
    tagTone: 'gold',
    image: '/src/assets/images/egg_toast.jpg',
    alt: 'Pan-toasted Indian Egg Toast with veggies',
  },
  {
    id: 'egg_fry',
    name: 'Egg Fry',
    description: 'Fresh pan-seared egg fry seasoned lightly with crushed black pepper.',
    banglaLine: 'বন্ধুদের প্লেট থেকে ভাগ নেওয়া এক টুকরো ডিম ভাজার গল্প।',
    price: 15,
    prepTimeMins: 3,
    category: 'starter',
    isVeg: false,
    tag: 'High Protein',
    tagTone: 'gold',
    image: '/src/assets/images/egg_fry.jpg',
    alt: 'Pan-seared Egg Fry seasoned with black pepper',
  },

  // ==================== VEG & NON-VEG CURRIES ====================
  {
    id: 'aloo_dum',
    name: 'Bengali Aloo Dum Curry',
    description:
      'Slow-simmered baby potatoes cooked in fragrant cumin, ginger & Bengali garam masala gravy.',
    banglaLine: 'লুচি বা পরোটার সাথে গরম আলুর দম—ক্যাম্পাসের চিরন্তন জুটি।',
    price: 25,
    prepTimeMins: 4,
    category: 'curry',
    isVeg: true,
    tag: 'Veg Curry',
    tagTone: 'green',
    image: '/src/assets/images/aloo_dum.jpg',
    alt: 'Bengali Aloo Dum potato curry in serving bowl',
  },
  {
    id: 'dal_tadka',
    name: 'Yellow Dal Tadka',
    description:
      'Comforting yellow moong & toor dal tempered with roasted cumin, garlic & mild red chilli.',
    banglaLine: 'সাদা ভাতের ওপর গরম ডাল তড়কা—বাড়ির কথা মনে করিয়ে দেয়।',
    price: 25,
    prepTimeMins: 3,
    category: 'curry',
    isVeg: true,
    tag: 'Veg Curry',
    tagTone: 'green',
    image: '/src/assets/images/dal_tadka.jpg',
    alt: 'Tempered Yellow Dal Tadka curry bowl',
  },
  {
    id: 'chana_masala',
    name: 'Punjabi Chana Masala',
    description:
      'Protein-packed chickpeas simmered in tangy tomato-coriander gravy topped with fresh onions.',
    banglaLine: 'পরোটার সাথে ঝাল-টক চানা মশলা—এক প্লেটেই দারুণ এনার্জি।',
    price: 30,
    prepTimeMins: 4,
    category: 'curry',
    isVeg: true,
    tag: 'Veg Curry',
    tagTone: 'green',
    image: '/src/assets/images/chana_masala.jpg',
    alt: 'Spiced Punjabi Chana Masala curry garnished with onions',
  },
  {
    id: 'mixed_veg',
    name: 'Homestyle Mixed Veg Sabzi',
    description:
      'Fresh seasonal carrots, beans, cauliflower & peas tossed lightly with mild Indian spices.',
    banglaLine: 'হালকা আর স্বাস্থ্যকর ঘরোয়া সবজি—প্রতিদিনের ভরসা।',
    price: 30,
    prepTimeMins: 4,
    category: 'curry',
    isVeg: true,
    tag: 'Veg Curry',
    tagTone: 'green',
    image: '/src/assets/images/mixed_veg.jpg',
    alt: 'Fresh Indian Mixed Veg Sabzi curry',
  },
  {
    id: 'paneer_butter_masala',
    name: 'Paneer Butter Masala',
    description:
      'Soft fresh paneer cubes simmered in velvety tomato-cashew butter gravy with kasuri methi.',
    banglaLine: 'কলেজ ক্যান্টিনের ভেজ স্পেশাল ট্রিট—গরম পনির বাটার মশলা।',
    price: 55,
    prepTimeMins: 6,
    category: 'curry',
    isVeg: true,
    tag: 'Rich Veg Curry',
    tagTone: 'green',
    image: '/src/assets/images/paneer_butter_masala.jpg',
    alt: 'Creamy Paneer Butter Masala curry bowl',
  },
  {
    id: 'egg_curry',
    name: 'Bengali Egg Curry (2 Eggs)',
    description:
      'Two golden pan-seared eggs & potato half simmered in rich onion-tomato masala gravy.',
    banglaLine: 'দুটো ডিমের কষা ঝোল—ছাত্রজীবনের চিরদিনের ফেভারিট।',
    price: 40,
    prepTimeMins: 5,
    category: 'curry',
    isVeg: false,
    tag: 'Non-Veg Curry',
    tagTone: 'gold',
    image: '/src/assets/images/egg_curry.jpg',
    alt: 'Two boiled eggs in spiced Bengali curry gravy',
  },
  {
    id: 'fish_curry_bowl',
    name: 'Rui Maach Curry (1 pc)',
    description:
      'Fresh Bengali Rohu fish fillet in light homestyle mustard-tomato gravy with potato.',
    banglaLine: 'মাছের ঝোলের গন্ধেই মিশে থাকে বাঙালির দুপুরের শান্তি।',
    price: 45,
    prepTimeMins: 5,
    category: 'curry',
    isVeg: false,
    tag: 'Non-Veg Curry',
    tagTone: 'gold',
    image: '/src/assets/images/fish_curry_bowl.jpg',
    alt: 'Bengali Rui Fish Curry with mustard-tomato gravy',
  },
  {
    id: 'chicken_kosha',
    name: 'Bengali Chicken Kosha (2 pcs)',
    description:
      'Slow-braised succulent chicken pieces & alu in deep caramelized onion-garam masala gravy.',
    banglaLine: 'ভাত বা ফ্রাইড রাইসের সাথে দু’পিস চিকেন কষা—স্বর্গীয়।',
    price: 65,
    prepTimeMins: 7,
    category: 'curry',
    isVeg: false,
    tag: 'Non-Veg Bestseller',
    tagTone: 'gold',
    image: '/src/assets/images/chicken_kosha.jpg',
    alt: 'Bengali Chicken Kosha curry pieces in dark rich gravy',
  },
  {
    id: 'chilli_chicken',
    name: 'Chilli Chicken Gravy (5 pcs)',
    description:
      'Boneless crisp chicken tossed with crunchy capsicum, onions, garlic & soy chilli sauce.',
    banglaLine: 'ফ্রাইড রাইস হলেই পাশে চিলি চিকেন না থাকলে কি আর জমে!',
    price: 60,
    prepTimeMins: 7,
    category: 'curry',
    isVeg: false,
    tag: 'Non-Veg Curry',
    tagTone: 'gold',
    image: '/src/assets/images/chilli_chicken.jpg',
    alt: 'Chilli Chicken Gravy with diced capsicum and onions',
  },

  // ==================== SOFT DRINKS (MRP) ====================
  {
    id: 'coke',
    name: 'Coca-Cola (250 ml)',
    description: 'Ice-cold Coca-Cola 250 ml bottle sold at exact ₹20 printed MRP.',
    banglaLine: 'ট্রিট মানেই ঠান্ডা কোক—হাতে বোতল আর ক্যাম্পাস জুড়ে উল্লাস।',
    price: 20,
    mrp: 20,
    prepTimeMins: 1,
    category: 'soft_drinks',
    isVeg: true,
    tag: 'MRP ₹20',
    tagTone: 'gold',
    image: '/src/assets/images/coke.jpg',
    alt: 'Chilled Coca-Cola bottle',
  },
  {
    id: 'sprite',
    name: 'Sprite (250 ml)',
    description: 'Ice-cold Sprite lemon-lime 250 ml bottle sold at exact ₹20 printed MRP.',
    banglaLine: 'ক্লাসের চাপে মাথা গরম? এক চুমুক স্প্রাইটেই সব ফুরফুরে।',
    price: 20,
    mrp: 20,
    prepTimeMins: 1,
    category: 'soft_drinks',
    isVeg: true,
    tag: 'MRP ₹20',
    tagTone: 'gold',
    image: '/src/assets/images/sprite.jpg',
    alt: 'Chilled Sprite bottle',
  },
  {
    id: 'maaza',
    name: 'Maaza Mango (400 ml)',
    description: 'Chilled Maaza Alphonso mango drink 400 ml bottle sold at exact ₹25 MRP.',
    banglaLine: 'চৈত্রের দুপুরে আমের স্বাদ—বন্ধুদের সাথে ভাগ করে নেওয়া।',
    price: 25,
    mrp: 25,
    prepTimeMins: 1,
    category: 'soft_drinks',
    isVeg: true,
    tag: 'MRP ₹25',
    tagTone: 'gold',
    image: '/src/assets/images/maaza.jpg',
    alt: 'Chilled Maaza mango bottles',
  },
  {
    id: 'orsl',
    name: 'ORSL Electrolyte (200 ml)',
    description: 'Chilled ORSL Plus Orange hydration pack sold at exact ₹32 printed MRP.',
    banglaLine: 'সারাদিনের দৌড়ঝাঁপ আর প্র্যাকটিক্যালের পর ক্লান্তি দূর করার ভরসা।',
    price: 32,
    mrp: 32,
    prepTimeMins: 1,
    category: 'soft_drinks',
    isVeg: true,
    tag: 'Hydration • MRP ₹32',
    tagTone: 'green',
    image: '/src/assets/images/orsl.jpg',
    alt: 'ORSL Plus Orange 200 ml electrolyte pack',
  },
  {
    id: 'bisleri',
    name: 'Bisleri Mineral Water (1L)',
    description: 'Chilled sealed Bisleri packaged mineral water bottle at exact ₹20 MRP.',
    banglaLine: 'ব্যাগের পাশে থাকা সবচেয়ে জরুরি সঙ্গী—সারাদিনের ফ্রেশনেস।',
    price: 20,
    mrp: 20,
    prepTimeMins: 1,
    category: 'soft_drinks',
    isVeg: true,
    tag: 'MRP ₹20',
    tagTone: 'green',
    image: '/src/assets/images/bisleri.jpg',
    alt: 'Bisleri packaged mineral water bottles',
  },

  // ==================== BEVERAGES ====================
  {
    id: 'chai',
    name: 'Chai',
    description: 'Freshly brewed hot Indian milk tea infused with ginger & cardamom.',
    banglaLine: 'এক ভাঁড় গরম চায়েই জমে ওঠে হাজার না বলা গল্প।',
    price: 10,
    prepTimeMins: 2,
    category: 'beverages',
    isVeg: true,
    tag: 'Hot Brew',
    tagTone: 'gold',
    image: '/src/assets/images/chai.jpg',
    alt: 'Hot Masala Chai in a cup',
  },
  {
    id: 'coffee',
    name: 'Coffee',
    description: 'Steaming frothy hot canteen coffee for instant lecture focus.',
    banglaLine: 'পরীক্ষার আগের রাত জাগা আর শেষ মুহূর্তের নোটসের নীরব সঙ্গী।',
    price: 15,
    prepTimeMins: 3,
    category: 'beverages',
    isVeg: true,
    tag: 'Hot Brew',
    tagTone: 'gold',
    image: '/src/assets/images/coffee.jpg',
    alt: 'Hot frothy Coffee in a ceramic cup',
  },
  {
    id: 'cold_coffee',
    name: 'Cold Coffee',
    description: 'Chilled blended milk coffee topped with creamy froth and cocoa dust.',
    banglaLine: 'দুপুরের রোদ পেরিয়ে এক চুমুক কোল্ড কফিতে প্রাণ জুড়ানো হাসি।',
    price: 40,
    prepTimeMins: 3,
    category: 'beverages',
    isVeg: true,
    tag: 'Chilled',
    tagTone: 'gold',
    image: '/src/assets/images/cold_coffee.jpg',
    alt: 'Tall glass of chilled Cold Coffee with cocoa dust',
  },
  {
    id: 'lime_soda',
    name: 'Fresh Lime Soda',
    description: 'Refreshing sparkling nimbu soda with fresh lime juice, mint & ice.',
    banglaLine: 'গরম ক্লাসের পর এক গ্লাস লেবু-সোডা যেন ক্যাম্পাসের প্রশান্তি।',
    price: 25,
    prepTimeMins: 2,
    category: 'beverages',
    isVeg: true,
    tag: 'Vitamin C',
    tagTone: 'green',
    image: '/src/assets/images/lime_soda.jpg',
    alt: 'Chilled glass of Fresh Lime Soda with mint and lime slice',
  },
  {
    id: 'amul_lassi',
    name: 'Amul Lassi (200 ml)',
    description: 'Chilled Amul Sweet Lassi 200 ml tetra pack (calcium rich) at exact ₹20 MRP.',
    banglaLine: 'দুপুরের রোদে ঠান্ডা লস্যির চুমুকে ফিরে আসে সতেজতা।',
    price: 20,
    mrp: 20,
    prepTimeMins: 1,
    category: 'beverages',
    isVeg: true,
    tag: 'MRP ₹20',
    tagTone: 'green',
    image: '/src/assets/images/amul_lassi.jpg',
    alt: 'Amul Lassi 200 ml tetra pack',
  },

  // ==================== ICE CREAMS (WELL-KNOWN BRANDS & FLAVOURS) ====================
  {
    id: 'amul_vanilla',
    name: 'Amul Classic Vanilla Cup',
    description: 'Rich creamy Amul Real Milk Vanilla ice cream cup (100 ml) sold at printed MRP.',
    banglaLine: 'সাদামাটা ভ্যানিলা কাপে স্কুল-কলেজের নিষ্পাপ আনন্দ।',
    price: 20,
    mrp: 20,
    prepTimeMins: 1,
    category: 'ice_cream',
    isVeg: true,
    tag: 'Amul • MRP ₹20',
    tagTone: 'green',
    image: '/src/assets/images/amul_vanilla.jpg',
    alt: 'Amul Classic Vanilla ice cream cup',
  },
  {
    id: 'amul_chocobar',
    name: 'Amul Chocobar Stick',
    description: 'Crisp dark-milk chocolate shell coating creamy Amul vanilla stick at ₹20 MRP.',
    banglaLine: 'চকোবারের প্রথম কামড়েই গরমের দুপুরের সব ক্লান্তি গায়েব।',
    price: 20,
    mrp: 20,
    prepTimeMins: 1,
    category: 'ice_cream',
    isVeg: true,
    tag: 'Amul • MRP ₹20',
    tagTone: 'gold',
    image: '/src/assets/images/amul_chocobar.jpg',
    alt: 'Chocolate coated ice cream bar on wooden stick',
  },
  {
    id: 'mango_duet',
    name: 'Amul Mango Duet Stick',
    description: 'Tangy Alphonso mango ice shell filled with creamy Amul milk core at ₹20 MRP.',
    banglaLine: 'আমের গন্ধে মাখা ম্যাঙ্গো ডুয়েট—বন্ধুদের ব্রেকের প্রিয় ট্রিট।',
    price: 20,
    mrp: 20,
    prepTimeMins: 1,
    category: 'ice_cream',
    isVeg: true,
    tag: 'Amul • MRP ₹20',
    tagTone: 'gold',
    image: '/src/assets/images/mango_duet.jpg',
    alt: 'Mango and creamy milk dual ice cream stick',
  },
  {
    id: 'kesar_pista_kulfi',
    name: 'Amul Kesar Pista Kulfi Stick',
    description: 'Traditional slow-reduced saffron, cardamom & pistachio kulfi bar at ₹25 MRP.',
    banglaLine: 'জাফরান-পেস্তার কুলফি মানেই পরীক্ষার পরের রাজকীয় আনন্দ।',
    price: 25,
    mrp: 25,
    prepTimeMins: 1,
    category: 'ice_cream',
    isVeg: true,
    tag: 'Amul • MRP ₹25',
    tagTone: 'gold',
    image: '/src/assets/images/kesar_pista_kulfi.jpg',
    alt: 'Traditional saffron and pistachio kulfi stick',
  },
  {
    id: 'amul_butterscotch',
    name: 'Amul Butterscotch Bliss Cup',
    description: 'Creamy caramel-butterscotch ice cream loaded with crunchy praline nuts at ₹30 MRP.',
    banglaLine: 'কড়মড়ে ক্যারামেল আর বাটারস্কচের স্বাদ—সবচেয়ে প্রিয় ফ্লেভার।',
    price: 30,
    mrp: 30,
    prepTimeMins: 1,
    category: 'ice_cream',
    isVeg: true,
    tag: 'Amul • MRP ₹30',
    tagTone: 'gold',
    image: '/src/assets/images/amul_butterscotch.jpg',
    alt: 'Amul Butterscotch ice cream cup with caramel nuts',
  },
  {
    id: 'cornetto_choc',
    name: "Kwality Wall's Cornetto Double Choco",
    description:
      "Kwality Wall's crisp waffle cone with double chocolate swirl, chocochips & chocolate tip at ₹40 MRP.",
    banglaLine: 'কনেটোর শেষ চকোলেট কামড়ের মতোই মধুর হোক ক্যাম্পাসের দিনগুলো।',
    price: 40,
    mrp: 40,
    prepTimeMins: 1,
    category: 'ice_cream',
    isVeg: true,
    tag: "Kwality Wall's • MRP ₹40",
    tagTone: 'gold',
    image: '/src/assets/images/cornetto_choc.jpg',
    alt: "Kwality Wall's Cornetto Double Chocolate waffle cone",
  },
  {
    id: 'kwality_feast',
    name: "Kwality Wall's Feast Chocolate Almond",
    description:
      "Kwality Wall's chocolate ice cream enrobed in roasted almond dark chocolate & solid choco core.",
    banglaLine: 'রেজাল্ট ভালো হলে বন্ধুদের কাছ থেকে ফিস্ট খাওয়া তো বাঁধা!',
    price: 45,
    mrp: 45,
    prepTimeMins: 1,
    category: 'ice_cream',
    isVeg: true,
    tag: "Kwality Wall's • MRP ₹45",
    tagTone: 'gold',
    image: '/src/assets/images/kwality_feast.jpg',
    alt: "Kwality Wall's Feast roasted almond chocolate bar",
  },

  // ==================== DESSERTS & BAKERY ====================
  {
    id: 'rosogolla',
    name: 'Hot Bengali Rosogolla (2 pcs)',
    description: 'Soft spongy chhena dumplings served warm in light cardamom sugar syrup.',
    banglaLine: 'পাসের খবরে বা এমনিতেই—দু’পিস গরম রসগোল্লা ছাড়া বাঙালিয়ানা অসমাপ্ত।',
    price: 20,
    prepTimeMins: 2,
    category: 'desserts',
    isVeg: true,
    tag: 'Bengali Classic',
    tagTone: 'gold',
    image: '/src/assets/images/rosogolla.jpg',
    alt: 'Two soft Bengali Rosogollas in syrup bowl',
  },
  {
    id: 'mishti_doi',
    name: 'Mishti Doi (Clay Bhar Cup)',
    description: 'Rich caramelized traditional Bengali sweet curd set in an earthen clay cup.',
    banglaLine: 'মাটির ভাঁড়ে মিষ্টি দইয়ের গন্ধে লুকিয়ে আছে বাংলার আসল স্বাদ।',
    price: 25,
    prepTimeMins: 1,
    category: 'desserts',
    isVeg: true,
    tag: 'Pure Veg Dessert',
    tagTone: 'green',
    image: '/src/assets/images/mishti_doi.jpg',
    alt: 'Traditional Bengali Mishti Doi in an earthen clay cup',
  },
  {
    id: 'gulab_jamun',
    name: 'Warm Gulab Jamun (2 pcs)',
    description: 'Melt-in-mouth khoya dumplings soaked in warm rose-cardamom syrup.',
    banglaLine: 'থালির শেষে গরম গোলাপজামুন—ব্রেকের সেরা সুইট এন্ডিং।',
    price: 25,
    prepTimeMins: 2,
    category: 'desserts',
    isVeg: true,
    tag: 'Warm Dessert',
    tagTone: 'gold',
    image: '/src/assets/images/gulab_jamun.jpg',
    alt: 'Two warm Gulab Jamuns in syrup bowl',
  },
  {
    id: 'choco_brownie',
    name: 'Warm Fudge Chocolate Brownie',
    description: 'Rich eggless dark cocoa fudge brownie served warm for afternoon sweet cravings.',
    banglaLine: 'কফি আর গরম চকোলেট ব্রাউনি—মনের মেঘ কাটানোর দারুণ দাওয়াই।',
    price: 35,
    prepTimeMins: 2,
    category: 'desserts',
    isVeg: true,
    tag: 'Bakery Dessert',
    tagTone: 'gold',
    image: '/src/assets/images/choco_brownie.jpg',
    alt: 'Warm fudge chocolate brownie square',
  },
  {
    id: 'britannia_cake',
    name: 'Britannia Gobbles Cake (₹10)',
    description: 'Soft Britannia Gobbles Fruity Fun sliced cake pack sold at exact ₹10 MRP.',
    banglaLine: 'টি-ব্রেকের চটজলদি মিষ্টি—এক টুকরো কেকেই মন ভালো।',
    price: 10,
    mrp: 10,
    prepTimeMins: 1,
    category: 'desserts',
    isVeg: true,
    tag: 'MRP ₹10',
    tagTone: 'gold',
    image: '/src/assets/images/britannia_cake.jpg',
    alt: 'Britannia Gobbles Fruity Fun sliced cake pack',
  },
  {
    id: 'winkies_cake',
    name: 'Winkies Fruit Cake (₹10)',
    description: 'Winkies sliced fruit cake with raisins & tutti-frutti sold at exact ₹10 MRP.',
    banglaLine: 'কিসমিস-টুটিফ্রুটির গন্ধে ফিরে আসে বিকেলের টিফিন টাইম।',
    price: 10,
    mrp: 10,
    prepTimeMins: 1,
    category: 'desserts',
    isVeg: true,
    tag: 'MRP ₹10',
    tagTone: 'gold',
    image: '/src/assets/images/winkies_cake.jpg',
    alt: 'Winkies Fruit Cake with raisins and tutti frutti pack',
  },
  {
    id: 'bourbon',
    name: 'Britannia Bourbon (₹10)',
    description: 'Original Britannia chocolate creme sandwich biscuit pack at printed MRP.',
    banglaLine: 'টিফিন বক্সের সেই চেনা চকোলেট বিস্কুট—কলেজেও অমলিন।',
    price: 10,
    mrp: 10,
    prepTimeMins: 1,
    category: 'desserts',
    isVeg: true,
    tag: 'MRP ₹10',
    tagTone: 'green',
    image: '/src/assets/images/bourbon.jpg',
    alt: 'Britannia Bourbon chocolate creme biscuit pack',
  },
  {
    id: 'good_day',
    name: 'Britannia Good Day (₹10)',
    description: 'Crisp Britannia butter & cashew cookies pack sold at exact ₹10 MRP.',
    banglaLine: 'বন্ধুদের সাথে ভাগ করে নিলে প্রতিটা দিনই হয়ে ওঠে ‘গুড ডে’।',
    price: 10,
    mrp: 10,
    prepTimeMins: 1,
    category: 'desserts',
    isVeg: true,
    tag: 'MRP ₹10',
    tagTone: 'green',
    image: '/src/assets/images/good_day.jpg',
    alt: 'Britannia Good Day butter cashew cookies',
  },
  {
    id: 'happy_happy',
    name: 'Parle Happy Happy (₹5)',
    description: 'Parle choco-chip cookie pocket pack sold at exact ₹5 printed MRP.',
    banglaLine: 'পাঁচ টাকার হাসি—পকেটের খুচরোতেই বন্ধুদের ছোট্ট আনন্দ।',
    price: 5,
    mrp: 5,
    prepTimeMins: 1,
    category: 'desserts',
    isVeg: true,
    tag: 'MRP ₹5',
    tagTone: 'green',
    image: '/src/assets/images/happy_happy.jpg',
    alt: 'Parle Happy Happy choco-chip cookies pack',
  },
  {
    id: 'parle_g',
    name: 'Parle-G Original (₹5)',
    description: 'Classic Parle-G glucose biscuit pack — ideal chai companion at ₹5 MRP.',
    banglaLine: 'গরম চায়ে ডোবানো পার্লে-জি—চিরচেনা নস্টালজিয়ার আরেক নাম।',
    price: 5,
    mrp: 5,
    prepTimeMins: 1,
    category: 'desserts',
    isVeg: true,
    tag: 'MRP ₹5',
    tagTone: 'green',
    image: '/src/assets/images/parle_g.jpg',
    alt: 'Parle-G Original Gluco Biscuits pack',
  },
];

export const MENU_BY_ID: Record<string, MenuItem> = Object.fromEntries(
  MENU_ITEMS.map((item) => [item.id, item])
);
