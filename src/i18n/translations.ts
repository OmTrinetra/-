export type LanguageCode = 'en' | 'bn' | 'hi';

export const LANGUAGE_OPTIONS: Array<{ code: LanguageCode; short: string; label: string }> = [
  { code: 'en', short: 'EN', label: 'English' },
  { code: 'bn', short: 'বাংলা', label: 'বাংলা' },
  { code: 'hi', short: 'हिन्दी', label: 'हिन्दी' },
];

export interface UiDictionary {
  // Brand & Header
  brandSubOfficial: string;
  brandCaption: string;
  roleAuthorityBadge: string;
  roleCampusBadge: string;
  anonReportBtn: string;
  myBillsPassesBtn: string;
  billsShort: string;
  campusViewBtn: string;
  authorityViewBtn: string;
  staffShort: string;
  logoutTitle: string;

  // Login Portal
  portalHeadline: string;
  portalSub: string;
  portalInstantTitle: string;
  portalInstantDesc: string;
  portalPreorderTitle: string;
  portalPreorderDesc: string;
  tabCampusMember: string;
  tabAuthority: string;
  campusSignInTitle: string;
  campusSignInSub: string;
  roleStudent: string;
  roleProfessor: string;
  roleStaff: string;
  labelStudentName: string;
  labelProfessorName: string;
  labelStaffName: string;
  labelRollNo: string;
  labelFacultyStaffId: string;
  labelDepartment: string;
  labelDeptSection: string;
  btnEnterAsStudent: string;
  btnEnterAsProfessor: string;
  btnEnterAsStaff: string;
  demoStudent: string;
  demoProfessor: string;
  demoStaff: string;
  authorityConsoleTitle: string;
  authorityConsoleSub: string;
  authorityStaffLabel: string;
  authorityPinLabel: string;
  authorityLoginBtn: string;
  errMissingMemberFields: string;
  errInvalidPin: string;

  // Profile Modal
  profileModalTitle: string;
  profileModalSub: string;
  saveProfileContinue: string;

  // Hero & Heritage
  heroPill: string;
  heroTitleSuffix: string;
  heroStory: string;
  heroSubNote: string;
  heroExploreBtn: string;
  heroOpenHours: string;
  heritageAddaTitle: string;
  heritageAddaSub: string;
  heritageKitchenTitle: string;
  heritageKitchenSub: string;
  heritagePriceTitle: string;
  heritagePriceSub: string;
  heritageQueueTitle: string;
  heritageQueueSub: string;
  gallerySecondCaption: string;
  galleryThirdCaption: string;

  // AI Meal Finder
  aiTitle: string;
  aiPureVegMode: string;
  aiNonVegMode: string;
  aiBudgetLabel: string;
  aiCravingLabel: string;
  aiCravingPlaceholder: string;
  aiShowCombosBtn: string;
  aiFindingBtn: string;
  aiShuffleBtn: string;
  aiShowingPrefix: string;
  aiShuffledWithin: string;
  aiPickBest: string;
  aiAddComboBtn: string;
  aiAddedBtn: string;
  aiOutOfStockBtn: string;
  aiOptionLabel: string;
  aiCombosHeading: string;
  aiSeparateHeading: string;
  aiSeparateSub: string;
  aiAddSingleBtn: string;
  aiMoodLabel: string;

  // Menu Section & Dietary
  menuOverline: string;
  menuHeading: string;
  dietAllFood: string;
  dietVegOnly: string;
  dietNonVeg: string;
  menuEmptyTitleVeg: string;
  menuEmptyTitleNonVeg: string;
  menuEmptyBody: string;
  menuEmptyReset: string;
  outOfStockBadge: string;
  outOfStockBnNotice: string;
  outOfStockText: string;
  removeText: string;
  addText: string;
  saveLabel: string;
  rateFeedbackBtn: string;
  beFirstToRate: string;

  // Order Sidebar & Mobile Bar
  yourOrder: string;
  clearBtn: string;
  howOrdering: string;
  instantOrder: string;
  instantOrderSub: string;
  fromClass: string;
  fromClassSub: string;
  instantCounterMode: string;
  instantCounterDesc: string;
  arrivalTimeLabel: string;
  breakSlotStatus: string;
  requiredLabel: string;
  ordersBooked: string;
  orderBooked: string;
  emptyCartHint: string;
  removeOosBtn: string;
  totalPayable: string;
  btnOrderInstant: string;
  btnPayAndArrive: string;
  instantWaitShort: string;
  setArrivalShort: string;

  // Checkout
  backToMenu: string;
  checkoutBadge: string;
  step2Label: string;
  checkoutTitleInstant: string;
  checkoutTitlePreorder: string;
  secOrderMode: string;
  secMemberDetails: string;
  secPaymentMethod: string;
  simulatePayBtn: string;
  payViaMethodBtn: string;
  orderSummary: string;
  amountPayable: string;
  timingLabel: string;
  paymentVerified: string;
  bankQrPayTitle: string;
  bankQrDynamicTab: string;
  bankQrOfficialTab: string;
  bankQrOpenUpiApp: string;
  bankQrPaidAmtLabel: string;
  bankQrUtrLabel: string;
  bankQrUtrPlaceholder: string;
  bankQrVerifyBtn: string;
  bankQrCheckingMsg: string;
  bankQrHonestNote: string;

  // Authority / Kitchen Console
  kitchenTitle: string;
  liveSync: string;
  kitchenSub: string;
  kpiInstant: string;
  kpiClassPreorder: string;
  kpiCooking: string;
  kpiReady: string;
  searchBillPlaceholder: string;
  anonFeedbackInboxBtn: string;
  menuStockControlBtn: string;
  refreshQueueBtn: string;
  batchPrepTitle: string;
  allSlotsFilter: string;
  startCookingBtn: string;
  markReadyBtn: string;
  verifyHandOverBtn: string;
  handedOverLabel: string;

  // Anonymous Feedback Modal
  anonDropBoxTag: string;
  anonTitle: string;
  anonPrivacyText: string;
  anonTabSubmit: string;
  anonTabTrack: string;
  anonCatHygiene: string;
  anonCatQuality: string;
  anonCatStaff: string;
  anonCatOther: string;
  anonSubmitBtn: string;

  // Item Reviews Modal
  reviewsModalTag: string;
  rateThisItem: string;
  postAnonLabel: string;
  postReviewBtn: string;
  studentReviewsHeading: string;

  // Meal Pass & Active Bills
  officialBillTag: string;
  activeBillsTitle: string;
  activeBillsSub: string;
  noActiveBills: string;
  showQrBtn: string;
  printBillBtn: string;

  // Footer
  footerTagline: string;
  footerAnonBtn: string;

  // Canteen Wallet System
  walletBtnLabel: string;
  walletModalTag: string;
  walletTitle: string;
  walletSub: string;
  walletAvailableBal: string;
  walletAddMoneyHeading: string;
  walletAmountPlaceholder: string;
  walletRechargeSource: string;
  walletAddMoneyBtn: string;
  walletAddingBtn: string;
  walletSuccessMsg: string;
  walletRecentTx: string;
  walletNoTx: string;
  walletCheckoutName: string;
  walletTopupShortBtn: string;
}

export const UI_TRANSLATIONS: Record<LanguageCode, UiDictionary> = {
  en: {
    brandSubOfficial: 'Official Canteen of GCETTS',
    brandCaption: 'ফিরে আসুক বারবার, ফেলে যাওয়া দিনগুলো',
    roleAuthorityBadge: 'CANTEEN AUTHORITY',
    roleCampusBadge: 'GCETTS HERITAGE CANTEEN',
    anonReportBtn: 'Anon Report',
    myBillsPassesBtn: 'My Bills & Passes',
    billsShort: 'Bills',
    campusViewBtn: 'Campus View',
    authorityViewBtn: 'Authority View',
    staffShort: 'Staff',
    logoutTitle: 'Log out / Switch account',

    portalHeadline: 'For Students, Professors & Campus Staff',
    portalSub:
      'Sign in as a Student, Professor, or College Staff member to skip counter lines at GCETTS Canteen — or open the Authority Console to run the kitchen queue.',
    portalInstantTitle: 'Instant Order (Wait in Canteen)',
    portalInstantDesc:
      'At the counter now? Order immediately & watch live kitchen prep while you wait.',
    portalPreorderTitle: 'Pre-Order + Arrival Time',
    portalPreorderDesc:
      'Order from class, faculty cabin, or office and pick up instantly upon arrival.',
    tabCampusMember: 'Campus Member Login',
    tabAuthority: 'Canteen Authority',
    campusSignInTitle: 'Campus Sign In (Students, Professors & Staff)',
    campusSignInSub:
      'Choose your campus designation so kitchen staff can serve you accurately.',
    roleStudent: 'Student',
    roleProfessor: 'Professor',
    roleStaff: 'College Staff',
    labelStudentName: 'Student Name',
    labelProfessorName: 'Professor / Faculty Name',
    labelStaffName: 'Staff Member Name',
    labelRollNo: 'College Roll Number',
    labelFacultyStaffId: 'Faculty / Employee ID',
    labelDepartment: 'Department',
    labelDeptSection: 'Department / Section',
    btnEnterAsStudent: 'Log In as Student & Enter Canteen',
    btnEnterAsProfessor: 'Log In as Professor & Enter Canteen',
    btnEnterAsStaff: 'Log In as Campus Staff & Enter Canteen',
    demoStudent: 'Demo Student',
    demoProfessor: 'Demo Professor',
    demoStaff: 'Demo Staff',
    authorityConsoleTitle: 'Canteen Authority Console',
    authorityConsoleSub:
      'Dedicated authority view for cooks & counter staff to track instant orders, arrival times, batch prep & bill verification.',
    authorityStaffLabel: 'Authority / Counter Staff Name',
    authorityPinLabel: 'Authority Passcode',
    authorityLoginBtn: 'Log In to Kitchen Authority Console',
    errMissingMemberFields: 'Please enter both your Name and Roll / Employee ID.',
    errInvalidPin: 'Invalid authority passcode. Use demo passcode 1234.',

    profileModalTitle: 'Campus Member Profile',
    profileModalSub: 'Switch between Student, Professor & College Staff profiles',
    saveProfileContinue: 'Save Profile & Continue',

    heroPill: 'GCETTS Official Canteen • আড্ডা ও স্বাদের ঠিকানা',
    heroTitleSuffix: 'Where Campus Memories Are Brewed',
    heroStory:
      'More than a canteen counter — this is where afternoon adda begins after morning labs, where four friends split one plate of samosas over hot chai, and where the laughter you share today stays with you for a lifetime.',
    heroSubNote:
      'Pre-order ahead from class, faculty cabin or office so every precious minute goes to friends & stories — never standing in a queue.',
    heroExploreBtn: "Explore Today's Menu",
    heroOpenHours: 'Open • 8:30 AM – 8:30 PM',
    heritageAddaTitle: 'আড্ডা ও বন্ধুত্ব',
    heritageAddaSub: 'Memories carried for life',
    heritageKitchenTitle: 'Homestyle Kitchen',
    heritageKitchenSub: 'Fresh thalis, curries & chai',
    heritagePriceTitle: 'Campus-Friendly ₹',
    heritagePriceSub: 'Honest rates & exact MRP',
    heritageQueueTitle: 'Zero-Queue Breaks',
    heritageQueueSub: 'More minutes together',
    gallerySecondCaption: 'Hot Cups & Endless Stories',
    galleryThirdCaption: 'Shared Plates, Lifelong Bonds',

    aiTitle: 'AI Budget Meal Finder • Shuffled Popular Combos',
    aiPureVegMode: 'Pure Veg Mode',
    aiNonVegMode: 'Non-Veg Mode',
    aiBudgetLabel: 'Budget (₹)',
    aiCravingLabel: 'What You Feel Like Having & Time Left',
    aiCravingPlaceholder: 'e.g. Filling lunch, quick chai snack, or 10-min break',
    aiShowCombosBtn: 'Show Budget Combos',
    aiFindingBtn: 'Finding...',
    aiShuffleBtn: 'Shuffle Popular',
    aiShowingPrefix: 'Showing',
    aiShuffledWithin: 'shuffled popular combos within',
    aiPickBest: '— pick the one you like best:',
    aiAddComboBtn: '+ Add This Combo',
    aiAddedBtn: 'Added to Cart',
    aiOutOfStockBtn: 'Out of Stock',
    aiOptionLabel: 'Option',
    aiCombosHeading: 'Recommended Meal Combinations',
    aiSeparateHeading: 'Or Pick Separate Menu Items',
    aiSeparateSub: 'Individual dishes & drinks matching your mood under ₹',
    aiAddSingleBtn: '+ Add',
    aiMoodLabel: 'Pick Mood / Vibe:',

    menuOverline: 'Our Canteen Menu • Live Prep Times',
    menuHeading: 'Pre-Order Ahead of the Bell',
    dietAllFood: 'All Food',
    dietVegOnly: 'Veg Only',
    dietNonVeg: 'Non-Veg',
    menuEmptyTitleVeg: 'No Veg dishes in this section',
    menuEmptyTitleNonVeg: 'No Non-Veg dishes in this section',
    menuEmptyBody:
      'Soft drinks, ice creams, beverages and desserts are all Pure Vegetarian. Switch back to All Food or Veg Only to browse.',
    menuEmptyReset: 'Show All Veg & Non-Veg Items',
    outOfStockBadge: 'OUT OF STOCK',
    outOfStockBnNotice: 'আজকের মতো শেষ — Currently Out of Stock',
    outOfStockText: 'Out of Stock',
    removeText: 'Remove',
    addText: 'Add',
    saveLabel: 'SAVE',
    rateFeedbackBtn: 'Rate / Feedback',
    beFirstToRate: 'Be 1st to Rate',

    yourOrder: 'Your Order',
    clearBtn: 'Clear',
    howOrdering: 'How are you ordering?',
    instantOrder: 'Instant Order',
    instantOrderSub: 'Wait in canteen while food cooks',
    fromClass: 'Pre-Order',
    fromClassSub: 'Set arrival time & grab on entry',
    instantCounterMode: 'Instant Counter Mode',
    instantCounterDesc:
      'Your order starts preparing immediately. Wait comfortably in the canteen and track live prep status on your bill.',
    arrivalTimeLabel: 'Your Arrival Time at Canteen *',
    breakSlotStatus: 'Break Slot Crowd Status',
    requiredLabel: 'Required',
    ordersBooked: 'orders booked',
    orderBooked: 'order booked',
    emptyCartHint: 'No items selected yet. Tap + Add on menu items or use the AI Planner above.',
    removeOosBtn: 'Remove Out-of-Stock Items',
    totalPayable: 'Total Payable',
    btnOrderInstant: 'Pay & Order Instant',
    btnPayAndArrive: 'Pay & Set Arrival Time',
    instantWaitShort: 'Instant Wait',
    setArrivalShort: 'Set Arrival',

    backToMenu: 'Back to Menu',
    checkoutBadge: 'Campus Bill & Pass Checkout',
    step2Label: 'Step 2 of 2 • Confirm Timing & Pay',
    checkoutTitleInstant: 'Instant Canteen Order Payment',
    checkoutTitlePreorder: 'Pay Now & Lock Arrival Time',
    secOrderMode: '1. Order Mode & Pickup Timing',
    secMemberDetails: '2. Member Bill Details (Student / Professor / Staff)',
    secPaymentMethod: '3. Select Payment Method',
    simulatePayBtn: 'Simulate Payment Success',
    payViaMethodBtn: 'Pay via Selected Method',
    orderSummary: 'Order Summary',
    amountPayable: 'Amount Payable',
    timingLabel: 'Timing',
    paymentVerified: 'Exact Payment Verified! Generating Digital Bill...',
    bankQrPayTitle: 'Pay via India Post Payments Bank QR',
    bankQrDynamicTab: 'Exact Bill QR',
    bankQrOfficialTab: 'Official Bank QR Card',
    bankQrOpenUpiApp: 'Open UPI App & Pay',
    bankQrPaidAmtLabel: 'Exact Amount Paid (₹)',
    bankQrUtrLabel: '12-Digit UPI UTR / Reference No.',
    bankQrUtrPlaceholder: 'Enter 12-digit UTR e.g. 412895031842',
    bankQrVerifyBtn: 'Verify Exact Payment & Generate Bill',
    bankQrCheckingMsg: 'Checking exact bill amount & UTR...',
    bankQrHonestNote:
      'QR & UPI link lock the exact ₹ bill amount. Enter your 12-digit UTR after paying so we verify exact bill match & UTR uniqueness before issuing your bill.',

    kitchenTitle: 'Canteen Authority & Kitchen Console',
    liveSync: 'Live Sync',
    kitchenSub:
      'Track instant counter orders vs pre-orders by arrival time, batch-prepare items, manage stock & review anonymous feedback.',
    kpiInstant: 'Instant Waiting',
    kpiClassPreorder: 'Pre-Orders',
    kpiCooking: 'Cooking Now',
    kpiReady: 'Ready Pickup',
    searchBillPlaceholder: 'Verify Digital Bill: search #CB-8492, Roll/ID, or Name...',
    anonFeedbackInboxBtn: 'Anonymous Feedback',
    menuStockControlBtn: 'Menu Stock Control',
    refreshQueueBtn: 'Refresh Queue',
    batchPrepTitle: "Batch Prep Summary (Cooks' View)",
    allSlotsFilter: 'All Upcoming Slots',
    startCookingBtn: 'Start Cooking',
    markReadyBtn: 'Mark Ready',
    verifyHandOverBtn: 'Verify Bill & Hand Over',
    handedOverLabel: 'Handed Over',

    anonDropBoxTag: 'Zero-Identity Anonymous Drop-Box',
    anonTitle: 'Speak Up Safely — No Name, No Roll No',
    anonPrivacyText:
      'Your logged-in Name, Roll/Employee ID, and Department are stripped before sending and never stored on the server.',
    anonTabSubmit: 'Report Issue',
    anonTabTrack: 'Check Resolution',
    anonCatHygiene: 'Hygiene Issue',
    anonCatQuality: 'Poor Food Quality',
    anonCatStaff: 'Staff / Counter Issue',
    anonCatOther: 'Other Concern',
    anonSubmitBtn: 'Submit Anonymous Report',

    reviewsModalTag: 'Item Rating & Campus Feedback',
    rateThisItem: 'Rate This Item',
    postAnonLabel: 'Post anonymously (hide my name)',
    postReviewBtn: 'Post Rating & Feedback',
    studentReviewsHeading: 'Campus Reviews',

    officialBillTag: 'OFFICIAL DIGITAL BILL',
    activeBillsTitle: 'My Digital Bills & Passes',
    activeBillsSub: 'Show your Digital Bill at the counter when entering the canteen',
    noActiveBills: 'No Active Bills Yet',
    showQrBtn: 'Show Digital Bill & QR',
    printBillBtn: 'Print / Save Digital Bill',

    footerTagline: 'GCETTS College Canteen — Built for campus adda, warm meals & lifelong memories',
    footerAnonBtn: 'Anonymous Hygiene / Quality / Staff Report',

    walletBtnLabel: 'Wallet',
    walletModalTag: 'GCETTS Digital Wallet',
    walletTitle: 'My Canteen Wallet',
    walletSub: 'Keep money ready for 1-tap zero-wait payments during short class breaks',
    walletAvailableBal: 'Available Canteen Balance',
    walletAddMoneyHeading: 'Add Money to Wallet',
    walletAmountPlaceholder: 'Enter amount (₹10 – ₹5000)',
    walletRechargeSource: 'Add Money Via',
    walletAddMoneyBtn: 'Add Money to Wallet',
    walletAddingBtn: 'Adding Money...',
    walletSuccessMsg: 'Wallet topped up successfully!',
    walletRecentTx: 'Recent Wallet Activity',
    walletNoTx: 'No wallet transactions yet.',
    walletCheckoutName: 'Canteen Wallet',
    walletTopupShortBtn: '+ Add Money to Wallet',
  },

  bn: {
    brandSubOfficial: 'GCETTS-এর অফিসিয়াল ক্যান্টিন',
    brandCaption: 'ফিরে আসুক বারবার, ফেলে যাওয়া দিনগুলো',
    roleAuthorityBadge: 'ক্যান্টিন কর্তৃপক্ষ',
    roleCampusBadge: 'GCETTS ঐতিহ্যবাহী ক্যান্টিন',
    anonReportBtn: 'গোপন অভিযোগ',
    myBillsPassesBtn: 'আমার বিল ও পাস',
    billsShort: 'বিল',
    campusViewBtn: 'ক্যাম্পাস ভিউ',
    authorityViewBtn: 'কর্তৃপক্ষ ভিউ',
    staffShort: 'স্টাফ',
    logoutTitle: 'লগ আউট / অ্যাকাউন্ট বদলান',

    portalHeadline: 'ছাত্রছাত্রী, অধ্যাপক ও কলেজ কর্মীদের জন্য',
    portalSub:
      'GCETTS ক্যান্টিনে লাইনে দাঁড়ানো এড়াতে ছাত্র, অধ্যাপক বা স্টাফ হিসেবে লগ ইন করুন — অথবা রান্নাঘর পরিচালনার জন্য কর্তৃপক্ষ কনসোল খুলুন।',
    portalInstantTitle: 'তাৎক্ষণিক অর্ডার (ক্যান্টিনে অপেক্ষা)',
    portalInstantDesc:
      'কাউন্টারেই আছেন? এখনই অর্ডার দিন আর লাইভ রান্নার আপডেট দেখুন।',
    portalPreorderTitle: 'প্রি-অর্ডার + আসার সময়',
    portalPreorderDesc:
      'ক্লাস, ফ্যাকাল্টি রুম বা অফিস থেকেই অর্ডার করে সময় সেট করুন এবং ঢোকার সাথে সাথেই খাবার নিন।',
    tabCampusMember: 'ক্যাম্পাস লগ ইন',
    tabAuthority: 'ক্যান্টিন কর্তৃপক্ষ',
    campusSignInTitle: 'ক্যাম্পাস সাইন ইন (ছাত্র, অধ্যাপক ও স্টাফ)',
    campusSignInSub:
      'সঠিক পরিষেবা পেতে আপনার ক্যাম্পাস পদবি বেছে নিন।',
    roleStudent: 'ছাত্র / ছাত্রী',
    roleProfessor: 'অধ্যাপক',
    roleStaff: 'কলেজ স্টাফ',
    labelStudentName: 'ছাত্র/ছাত্রীর নাম',
    labelProfessorName: 'অধ্যাপকের নাম',
    labelStaffName: 'স্টাফের নাম',
    labelRollNo: 'কলেজ রোল নম্বর',
    labelFacultyStaffId: 'ফ্যাকাল্টি / স্টাফ আইডি',
    labelDepartment: 'বিভাগ (Department)',
    labelDeptSection: 'বিভাগ / সেকশন',
    btnEnterAsStudent: 'ছাত্র হিসেবে ক্যান্টিনে প্রবেশ করুন',
    btnEnterAsProfessor: 'অধ্যাপক হিসেবে ক্যান্টিনে প্রবেশ করুন',
    btnEnterAsStaff: 'স্টাফ হিসেবে ক্যান্টিনে প্রবেশ করুন',
    demoStudent: 'ডেমো ছাত্র',
    demoProfessor: 'ডেমো অধ্যাপক',
    demoStaff: 'ডেমো স্টাফ',
    authorityConsoleTitle: 'ক্যান্টিন কর্তৃপক্ষ কনসোল',
    authorityConsoleSub:
      'তাৎক্ষণিক অর্ডার, প্রি-অর্ডার, ব্যাচ রান্না ও ডিজিটাল বিল যাচাইয়ের জন্য বিশেষ ড্যাশবোর্ড।',
    authorityStaffLabel: 'কর্তৃপক্ষ / কাউন্টার স্টাফের নাম',
    authorityPinLabel: 'কর্তৃপক্ষ পাসকোড',
    authorityLoginBtn: 'কিচেন কনসোলে প্রবেশ করুন',
    errMissingMemberFields: 'দয়া করে আপনার নাম এবং রোল/আইডি উভয়ই লিখুন।',
    errInvalidPin: 'ভুল পাসকোড। ডেমো পিন 1234 ব্যবহার করুন।',

    profileModalTitle: 'ক্যাম্পাস প্রোফাইল',
    profileModalSub: 'ছাত্র, অধ্যাপক বা স্টাফ প্রোফাইল পরিবর্তন করুন',
    saveProfileContinue: 'সেভ করে এগিয়ে যান',

    heroPill: 'GCETTS অফিসিয়াল ক্যান্টিন • আড্ডা ও স্বাদের ঠিকানা',
    heroTitleSuffix: 'যেখানে গড়ে ওঠে ক্যাম্পাসের স্মৃতি',
    heroStory:
      'শুধু খাবারের কাউন্টার নয় — সকালের ল্যাবের পর এখানেই জমে বিকেলের আড্ডা, এক প্লেট সিঙাড়া ও গরম চায়ে ভাগ হয় বন্ধুত্ব, আর আজকের হাসি থেকে যায় সারাজীবন।',
    heroSubNote:
      'ক্লাস বা অফিস থেকেই আগে অর্ডার দিয়ে রাখুন, যাতে বিরতির প্রতিটি মিনিট বন্ধুদের আড্ডাতেই কাটে — লাইনে নয়।',
    heroExploreBtn: 'আজকের মেনু দেখুন',
    heroOpenHours: 'খোলা • সকাল ৮:৩০ – রাত ৮:৩০',
    heritageAddaTitle: 'আড্ডা ও বন্ধুত্ব',
    heritageAddaSub: 'সারাজীবনের ক্যাম্পাস স্মৃতি',
    heritageKitchenTitle: 'ঘরোয়া রান্নাঘর',
    heritageKitchenSub: 'তাজা থালি, তরকারি ও চা',
    heritagePriceTitle: 'সাধ্যের মধ্যে দাম ₹',
    heritagePriceSub: 'সঠিক দাম ও নির্ধারিত MRP',
    heritageQueueTitle: 'লাইনহীন বিরতি',
    heritageQueueSub: 'বন্ধুদের সাথে বেশি সময়',
    gallerySecondCaption: 'গরম কাপ ও অফুরন্ত গল্প',
    galleryThirdCaption: 'এক প্লেটে ভাগ, আজীবনের বন্ধন',

    aiTitle: 'AI বাজেট মিল ফাইন্ডার • জনপ্রিয় কম্বো শাফল',
    aiPureVegMode: 'শুধু নিরামিষ মোড',
    aiNonVegMode: 'আমিষ মোড',
    aiBudgetLabel: 'বাজেট (₹)',
    aiCravingLabel: 'কী খেতে ইচ্ছে করছে ও হাতে কত সময়',
    aiCravingPlaceholder: 'যেমন: ভরা পেট লাঞ্চ, চা-সিঙাড়া বা ১০ মিনিটের ব্রেক',
    aiShowCombosBtn: 'বাজেট কম্বো দেখুন',
    aiFindingBtn: 'খোঁজা হচ্ছে...',
    aiShuffleBtn: 'নতুন অপশন দেখুন',
    aiShowingPrefix: 'আপনার',
    aiShuffledWithin: 'বাজেটে জনপ্রিয় কম্বো অপশন',
    aiPickBest: '— পছন্দের সেরা কম্বো বেছে নিন:',
    aiAddComboBtn: '+ এই কম্বো যোগ করুন',
    aiAddedBtn: 'কার্টে যোগ হয়েছে',
    aiOutOfStockBtn: 'স্টক শেষ',
    aiOptionLabel: 'অপশন',
    aiCombosHeading: 'পছন্দের মিল কম্বিনেশন',
    aiSeparateHeading: 'অথবা আলাদা খাবার বেছে নিন',
    aiSeparateSub: 'আপনার মুড ও বাজেটের মধ্যে একক খাবার ও পানীয় — ₹',
    aiAddSingleBtn: '+ যোগ',
    aiMoodLabel: 'মুড / পছন্দ বেছে নিন:',

    menuOverline: 'আমাদের ক্যান্টিন মেনু • প্রস্তুতির সময়',
    menuHeading: 'বেল বাজার আগেই প্রি-অর্ডার করুন',
    dietAllFood: 'সব খাবার',
    dietVegOnly: 'নিরামিষ (Veg)',
    dietNonVeg: 'আমিষ (Non-Veg)',
    menuEmptyTitleVeg: 'এই বিভাগে কোনো নিরামিষ পদ নেই',
    menuEmptyTitleNonVeg: 'এই বিভাগে কোনো আমিষ পদ নেই',
    menuEmptyBody:
      'সফট ড্রিঙ্কস, আইসক্রিম, পানীয় ও মিষ্টান্ন সবই নিরামিষ। সব খাবার দেখতে উপরে অপশন বদলান।',
    menuEmptyReset: 'সব নিরামিষ ও আমিষ খাবার দেখুন',
    outOfStockBadge: 'স্টক শেষ',
    outOfStockBnNotice: 'আজকের মতো শেষ — এখন পাওয়া যাচ্ছে না',
    outOfStockText: 'স্টক শেষ',
    removeText: 'বাদ দিন',
    addText: 'যোগ',
    saveLabel: 'বাঁচান',
    rateFeedbackBtn: 'রেটিং ও মতামত',
    beFirstToRate: 'প্রথম রেটিং দিন',

    yourOrder: 'আপনার অর্ডার',
    clearBtn: 'মুছুন',
    howOrdering: 'কীভাবে অর্ডার করবেন?',
    instantOrder: 'তাৎক্ষণিক অর্ডার',
    instantOrderSub: 'ক্যান্টিনে বসেই খাবার নিন',
    fromClass: 'প্রি-অর্ডার',
    fromClassSub: 'সময় দিন ও ঢুকেই নিন',
    instantCounterMode: 'তাৎক্ষণিক কাউন্টার মোড',
    instantCounterDesc:
      'অর্ডার এখনই রান্না শুরু হবে। ক্যান্টিনে আরামে বসে বিলের স্ট্যাটাস দেখুন।',
    arrivalTimeLabel: 'ক্যান্টিনে আসার সময় *',
    breakSlotStatus: 'ব্রেক স্লটের ভিড়ের অবস্থা',
    requiredLabel: 'আবশ্যক',
    ordersBooked: 'টি অর্ডার হয়েছে',
    orderBooked: 'টি অর্ডার হয়েছে',
    emptyCartHint: 'এখনো কিছু যোগ হয়নি। মেনু থেকে যোগ করুন বা AI প্ল্যানার ব্যবহার করুন।',
    removeOosBtn: 'স্টক-শেষ আইটেম সরান',
    totalPayable: 'মোট প্রদেয়',
    btnOrderInstant: 'পেমেন্ট ও তাৎক্ষণিক অর্ডার',
    btnPayAndArrive: 'পেমেন্ট ও আসার সময় সেট',
    instantWaitShort: 'তাৎক্ষণিক',
    setArrivalShort: 'সময় দিন',

    backToMenu: 'মেনুতে ফিরুন',
    checkoutBadge: 'ক্যাম্পাস বিল ও পাস চেকআউট',
    step2Label: 'ধাপ ২ / ২ • সময় ও পেমেন্ট নিশ্চিত করুন',
    checkoutTitleInstant: 'তাৎক্ষণিক ক্যান্টিন পেমেন্ট',
    checkoutTitlePreorder: 'পেমেন্ট করুন ও আসার সময় লক করুন',
    secOrderMode: '১. অর্ডারের ধরন ও সময়',
    secMemberDetails: '২. সদস্যের বিবরণ (ছাত্র / অধ্যাপক / স্টাফ)',
    secPaymentMethod: '৩. পেমেন্ট মাধ্যম বেছে নিন',
    simulatePayBtn: 'সিমুলেট পেমেন্ট সফল করুন',
    payViaMethodBtn: 'নির্বাচিত মাধ্যমে পেমেন্ট করুন',
    orderSummary: 'অর্ডার সারাংশ',
    amountPayable: 'প্রদেয় পরিমাণ',
    timingLabel: 'সময়',
    paymentVerified: 'সঠিক পেমেন্ট যাচাই সফল! ডিজিটাল বিল তৈরি হচ্ছে...',
    bankQrPayTitle: 'India Post Payments Bank QR দিয়ে পেমেন্ট করুন',
    bankQrDynamicTab: 'সঠিক টাকার QR',
    bankQrOfficialTab: 'অফিসিয়াল ব্যাংক QR কার্ড',
    bankQrOpenUpiApp: 'UPI অ্যাপে পেমেন্ট করুন',
    bankQrPaidAmtLabel: 'পরিশোধিত সঠিক পরিমাণ (₹)',
    bankQrUtrLabel: '১২-অঙ্কের UPI UTR / রেফারেন্স নম্বর',
    bankQrUtrPlaceholder: '১২-অঙ্কের UTR লিখুন (যেমন 412895031842)',
    bankQrVerifyBtn: 'পেমেন্ট যাচাই করুন ও বিল তৈরি করুন',
    bankQrCheckingMsg: 'সঠিক বিল ও UTR যাচাই করা হচ্ছে...',
    bankQrHonestNote:
      'এই QR ও UPI লিঙ্কে আপনার বিলের সঠিক টাকা লক করা আছে। পেমেন্টের পর ১২-অঙ্কের UTR লিখলে সঠিক টাকা যাচাই করে তবেই ডিজিটাল বিল তৈরি হবে।',

    kitchenTitle: 'ক্যান্টিন কর্তৃপক্ষ ও কিচেন কনসোল',
    liveSync: 'লাইভ সিঙ্ক',
    kitchenSub:
      'তাৎক্ষণিক অর্ডার ও প্রি-অর্ডার দেখুন, ব্যাচ রান্না করুন, স্টক নিয়ন্ত্রণ করুন এবং গোপন অভিযোগ দেখুন।',
    kpiInstant: 'তাৎক্ষণিক অপেক্ষা',
    kpiClassPreorder: 'প্রি-অর্ডার',
    kpiCooking: 'রান্না চলছে',
    kpiReady: 'নেওয়ার জন্য তৈরি',
    searchBillPlaceholder: 'ডিজিটাল বিল খুঁজুন: #CB-8492, রোল/আইডি বা নাম...',
    anonFeedbackInboxBtn: 'গোপন অভিযোগ বক্স',
    menuStockControlBtn: 'মেনু স্টক নিয়ন্ত্রণ',
    refreshQueueBtn: 'রিফ্রেশ করুন',
    batchPrepTitle: 'ব্যাচ রান্নার হিসাব (রাঁধুনিদের ভিউ)',
    allSlotsFilter: 'সব আসন্ন স্লট',
    startCookingBtn: 'রান্না শুরু করুন',
    markReadyBtn: 'তৈরি হয়ে গেছে',
    verifyHandOverBtn: 'বিল যাচাই করে দিন',
    handedOverLabel: 'হস্তান্তর সম্পন্ন',

    anonDropBoxTag: 'সম্পূর্ণ পরিচয়-গোপন অভিযোগ বক্স',
    anonTitle: 'নির্ভয়ে জানান — নাম বা রোল নম্বর ছাড়াই',
    anonPrivacyText:
      'আপনার নাম, রোল/এমপ্লয়ি আইডি এবং বিভাগ পাঠানোর আগেই মুছে দেওয়া হয় ও সার্ভারে সংরক্ষণ করা হয় না।',
    anonTabSubmit: 'অভিযোগ জানান',
    anonTabTrack: 'অবস্থা দেখুন',
    anonCatHygiene: 'পরিচ্ছন্নতা সমস্যা',
    anonCatQuality: 'খাবারের মান খারাপ',
    anonCatStaff: 'কর্মী / কাউন্টার সমস্যা',
    anonCatOther: 'অন্যান্য সমস্যা',
    anonSubmitBtn: 'গোপন অভিযোগ পাঠান',

    reviewsModalTag: 'খাবারের রেটিং ও মতামত',
    rateThisItem: 'এই খাবারটি রেট করুন',
    postAnonLabel: 'নাম গোপন রেখে পোস্ট করুন',
    postReviewBtn: 'রেটিং ও মতামত দিন',
    studentReviewsHeading: 'ক্যাম্পাস রিভিউ',

    officialBillTag: 'অফিসিয়াল ডিজিটাল বিল',
    activeBillsTitle: 'আমার ডিজিটাল বিল ও পাস',
    activeBillsSub: 'ক্যান্টিনে ঢোকার সময় কাউন্টারে আপনার ডিজিটাল বিল দেখান',
    noActiveBills: 'এখনো কোনো সক্রিয় বিল নেই',
    showQrBtn: 'ডিজিটাল বিল ও QR দেখুন',
    printBillBtn: 'ডিজিটাল বিল প্রিন্ট / সেভ করুন',

    footerTagline: 'GCETTS কলেজ ক্যান্টিন — ক্যাম্পাসের আড্ডা, গরম খাবার ও চিরন্তন স্মৃতির ঠিকানা',
    footerAnonBtn: 'গোপন পরিচ্ছন্নতা / মান / কর্মী অভিযোগ',

    walletBtnLabel: 'ওয়ালেট',
    walletModalTag: 'GCETTS ডিজিটাল ওয়ালেট',
    walletTitle: 'আমার ক্যান্টিন ওয়ালেট',
    walletSub: 'ছোট বিরতিতে ১-ট্যাপে ঝটপট পেমেন্টের জন্য ওয়ালেটে টাকা জমা রাখুন',
    walletAvailableBal: 'উপলব্ধ ক্যান্টিন ব্যালেন্স',
    walletAddMoneyHeading: 'ওয়ালেটে টাকা যোগ করুন',
    walletAmountPlaceholder: 'টাকার পরিমাণ লিখুন (₹১০ – ₹৫০০০)',
    walletRechargeSource: 'রিচার্জ মাধ্যম',
    walletAddMoneyBtn: 'ওয়ালেটে টাকা যোগ করুন',
    walletAddingBtn: 'যোগ হচ্ছে...',
    walletSuccessMsg: 'ওয়ালেট ব্যালেন্স সফলভাবে যুক্ত হয়েছে!',
    walletRecentTx: 'সাম্প্রতিক ওয়ালেট লেনদেন',
    walletNoTx: 'এখনো কোনো লেনদেন নেই।',
    walletCheckoutName: 'ক্যান্টিন ওয়ালেট',
    walletTopupShortBtn: '+ টাকা যোগ করুন',
  },

  hi: {
    brandSubOfficial: 'GCETTS की आधिकारिक कैंटीन',
    brandCaption: 'ফিরে আসুক বারবার, ফেলে যাওয়া দিনগুলো',
    roleAuthorityBadge: 'कैंटीन प्रबंधन',
    roleCampusBadge: 'GCETTS हेरिटेज कैंटीन',
    anonReportBtn: 'गुप्त शिकायत',
    myBillsPassesBtn: 'मेरे बिल और पास',
    billsShort: 'बिल',
    campusViewBtn: 'कैंपस व्यू',
    authorityViewBtn: 'स्टाफ / किचन व्यू',
    staffShort: 'स्टाफ',
    logoutTitle: 'लॉग आउट / प्रोफ़ाइल बदलें',

    portalHeadline: 'छात्रों, प्रोफेसरों और कैंपस स्टाफ के लिए',
    portalSub:
      'GCETTS कैंटीन में लाइन से बचने के लिए छात्र, प्रोफेसर या कॉलेज स्टाफ के रूप में लॉग इन करें — या किचन कंसोल खोलें।',
    portalInstantTitle: 'तुरंत ऑर्डर (कैंटीन में प्रतीक्षा)',
    portalInstantDesc:
      'अभी काउंटर पर हैं? तुरंत ऑर्डर करें और लाइव तैयारी स्टेटस देखें।',
    portalPreorderTitle: 'प्री-ऑर्डर + आने का समय',
    portalPreorderDesc:
      'क्लास, फैकल्टी केबिन या ऑफिस से ऑर्डर करें और आते ही तुरंत खाना प्राप्त करें।',
    tabCampusMember: 'कैंपस लॉग इन',
    tabAuthority: 'कैंटीन प्रबंधन',
    campusSignInTitle: 'कैंपस साइन इन (छात्र, प्रोफेसर व स्टाफ)',
    campusSignInSub:
      'बेहतर सेवा के लिए अपनी कैंपस भूमिका चुनें।',
    roleStudent: 'छात्र / छात्रा',
    roleProfessor: 'प्रोफेसर',
    roleStaff: 'कॉलेज स्टाफ',
    labelStudentName: 'छात्र का नाम',
    labelProfessorName: 'प्रोफेसर का नाम',
    labelStaffName: 'स्टाफ सदस्य का नाम',
    labelRollNo: 'कॉलेज रोल नंबर',
    labelFacultyStaffId: 'फैकल्टी / कर्मचारी आईडी',
    labelDepartment: 'विभाग (Department)',
    labelDeptSection: 'विभाग / अनुभाग',
    btnEnterAsStudent: 'छात्र के रूप में प्रवेश करें',
    btnEnterAsProfessor: 'प्रोफेसर के रूप में प्रवेश करें',
    btnEnterAsStaff: 'स्टाफ के रूप में प्रवेश करें',
    demoStudent: 'डेमो छात्र',
    demoProfessor: 'डेमो प्रोफेसर',
    demoStaff: 'डेमो स्टाफ',
    authorityConsoleTitle: 'कैंटीन अथॉरिटी और किचन कंसोल',
    authorityConsoleSub:
      'तुरंत ऑर्डर, प्री-ऑर्डर, बैच कुकिंग और डिजिटल बिल सत्यापन के लिए किचन डैशबोर्ड।',
    authorityStaffLabel: 'प्रबंधक / काउंटर स्टाफ का नाम',
    authorityPinLabel: 'अथॉरिटी पासकोड',
    authorityLoginBtn: 'किचन कंसोल में लॉग इन करें',
    errMissingMemberFields: 'कृपया अपना नाम और रोल / आईडी दोनों दर्ज करें।',
    errInvalidPin: 'गलत पासकोड। डेमो पिन 1234 का उपयोग करें।',

    profileModalTitle: 'कैंपस सदस्य प्रोफ़ाइल',
    profileModalSub: 'छात्र, प्रोफेसर या स्टाफ प्रोफ़ाइल के बीच स्विच करें',
    saveProfileContinue: 'प्रोफ़ाइल सेव करें व आगे बढ़ें',

    heroPill: 'GCETTS आधिकारिक कैंटीन • गपशप और स्वाद का ठिकाना',
    heroTitleSuffix: 'जहाँ बनती हैं कैंपस की यादें',
    heroStory:
      'सिर्फ एक कैंटीन काउंटर नहीं — सुबह की लैब के बाद यहीं शुरू होती है दोस्ती की महफ़िल, जहाँ चार दोस्त एक समोसा और गर्म चाय बाँटते हैं, और आज की हँसी उम्र भर साथ रहती है।',
    heroSubNote:
      'क्लास या ऑफिस से पहले ही ऑर्डर कर दें ताकि ब्रेक का हर कीमती पल दोस्तों के साथ बीते — कतार में नहीं।',
    heroExploreBtn: 'आज का मेन्यू देखें',
    heroOpenHours: 'खुला • सुबह 8:30 – रात 8:30',
    heritageAddaTitle: 'दोस्ती और अड्डा',
    heritageAddaSub: 'उम्र भर की यादें',
    heritageKitchenTitle: 'घर जैसा किचन',
    heritageKitchenSub: 'ताज़ी थाली, करी और चाय',
    heritagePriceTitle: 'बजट में दाम ₹',
    heritagePriceSub: 'उचित रेट और सटीक MRP',
    heritageQueueTitle: 'बिना लाइन ब्रेक',
    heritageQueueSub: 'दोस्तों के साथ ज़्यादा समय',
    gallerySecondCaption: 'गर्म चाय और अनगिनत किस्से',
    galleryThirdCaption: 'एक साथ भोजन, अटूट बंधन',

    aiTitle: 'AI बजट मील फ़ाइंडर • लोकप्रिय कॉम्बो शफ़ल',
    aiPureVegMode: 'शुद्ध शाकाहारी मोड',
    aiNonVegMode: 'मांसाहारी मोड',
    aiBudgetLabel: 'बजट (₹)',
    aiCravingLabel: 'क्या खाने का मन है और कितना समय है',
    aiCravingPlaceholder: 'जैसे: भरपेट लंच, चाय-समोसा या 10 मिनट का ब्रेक',
    aiShowCombosBtn: 'बजट कॉम्बो देखें',
    aiFindingBtn: 'खोज रहे हैं...',
    aiShuffleBtn: 'नए विकल्प शफ़ल करें',
    aiShowingPrefix: 'आपके',
    aiShuffledWithin: 'बजट में लोकप्रिय कॉम्बो विकल्प',
    aiPickBest: '— अपना पसंदीदा बेस्ट कॉम्बो चुनें:',
    aiAddComboBtn: '+ यह कॉम्बो जोड़ें',
    aiAddedBtn: 'कार्ट में जुड़ गया',
    aiOutOfStockBtn: 'स्टॉक ख़त्म',
    aiOptionLabel: 'विकल्प',
    aiCombosHeading: 'सुझाए गए मील कॉम्बिनेशन',
    aiSeparateHeading: 'या अलग-अलग आइटम चुनें',
    aiSeparateSub: 'आपके मूड और बजट के भीतर मेन्यू के सिंगल आइटम — ₹',
    aiAddSingleBtn: '+ जोड़ें',
    aiMoodLabel: 'मूड / पसंद चुनें:',

    menuOverline: 'हमारा कैंटीन मेन्यू • तैयारी का समय',
    menuHeading: 'घंटी बजने से पहले प्री-ऑर्डर करें',
    dietAllFood: 'सभी व्यंजन',
    dietVegOnly: 'शाकाहारी (Veg)',
    dietNonVeg: 'मांसाहारी (Non-Veg)',
    menuEmptyTitleVeg: 'इस श्रेणी में कोई शाकाहारी व्यंजन नहीं है',
    menuEmptyTitleNonVeg: 'इस श्रेणी में कोई मांसाहारी व्यंजन नहीं है',
    menuEmptyBody:
      'सॉफ्ट ड्रिंक्स, आइसक्रीम, पेय और मिठाइयाँ सभी शुद्ध शाकाहारी हैं। देखने के लिए फ़िल्टर बदलें।',
    menuEmptyReset: 'सभी शाकाहारी व मांसाहारी व्यंजन देखें',
    outOfStockBadge: 'स्टॉक ख़त्म',
    outOfStockBnNotice: 'आज के लिए समाप्त — अभी उपलब्ध नहीं',
    outOfStockText: 'उपलब्ध नहीं',
    removeText: 'हटाएँ',
    addText: 'जोड़ें',
    saveLabel: 'बचत',
    rateFeedbackBtn: 'रेटिंग और समीक्षा',
    beFirstToRate: 'पहली रेटिंग दें',

    yourOrder: 'आपका ऑर्डर',
    clearBtn: 'साफ़ करें',
    howOrdering: 'आप कैसे ऑर्डर कर रहे हैं?',
    instantOrder: 'तुरंत ऑर्डर',
    instantOrderSub: 'कैंटीन में इंतज़ार करें',
    fromClass: 'प्री-ऑर्डर',
    fromClassSub: 'आने का समय चुनें',
    instantCounterMode: 'तुरंत काउंटर मोड',
    instantCounterDesc:
      'आपका खाना अभी बनना शुरू होगा। कैंटीन में आराम से बैठें और बिल पर लाइव स्थिति देखें।',
    arrivalTimeLabel: 'कैंटीन पहुँचने का समय *',
    breakSlotStatus: 'ब्रेक स्लॉट भीड़ की स्थिति',
    requiredLabel: 'अनिवार्य',
    ordersBooked: 'ऑर्डर बुक हैं',
    orderBooked: 'ऑर्डर बुक है',
    emptyCartHint: 'अभी कोई आइटम नहीं जुड़ा। मेन्यू से जोड़ें या AI प्लानर इस्तेमाल करें।',
    removeOosBtn: 'अनुपलब्ध आइटम हटाएँ',
    totalPayable: 'कुल देय राशि',
    btnOrderInstant: 'भुगतान व तुरंत ऑर्डर',
    btnPayAndArrive: 'भुगतान व समय तय करें',
    instantWaitShort: 'तुरंत ऑर्डर',
    setArrivalShort: 'समय चुनें',

    backToMenu: 'मेन्यू पर लौटें',
    checkoutBadge: 'कैंपस बिल और पास चेकआउट',
    step2Label: 'चरण 2 / 2 • समय और भुगतान पक्का करें',
    checkoutTitleInstant: 'तुरंत कैंटीन ऑर्डर भुगतान',
    checkoutTitlePreorder: 'अभी भुगतान करें और समय लॉक करें',
    secOrderMode: '1. ऑर्डर मोड और पिकअप समय',
    secMemberDetails: '2. सदस्य विवरण (छात्र / प्रोफेसर / स्टाफ)',
    secPaymentMethod: '3. भुगतान का तरीका चुनें',
    simulatePayBtn: 'तुरंत सिम्युलेट पेमेंट सफल करें',
    payViaMethodBtn: 'चुने गए तरीके से भुगतान करें',
    orderSummary: 'ऑर्डर सारांश',
    amountPayable: 'देय राशि',
    timingLabel: 'समय',
    paymentVerified: 'सटीक भुगतान सत्यापित! डिजिटल बिल बन रहा है...',
    bankQrPayTitle: 'India Post Payments Bank QR से भुगतान करें',
    bankQrDynamicTab: 'सटीक बिल QR',
    bankQrOfficialTab: 'आधिकारिक बैंक QR कार्ड',
    bankQrOpenUpiApp: 'UPI ऐप खोलें और भुगतान करें',
    bankQrPaidAmtLabel: 'भुगतान की सटीक राशि (₹)',
    bankQrUtrLabel: '12-अंकों का UPI UTR / रेफ़रेंस नंबर',
    bankQrUtrPlaceholder: '12-अंकों का UTR दर्ज करें जैसे 412895031842',
    bankQrVerifyBtn: 'भुगतान जाँचें और डिजिटल बिल बनाएँ',
    bankQrCheckingMsg: 'सटीक बिल राशि और UTR की जाँच हो रही है...',
    bankQrHonestNote:
      'QR और UPI लिंक में आपका सटीक बिल लॉक है। भुगतान के बाद 12-अंकों का UTR दर्ज करें—सटीक राशि की जाँच के बाद ही बिल बनेगा।',

    kitchenTitle: 'कैंटीन प्रबंधन और किचन कंसोल',
    liveSync: 'लाइव सिंक',
    kitchenSub:
      'तुरंत ऑर्डर और प्री-ऑर्डर ट्रैक करें, बैच में खाना बनाएँ, स्टॉक संभालें और गुप्त शिकायतें देखें।',
    kpiInstant: 'तुरंत प्रतीक्षा',
    kpiClassPreorder: 'प्री-ऑर्डर',
    kpiCooking: 'पक रहा है',
    kpiReady: 'पिकअप के लिए तैयार',
    searchBillPlaceholder: 'बिल खोजें: #CB-8492, रोल/आईडी या नाम...',
    anonFeedbackInboxBtn: 'गुप्त शिकायत बॉक्स',
    menuStockControlBtn: 'मेन्यू स्टॉक नियंत्रण',
    refreshQueueBtn: 'रिफ्रेश करें',
    batchPrepTitle: 'बैच तैयारी सारांश (रसोइया व्यू)',
    allSlotsFilter: 'सभी आगामी स्लॉट',
    startCookingBtn: 'पकाना शुरू करें',
    markReadyBtn: 'तैयार चिह्नित करें',
    verifyHandOverBtn: 'बिल जाँचें और दें',
    handedOverLabel: 'सौंप दिया गया',

    anonDropBoxTag: 'पूर्णतः गुप्त पहचान शिकायत बॉक्स',
    anonTitle: 'बेझिझक बताएं — बिना नाम, बिना रोल नंबर',
    anonPrivacyText:
      'आपका नाम, रोल/कर्मचारी आईडी और विभाग भेजने से पहले हटा दिया जाता है और सर्वर पर कभी सहेजा नहीं जाता।',
    anonTabSubmit: 'शिकायत दर्ज करें',
    anonTabTrack: 'स्थिति जाँचें',
    anonCatHygiene: 'स्वच्छता की समस्या',
    anonCatQuality: 'ख़राब भोजन गुणवत्ता',
    anonCatStaff: 'स्टाफ / काउंटर व्यवहार',
    anonCatOther: 'अन्य शिकायत',
    anonSubmitBtn: 'गुप्त शिकायत भेजें',

    reviewsModalTag: 'आइटम रेटिंग और समीक्षा',
    rateThisItem: 'इस व्यंजन को रेट करें',
    postAnonLabel: 'गुमनाम रूप से पोस्ट करें (मेरा नाम छिपाएँ)',
    postReviewBtn: 'रेटिंग और समीक्षा भेजें',
    studentReviewsHeading: 'कैंपस समीक्षाएँ',

    officialBillTag: 'आधिकारिक डिजिटल बिल',
    activeBillsTitle: 'मेरे डिजिटल बिल और पास',
    activeBillsSub: 'कैंटीन में प्रवेश करते समय काउंटर पर अपना डिजिटल बिल दिखाएँ',
    noActiveBills: 'अभी कोई सक्रिय बिल नहीं है',
    showQrBtn: 'डिजिटल बिल और QR दिखाएँ',
    printBillBtn: 'डिजिटल बिल प्रिंट / सेव करें',

    footerTagline: 'GCETTS कॉलेज कैंटीन — कैंपस की दोस्ती, ताज़ा भोजन और यादों के लिए',
    footerAnonBtn: 'गुप्त स्वच्छता / गुणवत्ता / स्टाफ शिकायत',

    walletBtnLabel: 'वॉलेट',
    walletModalTag: 'GCETTS डिजिटल वॉलेट',
    walletTitle: 'मेरा कैंटीन वॉलेट',
    walletSub: 'छोटे क्लास ब्रेक में 1-टैप तेज़ भुगतान के लिए वॉलेट में पैसे रखें',
    walletAvailableBal: 'उपलब्ध कैंटीन बैलेंस',
    walletAddMoneyHeading: 'वॉलेट में पैसे जोड़ें',
    walletAmountPlaceholder: 'राशि दर्ज करें (₹10 – ₹5000)',
    walletRechargeSource: 'रिचार्ज माध्यम',
    walletAddMoneyBtn: 'वॉलेट में पैसे जोड़ें',
    walletAddingBtn: 'जोड़ रहे हैं...',
    walletSuccessMsg: 'वॉलेट बैलेंस सफलतापूर्वक जुड़ गया!',
    walletRecentTx: 'हाल के वॉलेट लेन-देन',
    walletNoTx: 'अभी कोई लेन-देन नहीं है।',
    walletCheckoutName: 'कैंटीन वॉलेट',
    walletTopupShortBtn: '+ पैसे जोड़ें',
  },
};

export const CATEGORY_LABELS: Record<
  LanguageCode,
  Record<
    | 'all'
    | 'combos'
    | 'main_course'
    | 'starter'
    | 'curry'
    | 'soft_drinks'
    | 'beverages'
    | 'ice_cream'
    | 'desserts',
    string
  >
> = {
  en: {
    all: 'All Items',
    combos: 'Special Combos',
    main_course: 'Main Course',
    starter: 'Starters & Rolls',
    curry: 'Curries (Veg & Non-Veg)',
    soft_drinks: 'Soft Drinks',
    beverages: 'Beverages',
    ice_cream: 'Ice Creams',
    desserts: 'Desserts & Bakery',
  },
  bn: {
    all: 'সব আইটেম',
    combos: 'স্পেশাল কম্বো',
    main_course: 'মেইন কোর্স',
    starter: 'স্টার্টার ও রোল',
    curry: 'নিরামিষ ও আমিষ তরকারি',
    soft_drinks: 'সফট ড্রিঙ্কস (MRP)',
    beverages: 'পানীয় (চা ও কফি)',
    ice_cream: 'আইসক্রিম (MRP)',
    desserts: 'মিষ্টান্ন ও বেকারি',
  },
  hi: {
    all: 'सभी आइटम',
    combos: 'स्पेशल कॉम्बो',
    main_course: 'मेन कोर्स',
    starter: 'स्टार्टर और रोल्स',
    curry: 'शाकाहारी व मांसाहारी करी',
    soft_drinks: 'सॉफ्ट ड्रिंक्स (MRP)',
    beverages: 'पेय (चाय व कॉफी)',
    ice_cream: 'आइसक्रीम (MRP)',
    desserts: 'मिठाइयाँ और बेकरी',
  },
};

const ITEM_NAMES_BN: Record<string, string> = {
  combo_morning_express: 'সকালের ক্লাস এক্সপ্রেস কম্বো',
  combo_break_saver: '১০-মিনিট ব্রেক সেভার কম্বো',
  combo_campus_lunch: 'বাজেট ক্যান্টিন লাঞ্চ কম্বো',
  combo_brain_boost: 'ল্যাব ও স্টাডি ব্রেন-বুস্ট কম্বো',
  combo_protein_egg: 'প্রোটিন পাওয়ার এগ কম্বো',
  combo_post_lab: 'পোস্ট-ল্যাব বন্ধুদের ফিস্ট কম্বো',
  combo_chicken_dinner: 'ক্যান্টিন কমফর্ট চিকেন কম্বো',
  veg_thali: 'ভেজ থালি',
  egg_thali: 'এগ থালি (ডিম-ভাত)',
  fish_thali: 'ফিশ থালি (রুই মাছ)',
  chicken_thali: 'চিকেন থালি',
  veg_fried_rice: 'ভেজ ফ্রাইড রাইস',
  egg_fried_rice: 'এগ ফ্রাইড রাইস',
  puri: 'লুচি-তরকারি (৪ পিস)',
  paratha_curry: 'পরোটা ও তরকারি (প্রতি পিস)',
  samosa: 'সিঙাড়া',
  veg_cutlet: 'ক্রিস্পি ভেজ চপ (২ পিস)',
  paneer_roll: 'পনির রোল',
  egg_roll: 'এগ রোল',
  chicken_roll: 'চিকেন রোল',
  egg_chicken_roll: 'এগ চিকেন রোল',
  chicken_pakora: 'চিকেন পকোড়া (৪ পিস)',
  boiled_egg: 'সিদ্ধ ডিম (১ পিস)',
  egg_toast: 'এগ টোস্ট',
  egg_fry: 'ডিম ভাজা (এগ ফ্রাই)',
  aloo_dum: 'বাঙালি আলুর দম',
  dal_tadka: 'হলুদ ডাল তড়কা',
  chana_masala: 'পাঞ্জাবি চানা মশলা',
  mixed_veg: 'ঘরোয়া মিক্সড ভেজ সবজি',
  paneer_butter_masala: 'পনির বাটার মশলা',
  egg_curry: 'ডিমের কষা তরকারি (২টো ডিম)',
  fish_curry_bowl: 'রুই মাছের ঝোল (১ পিস)',
  chicken_kosha: 'বাঙালি চিকেন কষা (২ পিস)',
  chilli_chicken: 'চিলি চিকেন গ্রেভি (৫ পিস)',
  coke: 'কোকা-কোলা (২৫০ মি.লি.)',
  sprite: 'স্প্রাইট (২৫০ মি.লি.)',
  maaza: 'মাজা ম্যাঙ্গো (৪০০ মি.লি.)',
  orsl: 'ওআরএসএল ইলেক্ট্রোলাইট (২০০ মি.লি.)',
  bisleri: 'বিসলারি মিনারেল ওয়াটার (১ লি.)',
  chai: 'গরম আদা-এলাচ চা',
  coffee: 'গরম কফি',
  cold_coffee: 'কোল্ড কফি',
  lime_soda: 'ফ্রেশ লাইম সোডা',
  amul_lassi: 'আমুল লস্যি (২০০ মি.লি.)',
  amul_vanilla: 'আমুল ক্লাসিক ভ্যানিলা কাপ',
  amul_chocobar: 'আমুল চকোবার স্টিক',
  mango_duet: 'আমুল ম্যাঙ্গো ডুয়েট স্টিক',
  kesar_pista_kulfi: 'আমুল কেশর পেস্তা কুলফি',
  amul_butterscotch: 'আমুল বাটারস্কচ ব্লিস কাপ',
  cornetto_choc: 'কোয়ালিটি ওয়ালস কর্নেটো ডাবল চকো',
  kwality_feast: 'কোয়ালিটি ওয়ালস ফিস্ট চকো আমন্ড',
  rosogolla: 'গরম বাঙালি রসগোল্লা (২ পিস)',
  mishti_doi: 'মাটির ভাঁড়ে মিষ্টি দই',
  gulab_jamun: 'গরম গোলাপজামুন (২ পিস)',
  choco_brownie: 'গরম চকোলেট ব্রাউনি',
  britannia_cake: 'ব্রিটানিয়া গবলস কেক (₹১০)',
  winkies_cake: 'উইঙ্কিজ ফ্রুট কেক (₹১০)',
  bourbon: 'ব্রিটানিয়া বোরবন বিস্কুট (₹১০)',
  good_day: 'ব্রিটানিয়া গুড ডে (₹১০)',
  happy_happy: 'পার্লে হ্যাপি হ্যাপি (₹৫)',
  parle_g: 'পার্লে-জি অরিজিনাল (₹৫)',
};

const ITEM_NAMES_HI: Record<string, string> = {
  combo_morning_express: 'मॉर्निंग क्लास एक्सप्रेस कॉम्बो',
  combo_break_saver: '10-मिनट ब्रेक सेवर कॉम्बो',
  combo_campus_lunch: 'बजट कैंटीन लंच कॉम्बो',
  combo_brain_boost: 'लैब व स्टडी ब्रेन-बूस्ट कॉम्बो',
  combo_protein_egg: 'प्रोटीन पावर एग कॉम्बो',
  combo_post_lab: 'पोस्ट-लैब स्क्वाड फीस्ट कॉम्बो',
  combo_chicken_dinner: 'कैंटीन कम्फर्ट चिकन कॉम्बो',
  veg_thali: 'वेज थाली',
  egg_thali: 'एग थाली',
  fish_thali: 'फिश थाली',
  chicken_thali: 'चिकन थाली',
  veg_fried_rice: 'वेज फ्राइड राइस',
  egg_fried_rice: 'एग फ्राइड राइस',
  puri: 'पूरी सब्ज़ी (4 पीस)',
  paratha_curry: 'पराठा और करी (प्रति पीस)',
  samosa: 'समोसा',
  veg_cutlet: 'क्रिस्पी वेज कटलेट (2 पीस)',
  paneer_roll: 'पनीर रोल',
  egg_roll: 'एग रोल',
  chicken_roll: 'चिकन रोल',
  egg_chicken_roll: 'एग चिकन रोल',
  chicken_pakora: 'चिकन पकौड़ा (4 पीस)',
  boiled_egg: 'उबला अंडा (1 पीस)',
  egg_toast: 'एग टोस्ट',
  egg_fry: 'एग फ्राई',
  aloo_dum: 'बंगाली दम आलू करी',
  dal_tadka: 'पीली दाल तड़का',
  chana_masala: 'पंजाबी चना मसाला',
  mixed_veg: 'घरेलू मिक्स वेज सब्ज़ी',
  paneer_butter_masala: 'पनीर बटर मसाला',
  egg_curry: 'बंगाली एग करी (2 अंडे)',
  fish_curry_bowl: 'रुई फिश करी (1 पीस)',
  chicken_kosha: 'बंगाली चिकन कषा (2 पीस)',
  chilli_chicken: 'चिली चिकन ग्रेवी (5 पीस)',
  coke: 'कोका-कोला (250 ml)',
  sprite: 'स्प्राइट (250 ml)',
  maaza: 'माज़ा मैंगो (400 ml)',
  orsl: 'ORSL इलेक्ट्रोलाइट (200 ml)',
  bisleri: 'बिसलेरी मिनरल वॉटर (1L)',
  chai: 'गर्म अदरक-इलायची चाय',
  coffee: 'हॉट कॉफी',
  cold_coffee: 'कोल्ड कॉफी',
  lime_soda: 'फ्रेश लाइम सोडा',
  amul_lassi: 'अमूल लस्सी (200 ml)',
  amul_vanilla: 'अमूल क्लासिक वनीला कप',
  amul_chocobar: 'अमूल चोकोबार स्टिक',
  mango_duet: 'अमूल मैंगो डुएट स्टिक',
  kesar_pista_kulfi: 'अमूल केसर पिस्ता कुल्फी',
  amul_butterscotch: 'अमूल बटरस्कॉच कप',
  cornetto_choc: 'क्वालिटी वॉल्स कॉर्नेटो डबल चोको',
  kwality_feast: 'क्वालिटी वॉल्स फीस्ट चोको आलमंड',
  rosogolla: 'गर्म बंगाली रसगुल्ला (2 पीस)',
  mishti_doi: 'मिट्टी के कुल्हड़ में मिष्टी दोई',
  gulab_jamun: 'गर्म गुलाब जामुन (2 पीस)',
  choco_brownie: 'वॉर्म फज चॉकलेट ब्राउनी',
  britannia_cake: 'ब्रिटानिया गॉबल्स केक (₹10)',
  winkies_cake: 'विंकीज़ फ्रूट केक (₹10)',
  bourbon: 'ब्रिटानिया बॉर्बन बिस्कुट (₹10)',
  good_day: 'ब्रिटानिया गुड डे (₹10)',
  happy_happy: 'पार्ले हैप्पी हैप्पी (₹5)',
  parle_g: 'पार्ले-जी ओरिजिनल (₹5)',
};

export function getLocalizedItemName(id: string, fallbackName: string, lang: LanguageCode): string {
  if (lang === 'bn') return ITEM_NAMES_BN[id] ?? fallbackName;
  if (lang === 'hi') return ITEM_NAMES_HI[id] ?? fallbackName;
  return fallbackName;
}
