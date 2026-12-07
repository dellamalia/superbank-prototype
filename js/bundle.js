(function() {
"use strict";

// --- js/state.js ---
/**
 * Centralized reactive state store for the Superbank Mobile Prototype
 * Combines Real Superbank App State + Agile Project Upgrades (PBI-101 – PBI-108)
 */

const state = {
  auth: {
    mode: 'login', // 'login' | 'signup'
    step: 'phone', // 'phone' | 'otp' | 'pin'
    isLoggedIn: false,
    userName: 'Katie Nicole Fraser',
    phoneNumber: '81234567890',
    phoneOrEmail: 'katie.fraser@superbank.id',
    consentChecked: true,
    otpMethod: 'WhatsApp', // 'WhatsApp' | 'SMS'
    otpCode: '',
    pinCode: '',
    accountNumber: '000105703441',
    totalBalance: 12450000,
    balanceVisible: false,
  },

  nav: {
    route: 'splash', // 'splash' | 'welcome' | 'auth' | 'home' | 'assets' | 'qris' | 'rewards' | 'profile' | feature routes
    history: [],
    activeTab: 'home',
  },

  // Real Superbank Existing Features State
  realSuperbank: {
    celenganBalance: 850000,
    celenganVisible: false,
    celenganLevel: 'Ay-am Pengen Cuan',
    celenganTopUp: 1000,
    celenganAutoFill: true,
    ovoNabungBalance: 1250000,
    depositoBalance: 5000000,
    kartuUntungPoints: 15000,
    qrisFlashOn: false,
    rewardsHeroIndex: 0,
    missionsTab: 'available', // 'available' | 'ongoing'
    voucherFilter: 'All', // 'All' | 'QRIS' | 'PAS' | 'Top-Up & Pay'
    selectedVoucherId: 'v-molly',
    vouchers: [
      {
        id: 'v-pulsa',
        merchant: 'Pulsa / Data Package',
        title: 'Pulsa/Data Package: Rp3,000 Off',
        quota: 'Promo Quota: First 15,000 users per period',
        minTx: 'Minimum Transaction: None.',
        maxDiscount: 'Rp3,000 per transaction',
        validUntil: 'Valid until 31 Dec 2026, 23:59 WIB',
        tag: 'Top-Up',
        filter: 'Top-Up & Pay',
        icon: '📱',
      },
      {
        id: 'v-pln',
        merchant: 'Electricity Token',
        title: 'Electricity Token: 5% Off up to Rp15,000',
        quota: 'Promo Quota: First 15,000 users per period',
        minTx: 'Minimum Transaction: Rp50,000 per transaction.',
        maxDiscount: 'Rp15,000 per transaction',
        validUntil: 'Valid until 31 Dec 2026, 23:59 WIB',
        tag: 'Top-Up',
        filter: 'Top-Up & Pay',
        icon: '⚡',
      },
      {
        id: 'v-molly',
        merchant: 'MOLLY TEA',
        title: 'Molly Tea: 15% Off up to Rp10,000',
        quota: 'Promo Quota: First 1,500 users per promo period.',
        minTx: 'Minimum Transaction: Rp65,000 per transaction.',
        maxDiscount: 'Rp10,000 per receipt.',
        validUntil: 'Valid until 24 Dec 2026, 23:59 WIB',
        tag: 'QRIS',
        filter: 'QRIS',
        icon: '🧋',
      },
      {
        id: 'v-sociolla',
        merchant: 'sociolla',
        title: 'Sociolla: Rp25,000 Off',
        quota: 'Promo Quota: First 2,000 users per promo period.',
        minTx: 'Minimum Transaction: Rp250,000 per receipt.',
        maxDiscount: 'Rp25,000 per receipt.',
        validUntil: 'Valid until 31 Dec 2026, 23:59 WIB',
        tag: 'QRIS',
        filter: 'QRIS',
        icon: '💄',
      },
    ],
  },

  // PBI-101 & PBI-104: Grab Spending Limit
  grabLimit: {
    period: 'Monthly', // 'Daily' | 'Weekly' | 'Monthly'
    limitAmount: 500000,
    spentAmount: 400000,
    daysLeft: 14,
    periodLabel: '1 – 30 Nov 2026',
    lockMode: 'hard', // 'soft' | 'hard'
    categories: [
      { id: 'grabfood', name: 'GrabFood', icon: 'grabfood', amount: 280000 },
      { id: 'grabride', name: 'Grab Transport', icon: 'grabcar', amount: 120000 },
    ],
  },

  // PBI-102: Final Summary & Remaining Budget Allocation
  finalSummary: {
    periodLabel: '1 – 31 Oct 2026',
    nextPeriodLabel: '1 – 30 Nov 2026',
    monthlyLimit: 500000,
    totalSpending: 350000,
    remainingBudget: 150000,
    allocatedToSavings: 0,
    amountToSave: 100000,
    destination: 'celengan', // 'celengan' | 'main'
  },

  // PBI-103: Spare Change Auto-Save
  spareChange: {
    active: true,
    activeTab: 'overview', // 'overview' | 'settings' | 'history'
    roundingMode: '1000', // '500' | '1000' | 'custom'
    customRoundingAmount: 2000,
    totalSaved: 1600,
    transactions: [
      { id: 'sc-1', merchant: 'GrabFood', icon: 'grabfood', date: '18 Nov 2026 · 12:40', paid: 18500, saved: 500 },
      { id: 'sc-2', merchant: 'GrabRide', icon: 'grabcar', date: '17 Nov 2026 · 08:15', paid: 24200, saved: 800 },
      { id: 'sc-3', merchant: 'GrabFood', icon: 'grabfood', date: '15 Nov 2026 · 19:22', paid: 31700, saved: 300 },
    ],
  },

  // PBI-105: Savings Goals
  savingsGoals: {
    goals: [
      {
        id: 'goal-laptop',
        name: 'New Laptop',
        emoji: '💻',
        savedAmount: 2000000,
        targetAmount: 5000000,
        deadlineMonths: 5,
        deadlineLabel: 'Apr 2027',
      },
    ],
    draft: {
      name: 'New Laptop',
      targetAmount: 5000000,
      deadlineMonths: 5,
      initialTransfer: 2000000,
    },
  },

  // PBI-106: Spending Insights
  spendingInsights: {
    period: 'Weekly',
    periodRange: '16 – 22 Nov 2026',
    prevRange: '9 – 15 Nov',
    currRange: '16 – 22 Nov',
    limitAmount: 500000,
    thisWeekSpend: 450000,
    lastWeekSpend: 350000,
    daysLeft: 3,
    breakdown: [
      { name: 'GrabFood', icon: 'grabfood', amount: 295000, share: 66 },
      { name: 'GrabCar', icon: 'grabcar', amount: 105000, share: 23 },
      { name: 'GrabBike', icon: 'grabbike', amount: 50000, share: 11 },
    ],
  },

  // PBI-107: Shared Saku
  sharedSaku: {
    selectedGroupId: 'saku-family',
    contributionAmount: 200000,
    lastContribution: {
      groupName: 'Bali Trip',
      amount: 200000,
      newTotal: 200000,
      remaining: 2800000,
      progressPct: '6.67',
    },
    groups: [
      {
        id: 'saku-family',
        name: 'Family Emergency Fund',
        emoji: '🏠',
        savedAmount: 1400000,
        targetAmount: 5000000,
        dueDate: '31 Dec 2027',
        members: [
          { name: 'You', saved: 600000 },
          { name: 'Della Amalia', saved: 500000 },
          { name: 'Kalina Putri', saved: 300000 },
        ],
        activity: [
          { title: 'You added funds', date: '18 Nov 2026', amount: 600000 },
          { title: 'Della Amalia added funds', date: '14 Nov 2026', amount: 500000 },
        ],
      },
      {
        id: 'saku-bali',
        name: 'Bali Trip',
        emoji: '✈️',
        savedAmount: 0,
        targetAmount: 3000000,
        dueDate: '28 Feb 2027',
        members: [
          { name: 'You', saved: 0 },
          { name: 'Della Amalia', saved: 0 },
          { name: 'Kalina Putri', saved: 0 },
        ],
        activity: [],
      },
    ],
    draft: {
      name: 'Bali Trip',
      targetAmount: 3000000,
      deadline: '2027-02-28',
      inviteQuery: '',
      members: ['Della Amalia', 'Kalina Putri'],
    },
  },

  // PBI-108: Payday Auto-Split
  paydayAutoSplit: {
    active: true,
    expectedPayday: 5000000,
    allocateAmount: 5000000,
    emergencyBalance: 2500000,
    simPayday: {
      amount: 5000000,
      sender: 'PT Nusantara Digital',
      creditedTo: 'Main Account',
      date: '26 Nov 2026 · 09:00',
    },
    lastSplit: {
      amount: 5000000,
      date: '26 Nov 2026',
      reference: 'PAS-261126-0042',
      items: [],
    },
    allocations: [
      { id: 'main', name: 'Main Account', icon: 'main-account', percent: 50, color: '#0b6b5e' },
      { id: 'celengan', name: 'Celengan', icon: 'celengan', percent: 30, color: '#9ee413' },
      { id: 'emergency', name: 'Saku Emergency Fund', icon: 'saku-emergency', percent: 20, color: '#f59e0b' },
    ],
    selectedPreviousId: 'pay-3',
    previousTransactions: [
      { id: 'pay-1', sender: 'Dewi Lestari', date: '19 Nov 2026 · 16:20', amount: 300000, type: 'person' },
      { id: 'pay-2', sender: 'Andi Pratama', date: '3 Nov 2026 · 11:05', amount: 750000, type: 'person' },
      { id: 'pay-3', sender: 'PT Nusantara Digital', date: '25 Oct 2026 · 08:45', amount: 6500000, type: 'company' },
      { id: 'pay-4', sender: 'CV Kreasi Mandiri', date: '14 Oct 2026 · 13:30', amount: 2500000, type: 'company' },
    ],
  },

  notifications: [
    {
      id: 'n-1',
      title: 'Grab Spending Limit at 80%',
      body: 'You have Rp100,000 remaining for your November Grab budget.',
      time: '10m ago',
      route: 'grab-hub',
    },
    {
      id: 'n-2',
      title: 'Spare Change Auto-Save +Rp500',
      body: 'Rounded up your GrabFood order automatically to Celengan.',
      time: '2h ago',
      route: 'pbi-103',
    },
    {
      id: 'n-3',
      title: 'Celengan 10% p.a. Interest Active',
      body: 'Your Ay-am Pengen Cuan Celengan auto-save earned daily interest.',
      time: '5h ago',
      route: 'real-celengan',
    },
    {
      id: 'n-4',
      title: 'Payday Auto-Split Ready',
      body: 'Your 50% / 30% / 20% split rule is active for your next payday.',
      time: 'Yesterday',
      route: 'pbi-108',
    },
  ],
};

function formatRp(value) {
  const num = Math.max(0, Math.round(Number(value) || 0));
  return 'Rp' + num.toLocaleString('en-US');
}

function formatNumberInput(value) {
  const num = Math.max(0, Math.round(Number(value) || 0));
  return num.toLocaleString('en-US');
}

function parseNumericInput(str) {
  const digits = String(str || '').replace(/[^\d]/g, '');
  return digits ? parseInt(digits, 10) : 0;
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}


// --- js/icons.js ---
/**
 * 3D Sprite Icon & Asset Helper
 * Uses the exact Superbank Figma sprite sheets in assets/1.png..4.png
 * and the brand logo asset in assets/superbank logo.png
 */

const LOGO_SRC = 'assets/superbank logo.png';
const PROMO_BANNER_SRC = 'assets/figma/promo-banner.png';

/**
 * Exact crop descriptors matching Figma's 1080x1350 sprite sheets.
 * Each entry specifies { src, w, h, imgW, imgH, left, top } so icons render cleanly at any scale.
 */
const SPRITES = {
  // assets/4.png — Homescreen Smart Money Management & Grab Hub
  'grab-limit': {
    src: 'assets/4.png',
    boxW: 52, boxH: 45,
    imgW: '333.33%', imgH: '489.13%', left: '-11.42%', top: '-10.51%',
  },
  'spare-change': {
    src: 'assets/4.png',
    boxW: 46, boxH: 50,
    imgW: '402.99%', imgH: '456.08%', left: '-152.24%', top: '-7.09%',
  },
  'savings-goals': {
    src: 'assets/4.png',
    boxW: 46, boxH: 44,
    imgW: '382.22%', imgH: '503.6%', left: '-262.48%', top: '-15.77%',
  },
  'shared-saku': {
    src: 'assets/4.png',
    boxW: 48, boxH: 43,
    imgW: '324.06%', imgH: '447.2%', left: '-10.58%', top: '-151.6%',
  },
  'payday-split': {
    src: 'assets/4.png',
    boxW: 45, boxH: 46,
    imgW: '360.65%', imgH: '445.42%', left: '-132.34%', top: '-151%',
  },
  'set-limit': {
    src: 'assets/4.png',
    boxW: 58, boxH: 52,
    imgW: '344%', imgH: '477.78%', left: '-232.38%', top: '-164.96%',
  },
  'final-summary': {
    src: 'assets/4.png',
    boxW: 62, boxH: 56,
    imgW: '324.06%', imgH: '447.2%', left: '-60.58%', top: '-299.2%',
  },
  'spending-insights-bag': {
    src: 'assets/4.png',
    boxW: 58, boxH: 54,
    imgW: '360.84%', imgH: '477.78%', left: '-196.56%', top: '-325.64%',
  },

  // assets/1.png — 3x3 Feature Icons
  'monthly-plan': {
    src: 'assets/1.png',
    boxW: 48, boxH: 48,
    imgW: '345%', imgH: '435%', left: '-12%', top: '-14%',
  },
  'main-account': {
    src: 'assets/1.png',
    boxW: 46, boxH: 46,
    imgW: '345%', imgH: '435%', left: '-122%', top: '-14%',
  },
  'spending-lock': {
    src: 'assets/1.png',
    boxW: 48, boxH: 48,
    imgW: '345%', imgH: '435%', left: '-232%', top: '-14%',
  },
  'grabfood': {
    src: 'assets/1.png',
    boxW: 42, boxH: 42,
    imgW: '345%', imgH: '435%', left: '-12%', top: '-155%',
  },
  'grabcar': {
    src: 'assets/1.png',
    boxW: 42, boxH: 42,
    imgW: '345%', imgH: '435%', left: '-122%', top: '-155%',
  },
  'grabbike': {
    src: 'assets/1.png',
    boxW: 42, boxH: 42,
    imgW: '345%', imgH: '435%', left: '-232%', top: '-155%',
  },
  'insights-chart': {
    src: 'assets/1.png',
    boxW: 46, boxH: 46,
    imgW: '345%', imgH: '435%', left: '-12%', top: '-296%',
  },
  'celengan': {
    src: 'assets/1.png',
    boxW: 46, boxH: 46,
    imgW: '345%', imgH: '435%', left: '-122%', top: '-296%',
  },
  'saku-emergency': {
    src: 'assets/1.png',
    boxW: 46, boxH: 46,
    imgW: '345%', imgH: '435%', left: '-232%', top: '-296%',
  },

  // assets/2.png — Alerts & Status Icons
  'payday-envelope': {
    src: 'assets/2.png',
    boxW: 56, boxH: 56,
    imgW: '345%', imgH: '435%', left: '-122%', top: '-14%',
  },
  'limit-alert': {
    src: 'assets/2.png',
    boxW: 48, boxH: 48,
    imgW: '345%', imgH: '435%', left: '-12%', top: '-155%',
  },
  'payment-blocked': {
    src: 'assets/2.png',
    boxW: 52, boxH: 52,
    imgW: '345%', imgH: '435%', left: '-122%', top: '-155%',
  },
  'reminder-bell': {
    src: 'assets/2.png',
    boxW: 46, boxH: 46,
    imgW: '345%', imgH: '435%', left: '-122%', top: '-295%',
  },
  'success-check': {
    src: 'assets/2.png',
    boxW: 72, boxH: 72,
    imgW: '345%', imgH: '435%', left: '-232%', top: '-14%',
  },

  // assets/3.png — Spare Change Rounding Icons (2x2 grid)
  'round-500': {
    src: 'assets/3.png',
    boxW: 50, boxH: 44,
    imgW: '260%', imgH: '375%', left: '-10%', top: '-8%',
  },
  'round-1000': {
    src: 'assets/3.png',
    boxW: 50, boxH: 46,
    imgW: '265%', imgH: '375%', left: '-155%', top: '-6%',
  },
  'choose-own': {
    src: 'assets/3.png',
    boxW: 48, boxH: 48,
    imgW: '280%', imgH: '360%', left: '-15%', top: '-108%',
  },
};

function renderSprite(name, scale = 1) {
  const s = SPRITES[name];
  if (!s) return '';
  const w = Math.round(s.boxW * scale);
  const h = Math.round(s.boxH * scale);
  return `
    <span class="sprite-box" style="width:${w}px;height:${h}px;" aria-hidden="true">
      <img src="${s.src}" alt="" style="width:${s.imgW};height:${s.imgH};left:${s.left};top:${s.top};" />
    </span>
  `;
}


// --- js/screens/auth.js ---


/**
 * 1. Real Superbank Splash Screen (Matched to real superbank/IMG_0356.PNG)
 */
function renderSplashScreen() {
  return `
    <div class="screen-content splash-screen" data-action="enter-welcome" style="cursor:pointer;">
      <div class="splash-wave w1"></div>
      <div class="splash-wave w2"></div>
      <div class="splash-logo-lockup">
        <img src="${LOGO_SRC}" alt="Superbank Logo" />
        <span class="splash-wordmark">superbank</span>
      </div>
      <button type="button" class="splash-tap-hint" data-route="welcome">
        Tap to continue →
      </button>
    </div>
  `;
}

/**
 * 2. Real Superbank Onboarding / Welcome Screen (Matched to IMG_0364 & IMG_0365 + YouTube 1:10)
 */
function renderWelcomeScreen() {
  return `
    <div class="screen-content welcome-screen">
      <img class="welcome-real-art" src="assets/real/welcome-art.png" alt="Superbank Finance Companion" />

      <h1 class="welcome-title">Your trusted everyday finance companion</h1>
      <p class="welcome-sub">
        We're ready to help you manage your savings and provide flexible loans to reach your dreams.
      </p>

      <h2 class="welcome-section-title">Super Rewarding Benefits for You</h2>
      <div class="benefit-list">
        <div class="benefit-item">
          <img class="benefit-real-icon" src="assets/real/benefit-1.png" alt="" />
          <span>Savings interest up to <strong>10.00% p.a.</strong></span>
        </div>
        <div class="benefit-item">
          <img class="benefit-real-icon" src="assets/real/benefit-2.png" alt="" />
          <span>Save spare change automatically in <strong>Celengan</strong></span>
        </div>
        <div class="benefit-item">
          <img class="benefit-real-icon" src="assets/real/benefit-3.png" alt="" />
          <span>Allocate money into multiple <strong>Saku</strong></span>
        </div>
        <div class="benefit-item">
          <img class="benefit-real-icon" src="assets/real/benefit-4.png" alt="" />
          <span>Free transfers anywhere</span>
        </div>
      </div>

      <button type="button" class="section-link" style="text-align:left;margin-top:12px;" data-action="toast" data-message="Main Savings 5% p.a. · Deposito 7.5% p.a. · Celengan 10% p.a.">
        View interest, fees, and limits
      </button>

      <div style="border-top:1px solid #f0eee9;margin:16px 0 4px;"></div>

      <h2 class="welcome-section-title" style="margin-top:10px;">Fast &amp; Easy Registration</h2>
      <div class="reg-steps">
        <div class="reg-step">
          <span class="reg-step-num">1</span>
          <span>Prepare your ID / e-KTP</span>
        </div>
        <div class="reg-step">
          <span class="reg-step-num">2</span>
          <span>Complete your personal details &amp; name</span>
        </div>
        <div class="reg-step">
          <span class="reg-step-num">3</span>
          <span>Account ready, start transacting right away</span>
        </div>
      </div>

      <div class="welcome-cta-stack">
        <button type="button" class="pill-cta-primary" data-open-auth="signup">
          Sign Up Now
        </button>
        <button type="button" class="pill-cta-outline" data-open-auth="login">
          Log In
        </button>
      </div>
    </div>
  `;
}

/**
 * 3. Authentic Superbank Sign Up & Log In Flow (Matched to YouTube MDXIBoO-2SI)
 *    - Sign Up: Step 1 Phone & Name (25%) -> Step 2 OTP Verification (55%) -> Step 3 Create PIN Keypad (85%)
 *    - Log In:  Step 1 Phone & Name -> Step 2 Enter 6-Digit PIN Keypad
 */
function renderAuthScreen() {
  const a = state.auth;
  const isSignUp = a.mode === 'signup';
  const step = a.step || 'phone';

  // Progress bar percentage for Sign Up steps
  const progressPct = step === 'phone' ? 25 : step === 'otp' ? 55 : 85;

  // STEP 2 (Sign Up only): OTP Verification (YouTube 1:58–2:33)
  if (isSignUp && step === 'otp') {
    const masked = a.phoneNumber.length >= 4
      ? '+62*******' + a.phoneNumber.slice(-4)
      : '+62*******7890';
    const filledCount = a.otpCode.length;

    return `
      <div class="screen-content auth-screen">
        <div class="row-between" style="padding:2px 0;">
          <button type="button" class="back-btn ghost" data-auth-step="phone" aria-label="Back">‹</button>
          <button type="button" class="back-btn ghost" style="font-size:16px;" data-action="toast" data-message="Need help? Contact Super Care 1500 333">(?)</button>
        </div>
        <div class="auth-progress-track">
          <div class="auth-progress-fill" style="width:${progressPct}%;"></div>
        </div>

        <div>
          <h1 class="welcome-title">Verify your mobile number</h1>
          <p class="welcome-sub">
            Tap "Choose OTP Method" or enter the 6-digit OTP sent via <strong>${a.otpMethod}</strong> to <strong>${masked}</strong>.
          </p>
        </div>

        <div style="text-align:center;margin-top:10px;">
          <div class="sb-underline-label" style="margin-bottom:4px;">OTP</div>
          <div class="pin-dots-row" style="margin:14px 0 12px;">
            ${[0, 1, 2, 3, 4, 5].map((i) => `<span class="pin-dot ${i < filledCount ? 'filled' : ''}"></span>`).join('')}
          </div>
          <button type="button" class="section-link" style="font-size:13px;" data-action="autofill-otp">
            Auto-fill Demo OTP (482910)
          </button>
        </div>

        <div style="margin-top:auto;display:flex;flex-direction:column;gap:10px;">
          <button type="button" class="pill-cta-outline" data-action="open-otp-sheet">
            Choose OTP Method (${a.otpMethod})
          </button>
          <button type="button" class="pill-cta-primary" data-auth-step="pin">
            Continue
          </button>
        </div>
      </div>
    `;
  }

  // STEP 3 (Sign Up) or STEP 2 (Log In): 6-Digit PIN Keypad (YouTube 2:39–2:55)
  if (step === 'pin') {
    const filledCount = a.pinCode.length;
    const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', '⌫'];

    return `
      <div class="screen-content auth-screen">
        <div class="row-between" style="padding:2px 0;">
          <button type="button" class="back-btn ghost" data-auth-step="${isSignUp ? 'otp' : 'phone'}" aria-label="Back">‹</button>
          <img src="${LOGO_SRC}" alt="Superbank" style="width:26px;height:26px;border-radius:50%;" />
          <div style="width:42px;"></div>
        </div>

        ${isSignUp ? `
          <div class="auth-progress-track">
            <div class="auth-progress-fill" style="width:${progressPct}%;"></div>
          </div>
        ` : ''}

        <div>
          <h1 class="welcome-title">
            ${isSignUp ? 'Create a unique PIN to keep your account safe' : 'Enter your Superbank PIN'}
          </h1>
          <p class="welcome-sub">
            ${isSignUp
              ? 'Avoid repeated or sequential digits (like 111111 or 123456) or your date of birth.'
              : `Signing in as ${escapeHtml(a.userName)}. Tap any 6 digits to continue.`}
          </p>
        </div>

        <div class="pin-dots-row">
          ${[0, 1, 2, 3, 4, 5].map((i) => `<span class="pin-dot ${i < filledCount ? 'filled' : ''}"></span>`).join('')}
        </div>

        <div class="pin-keypad">
          ${keys.map((k) => {
            if (k === '') return '<div></div>';
            return `<button type="button" class="keypad-btn" data-pin-key="${k}">${k}</button>`;
          }).join('')}
        </div>
      </div>
    `;
  }

  // STEP 1: Phone Number + Full Name (Matched to YouTube 1:34–1:54)
  const canProceed = a.userName.trim().length > 0 && a.phoneNumber.trim().length >= 6 && (!isSignUp || a.consentChecked);

  return `
    <div class="screen-content auth-screen">
      <div class="row-between" style="padding:2px 0;">
        <button type="button" class="back-btn ghost" data-route="welcome" aria-label="Back to welcome">‹</button>
        <img src="${LOGO_SRC}" alt="Superbank" style="width:28px;height:28px;border-radius:50%;" />
        <div style="width:42px;"></div>
      </div>

      ${isSignUp ? `
        <div class="auth-progress-track">
          <div class="auth-progress-fill" style="width:${progressPct}%;"></div>
        </div>
      ` : ''}

      <div>
        <h1 class="welcome-title">
          ${isSignUp ? "Let's start creating your account" : 'Welcome back to Superbank'}
        </h1>
        <p class="welcome-sub">
          ${isSignUp
            ? 'Enter your active mobile number and full name to get started.'
            : 'Enter your registered mobile number and name to log in.'}
        </p>
      </div>

      <form id="auth-step1-form" class="stack-md" style="flex:1;" autocomplete="off">
        <div class="sb-underline-group">
          <label class="sb-underline-label" for="auth-phone">Mobile Number</label>
          <div class="sb-underline-row">
            <span class="sb-phone-prefix">+62</span>
            <input
              id="auth-phone"
              type="tel"
              inputmode="numeric"
              class="sb-underline-input"
              data-auth-phone="true"
              placeholder="812 3456 7890"
              value="${escapeHtml(a.phoneNumber)}"
              required
            />
          </div>
        </div>

        <div class="sb-underline-group">
          <label class="sb-underline-label" for="auth-name">Full Name</label>
          <input
            id="auth-name"
            type="text"
            class="sb-underline-input"
            data-text-field="auth.userName"
            placeholder="Enter your full name"
            value="${escapeHtml(a.userName)}"
            required
          />
        </div>

        ${isSignUp ? `
          <button type="button" class="consent-row" data-action="toggle-consent">
            <span class="consent-circle ${a.consentChecked ? 'checked' : ''}">${a.consentChecked ? '✓' : ''}</span>
            <span>
              I agree to Superbank's terms and acknowledge the
              <strong style="color:#27c4e8;">Privacy Notice.</strong>
            </span>
          </button>
        ` : '<div style="margin-top:auto;"></div>'}

        <button type="submit" class="pill-cta-primary ${canProceed ? '' : 'disabled'}" ${canProceed ? '' : 'disabled'}>
          Continue
        </button>
      </form>
    </div>
  `;
}


// --- js/screens/home.js ---


function renderHomeScreen() {
  const { userName, accountNumber, totalBalance, balanceVisible } = state.auth;
  const rs = state.realSuperbank;
  const safeName = escapeHtml(userName || 'Superbank User');

  return `
    <div class="screen-content">
      <!-- Top User Header (Matched to real superbank/IMG_0348.PNG) -->
      <div class="home-header">
        <button type="button" class="avatar-circle" data-tab="profile" aria-label="Open Profile">
          <img src="${LOGO_SRC}" alt="Superbank" />
        </button>

        <div class="user-meta">
          <div class="user-name">${safeName}</div>
          <button type="button" class="account-row" data-action="copy-account">
            <span>${accountNumber}</span>
            <span aria-hidden="true">⧉</span>
          </button>
        </div>

        <div class="header-actions">
          <button type="button" class="icon-action-btn" data-route="real-vouchers" aria-label="Vouchers">
            <img src="assets/figma/icon-voucher.svg" alt="" />
          </button>
          <button type="button" class="icon-action-btn" data-action="open-notifications" aria-label="Notifications">
            <img src="assets/figma/icon-bell.svg" alt="" />
            <span class="notif-badge">9+</span>
          </button>
        </div>
      </div>

      <!-- Total Balance Dark Teal Card -->
      <section class="balance-card" aria-label="Account Balance">
        <div class="balance-card-top">
          <span class="balance-label">Total Balance</span>
          <button type="button" class="balance-dots-btn" data-tab="assets" aria-label="Balance details">···</button>
        </div>

        <div class="balance-amount-row">
          ${balanceVisible
            ? `<span class="balance-value">${formatRp(totalBalance)}</span>`
            : `<span class="balance-currency">Rp</span>
               <span class="balance-dots" aria-label="Balance hidden">
                 <span></span><span></span><span></span><span></span><span></span>
               </span>`
          }
          <button type="button" class="eye-btn" data-action="toggle-balance" aria-label="Toggle balance visibility">
            <img src="assets/figma/icon-eye-off.svg" alt="" style="${balanceVisible ? 'opacity:0.65;' : ''}" />
          </button>
        </div>

        <div class="balance-actions">
          <button type="button" class="balance-action" data-route="real-vouchers">
            <span class="balance-action-pill new">New</span>
            <span class="balance-action-icon">
              <img src="assets/figma/icon-topup.svg" alt="" />
            </span>
            <span class="balance-action-label">Top-Up &amp; Pay</span>
          </button>

          <button type="button" class="balance-action" data-action="toast" data-message="Transfer — Free 200x monthly quota active">
            <span class="balance-action-pill free">Free 200x</span>
            <span class="balance-action-icon">
              <img src="assets/figma/icon-transfer.svg" alt="" />
            </span>
            <span class="balance-action-label">Transfer</span>
          </button>
        </div>
      </section>

      <!-- Real Superbank Quick Tap Essentials (IMG_0348 & IMG_0349 — real 3D icons) -->
      <section class="home-section">
        <div class="section-header" style="margin-bottom:6px;">
          <h2 class="section-title">Quick Tap Essentials</h2>
        </div>

        <div class="quick-tap-row">
          <button type="button" class="quick-tap-item" data-action="toast" data-message="E-Wallet Top-Up ready (OVO, GoPay, Dana, ShopeePay)">
            <img class="real-icon-round" src="assets/real/icon-ewallet.png" alt="E-Wallet" />
            <span class="quick-tap-label">E-Wallet</span>
          </button>

          <button type="button" class="quick-tap-item" data-route="pbi-107">
            <img class="real-icon-round" src="assets/real/icon-saku.png" alt="Saku" />
            <span class="quick-tap-label">Saku</span>
          </button>

          <button type="button" class="quick-tap-item" data-action="toast" data-message="Set-Your-Own Loan — Up to Rp100M">
            <span class="quick-tap-pill pink">Up to Rp100M</span>
            <img class="real-icon-round" src="assets/real/icon-pas.png" alt="Loan" />
            <span class="quick-tap-label">Loan</span>
          </button>

          <button type="button" class="quick-tap-item" data-route="real-promos">
            <span class="quick-tap-pill amber">Win BYD</span>
            <img class="real-icon-round" src="assets/real/icon-kartu-untung.png" alt="Kartu Untung" />
            <span class="quick-tap-label">Kartu Untung</span>
          </button>

          <button type="button" class="quick-tap-item" data-route="real-celengan">
            <img class="real-icon-round" src="assets/real/icon-celengan-chick.png" alt="Celengan" />
            <span class="quick-tap-label">Celengan</span>
          </button>

          <button type="button" class="quick-tap-item" data-tab="assets">
            <img class="real-icon-round" src="assets/real/icon-deposito.png" alt="Deposito" />
            <span class="quick-tap-label">Deposito</span>
          </button>
        </div>
        <div class="smm-indicator" aria-hidden="true"></div>
      </section>

      <!-- Smart Money Management — Project Upgrade Features (PBI-101 to PBI-108) -->
      <section class="home-section">
        <div class="section-header" style="margin-bottom:10px;">
          <h2 class="section-title">Smart Money Management</h2>
          <span class="upgrade-tag">New</span>
        </div>

        <div class="smm-grid">
          <button type="button" class="smm-item" data-route="grab-hub">
            <span class="smm-circle">${renderSprite('grab-limit', 0.85)}</span>
            <span class="smm-label">Grab<br/>Spending<br/>Limit</span>
          </button>

          <button type="button" class="smm-item" data-route="pbi-103">
            <span class="smm-circle">${renderSprite('spare-change', 0.85)}</span>
            <span class="smm-label">Spare<br/>Change<br/>Auto-Save</span>
          </button>

          <button type="button" class="smm-item" data-route="pbi-105">
            <span class="smm-circle">${renderSprite('savings-goals', 0.85)}</span>
            <span class="smm-label">Savings<br/>Goals</span>
          </button>

          <button type="button" class="smm-item" data-route="pbi-107">
            <span class="smm-circle">${renderSprite('shared-saku', 0.85)}</span>
            <span class="smm-label">Shared<br/>Saku</span>
          </button>

          <button type="button" class="smm-item" data-route="pbi-108">
            <span class="smm-circle">${renderSprite('payday-split', 0.85)}</span>
            <span class="smm-label">Payday<br/>Auto-Split</span>
          </button>
        </div>

        <div class="smm-indicator" aria-hidden="true"></div>
      </section>

      <!-- Jaw-Dropping Promos Carousel (Full uncropped real banners!) -->
      <section class="home-section">
        <div class="section-header">
          <h2 class="section-title">Jaw-Dropping Promos</h2>
          <button type="button" class="section-link" data-route="real-promos">See All</button>
        </div>

        <div class="promo-carousel">
          <button type="button" class="promo-banner-full" data-route="real-promos">
            <img src="assets/real/promo-qris.png" alt="QRIS Super Promo up to 60% off" />
          </button>

          <button type="button" class="promo-banner-full" data-route="real-promos">
            <img src="assets/real/promo-kartu-untung.png" alt="Kartu Untung BYD Promo" />
          </button>
        </div>
      </section>

      <!-- Set-Your-Own Loan (IMG_0352 — real PAS 3D icon) -->
      <section class="home-section">
        <div class="section-header">
          <h2 class="section-title">Set-Your-Own Loan</h2>
        </div>

        <button type="button" class="loan-card" data-action="toast" data-message="Set-Your-Own Loan (PAS) — Flexible limit up to Rp100M">
          <img class="real-icon-card" src="assets/real/icon-pas.png" alt="Set-Your-Own Loan" />
          <div class="loan-body">
            <div class="loan-title">Flexible, made just for you</div>
            <div class="loan-desc">
              A loan you can use and repay whenever you like. Check it out and sign up!
            </div>
          </div>
          <span class="loan-badge">New</span>
        </button>
      </section>

      <!-- Pick & Win — Kartu Untung (IMG_0352 — real Kartu Untung card icon) -->
      <section class="home-section">
        <div class="section-header">
          <h2 class="section-title">Pick &amp; Win Rewards</h2>
        </div>

        <button type="button" class="loan-card" data-route="real-promos">
          <img class="real-icon-card" src="assets/real/icon-kartu-ticket.png" alt="Kartu Untung" />
          <div class="loan-body" style="padding-right:8px;">
            <div class="loan-desc" style="margin-bottom:2px;">Kartu Untung</div>
            <div class="loan-title" style="margin:0;">Claim your prize now</div>
          </div>
          <span class="chevron">›</span>
        </button>
      </section>

      <!-- Grow Your Wealth — Deposito & Celengan (IMG_0352 — real 3D icons) -->
      <section class="home-section" style="flex:1;">
        <div class="section-header">
          <h2 class="section-title">Grow Your Wealth</h2>
        </div>

        <div class="stack-sm">
          <button type="button" class="loan-card" data-tab="assets">
            <img class="real-icon-card" src="assets/real/icon-deposito.png" alt="Deposito" />
            <div class="loan-body">
              <div class="loan-title">Deposito</div>
              <div class="loan-desc">Save with flexible tenors, earn up to 7.5% p.a. interest.</div>
            </div>
            <span class="loan-badge">New!</span>
          </button>

          <div class="celengan-home-card">
            <button type="button" class="celengan-home-top" style="width:100%;text-align:left;" data-route="real-celengan">
              <img class="real-icon-card" src="assets/real/icon-celengan-egg.png" alt="Celengan" />
              <div style="flex:1;">
                <div class="loan-desc">Celengan</div>
                <div class="loan-title" style="margin:2px 0 0;">${rs.celenganLevel}</div>
              </div>
              <span class="chevron">›</span>
            </button>
            <div class="celengan-home-footer">
              <span>
                You've saved <strong>${rs.celenganVisible ? formatRp(rs.celenganBalance) : 'Rp***'}</strong>
              </span>
              <button type="button" data-action="toggle-celengan-balance" aria-label="Toggle Celengan balance" style="display:flex;align-items:center;">
                <img src="assets/figma/icon-eye-off.svg" alt="" style="width:18px;height:18px;filter:invert(0.5);" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  `;
}

/**
 * Real Superbank Assets Tab (Matched to IMG_0354 & IMG_0355 — real 3D icons)
 */
function renderAssetsTab() {
  const { totalBalance, balanceVisible } = state.auth;
  const rs = state.realSuperbank;
  const totalShared = state.sharedSaku.groups.reduce((s, g) => s + g.savedAmount, 0);
  const grandTotal = totalBalance + totalShared + rs.ovoNabungBalance + rs.depositoBalance + rs.celenganBalance;

  const mask = (amt) => (balanceVisible ? formatRp(amt) : 'Rp•••');

  return `
    <div class="screen-content">
      <div class="sub-header">
        <div style="width:42px;"></div>
        <h1 class="page-title">Assets</h1>
        <div style="display:flex;gap:10px;align-items:center;">
          <button type="button" class="back-btn ghost" style="width:32px;height:32px;font-size:24px;font-weight:400;" data-route="pbi-105-create" aria-label="Add savings">+</button>
          <button type="button" class="back-btn ghost" style="width:32px;height:32px;font-size:18px;" data-route="pbi-103" aria-label="History">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#05463f" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
          </button>
        </div>
      </div>

      <div class="page-body">
        <div class="surface-card row-between" style="background:rgba(255,255,255,0.88);">
          <div>
            <div class="kv-label" style="font-size:12.5px;">Total Balance:</div>
            <div style="font-size:21px;font-weight:800;margin-top:2px;">
              ${balanceVisible ? formatRp(grandTotal) : 'Rp • • • • •'}
            </div>
          </div>
          <button type="button" data-action="toggle-balance" aria-label="Toggle balances" style="padding:6px;display:flex;">
            <img src="assets/figma/icon-eye-off.svg" alt="" style="width:20px;height:20px;filter:invert(0.7);" />
          </button>
        </div>

        <!-- Horizontal Security & Feature Tips -->
        <div class="promo-carousel" style="margin:2px 0;">
          <div class="surface-card" style="flex:0 0 82%;padding:12px 14px;background:#f7f9f6;">
            <div style="font-size:13px;font-weight:800;margin-bottom:3px;">Secure Tips:</div>
            <div style="font-size:12px;color:#4a463f;line-height:1.4;">Beware of fake tax links! Superbank never sends verification links via chat/call.</div>
          </div>
          <div class="surface-card" style="flex:0 0 82%;padding:12px 14px;background:#e4f6f9;">
            <div style="font-size:13px;font-weight:800;margin-bottom:3px;">Pay &amp; Done!</div>
            <div style="font-size:12px;color:#4a463f;line-height:1.4;">Pay mobile credit, electricity tokens &amp; e-wallets easily in Superbank.</div>
          </div>
        </div>

        <!-- Real Superbank Asset Cards (real 3D icons!) -->
        <button type="button" class="menu-card" data-route="pbi-108">
          <img class="real-icon-card" src="assets/real/icon-tabungan-utama.png" alt="Main Savings" />
          <div class="menu-card-body">
            <div class="menu-card-desc">Main Savings</div>
            <div class="menu-card-title">${mask(totalBalance)}</div>
            <div style="font-size:12px;font-weight:800;color:#1fa65a;">5% p.a.</div>
          </div>
          <span class="chevron">›</span>
        </button>

        <button type="button" class="menu-card" data-route="pbi-107">
          <img class="real-icon-card" src="assets/real/icon-saku.png" alt="Saku by Superbank" />
          <div class="menu-card-body">
            <div class="menu-card-desc">Saku by Superbank</div>
            <div class="menu-card-title">${mask(totalShared)}</div>
            <div style="font-size:12px;color:#6b665f;">${state.sharedSaku.groups.length} Active</div>
          </div>
          <span class="chevron">›</span>
        </button>

        <button type="button" class="menu-card" data-action="toast" data-message="OVO Nabung · 5% p.a. linked">
          <img class="real-icon-card" src="assets/real/icon-ovo-nabung.png" alt="OVO Nabung" />
          <div class="menu-card-body">
            <div class="menu-card-desc">OVO Nabung</div>
            <div class="menu-card-title">${mask(rs.ovoNabungBalance)}</div>
            <div style="font-size:12px;font-weight:800;color:#1fa65a;">5% p.a.</div>
          </div>
          <span class="chevron">›</span>
        </button>

        <button type="button" class="menu-card" data-route="real-promos">
          <img class="real-icon-card" src="assets/real/icon-kartu-untung.png" alt="Kartu Untung" />
          <div class="menu-card-body">
            <div class="menu-card-desc">Kartu Untung</div>
            <div class="menu-card-title">${mask(rs.kartuUntungPoints)}</div>
            <div style="font-size:12px;color:#6b665f;">Claim prizes every day</div>
          </div>
          <span class="chevron">›</span>
        </button>

        <button type="button" class="menu-card" data-action="toast" data-message="Deposito · Earn up to 7.5% p.a.">
          <img class="real-icon-card" src="assets/real/icon-deposito.png" alt="Deposito" />
          <div class="menu-card-body">
            <div class="menu-card-title">Deposito</div>
            <div class="menu-card-desc">Fixed-term savings with extraordinary interest up to 7.5% p.a.</div>
          </div>
          <span class="chevron">›</span>
        </button>

        <button type="button" class="menu-card" data-route="real-celengan">
          <img class="real-icon-card" src="assets/real/icon-celengan-egg.png" alt="Celengan" />
          <div class="menu-card-body">
            <div class="menu-card-desc">Celengan · ${rs.celenganLevel}</div>
            <div class="menu-card-title">${mask(rs.celenganBalance)}</div>
            <div style="font-size:12px;font-weight:800;color:#1fa65a;">10% p.a.</div>
          </div>
          <span class="chevron">›</span>
        </button>
      </div>
    </div>
  `;
}

/**
 * Real Superbank QRIS Camera Scanner (Matched to IMG_0363 — crisp SVG controls)
 */
function renderQrisTab() {
  const flashOn = state.realSuperbank.qrisFlashOn;

  return `
    <div class="screen-content qris-scanner-screen">
      <div class="qris-top-bar">
        <button type="button" class="back-btn light" style="width:36px;height:36px;font-size:18px;" data-tab="home" aria-label="Close scanner">✕</button>
        <div style="font-size:13.5px;font-weight:700;display:flex;align-items:center;gap:6px;">
          <span style="opacity:0.85;">Powered by</span>
          <span style="font-weight:900;letter-spacing:1px;font-size:16px;">QRIS</span>
        </div>
        <button type="button" class="back-btn light" style="width:36px;height:36px;font-size:16px;" data-action="toast" data-message="Scan any QRIS merchant to pay & auto-save spare change">?</button>
      </div>

      <p style="font-size:13px;opacity:0.92;text-align:center;">
        Make sure the QR code is inside the frame and not blurry
      </p>

      <div class="qris-frame">
        <div class="qris-laser"></div>
        <div class="qris-promo-pill">
          Make 5x QRIS transactions, get +1% extra interest
        </div>
      </div>

      <div class="qris-controls">
        <button type="button" class="qris-ctrl-btn" data-action="toast" data-message="Select a QR image from your gallery">
          <span class="qris-ctrl-circle">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#05463f" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
          </span>
          <span>Upload QR</span>
        </button>
        <button type="button" class="qris-ctrl-btn" data-action="toggle-qris-flash">
          <span class="qris-ctrl-circle" style="${flashOn ? 'background:#ffffff;' : ''}">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#05463f" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
          </span>
          <span>Flash ${flashOn ? 'On' : 'Off'}</span>
        </button>
      </div>
    </div>
  `;
}

/**
 * Real Superbank Rewards Tab (Matched to IMG_0357 & IMG_0358 — real hero banners & icons!)
 */
function renderRewardsTab() {
  const rs = state.realSuperbank;
  const isSecond = rs.rewardsHeroIndex === 1;
  const firstVoucher = rs.vouchers[0];

  return `
    <div class="screen-content" style="background:#ffffff;">
      <div class="sub-header" style="justify-content:center;">
        <h1 class="page-title">Rewards</h1>
      </div>

      <div style="position:relative;margin-bottom:14px;">
        <button type="button" style="display:block;width:100%;" data-route="${isSecond ? 'real-vouchers' : 'real-missions'}">
          <img src="${isSecond ? 'assets/real/rewards-hero-2.png' : 'assets/real/rewards-hero-1.png'}" alt="Superbank Rewards Banner" style="width:100%;display:block;" />
        </button>
        <div style="position:absolute;bottom:10px;left:0;right:0;display:flex;justify-content:center;gap:6px;">
          <button type="button" data-rewards-slide="0" style="width:8px;height:8px;border-radius:50%;background:${!isSecond ? '#05463f' : 'rgba(5,70,63,0.28)'};"></button>
          <button type="button" data-rewards-slide="1" style="width:8px;height:8px;border-radius:50%;background:${isSecond ? '#05463f' : 'rgba(5,70,63,0.28)'};"></button>
        </div>
      </div>

      <div class="page-body">
        <h2 class="section-title">Abundant Rupiah Rewards</h2>

        <div class="stat-grid">
          <button type="button" class="surface-card" style="display:flex;align-items:center;gap:10px;padding:10px 12px;text-align:left;" data-route="real-missions">
            <img src="assets/real/icon-misi.png" alt="Missions" style="width:42px;height:42px;border-radius:10px;object-fit:contain;" />
            <div>
              <div style="font-size:13px;color:#4a463f;">Missions</div>
              <div style="font-size:13px;font-weight:800;color:#27c4e8;">Details</div>
            </div>
          </button>

          <button type="button" class="surface-card" style="display:flex;align-items:center;gap:10px;padding:10px 12px;text-align:left;" data-action="toast" data-message="Share your Superbank referral code to earn bonus cash!">
            <img src="assets/real/icon-referral.png" alt="Referral" style="width:42px;height:42px;border-radius:10px;object-fit:contain;" />
            <div>
              <div style="font-size:13px;color:#4a463f;">Referral</div>
              <div style="font-size:13px;font-weight:800;color:#27c4e8;">Details</div>
            </div>
          </button>
        </div>

        <div class="row-between" style="margin-top:6px;">
          <h2 class="section-title">Top Vouchers</h2>
          <button type="button" class="section-link" data-route="real-vouchers">See All</button>
        </div>

        <button type="button" class="voucher-ticket" data-open-voucher="${firstVoucher.id}">
          <div class="voucher-ticket-top">
            <img src="assets/real/icon-voucher-topup.png" alt="Voucher" style="width:46px;height:46px;border-radius:10px;object-fit:contain;" />
            <div style="flex:1;min-width:0;">
              <div class="card-title" style="font-size:14.5px;">${firstVoucher.title}</div>
              <div class="menu-card-desc" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${firstVoucher.quota}</div>
            </div>
          </div>
          <div class="voucher-ticket-bottom">
            <span>${firstVoucher.validUntil}</span>
            <span class="voucher-tag">${firstVoucher.tag}</span>
          </div>
        </button>
      </div>
    </div>
  `;
}

function renderProfileTab() {
  const safeName = escapeHtml(state.auth.userName);
  return `
    <div class="screen-content">
      <div class="sub-header">
        <div class="sub-header-left">
          <h1 class="page-title">Profile</h1>
        </div>
      </div>

      <div class="page-body">
        <div class="surface-card" style="display:flex;align-items:center;gap:12px;">
          <img src="${LOGO_SRC}" alt="Superbank Logo" style="width:50px;height:50px;border-radius:50%;flex-shrink:0;" />
          <div style="min-width:0;flex:1;">
            <div class="card-title" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${safeName}</div>
            <div class="menu-card-desc">Account ${state.auth.accountNumber}</div>
          </div>
        </div>

        <div class="surface-card">
          <div class="kv-row">
            <span class="kv-label">Display Name</span>
            <span class="kv-value">${safeName}</span>
          </div>
          <div class="kv-row">
            <span class="kv-label">Contact</span>
            <span class="kv-value">${escapeHtml(state.auth.phoneOrEmail)}</span>
          </div>
          <div class="kv-row">
            <span class="kv-label">Device Viewport</span>
            <span class="kv-value teal">iPhone 16 Pro (402×874)</span>
          </div>
        </div>

        <button type="button" class="secondary-cta" data-action="logout">
          Log Out
        </button>
      </div>
    </div>
  `;
}

function renderBottomNav(activeTab) {
  const tabs = [
    { id: 'home', label: 'Home', icon: 'assets/figma/nav-home.svg' },
    { id: 'assets', label: 'Assets', icon: 'assets/figma/nav-assets.svg' },
    { id: 'qris', label: 'QRIS', icon: 'assets/figma/nav-qris.svg', isFab: true },
    { id: 'rewards', label: 'Rewards', icon: 'assets/figma/nav-rewards.svg' },
    { id: 'profile', label: 'Profile', icon: 'assets/figma/nav-profile.svg' },
  ];

  return tabs
    .map((t) => {
      if (t.isFab) {
        return `
          <button type="button" class="nav-item nav-qris ${activeTab === t.id ? 'active' : ''}" data-tab="${t.id}">
            <span class="nav-qris-fab">
              <img src="${t.icon}" alt="" />
            </span>
            <span>${t.label}</span>
          </button>
        `;
      }
      return `
        <button type="button" class="nav-item ${activeTab === t.id ? 'active' : ''}" data-tab="${t.id}">
          <img src="${t.icon}" alt="" style="${activeTab === t.id ? '' : 'opacity:0.75;'}" />
          <span>${t.label}</span>
        </button>
      `;
    })
    .join('');
}


// --- js/screens/real-superbank.js ---

const VOUCHER_ICONS = {
  'v-pulsa': 'assets/real/icon-voucher-topup.png',
  'v-pln': 'assets/real/icon-voucher-topup.png',
  'v-molly': 'assets/real/icon-molly-tea.png',
  'v-sociolla': 'assets/real/icon-sociolla.png',
};

/**
 * Real Superbank Celengan Detail Screen (Matched to IMG_0353 — real mascot hero!)
 */
function renderRealCelengan() {
  const rs = state.realSuperbank;

  return `
    <div class="screen-content" style="background:#033d37;">
      <div class="celengan-hero">
        <div class="row-between" style="margin-bottom:4px;">
          <button type="button" class="back-btn light" data-action="back" aria-label="Go back">‹</button>
          <h1 class="page-title" style="color:#ffffff;">Celengan</h1>
          <div style="display:flex;gap:8px;">
            <button type="button" class="back-btn light" style="width:36px;height:36px;font-size:15px;" data-action="toast" data-message="Share Celengan progress">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>
            </button>
            <button type="button" class="back-btn light" style="width:36px;height:36px;font-size:16px;" data-route="pbi-103" aria-label="Auto-save settings">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.85 1 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>
            </button>
          </div>
        </div>

        <button type="button" style="display:block;margin:6px auto 0;position:relative;" data-action="toggle-celengan-balance">
          <img src="assets/real/celengan-mascot-hero.png" alt="Celengan Mascot" style="width:154px;height:154px;border-radius:50%;display:block;" />
          ${rs.celenganVisible
            ? `<div style="margin-top:8px;font-size:18px;font-weight:800;color:#b6f000;">${formatRp(rs.celenganBalance)}</div>`
            : ''}
        </button>
      </div>

      <div class="celengan-body">
        <p class="helper-center" style="margin:0;">
          Tap the image to show &amp; hide balance
        </p>

        <div class="celengan-card">
          <button type="button" class="celengan-row" data-action="toast" data-message="Celengan Level: Ay-am Pengen Cuan">
            <div>
              <div class="celengan-row-label">Level</div>
              <div class="celengan-row-val">${rs.celenganLevel}</div>
            </div>
            <span class="chevron">›</span>
          </button>

          <button type="button" class="celengan-row" data-route="pbi-103">
            <div>
              <div class="celengan-row-label">Top-Up Amount</div>
              <div class="celengan-row-val">${formatRp(rs.celenganTopUp)}.00</div>
            </div>
            <span class="chevron">›</span>
          </button>

          <div class="celengan-row">
            <div>
              <div class="celengan-row-label">Interest</div>
              <div class="celengan-row-val">10% p.a.</div>
            </div>
            <span style="font-size:17px;color:#6b665f;">ⓘ</span>
          </div>

          <div class="celengan-row">
            <div style="display:flex;align-items:center;gap:6px;">
              <span class="celengan-row-val" style="font-weight:700;">Auto-Save</span>
              <span style="font-size:15px;color:#6b665f;">ⓘ</span>
            </div>
            <button type="button" class="toggle-switch ${rs.celenganAutoFill ? 'on' : ''}" data-action="toggle-celengan-autofill" aria-label="Toggle Celengan Auto-Save">
              <span class="toggle-knob"></span>
            </button>
          </div>
        </div>

        <button type="button" class="celengan-card celengan-row" data-route="pbi-103">
          <span class="celengan-row-val" style="font-weight:700;">View Transaction History</span>
          <span class="chevron">›</span>
        </button>
      </div>
    </div>
  `;
}

/**
 * Real Superbank Promos List Screen (Matched to IMG_0350 & IMG_0351 — real uncropped banners!)
 */
function renderRealPromos() {
  return `
    <div class="screen-content" style="background:#ffffff;">
      <div class="sub-header">
        <div class="sub-header-left">
          <button type="button" class="back-btn ghost" data-action="back" aria-label="Go back">‹</button>
          <h1 class="page-title">Jaw-Dropping Promos</h1>
        </div>
      </div>

      <img src="assets/real/promo-hero-photo.png" alt="Superbank Promos" style="width:100%;display:block;margin-bottom:14px;" />

      <div class="page-body">
        <div>
          <h2 style="font-size:24px;font-weight:800;color:#05463f;">Promos</h2>
          <p class="menu-card-desc" style="font-size:13.5px;margin-top:4px;">
            Plenty of promo choices for you to keep earning rewards!
          </p>
        </div>

        <div class="surface-card" style="padding:0;overflow:hidden;">
          <img src="assets/real/promo-kartu-untung.png" alt="Kartu Untung BYD" style="width:100%;display:block;" />
          <div style="padding:14px 16px 16px;">
            <div class="card-title" style="margin-bottom:12px;">Kartu Untung</div>
            <button type="button" class="pill-cta-primary" data-action="toast" data-message="Kartu Untung — Claim daily to win a BYD car!">
              View Details
            </button>
          </div>
        </div>

        <div class="surface-card" style="padding:0;overflow:hidden;">
          <img src="assets/real/promo-hangry.png" alt="Promo Hangry GrabFood" style="width:100%;display:block;" />
          <div style="padding:14px 16px 16px;">
            <div class="card-title" style="margin-bottom:12px;">Hangry Promo</div>
            <button type="button" class="pill-cta-primary" data-route="grab-hub">
              View Details
            </button>
          </div>
        </div>

        <div class="surface-card" style="padding:0;overflow:hidden;">
          <img src="assets/real/promo-bayar-beres.png" alt="Top-Up & Pay Promo" style="width:100%;display:block;" />
          <div style="padding:14px 16px 16px;">
            <div class="card-title" style="margin-bottom:12px;">Top-Up &amp; Pay</div>
            <button type="button" class="pill-cta-primary" data-route="real-vouchers">
              View Details
            </button>
          </div>
        </div>
      </div>
    </div>
  `;
}

/**
 * Real Superbank Missions Screen (Matched to IMG_0359 — real banner!)
 */
function renderRealMissions() {
  const tab = state.realSuperbank.missionsTab;

  return `
    <div class="screen-content" style="background:#ffffff;">
      <div class="sub-header">
        <button type="button" class="back-btn ghost" data-action="back" aria-label="Go back">‹</button>
        <h1 class="page-title">Missions</h1>
        <button type="button" class="back-btn ghost" data-action="toast" data-message="Mission history">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#05463f" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/><polyline points="12 7 12 12 15 15"/></svg>
        </button>
      </div>

      <div class="page-body">
        <div class="segmented-tabs" style="grid-template-columns:1fr 1fr;background:transparent;padding:0;">
          <button type="button" class="filter-pill ${tab === 'available' ? 'active' : ''}" data-missions-tab="available">Available</button>
          <button type="button" class="filter-pill ${tab === 'ongoing' ? 'active' : ''}" data-missions-tab="ongoing">Ongoing</button>
        </div>

        <div class="surface-card" style="padding:0;overflow:hidden;">
          <img src="assets/real/mission-qris.png" alt="5x QRIS Bonus Interest" style="width:100%;display:block;" />
          <div style="padding:14px 16px;">
            <div style="font-size:12.5px;font-weight:800;color:#1fa65a;margin-bottom:4px;">+1% Bonus Interest Next Month</div>
            <div class="card-title">Make 5x QRIS Transactions, Get +1% p.a.</div>
            <div class="menu-card-desc" style="margin-top:4px;">Ends 29 Dec 2026, 23:59 WIB</div>
          </div>
        </div>

        <button type="button" class="pill-cta-primary" data-tab="qris">
          Scan QRIS Now
        </button>
      </div>
    </div>
  `;
}

/**
 * Real Superbank Vouchers List (Matched to IMG_0361 — real merchant logos!)
 */
function renderRealVouchers() {
  const rs = state.realSuperbank;
  const filters = ['All', 'QRIS', 'PAS', 'Top-Up & Pay'];
  const list = rs.voucherFilter === 'All'
    ? rs.vouchers
    : rs.vouchers.filter((v) => v.filter === rs.voucherFilter);

  return `
    <div class="screen-content" style="background:#ffffff;">
      <div class="sub-header">
        <button type="button" class="back-btn ghost" data-action="back" aria-label="Go back">‹</button>
        <h1 class="page-title">Vouchers</h1>
        <div style="width:42px;"></div>
      </div>

      <div class="page-body">
        <div class="filter-pills">
          ${filters.map((f) => `
            <button type="button" class="filter-pill ${rs.voucherFilter === f ? 'active' : ''}" data-voucher-filter="${f}">
              ${f}
            </button>
          `).join('')}
        </div>

        <div class="stack-sm">
          ${list.length === 0
            ? `<div class="surface-card helper-center">No active ${rs.voucherFilter} vouchers right now.</div>`
            : list.map((v) => `
                <button type="button" class="voucher-ticket" data-open-voucher="${v.id}">
                  <div class="voucher-ticket-top">
                    <img src="${VOUCHER_ICONS[v.id] || 'assets/real/icon-voucher-topup.png'}" alt="${v.merchant}" style="width:46px;height:46px;border-radius:10px;object-fit:contain;" />
                    <div style="flex:1;min-width:0;">
                      <div class="card-title" style="font-size:14px;">${v.title}</div>
                      <div class="menu-card-desc" style="margin-top:2px;">${v.quota}</div>
                      <div class="menu-card-desc">${v.minTx}</div>
                    </div>
                  </div>
                  <div class="voucher-ticket-bottom">
                    <span>${v.validUntil}</span>
                    <span class="voucher-tag">${v.tag}</span>
                  </div>
                </button>
              `).join('')
          }
        </div>
      </div>
    </div>
  `;
}

/**
 * Real Superbank Voucher Detail (Matched to IMG_0362 — real banner!)
 */
function renderRealVoucherDetail() {
  const rs = state.realSuperbank;
  const v = rs.vouchers.find((item) => item.id === rs.selectedVoucherId) || rs.vouchers[2];

  return `
    <div class="screen-content" style="background:#ffffff;">
      <div class="sub-header">
        <button type="button" class="back-btn ghost" data-action="back" aria-label="Go back">‹</button>
        <h1 class="page-title">Voucher Details</h1>
        <div style="width:42px;"></div>
      </div>

      <img src="assets/real/voucher-detail-banner.png" alt="Superbank QRIS Super Promo" style="width:100%;display:block;" />

      <div class="page-body" style="padding-top:16px;">
        <div>
          <h2 class="card-title" style="font-size:16.5px;">${v.title}</h2>
          <p class="menu-card-desc" style="margin-top:4px;">${v.validUntil}</p>
        </div>

        <div style="border-top:1.5px dashed #e7e4dd;padding-top:12px;">
          <ul style="padding-left:18px;display:flex;flex-direction:column;gap:7px;font-size:12.8px;color:#33312e;line-height:1.45;">
            <li>${v.quota}</li>
            <li>${v.minTx}</li>
            <li>Maximum Discount: ${v.maxDiscount}</li>
            <li>Payment Method: Scan QRIS or pay via Superbank app.</li>
            <li>Usage: Ensure the voucher is selected before entering your PIN.</li>
            <li>Limit: Maximum 1 transaction per customer per month during promo period.</li>
          </ul>
        </div>

        <div class="surface-card" style="background:#f8faf7;border-color:#eef2ea;">
          <div class="card-title" style="font-size:14px;margin-bottom:4px;">Terms &amp; Conditions</div>
          <p class="menu-card-desc">Full terms apply under PT Super Bank Indonesia Tbk promo guidelines.</p>
        </div>

        <button type="button" class="pill-cta-primary" data-tab="${v.tag === 'QRIS' ? 'qris' : 'home'}">
          Continue Transaction
        </button>
      </div>
    </div>
  `;
}


// --- js/screens/pbi-routes.js ---


const EDIT_PENCIL_SVG = `<span class="edit-pencil-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4 12.5-12.5z"/></svg></span>`;

function renderSuccessBadge() {
  return `
    <div class="success-badge-outer" aria-hidden="true">
      <div class="success-badge-inner">
        ${renderSprite('success-check', 1.48)}
      </div>
    </div>
  `;
}

function subHeader(title, pillHtml = '') {
  return `
    <div class="sub-header">
      <div class="sub-header-left">
        <button type="button" class="back-btn" data-action="back" aria-label="Go back">‹</button>
        <h1 class="page-title">${title}</h1>
      </div>
      ${pillHtml}
    </div>
  `;
}

/* ==========================================================================
   2. HOMESCREEN — Grab Spending Limit Hub
   ========================================================================== */
function renderGrabHub() {
  const g = state.grabLimit;
  const remaining = Math.max(0, g.limitAmount - g.spentAmount);
  const usedPct = g.limitAmount > 0 ? Math.min(100, Math.round((g.spentAmount / g.limitAmount) * 100)) : 0;

  return `
    <div class="screen-content">
      ${subHeader('Grab Spending Limit')}
      <div class="page-body">
        <div class="hero-card">
          <div class="hero-eyebrow">Remaining budget this month</div>
          <div class="hero-amount">${formatRp(remaining)}</div>
          <div class="progress-track">
            <div class="progress-fill" style="width:${usedPct}%;"></div>
          </div>
          <div class="hero-meta-row">
            <span>Used ${usedPct}%</span>
            <span>Limit ${formatRp(g.limitAmount)}</span>
          </div>
        </div>

        <h2 class="section-subtitle">What would you like to do?</h2>

        <button type="button" class="menu-card" data-route="pbi-104">
          ${renderSprite('set-limit', 1)}
          <div class="menu-card-body">
            <div class="menu-card-title">Set Spending Limit</div>
            <div class="menu-card-desc">Configure daily, weekly or monthly Grab spending limits.</div>
          </div>
          <span class="chevron">›</span>
        </button>

        <button type="button" class="menu-card" data-route="pbi-102">
          ${renderSprite('final-summary', 1)}
          <div class="menu-card-body">
            <div class="menu-card-title">Final Summary</div>
            <div class="menu-card-desc">View remaining budget, total spending and spending limit details.</div>
          </div>
          <span class="chevron">›</span>
        </button>

        <button type="button" class="menu-card" data-route="pbi-106">
          ${renderSprite('spending-insights-bag', 1)}
          <div class="menu-card-body">
            <div class="menu-card-title">Spending Insights</div>
            <div class="menu-card-desc">View weekly or monthly insights and spending breakdowns.</div>
          </div>
          <span class="chevron">›</span>
        </button>
      </div>
    </div>
  `;
}

/* ==========================================================================
   PBI-101 & PBI-104 — Grab Spending Limit Overview & Set Spending Limit
   ========================================================================== */
function renderPbi104Overview() {
  const g = state.grabLimit;
  const remaining = Math.max(0, g.limitAmount - g.spentAmount);
  const usedPct = g.limitAmount > 0 ? Math.min(100, Math.round((g.spentAmount / g.limitAmount) * 100)) : 0;
  const safeDaily = g.daysLeft > 0 ? Math.round(remaining / g.daysLeft) : 0;

  return `
    <div class="screen-content">
      ${subHeader('Grab Spending<br/>Limit', `<span class="status-pill">${g.period}</span>`)}
      <div class="page-body">
        <div class="hero-card">
          <div class="hero-eyebrow">Remaining budget this ${g.period.toLowerCase().replace('ly', '')}</div>
          <div class="hero-amount">${formatRp(remaining)}</div>
          <div class="progress-track">
            <div class="progress-fill" style="width:${usedPct}%;"></div>
          </div>
          <div class="hero-meta-row">
            <span>Used ${usedPct}%</span>
            <span>Limit ${formatRp(g.limitAmount)}</span>
          </div>
        </div>

        <div class="stat-grid">
          <button type="button" class="stat-card" style="text-align:left;" data-route="pbi-104-details">
            <div class="row-between">
              <span class="stat-label">Total spending</span>
              <span style="color:#0b6b5e;font-weight:800;">›</span>
            </div>
            <div class="stat-value">${formatRp(g.spentAmount)}</div>
          </button>
          <div class="stat-card">
            <div class="stat-label">Days left</div>
            <div class="stat-value">${g.daysLeft} days</div>
          </div>
        </div>

        <div class="surface-card">
          <div class="card-row-header">
            <span class="card-title">Current period</span>
            <button type="button" class="card-action-link" data-route="pbi-104-edit">Edit</button>
          </div>
          <div class="kv-row">
            <span class="kv-label">Period</span>
            <span class="kv-value">${g.periodLabel}</span>
          </div>
          <div class="kv-row">
            <span class="kv-label">Safe daily spend</span>
            <span class="kv-value">≈ ${formatRp(safeDaily)}</span>
          </div>
        </div>

        <div class="surface-card highlight-border">
          <div class="card-row-header">
            <span class="card-title">Spending Lock</span>
            <div style="display:flex;gap:12px;">
              <button type="button" class="card-action-link" data-route="pbi-104-alerts">Alerts</button>
              <button type="button" class="card-action-link" data-route="pbi-104-edit">Settings</button>
            </div>
          </div>
          <button type="button" style="display:flex;align-items:center;gap:14px;width:100%;text-align:left;" data-route="pbi-104-alerts">
            ${renderSprite(g.lockMode === 'hard' ? 'spending-lock' : 'reminder-bell', 1)}
            <div>
              <div class="card-title" style="font-size:15px;">${g.lockMode === 'hard' ? 'Hard Mode' : 'Soft Mode'}</div>
              <div class="menu-card-desc">
                ${g.lockMode === 'hard'
                  ? `Grab payments are blocked once you reach ${formatRp(g.limitAmount)}.`
                  : `We warn you at 80% and 100%, but you can still pay with Superbank.`}
              </div>
            </div>
          </button>
        </div>

        <button type="button" class="primary-cta" data-route="pbi-104-edit">
          Set Spending Limit
        </button>
      </div>
    </div>
  `;
}

function renderPbi104Details() {
  const g = state.grabLimit;
  const usedPct = g.limitAmount > 0 ? Math.round((g.spentAmount / g.limitAmount) * 100) : 0;
  const txList = [
    { icon: 'grabfood', title: 'GrabFood · Nasi Bu Ratna', date: '4 Nov · 12:10', amount: 54000, pct: '10.8%' },
    { icon: 'grabcar', title: 'GrabCar · Dago → Cihampelas', date: '3 Nov · 18:45', amount: 46000, pct: '9.2%' },
    { icon: 'grabfood', title: 'GrabFood · Kopi Kenangan', date: '3 Nov · 09:30', amount: 38000, pct: '7.6%' },
    { icon: 'grabbike', title: 'GrabBike · Buah Batu', date: '2 Nov · 07:55', amount: 28000, pct: '5.6%' },
    { icon: 'grabfood', title: 'GrabFood · Ayam Geprek', date: '2 Nov · 19:20', amount: 64000, pct: '12.8%' },
  ];

  return `
    <div class="screen-content">
      ${subHeader('Spending Details')}
      <div class="page-body">
        <div class="surface-card">
          <div class="kv-label" style="font-size:13px;">Total this month · ${usedPct}% of limit</div>
          <div style="font-size:28px;font-weight:800;margin-top:2px;">${formatRp(g.spentAmount)}</div>
          <div class="multi-bar">
            <div class="multi-bar-seg" style="width:58%;background:#0b6b5e;"></div>
            <div class="multi-bar-seg" style="width:27%;background:#9ee413;"></div>
            <div class="multi-bar-seg" style="width:15%;background:#f59e0b;"></div>
          </div>
          <div class="alloc-legend">
            <div class="alloc-legend-item"><strong style="color:#0b6b5e;">GrabFood</strong><span>58%</span></div>
            <div class="alloc-legend-item"><strong style="color:#8cc800;">GrabCar</strong><span>27%</span></div>
            <div class="alloc-legend-item"><strong style="color:#f59e0b;">GrabBike</strong><span>15%</span></div>
          </div>
        </div>

        <div class="row-between">
          <h2 class="section-subtitle" style="margin:0;">Transaction history</h2>
          <span class="card-action-link">See all</span>
        </div>

        <div class="surface-card" style="padding:8px 16px;">
          ${txList.map((tx) => `
            <div class="tx-row">
              ${renderSprite(tx.icon, 0.9)}
              <div class="tx-info">
                <div class="tx-title">${tx.title}</div>
                <div class="tx-sub">${tx.date}</div>
              </div>
              <div style="text-align:right;">
                <div class="tx-amount">-${formatRp(tx.amount)}</div>
                <div style="font-size:11.5px;font-weight:700;color:#0b6b5e;">${tx.pct} of limit</div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `;
}

function renderPbi104Alerts() {
  const g = state.grabLimit;
  const remaining = Math.max(0, g.limitAmount - g.spentAmount);
  const usedPct = g.limitAmount > 0 ? Math.round((g.spentAmount / g.limitAmount) * 100) : 80;

  return `
    <div class="screen-content">
      ${subHeader('Spending Alerts')}
      <div class="page-body">
        <div class="surface-card">
          <div class="kv-label" style="font-size:12.5px;">Current status</div>
          <div style="font-size:18px;font-weight:800;margin-top:2px;">Careful · ${usedPct}% used</div>
          <div class="milestone-grid">
            <div class="milestone-box info">✓ 50%<br/>Info</div>
            <div class="milestone-box warn">80%<br/>Warning</div>
            <div class="milestone-box limit">100%<br/>Limit reached</div>
          </div>
        </div>

        <h2 class="section-subtitle">Notifications</h2>

        <div class="surface-card" style="background:#fef6e4;border-color:#f6d48a;display:flex;gap:12px;align-items:flex-start;">
          ${renderSprite('limit-alert', 0.95)}
          <div style="flex:1;">
            <div class="card-title" style="font-size:14.5px;">You're close to your limit</div>
            <div class="menu-card-desc" style="margin-top:3px;">You've used ${usedPct}% of your Grab limit. ${formatRp(remaining)} left for ${g.daysLeft} days.</div>
            <div style="display:flex;align-items:center;gap:8px;margin-top:8px;">
              <span class="status-pill" style="background:#05463f;color:#ffffff;font-size:11px;padding:3px 10px;">Both modes</span>
              <span class="menu-card-desc">at 80%</span>
            </div>
          </div>
        </div>

        <div class="surface-card" style="display:flex;gap:12px;align-items:flex-start;">
          ${renderSprite('reminder-bell', 0.95)}
          <div style="flex:1;">
            <div class="card-title" style="font-size:14.5px;">Limit reached</div>
            <div class="menu-card-desc" style="margin-top:3px;">You've spent ${formatRp(g.limitAmount)}. You can still pay, but we'll keep reminding you.</div>
            <div style="display:flex;align-items:center;gap:8px;margin-top:8px;">
              <span class="status-pill" style="background:#eceae5;color:#1c1b1a;font-size:11px;padding:3px 10px;">Soft Mode</span>
              <span class="menu-card-desc">at 100%</span>
            </div>
          </div>
        </div>

        <button type="button" class="surface-card" style="background:#fdeaea;border-color:#f6bcbc;display:flex;gap:12px;align-items:flex-start;width:100%;text-align:left;" data-route="pbi-104-blocked">
          ${renderSprite('payment-blocked', 0.95)}
          <div style="flex:1;">
            <div class="card-title" style="font-size:14.5px;">Grab payments blocked</div>
            <div class="menu-card-desc" style="margin-top:3px;">You've spent ${formatRp(g.limitAmount)}. New Grab payments are blocked until 1 Dec.</div>
            <div style="display:flex;align-items:center;gap:8px;margin-top:8px;">
              <span class="status-pill" style="background:#05463f;color:#ffffff;font-size:11px;padding:3px 10px;">Hard Mode</span>
              <span class="menu-card-desc">at 100% · Tap to preview</span>
            </div>
          </div>
        </button>

        <button type="button" class="primary-cta" data-route="pbi-104-details">
          View Details
        </button>
      </div>
    </div>
  `;
}

function renderPbi104Blocked() {
  const g = state.grabLimit;

  return `
    <div class="screen-content">
      <div class="sub-header">
        <div class="sub-header-left">
          <button type="button" class="back-btn" data-action="back" aria-label="Close">✕</button>
          <h1 class="page-title">Payment<br/>Blocked</h1>
        </div>
        <span class="status-pill" style="background:#05463f;color:#ffffff;">Hard Mode</span>
      </div>

      <div class="page-body">
        <div class="success-hero-block">
          <div class="blocked-badge-outer">
            <div class="blocked-badge-inner">
              ${renderSprite('payment-blocked', 1.25)}
            </div>
          </div>
          <h2 style="font-size:21px;font-weight:800;margin-top:2px;">Grab payment blocked</h2>
          <p class="menu-card-desc" style="font-size:13px;max-width:290px;">
            You've reached your ${formatRp(g.limitAmount)} monthly Grab limit, so this payment can't go through Superbank.
          </p>
        </div>

        <div class="surface-card">
          <div class="kv-row">
            <span class="kv-label">Payment</span>
            <span class="kv-value">GrabFood · Rp45,000</span>
          </div>
          <div class="kv-row">
            <span class="kv-label">Spent this month</span>
            <span class="kv-value">${formatRp(g.limitAmount)}</span>
          </div>
          <div class="kv-row">
            <span class="kv-label">Available to spend</span>
            <span class="kv-value" style="color:#c93b2b;">Rp0</span>
          </div>
          <div class="kv-row">
            <span class="kv-label">Unlocks on</span>
            <span class="kv-value">1 Dec 2026</span>
          </div>
        </div>

        <p class="helper-center">
          Only Grab payments through Superbank are blocked. Your other payments are not affected.
        </p>

        <div class="stack-sm" style="margin-top:auto;">
          <button type="button" class="pill-cta-primary" data-route="pbi-104-edit">
            Edit Spending Lock
          </button>
          <button type="button" class="secondary-cta" data-tab="home">
            Back to Dashboard
          </button>
        </div>
      </div>
    </div>
  `;
}

function renderPbi104Edit() {
  const g = state.grabLimit;
  const presets = [
    { label: 'Rp250k', val: 250000 },
    { label: 'Rp500k', val: 500000 },
    { label: 'Rp1.000k', val: 1000000 },
  ];

  return `
    <div class="screen-content">
      ${subHeader('Set Spending Limit')}
      <div class="page-body">
        <div class="segmented-tabs">
          ${['Daily', 'Weekly', 'Monthly'].map((p) => `
            <button type="button" class="segmented-tab ${g.period === p ? 'active' : ''}" data-set-limit-period="${p}">
              ${p}
            </button>
          `).join('')}
        </div>

        <div class="numeric-input-box">
          <div class="numeric-input-top">
            <span>Grab spending limit</span>
            ${EDIT_PENCIL_SVG}
          </div>
          <div class="numeric-input-row">
            <span class="numeric-prefix">Rp</span>
            <input
              type="text"
              inputmode="numeric"
              class="numeric-input"
              data-numeric-field="grabLimit.limitAmount"
              value="${formatNumberInput(g.limitAmount)}"
              aria-label="Grab spending limit amount"
            />
          </div>
        </div>

        <div class="preset-chips">
          ${presets.map((p) => `
            <button type="button" class="preset-chip ${g.limitAmount === p.val ? 'active' : ''}" data-set-field="grabLimit.limitAmount" data-value="${p.val}">
              ${p.label}
            </button>
          `).join('')}
        </div>

        <h2 class="section-subtitle">When you reach the limit</h2>

        <button type="button" class="radio-card ${g.lockMode === 'soft' ? 'selected' : ''}" data-set-lock="soft">
          ${renderSprite('reminder-bell', 0.95)}
          <div class="radio-card-body">
            <div class="radio-card-title">Soft Mode</div>
            <div class="radio-card-desc">We warn you, but you can still pay with Superbank.</div>
          </div>
          <span class="radio-circle"></span>
        </button>

        <button type="button" class="radio-card ${g.lockMode === 'hard' ? 'selected' : ''}" data-set-lock="hard">
          ${renderSprite('spending-lock', 0.95)}
          <div class="radio-card-body">
            <div class="radio-card-title">Hard Mode</div>
            <div class="radio-card-desc">Grab payments are blocked until the next period or until you raise your limit.</div>
          </div>
          <span class="radio-circle"></span>
        </button>

        <p class="helper-center">Reminders at 80% and 100% of your limit.</p>

        <button type="button" class="primary-cta" data-action="save-grab-limit">
          Save Limit
        </button>
      </div>
    </div>
  `;
}

/* ==========================================================================
   PBI-102 — Final Summary & Allocate Remaining Budget
   ========================================================================== */
function renderPbi102Overview() {
  const f = state.finalSummary;
  const usedPct = Math.round((f.totalSpending / f.monthlyLimit) * 100);

  return `
    <div class="screen-content">
      ${subHeader('Final Summary', `<span class="status-pill">Finish</span>`)}
      <div class="page-body">
        <div class="hero-card">
          <div class="hero-eyebrow">October Budget Leftover</div>
          <div class="hero-amount">${formatRp(f.remainingBudget)}</div>
          <div class="progress-track">
            <div class="progress-fill" style="width:${usedPct}%;"></div>
          </div>
          <div class="hero-meta-row">
            <span>${usedPct}% Used</span>
            <span>Limit ${formatRp(f.monthlyLimit)}</span>
          </div>
        </div>

        <div class="surface-card">
          <div class="card-row-header">
            <span class="card-title">Period: ${f.periodLabel}</span>
            <span class="pill-badge-completed">Completed</span>
          </div>
          <div class="kv-row">
            <span class="kv-label">Monthly Limit</span>
            <span class="kv-value">${formatRp(f.monthlyLimit)}</span>
          </div>
          <div class="kv-row">
            <span class="kv-label">Total Spending</span>
            <span class="kv-value">${formatRp(f.totalSpending)}</span>
          </div>
          <div class="kv-row">
            <span class="kv-label">Remaining Budget</span>
            <span class="kv-value teal">${formatRp(f.remainingBudget)}</span>
          </div>
          <div class="kv-row">
            <span class="kv-label">Allocated to Savings</span>
            <span class="kv-value">${formatRp(f.allocatedToSavings)}</span>
          </div>
        </div>

        <div class="surface-card soft-green">
          <div class="kv-label" style="font-size:13px;margin-bottom:4px;">New Period: ${f.nextPeriodLabel}</div>
          <div style="font-size:15px;font-weight:800;line-height:1.4;">
            Save part of your leftover budget and carry the rest over to next month.
          </div>
        </div>

        <button type="button" class="primary-cta" data-route="pbi-102-allocate">
          Allocate Remaining Budget
        </button>
      </div>
    </div>
  `;
}

function renderPbi102Allocate() {
  const f = state.finalSummary;
  const saveAmt = Math.min(f.remainingBudget, Math.max(0, f.amountToSave));
  const carryAmt = Math.max(0, f.remainingBudget - saveAmt);
  const savePct = f.remainingBudget > 0 ? Math.round((saveAmt / f.remainingBudget) * 100) : 0;

  return `
    <div class="screen-content">
      ${subHeader('Allocate Remaining Budget')}
      <div class="page-body">
        <div class="surface-card">
          <div class="kv-label" style="font-size:13.5px;">October Remaining Budget (Period End)</div>
          <div style="font-size:28px;font-weight:800;margin-top:4px;">${formatRp(f.remainingBudget)}</div>
        </div>

        <div class="numeric-input-box">
          <div class="numeric-input-top">
            <span>Amount to Save</span>
            ${EDIT_PENCIL_SVG}
          </div>
          <div class="numeric-input-row">
            <span class="numeric-prefix">Rp</span>
            <input
              type="text"
              inputmode="numeric"
              class="numeric-input"
              data-numeric-field="finalSummary.amountToSave"
              value="${formatNumberInput(saveAmt)}"
              aria-label="Amount to save"
            />
          </div>
        </div>

        <div class="preset-chips">
          <button type="button" class="preset-chip ${saveAmt === 50000 ? 'active' : ''}" data-set-field="finalSummary.amountToSave" data-value="50000">Rp50k</button>
          <button type="button" class="preset-chip ${saveAmt === 100000 ? 'active' : ''}" data-set-field="finalSummary.amountToSave" data-value="100000">Rp100k</button>
          <button type="button" class="preset-chip ${saveAmt === f.remainingBudget ? 'active' : ''}" data-set-field="finalSummary.amountToSave" data-value="${f.remainingBudget}">Rp150k (all)</button>
        </div>

        <div class="surface-card">
          <div class="multi-bar" style="margin-top:0;">
            <div class="multi-bar-seg" style="width:${savePct}%;background:#9ee413;"></div>
            <div class="multi-bar-seg" style="width:${100 - savePct}%;background:#0b6b5e;"></div>
          </div>
          <div class="row-between">
            <div>
              <div class="kv-label" style="font-size:13px;">To Savings</div>
              <div style="font-size:15px;font-weight:800;color:#8cc800;">${formatRp(saveAmt)}</div>
            </div>
            <div style="text-align:right;">
              <div class="kv-label" style="font-size:13px;">Carry Over to Nov</div>
              <div style="font-size:15px;font-weight:800;color:#0b6b5e;">${formatRp(carryAmt)}</div>
            </div>
          </div>
        </div>

        <h2 class="section-subtitle">Save to</h2>

        <button type="button" class="radio-card ${f.destination === 'celengan' ? 'selected' : ''}" data-set-save-dest="celengan">
          ${renderSprite('celengan', 0.95)}
          <div class="radio-card-body">
            <div class="radio-card-title">Celengan</div>
            <div class="radio-card-desc">Earn higher interest in Celengan</div>
          </div>
          <span class="radio-circle"></span>
        </button>

        <button type="button" class="radio-card ${f.destination === 'main' ? 'selected' : ''}" data-set-save-dest="main">
          <span class="icon-tile lime">💰</span>
          <div class="radio-card-body">
            <div class="radio-card-title">Main Savings Account</div>
            <div class="radio-card-desc">Main Balance</div>
          </div>
          <span class="radio-circle"></span>
        </button>

        <button type="button" class="primary-cta" data-route="pbi-102-confirm">
          Continue
        </button>
      </div>
    </div>
  `;
}

function renderPbi102Confirm() {
  const f = state.finalSummary;
  const saveAmt = Math.min(f.remainingBudget, Math.max(0, f.amountToSave));
  const carryAmt = Math.max(0, f.remainingBudget - saveAmt);
  const savePct = f.remainingBudget > 0 ? Math.round((saveAmt / f.remainingBudget) * 100) : 0;
  const destLabel = f.destination === 'celengan' ? 'Celengan' : 'Main Savings Account';
  const novBudget = f.monthlyLimit + carryAmt;

  return `
    <div class="screen-content">
      ${subHeader('Allocation Confirmation')}
      <div class="page-body">
        <div class="hero-card">
          <div class="hero-eyebrow">Amount Allocated</div>
          <div class="hero-amount">${formatRp(saveAmt)}</div>
          <div style="font-size:13px;opacity:0.9;margin-top:6px;">
            From October's remaining budget to savings.
          </div>
        </div>

        <div class="surface-card">
          <div class="kv-row">
            <span class="kv-label">Save to</span>
            <span class="kv-value">${destLabel}</span>
          </div>
          <div class="kv-row">
            <span class="kv-label">Funding Source</span>
            <span class="kv-value">Grab Spending Limit</span>
          </div>
          <div class="kv-row">
            <span class="kv-label">Period</span>
            <span class="kv-value">Oct 2026 · Monthly</span>
          </div>
          <div class="kv-row">
            <span class="kv-label">Carry Over to Nov 2026</span>
            <span class="kv-value teal">${formatRp(carryAmt)}</span>
          </div>
        </div>

        <div class="surface-card">
          <div class="multi-bar" style="margin-top:0;">
            <div class="multi-bar-seg" style="width:${savePct}%;background:#9ee413;"></div>
            <div class="multi-bar-seg" style="width:${100 - savePct}%;background:#0b6b5e;"></div>
          </div>
          <div class="row-between">
            <div>
              <div class="kv-label" style="font-size:12.5px;">To Savings</div>
              <div style="font-size:14.5px;font-weight:800;color:#8cc800;">${formatRp(saveAmt)}</div>
            </div>
            <div style="text-align:right;">
              <div class="kv-label" style="font-size:12.5px;">Carry Over to Nov</div>
              <div style="font-size:14.5px;font-weight:800;color:#0b6b5e;">${formatRp(carryAmt)}</div>
            </div>
          </div>
        </div>

        <p class="helper-center">
          November's budget will become ${formatRp(novBudget)}<br/>
          (${formatRp(f.monthlyLimit)} + ${formatRp(carryAmt)} carried over)
        </p>

        <div class="stack-sm" style="margin-top:auto;">
          <button type="button" class="pill-cta-primary" data-action="confirm-budget-allocation">
            Confirm
          </button>
          <button type="button" class="secondary-cta" data-action="back">
            Edit
          </button>
        </div>
      </div>
    </div>
  `;
}

function renderPbi102Success() {
  const f = state.finalSummary;
  const saveAmt = Math.min(f.remainingBudget, Math.max(0, f.amountToSave));
  const carryAmt = Math.max(0, f.remainingBudget - saveAmt);
  const destLabel = f.destination === 'celengan' ? 'Celengan' : 'Main Savings Account';
  const novBudget = f.monthlyLimit + carryAmt;
  const basePct = novBudget > 0 ? Math.round((f.monthlyLimit / novBudget) * 100) : 90;

  return `
    <div class="screen-content">
      <div class="page-body" style="padding-top:14px;">
        <div class="success-hero-block">
          ${renderSuccessBadge()}
          <h2 style="font-size:22px;font-weight:800;line-height:1.25;">Budget Allocation<br/>Successful!</h2>
          <p class="menu-card-desc" style="font-size:13px;max-width:295px;">
            ${formatRp(saveAmt)} has been added to ${destLabel} and ${formatRp(carryAmt)} has been carried over to November budget.
          </p>
        </div>

        <div class="surface-card">
          <div class="kv-row">
            <span class="kv-label">Allocated to ${destLabel}</span>
            <span class="kv-value teal">${formatRp(saveAmt)}</span>
          </div>
          <div class="kv-row">
            <span class="kv-label">Carry Over to Nov 2026</span>
            <span class="kv-value">${formatRp(carryAmt)}</span>
          </div>
          <div class="kv-row">
            <span class="kv-label">November Budget</span>
            <span class="kv-value teal">${formatRp(novBudget)}</span>
          </div>
        </div>

        <div class="surface-card">
          <div class="multi-bar" style="margin-top:0;">
            <div class="multi-bar-seg" style="width:${basePct}%;background:#0b6b5e;"></div>
            <div class="multi-bar-seg" style="width:${100 - basePct}%;background:#9ee413;"></div>
          </div>
          <div class="row-between">
            <div>
              <div class="kv-label" style="font-size:12.5px;">Base Limit</div>
              <div style="font-size:14.5px;font-weight:800;color:#0b6b5e;">${formatRp(f.monthlyLimit)}</div>
            </div>
            <div style="text-align:right;">
              <div class="kv-label" style="font-size:12.5px;">Oct Carry over</div>
              <div style="font-size:14.5px;font-weight:800;color:#8cc800;">${formatRp(carryAmt)}</div>
            </div>
          </div>
        </div>

        <button type="button" class="pill-cta-primary" style="margin-top:auto;" data-tab="home">
          Back to Dashboard
        </button>
      </div>
    </div>
  `;
}

/* ==========================================================================
   PBI-103 — Spare Change Auto-Save (Overview / Settings / History)
   ========================================================================== */
function renderPbi103() {
  const sc = state.spareChange;
  const roundingLabel = sc.roundingMode === 'custom'
    ? formatRp(sc.customRoundingAmount)
    : `Rp${Number(sc.roundingMode).toLocaleString('en-US')}`;

  const tabBar = `
    <div class="segmented-tabs">
      ${['overview', 'settings', 'history'].map((t) => `
        <button type="button" class="segmented-tab ${sc.activeTab === t ? 'active' : ''}" data-sc-tab="${t}">
          ${t.charAt(0).toUpperCase() + t.slice(1)}
        </button>
      `).join('')}
    </div>
  `;

  if (sc.activeTab === 'settings') {
    return `
      <div class="screen-content">
        ${subHeader('Auto-Save Settings')}
        <div class="page-body">
          ${tabBar}

          <div class="surface-card row-between">
            <div>
              <div class="card-title">Auto-Save</div>
              <div class="menu-card-desc">Status: ${sc.active ? 'Active' : 'Paused'}</div>
            </div>
            <button type="button" class="toggle-switch ${sc.active ? 'on' : ''}" data-action="toggle-spare-change" aria-label="Toggle Auto-Save">
              <span class="toggle-knob"></span>
            </button>
          </div>

          <h2 class="section-subtitle">Rounding preference</h2>

          <button type="button" class="radio-card ${sc.roundingMode === '500' ? 'selected' : ''}" data-set-rounding="500">
            ${renderSprite('round-500', 0.95)}
            <div class="radio-card-body">
              <div class="radio-card-title">Round up to Rp500</div>
              <div class="radio-card-desc">Rp18,200 → Rp18,500 · save Rp300</div>
            </div>
            <span class="radio-circle"></span>
          </button>

          <button type="button" class="radio-card ${sc.roundingMode === '1000' ? 'selected' : ''}" data-set-rounding="1000">
            ${renderSprite('round-1000', 0.95)}
            <div class="radio-card-body">
              <div class="radio-card-title">Round up to Rp1,000</div>
              <div class="radio-card-desc">Rp18,500 → Rp19,000 · save Rp500</div>
            </div>
            <span class="radio-circle"></span>
          </button>

          <button type="button" class="radio-card ${sc.roundingMode === 'custom' ? 'selected' : ''}" data-set-rounding="custom">
            ${renderSprite('choose-own', 0.95)}
            <div class="radio-card-body">
              <div class="radio-card-title">Choose your own</div>
              <div class="radio-card-desc">Set a custom amount, like Rp2,000</div>
            </div>
            <span class="radio-circle"></span>
          </button>

          ${sc.roundingMode === 'custom' ? `
            <div class="numeric-input-box">
              <div class="numeric-input-top">
                <span>Custom rounding step</span>
                ${EDIT_PENCIL_SVG}
              </div>
              <div class="numeric-input-row">
                <span class="numeric-prefix">Rp</span>
                <input
                  type="text"
                  inputmode="numeric"
                  class="numeric-input"
                  data-numeric-field="spareChange.customRoundingAmount"
                  value="${formatNumberInput(sc.customRoundingAmount)}"
                />
              </div>
            </div>
          ` : ''}

          <p class="helper-center">
            Each eligible Grab payment is rounded up and the spare change is saved. Applies to Grab Services paid with Superbank.
          </p>

          <button type="button" class="primary-cta" data-action="save-spare-change">
            Save Changes
          </button>
        </div>
      </div>
    `;
  }

  if (sc.activeTab === 'history') {
    return `
      <div class="screen-content">
        ${subHeader('Savings History', `<span class="status-pill ${sc.active ? '' : 'inactive'}">${sc.active ? 'Active' : 'Paused'}</span>`)}
        <div class="page-body">
          ${tabBar}
          <div class="surface-card">
            <div class="card-row-header">
              <span class="card-title">All rounded transactions</span>
              <span class="kv-value teal">${formatRp(sc.totalSaved)}</span>
            </div>
            ${sc.transactions.map((tx) => `
              <div class="tx-row">
                ${renderSprite(tx.icon, 0.9)}
                <div class="tx-info">
                  <div class="tx-title">${tx.merchant}</div>
                  <div class="tx-sub">${tx.date} · Paid ${formatRp(tx.paid)}</div>
                </div>
                <div class="tx-amount">+${formatRp(tx.saved)}</div>
              </div>
            `).join('')}
          </div>
          <button type="button" class="primary-cta" data-sc-tab="settings">
            Adjust Rounding Rules
          </button>
        </div>
      </div>
    `;
  }

  // Overview Tab
  return `
    <div class="screen-content">
      ${subHeader('Spare Change<br/>Auto-Save', `<span class="status-pill ${sc.active ? '' : 'inactive'}">${sc.active ? 'Active' : 'Paused'}</span>`)}
      <div class="page-body">
        ${tabBar}

        <div class="hero-card">
          <div class="hero-eyebrow">Total savings</div>
          <div class="hero-amount">${formatRp(sc.totalSaved)}</div>
          <div class="hero-meta-row">
            <span>Rounding ${roundingLabel}</span>
            <span>${sc.transactions.length} transactions</span>
          </div>
        </div>

        <div class="surface-card">
          <div class="card-row-header">
            <span class="card-title">Auto-Save</span>
            <button type="button" class="card-action-link" data-sc-tab="settings">Change</button>
          </div>
          <div class="kv-row">
            <span class="kv-label">Status</span>
            <span class="kv-value">${sc.active ? 'Active' : 'Paused'}</span>
          </div>
          <div class="kv-row">
            <span class="kv-label">Rounding</span>
            <span class="kv-value">Up to ${roundingLabel}</span>
          </div>
        </div>

        <div>
          <div class="row-between" style="margin-bottom:8px;">
            <h2 class="section-subtitle" style="margin:0;">Recent savings</h2>
            <button type="button" class="card-action-link" data-sc-tab="history">See all</button>
          </div>
          <div class="surface-card" style="padding:8px 16px;">
            ${sc.transactions.map((tx) => `
              <div class="tx-row">
                ${renderSprite(tx.icon, 0.88)}
                <div class="tx-info"><div class="tx-title">${tx.merchant}</div></div>
                <div class="tx-amount">+${formatRp(tx.saved)}</div>
              </div>
            `).join('')}
          </div>
        </div>

        <button type="button" class="primary-cta" data-sc-tab="history">
          View Savings History
        </button>
      </div>
    </div>
  `;
}

/* ==========================================================================
   PBI-105 — Savings Goals & Create Savings Goal
   ========================================================================== */
function renderPbi105Overview() {
  const goals = state.savingsGoals.goals;
  const g = goals[0];
  const remaining = Math.max(0, g.targetAmount - g.savedAmount);
  const pct = g.targetAmount > 0 ? Math.min(100, Math.round((g.savedAmount / g.targetAmount) * 100)) : 0;
  const monthlyPlan = g.deadlineMonths > 0 ? Math.round(remaining / g.deadlineMonths) : remaining;

  return `
    <div class="screen-content">
      ${subHeader('Savings Goals', `<span class="status-pill">${goals.length} active</span>`)}
      <div class="page-body">
        <div class="row-between">
          <h2 class="section-subtitle" style="margin:0;">Active goal</h2>
          <button type="button" class="card-action-link" data-route="pbi-105-detail">Details</button>
        </div>

        <button type="button" class="hero-card" style="width:100%;text-align:left;" data-route="pbi-105-detail">
          <div class="hero-eyebrow">${g.emoji} ${escapeHtml(g.name)}</div>
          <div class="hero-amount">${formatRp(g.savedAmount)}</div>
          <div class="progress-track">
            <div class="progress-fill" style="width:${pct}%;"></div>
          </div>
          <div class="hero-meta-row">
            <span>${pct}% saved</span>
            <span>Target ${formatRp(g.targetAmount)}</span>
          </div>
        </button>

        <div class="surface-card">
          <div class="kv-row">
            <span class="kv-label">Remaining</span>
            <span class="kv-value">${formatRp(remaining)}</span>
          </div>
          <div class="kv-row">
            <span class="kv-label">Deadline</span>
            <span class="kv-value">${g.deadlineMonths} months · ${g.deadlineLabel}</span>
          </div>
        </div>

        <div class="surface-card highlight-border">
          <div class="card-row-header">
            <span class="card-title">Monthly plan</span>
            <button type="button" class="card-action-link" data-route="pbi-105-plan">View plan</button>
          </div>
          <button type="button" style="display:flex;align-items:center;gap:14px;width:100%;text-align:left;" data-route="pbi-105-plan">
            ${renderSprite('monthly-plan', 1)}
            <div>
              <div class="card-title" style="font-size:15.5px;">Save ${formatRp(monthlyPlan)} / month</div>
              <div class="menu-card-desc">to reach your goal by ${g.deadlineLabel}</div>
            </div>
          </button>
        </div>

        <button type="button" class="primary-cta" data-route="pbi-105-create">
          Create Goal
        </button>
      </div>
    </div>
  `;
}

function renderPbi105Create() {
  const d = state.savingsGoals.draft;

  return `
    <div class="screen-content">
      ${subHeader('Create Savings Goal')}
      <div class="page-body">
        <div class="field-group">
          <label class="field-label" for="goal-name-input">Goal name:</label>
          <input
            id="goal-name-input"
            type="text"
            class="text-input"
            data-text-field="savingsGoals.draft.name"
            value="${escapeHtml(d.name)}"
            placeholder="e.g. New Laptop"
          />
        </div>

        <div class="numeric-input-box">
          <div class="numeric-input-top">
            <span>Target amount</span>
            ${EDIT_PENCIL_SVG}
          </div>
          <div class="numeric-input-row">
            <span class="numeric-prefix">Rp</span>
            <input
              type="text"
              inputmode="numeric"
              class="numeric-input"
              data-numeric-field="savingsGoals.draft.targetAmount"
              value="${formatNumberInput(d.targetAmount)}"
            />
          </div>
        </div>

        <div>
          <div class="field-label" style="margin-bottom:8px;">Target deadline</div>
          <div class="preset-chips">
            ${[3, 5, 6, 12].map((m) => `
              <button type="button" class="preset-chip ${d.deadlineMonths === m ? 'active' : ''}" data-set-field="savingsGoals.draft.deadlineMonths" data-value="${m}">
                ${m} months
              </button>
            `).join('')}
          </div>
        </div>

        <div class="surface-card highlight-border stack-sm">
          <div class="row-between">
            <span class="card-title">Initial transfer</span>
            <span class="kv-label" style="font-size:13px;">Optional</span>
          </div>
          <div style="display:flex;align-items:center;gap:12px;">
            ${renderSprite('main-account', 0.95)}
            <div>
              <div class="card-title" style="font-size:14.5px;">From Main Account</div>
              <div class="menu-card-desc">Balance ${formatRp(state.auth.totalBalance)}</div>
            </div>
          </div>
          <div class="field-group" style="margin-top:4px;">
            <label class="field-label">Transfer amount</label>
            <div class="numeric-input-row" style="border-bottom:1.5px solid var(--sb-border);padding-bottom:6px;">
              <span class="numeric-prefix">Rp</span>
              <input
                type="text"
                inputmode="numeric"
                class="numeric-input"
                style="font-size:22px;"
                data-numeric-field="savingsGoals.draft.initialTransfer"
                value="${formatNumberInput(d.initialTransfer)}"
              />
            </div>
          </div>
          <div class="row-between" style="padding-top:4px;">
            <span class="kv-label" style="font-size:13.5px;">${escapeHtml(d.name || 'Goal')} starts with</span>
            <span class="kv-value teal">${formatRp(d.initialTransfer)}</span>
          </div>
        </div>

        <button type="button" class="primary-cta" data-action="save-goal">
          Create Goal
        </button>
      </div>
    </div>
  `;
}

function renderPbi105Detail() {
  const g = state.savingsGoals.goals[0];
  const remaining = Math.max(0, g.targetAmount - g.savedAmount);
  const pct = g.targetAmount > 0 ? Math.min(100, Math.round((g.savedAmount / g.targetAmount) * 100)) : 0;

  return `
    <div class="screen-content">
      ${subHeader(escapeHtml(g.name), `<span class="status-pill">On track</span>`)}
      <div class="page-body">
        <div class="hero-card">
          <div class="hero-eyebrow">Saved so far</div>
          <div class="hero-amount">${formatRp(g.savedAmount)}</div>
          <div class="progress-track">
            <div class="progress-fill" style="width:${pct}%;"></div>
          </div>
          <div class="hero-meta-row">
            <span>${pct}% saved</span>
            <span>Target ${formatRp(g.targetAmount)}</span>
          </div>
        </div>

        <div class="surface-card">
          <div class="kv-row">
            <span class="kv-label">Target amount</span>
            <span class="kv-value">${formatRp(g.targetAmount)}</span>
          </div>
          <div class="kv-row">
            <span class="kv-label">Remaining amount</span>
            <span class="kv-value">${formatRp(remaining)}</span>
          </div>
          <div class="kv-row">
            <span class="kv-label">Target deadline</span>
            <span class="kv-value">${g.deadlineLabel}</span>
          </div>
          <div class="kv-row">
            <span class="kv-label">Time left</span>
            <span class="kv-value">${g.deadlineMonths} months</span>
          </div>
        </div>

        <div class="surface-card" style="padding:12px 16px;">
          <div class="tx-row">
            ${renderSprite('main-account', 0.92)}
            <div class="tx-info">
              <div class="tx-title">Initial transfer</div>
              <div class="tx-sub">From Main Account · 19 Nov</div>
            </div>
            <div class="tx-amount" style="color:#0b6b5e;">+${formatRp(g.savedAmount)}</div>
          </div>
        </div>

        <div class="stack-sm" style="margin-top:auto;">
          <button type="button" class="pill-cta-primary" data-action="quick-add-goal-savings">
            Add Savings
          </button>
          <button type="button" class="secondary-cta" data-route="pbi-105-plan">
            View Monthly Plan
          </button>
        </div>
      </div>
    </div>
  `;
}

function renderPbi105Plan() {
  const g = state.savingsGoals.goals[0];
  const remaining = Math.max(0, g.targetAmount - g.savedAmount);
  const months = Math.max(1, g.deadlineMonths);
  const monthly = Math.round(remaining / months);
  const shortK = `${Math.round(monthly / 1000)}k`;
  const monthNames = ['Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov'];
  const slots = Array.from({ length: Math.min(5, months) }, (_, i) => monthNames[i % 12]);

  return `
    <div class="screen-content">
      ${subHeader('Monthly Savings Plan')}
      <div class="page-body">
        <div class="hero-card">
          <div class="hero-eyebrow">Suggested monthly savings</div>
          <div class="hero-amount">${formatRp(monthly)}</div>
          <div class="hero-meta-row">
            <span>${formatRp(remaining)} left</span>
            <span>${months} months left</span>
          </div>
        </div>

        <div class="surface-card">
          <div class="card-title" style="margin-bottom:10px;">How it's calculated</div>
          <div class="kv-row">
            <span class="kv-label">Target amount</span>
            <span class="kv-value">${formatRp(g.targetAmount)}</span>
          </div>
          <div class="kv-row">
            <span class="kv-label">Current savings</span>
            <span class="kv-value">− ${formatRp(g.savedAmount)}</span>
          </div>
          <div class="kv-row">
            <span class="kv-label">Remaining amount</span>
            <span class="kv-value">${formatRp(remaining)}</span>
          </div>
          <div class="kv-row">
            <span class="kv-label">Months left</span>
            <span class="kv-value">÷ ${months}</span>
          </div>
          <div class="row-between" style="background:var(--sb-lime-tint);border-radius:12px;padding:11px 12px;margin-top:8px;">
            <span style="font-size:13.5px;font-weight:700;color:#05463f;">Monthly savings</span>
            <span style="font-size:15.5px;font-weight:800;color:#05463f;">${formatRp(monthly)}</span>
          </div>
        </div>

        <h2 class="section-subtitle">Your ${months}-month plan</h2>
        <div class="plan-months-grid">
          ${slots.map((m) => `
            <div class="plan-month-card">
              <span>${m}</span>
              <strong>${shortK}</strong>
            </div>
          `).join('')}
        </div>

        <button type="button" class="primary-cta" data-route="pbi-105">
          Back to Goals
        </button>
      </div>
    </div>
  `;
}

/* ==========================================================================
   PBI-106 — Spending Insights Overview & Weekly Insights Comparison
   ========================================================================== */
function renderPbi106Overview() {
  const s = state.spendingInsights;
  const remaining = Math.max(0, s.limitAmount - s.thisWeekSpend);
  const usedPct = Math.min(100, Math.round((s.thisWeekSpend / s.limitAmount) * 100));
  const diffPct = s.lastWeekSpend > 0 ? (((s.thisWeekSpend - s.lastWeekSpend) / s.lastWeekSpend) * 100).toFixed(1) : '0.0';
  const safeDaily = s.daysLeft > 0 ? Math.round(remaining / s.daysLeft) : 0;

  return `
    <div class="screen-content">
      ${subHeader('Grab Spending<br/>Limit', `<span class="status-pill">${s.period}</span>`)}
      <div class="page-body">
        <div class="hero-card">
          <div class="hero-eyebrow">Remaining budget this week</div>
          <div class="hero-amount">${formatRp(remaining)}</div>
          <div class="progress-track">
            <div class="progress-fill" style="width:${usedPct}%;"></div>
          </div>
          <div class="hero-meta-row">
            <span>Used ${usedPct}%</span>
            <span>Limit ${formatRp(s.limitAmount)}</span>
          </div>
        </div>

        <div class="stat-grid">
          <div class="stat-card">
            <div class="stat-label">Total spending</div>
            <div class="stat-value">${formatRp(s.thisWeekSpend)}</div>
          </div>
          <div class="stat-card">
            <div class="stat-label">Days left</div>
            <div class="stat-value">${s.daysLeft} days</div>
          </div>
        </div>

        <div class="surface-card highlight-border">
          <div class="card-row-header">
            <span class="card-title">Weekly Spending Insights</span>
            <span class="pill-badge-completed">New</span>
          </div>
          <div class="row-between" style="padding-bottom:12px;border-bottom:1px solid #f0eee9;">
            <div>
              <div class="kv-label" style="font-size:13px;">This week</div>
              <div style="font-size:22px;font-weight:800;">${formatRp(s.thisWeekSpend)}</div>
            </div>
            <div style="text-align:right;">
              <span class="trend-pill">▲ ${diffPct}%</span>
              <div class="kv-label" style="font-size:12px;margin-top:4px;">vs last week</div>
            </div>
          </div>
          <button type="button" class="card-action-link" style="width:100%;text-align:center;padding-top:12px;font-size:15px;" data-route="pbi-106-weekly">
            View Weekly Insights ›
          </button>
        </div>

        <div class="surface-card">
          <div class="card-row-header">
            <span class="card-title">Current period</span>
            <button type="button" class="card-action-link" data-route="pbi-104-edit">Edit</button>
          </div>
          <div class="kv-row">
            <span class="kv-label">Period</span>
            <span class="kv-value">${s.periodRange}</span>
          </div>
          <div class="kv-row">
            <span class="kv-label">Safe daily spend</span>
            <span class="kv-value">≈ ${formatRp(safeDaily)}</span>
          </div>
        </div>
      </div>
    </div>
  `;
}

function renderPbi106Weekly() {
  const s = state.spendingInsights;
  const diff = s.thisWeekSpend - s.lastWeekSpend;
  const diffPct = s.lastWeekSpend > 0 ? ((diff / s.lastWeekSpend) * 100).toFixed(1) : '0.0';
  const maxVal = Math.max(s.limitAmount, s.thisWeekSpend, s.lastWeekSpend, 1);
  const prevHeight = Math.round((s.lastWeekSpend / maxVal) * 100);
  const currHeight = Math.round((s.thisWeekSpend / maxVal) * 100);

  return `
    <div class="screen-content">
      ${subHeader('Weekly<br/>Insights', `<span class="status-pill">This week</span>`)}
      <div class="page-body">
        <div class="hero-card">
          <div class="hero-eyebrow">Total spending · ${s.periodRange}</div>
          <div class="hero-amount">${formatRp(s.thisWeekSpend)}</div>
          <div class="hero-meta-row">
            <span>Last week ${formatRp(s.lastWeekSpend)}</span>
            <span class="trend-pill">▲ +${diffPct}%</span>
          </div>
        </div>

        <div class="surface-card">
          <div class="card-row-header">
            <span class="card-title">Weekly comparison</span>
            <span class="kv-label" style="font-size:13px;">Limit ${formatRp(s.limitAmount)}</span>
          </div>

          <div class="chart-bars">
            <div class="chart-col">
              <span class="chart-bar-val">${formatRp(s.lastWeekSpend)}</span>
              <div class="chart-bar prev" style="height:${prevHeight}%;"></div>
            </div>
            <div class="chart-col">
              <span class="chart-bar-val">${formatRp(s.thisWeekSpend)}</span>
              <div class="chart-bar curr" style="height:${currHeight}%;"></div>
            </div>
          </div>

          <div class="chart-labels">
            <div>
              <strong>Last week</strong>
              <span>${s.prevRange}</span>
            </div>
            <div>
              <strong>This week</strong>
              <span>${s.currRange}</span>
            </div>
          </div>
        </div>

        <div class="surface-card soft-green row-between">
          <span class="kv-label" style="font-size:13.5px;">Difference vs last week</span>
          <span class="kv-value">+${formatRp(diff)} · +${diffPct}%</span>
        </div>

        <button type="button" class="primary-cta" data-route="pbi-106-breakdown">
          See Breakdown
        </button>
      </div>
    </div>
  `;
}

function renderPbi106Breakdown() {
  const s = state.spendingInsights;

  return `
    <div class="screen-content">
      ${subHeader('Spending<br/>Breakdown', `<span class="status-pill">${s.currRange}</span>`)}
      <div class="page-body">
        <div class="surface-card">
          <div class="kv-label" style="font-size:13px;">Total this week</div>
          <div style="font-size:28px;font-weight:800;margin-top:2px;">${formatRp(s.thisWeekSpend)}</div>
          <div class="multi-bar" style="margin-bottom:2px;">
            <div class="multi-bar-seg" style="width:57.8%;background:#0b6b5e;"></div>
            <div class="multi-bar-seg" style="width:26.7%;background:#9ee413;"></div>
            <div class="multi-bar-seg" style="width:15.5%;background:#f59e0b;"></div>
          </div>
        </div>

        <div class="surface-card" style="padding:8px 14px;">
          <div class="tx-row" style="background:var(--sb-lime-tint);margin:0 -8px;padding:10px 8px;border-radius:14px;">
            ${renderSprite('grabfood', 0.9)}
            <div class="tx-info">
              <div style="display:flex;align-items:center;gap:6px;">
                <span class="tx-title" style="color:#0b6b5e;">GrabFood</span>
                <span class="status-pill" style="background:#05463f;color:#ffffff;font-size:10px;padding:2px 8px;">Highest</span>
              </div>
              <div class="tx-sub">57.8% of spending</div>
            </div>
            <div class="tx-amount">Rp260,000</div>
          </div>

          <div class="tx-row">
            ${renderSprite('grabcar', 0.9)}
            <div class="tx-info">
              <div class="tx-title" style="color:#8cc800;">GrabCar</div>
              <div class="tx-sub">26.7% of spending</div>
            </div>
            <div class="tx-amount">Rp120,000</div>
          </div>

          <div class="tx-row">
            ${renderSprite('grabbike', 0.9)}
            <div class="tx-info">
              <div class="tx-title" style="color:#f59e0b;">GrabBike</div>
              <div class="tx-sub">15.5% of spending</div>
            </div>
            <div class="tx-amount">Rp70,000</div>
          </div>
        </div>

        <h2 class="section-subtitle">Insights &amp; tips</h2>
        <div class="surface-card soft-green stack-md">
          <div style="display:flex;gap:12px;align-items:flex-start;">
            ${renderSprite('grabfood', 0.78)}
            <div>
              <div class="card-title" style="font-size:14px;">GrabFood is over half of your spending</div>
              <div class="menu-card-desc" style="margin-top:3px;">Your GrabFood orders make up over half of your weekly spending. Try reducing unnecessary orders next week.</div>
            </div>
          </div>
          <div style="display:flex;gap:12px;align-items:flex-start;">
            ${renderSprite('insights-chart', 0.78)}
            <div>
              <div class="card-title" style="font-size:14px;">Spending is up Rp100,000</div>
              <div class="menu-card-desc" style="margin-top:3px;">You spent 28.6% more than last week. Rp50,000 is left of your weekly limit.</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

/* ==========================================================================
   PBI-107 — Shared Saku Overview & Create Shared Saku
   ========================================================================== */
function renderPbi107Overview() {
  const groups = state.sharedSaku.groups;
  const totalSaved = groups.reduce((acc, g) => acc + g.savedAmount, 0);
  const totalMembers = groups.reduce((acc, g) => acc + g.members.length, 0);

  return `
    <div class="screen-content">
      ${subHeader('Shared Saku', `<span class="status-pill">${groups.length} active</span>`)}
      <div class="page-body">
        <div class="hero-card">
          <div class="hero-eyebrow">Total shared savings</div>
          <div class="hero-amount">${formatRp(totalSaved)}</div>
          <div class="hero-meta-row">
            <span>${groups.length} active ${groups.length === 1 ? 'group' : 'groups'}</span>
            <span>${totalMembers} members</span>
          </div>
        </div>

        <h2 class="section-subtitle">Your groups</h2>

        ${groups.map((grp) => {
          const pct = grp.targetAmount > 0 ? ((grp.savedAmount / grp.targetAmount) * 100).toFixed(1) : '0.0';
          return `
            <button type="button" class="surface-card stack-sm" style="width:100%;text-align:left;" data-open-saku-group="${grp.id}">
              <div style="display:flex;align-items:center;gap:12px;width:100%;">
                <span class="icon-tile mint">${grp.emoji}</span>
                <div style="flex:1;min-width:0;">
                  <div class="card-title">${escapeHtml(grp.name)}</div>
                  <div class="menu-card-desc">${grp.members.length} members · Due ${grp.dueDate}</div>
                </div>
                <strong style="font-size:15px;">${pct}%</strong>
              </div>
              <div class="progress-track light">
                <div class="progress-fill" style="width:${Math.min(100, Number(pct))}%;"></div>
              </div>
              <div class="row-between" style="width:100%;">
                <span class="kv-label" style="font-size:13px;">Saved</span>
                <span class="kv-value" style="font-size:14px;">${formatRp(grp.savedAmount)} / ${formatRp(grp.targetAmount)}</span>
              </div>
            </button>
          `;
        }).join('')}

        <button type="button" class="primary-cta" data-route="pbi-107-create">
          Create Shared Saku
        </button>
      </div>
    </div>
  `;
}

function renderPbi107Create() {
  const d = state.sharedSaku.draft;

  return `
    <div class="screen-content">
      ${subHeader('Create Shared Saku')}
      <div class="page-body">
        <div class="surface-card stack-xs">
          <label class="field-label" for="saku-name">Group name</label>
          <input
            id="saku-name"
            type="text"
            class="text-input"
            data-text-field="sharedSaku.draft.name"
            value="${escapeHtml(d.name)}"
            placeholder="e.g. Bali Trip"
          />
        </div>

        <div class="numeric-input-box">
          <div class="numeric-input-top">
            <span>Target amount (Rp)</span>
            ${EDIT_PENCIL_SVG}
          </div>
          <div class="numeric-input-row">
            <span class="numeric-prefix">Rp</span>
            <input
              type="text"
              inputmode="numeric"
              class="numeric-input"
              data-numeric-field="sharedSaku.draft.targetAmount"
              value="${formatNumberInput(d.targetAmount)}"
            />
          </div>
        </div>

        <div class="surface-card stack-xs">
          <label class="field-label" for="saku-deadline">Deadline</label>
          <input
            id="saku-deadline"
            type="date"
            class="text-input"
            data-text-field="sharedSaku.draft.deadline"
            value="${d.deadline}"
          />
        </div>

        <div class="stack-sm">
          <div class="section-subtitle">Invite Superbank members</div>
          <div style="display:flex;gap:8px;">
            <input
              type="text"
              id="invite-member-input"
              class="text-input"
              style="flex:1;border-radius:999px;padding:11px 16px;"
              placeholder="Search Superbank Contacts..."
            />
            <button type="button" class="status-pill" style="padding:0 20px;font-size:14px;" data-action="add-saku-member">
              Invite
            </button>
          </div>
          <div class="field-label">Selected members (${d.members.length})</div>
          <div style="display:flex;flex-wrap:wrap;gap:8px;">
            ${d.members.map((m, idx) => `
              <button type="button" class="member-chip" data-remove-member="${idx}">
                <span>${escapeHtml(m)}</span>
                <span aria-hidden="true">×</span>
              </button>
            `).join('')}
          </div>
        </div>

        <button type="button" class="primary-cta" data-action="save-shared-saku">
          Create Shared Saku
        </button>
      </div>
    </div>
  `;
}

function renderPbi107Detail() {
  const ss = state.sharedSaku;
  const grp = ss.groups.find((g) => g.id === ss.selectedGroupId) || ss.groups[0];
  const remaining = Math.max(0, grp.targetAmount - grp.savedAmount);
  const pctNum = grp.targetAmount > 0 ? Math.min(100, (grp.savedAmount / grp.targetAmount) * 100) : 0;
  const pctLabel = pctNum % 1 === 0 ? `${pctNum.toFixed(0)}%` : `${pctNum.toFixed(1)}%`;
  const userFirstName = (state.auth.userName || 'You').split(' ')[0];

  return `
    <div class="screen-content">
      ${subHeader(escapeHtml(grp.name), `<span class="status-pill">${pctLabel}</span>`)}
      <div class="page-body">
        <div class="hero-card">
          <div class="hero-eyebrow">Total savings</div>
          <div class="hero-amount">${formatRp(grp.savedAmount)}</div>
          <div class="progress-track">
            <div class="progress-fill" style="width:${pctNum}%;"></div>
          </div>
          <div class="hero-meta-row">
            <span>Target ${formatRp(grp.targetAmount)}</span>
            <span>${pctLabel}</span>
          </div>
        </div>

        <div class="stat-grid">
          <div class="stat-card">
            <div class="stat-label">Remaining</div>
            <div class="stat-value">${formatRp(remaining)}</div>
          </div>
          <div class="stat-card">
            <div class="stat-label">Deadline</div>
            <div class="stat-value" style="font-size:15.5px;">${grp.dueDate}</div>
          </div>
        </div>

        <div class="row-between">
          <h2 class="section-subtitle" style="margin:0;">Members</h2>
          <span class="kv-label" style="font-size:13px;">${grp.members.length} members</span>
        </div>

        <div class="surface-card" style="padding:8px 16px;">
          ${grp.members.map((m) => {
            const displayName = m.name === 'You' ? `${userFirstName} (You)` : m.name;
            const initial = displayName.charAt(0).toUpperCase();
            const mPct = grp.targetAmount > 0 ? Math.round((m.saved / grp.targetAmount) * 100) : 0;
            return `
              <div class="tx-row">
                <span class="member-avatar-pill">${initial}</span>
                <div class="tx-info">
                  <div class="tx-title">${escapeHtml(displayName)}</div>
                  <div class="tx-sub">${mPct}% of target</div>
                </div>
                <div class="tx-amount">${formatRp(m.saved)}</div>
              </div>
            `;
          }).join('')}
        </div>

        <h2 class="section-subtitle" style="margin-bottom:0;">Recent activity</h2>
        <div class="surface-card" style="padding:12px 16px;">
          ${(!grp.activity || grp.activity.length === 0)
            ? `<div class="helper-center" style="padding:8px 0;">No contributions yet. Tap below to add your first contribution.</div>`
            : grp.activity.map((a) => `
                <div class="tx-row">
                  <div class="tx-info">
                    <div class="tx-title">${escapeHtml(a.title)}</div>
                    <div class="tx-sub">${a.date}</div>
                  </div>
                  <div class="tx-amount" style="color:#0b6b5e;">+${formatRp(a.amount)}</div>
                </div>
              `).join('')
          }
        </div>

        <button type="button" class="primary-cta" data-route="pbi-107-contribute">
          Add Contribution
        </button>
      </div>
    </div>
  `;
}

function renderPbi107Contribute() {
  const ss = state.sharedSaku;
  const grp = ss.groups.find((g) => g.id === ss.selectedGroupId) || ss.groups[0];
  const amt = Math.max(0, ss.contributionAmount);
  const newTotal = grp.savedAmount + amt;
  const remainingAfter = Math.max(0, grp.targetAmount - newTotal);

  return `
    <div class="screen-content">
      ${subHeader('Add Contribution')}
      <div class="page-body">
        <div class="numeric-input-box">
          <div class="numeric-input-top">
            <span>Contribution to ${escapeHtml(grp.name)}</span>
            ${EDIT_PENCIL_SVG}
          </div>
          <div class="numeric-input-row">
            <span class="numeric-prefix">Rp</span>
            <input
              type="text"
              inputmode="numeric"
              class="numeric-input"
              data-numeric-field="sharedSaku.contributionAmount"
              data-live-rerender="true"
              value="${formatNumberInput(amt)}"
            />
          </div>
        </div>

        <div class="preset-chips">
          <button type="button" class="preset-chip ${amt === 100000 ? 'active' : ''}" data-set-field="sharedSaku.contributionAmount" data-value="100000">Rp100k</button>
          <button type="button" class="preset-chip ${amt === 200000 ? 'active' : ''}" data-set-field="sharedSaku.contributionAmount" data-value="200000">Rp200k</button>
          <button type="button" class="preset-chip ${amt === 500000 ? 'active' : ''}" data-set-field="sharedSaku.contributionAmount" data-value="500000">Rp500k</button>
        </div>

        <h2 class="section-subtitle">Pay from</h2>
        <div class="radio-card selected">
          ${renderSprite('main-account', 0.9)}
          <div class="radio-card-body">
            <div class="radio-card-title">Main Account</div>
            <div class="radio-card-desc">Available ${formatRp(state.auth.totalBalance)}</div>
          </div>
          <span class="radio-circle"></span>
        </div>

        <h2 class="section-subtitle">Review</h2>
        <div class="surface-card">
          <div class="kv-row">
            <span class="kv-label">Group</span>
            <span class="kv-value">${escapeHtml(grp.name)}</span>
          </div>
          <div class="kv-row">
            <span class="kv-label">Contribution</span>
            <span class="kv-value">${formatRp(amt)}</span>
          </div>
          <div class="kv-row">
            <span class="kv-label">New total savings</span>
            <span class="kv-value teal">${formatRp(newTotal)}</span>
          </div>
          <div class="kv-row">
            <span class="kv-label">Remaining after</span>
            <span class="kv-value">${formatRp(remainingAfter)}</span>
          </div>
        </div>

        <button type="button" class="primary-cta" data-action="confirm-saku-contribution">
          Confirm Contribution
        </button>
      </div>
    </div>
  `;
}

function renderPbi107Success() {
  const c = state.sharedSaku.lastContribution;

  return `
    <div class="screen-content">
      <div class="sub-header">
        <div class="sub-header-left">
          <button type="button" class="back-btn" data-route="pbi-107" aria-label="Close">✕</button>
          <h1 class="page-title">Shared Saku</h1>
        </div>
      </div>

      <div class="page-body">
        <div class="success-hero-block">
          ${renderSuccessBadge()}
          <h2 style="font-size:21px;font-weight:800;margin-top:4px;">Contribution successful</h2>
          <p class="menu-card-desc" style="font-size:13.5px;">
            You added ${formatRp(c.amount)} to ${escapeHtml(c.groupName)}
          </p>
        </div>

        <div class="surface-card">
          <div class="kv-row">
            <span class="kv-label">Total savings</span>
            <span class="kv-value">${formatRp(c.newTotal)}</span>
          </div>
          <div class="kv-row">
            <span class="kv-label">Remaining</span>
            <span class="kv-value">${formatRp(c.remaining)}</span>
          </div>
          <div class="kv-row">
            <span class="kv-label">Progress</span>
            <span class="kv-value teal">${c.progressPct}%</span>
          </div>
          <div class="progress-track light" style="margin-top:10px;">
            <div class="progress-fill" style="width:${Math.min(100, Number(c.progressPct))}%;"></div>
          </div>
        </div>

        <div class="stack-sm" style="margin-top:auto;">
          <button type="button" class="pill-cta-primary" data-route="pbi-107-detail">
            View Shared Saku
          </button>
          <button type="button" class="secondary-cta" data-tab="home">
            Back to Dashboard
          </button>
        </div>
      </div>
    </div>
  `;
}

/* ==========================================================================
   PBI-108 — Payday Auto-Split Overview, Manage Allocation & Previous Payday
   ========================================================================== */
function renderPbi108Overview() {
  const p = state.paydayAutoSplit;
  const totalPct = p.allocations.reduce((s, a) => s + a.percent, 0);

  return `
    <div class="screen-content">
      ${subHeader('Payday Auto-Split', `<span class="status-pill ${p.active ? '' : 'inactive'}">${p.active ? 'Active' : 'Paused'}</span>`)}
      <div class="page-body">
        <div class="hero-card">
          <div class="hero-eyebrow">Expected monthly Payday</div>
          <div class="hero-amount">${formatRp(p.expectedPayday)}</div>
          <div class="hero-meta-row">
            <span>Splits automatically on payday</span>
            <span style="text-align:right;">${p.allocations.length} destinations</span>
          </div>
        </div>

        <div class="surface-card">
          <div class="card-row-header" style="margin-bottom:4px;">
            <span class="card-title">Saved allocation</span>
            <span class="card-action-link">Total ${totalPct}%</span>
          </div>
          <div class="multi-bar">
            ${p.allocations.map((a) => `
              <div class="multi-bar-seg" style="width:${a.percent}%;background:${a.color};"></div>
            `).join('')}
          </div>
          <div class="alloc-legend">
            ${p.allocations.map((a) => `
              <div class="alloc-legend-item">
                <strong style="color:${a.color};">${a.name.replace('Saku Emergency Fund', 'Emergency')}</strong>
                <span>${a.percent}%</span>
              </div>
            `).join('')}
          </div>
        </div>

        <div class="surface-card" style="padding:8px 18px;">
          ${p.allocations.map((a) => {
            const amount = Math.round((p.expectedPayday * a.percent) / 100);
            return `
              <div class="tx-row">
                ${renderSprite(a.icon, 0.92)}
                <div class="tx-info">
                  <div class="tx-title">${a.name}</div>
                  <div class="tx-sub">${formatRp(amount)}</div>
                </div>
                <div class="tx-amount">${a.percent}%</div>
              </div>
            `;
          }).join('')}
        </div>

        <button type="button" class="menu-card" data-route="pbi-108-previous">
          <span class="icon-tile cream">📥</span>
          <div class="menu-card-body">
            <div class="menu-card-title">Allocate Previous Payday</div>
            <div class="menu-card-desc">Already received your Payday? Select that transaction and split it.</div>
          </div>
          <span class="chevron">›</span>
        </button>

        <button type="button" class="menu-card" style="border-color:var(--sb-lime-border);background:var(--sb-lime-tint);" data-action="trigger-payday-sim">
          ${renderSprite('payday-envelope', 0.8)}
          <div class="menu-card-body">
            <div class="menu-card-title">Simulate Incoming Payday</div>
            <div class="menu-card-desc">Preview the incoming transfer notification &amp; auto-split confirmation flow.</div>
          </div>
          <span class="chevron">›</span>
        </button>

        <button type="button" class="primary-cta" data-route="pbi-108-manage">
          Manage Allocation
        </button>
      </div>
    </div>
  `;
}

function renderPbi108Manage() {
  const p = state.paydayAutoSplit;
  const totalPct = p.allocations.reduce((s, a) => s + a.percent, 0);
  const totalAmt = Math.round((p.expectedPayday * totalPct) / 100);

  return `
    <div class="screen-content">
      ${subHeader('Allocation Setup')}
      <div class="page-body">
        <div class="numeric-input-box">
          <div class="numeric-input-top">
            <span>Expected monthly Payday</span>
            ${EDIT_PENCIL_SVG}
          </div>
          <div class="numeric-input-row">
            <span class="numeric-prefix">Rp</span>
            <input
              type="text"
              inputmode="numeric"
              class="numeric-input"
              data-numeric-field="paydayAutoSplit.expectedPayday"
              value="${formatNumberInput(p.expectedPayday)}"
            />
          </div>
        </div>

        <div class="row-between">
          <h2 class="section-subtitle" style="margin:0;">Allocation</h2>
          <button type="button" class="card-action-link" style="font-size:22px;line-height:1;" data-action="toast" data-message="3 allocation destinations active">+</button>
        </div>

        <div class="stack-sm">
          ${p.allocations.map((a, idx) => {
            const amt = Math.round((p.expectedPayday * a.percent) / 100);
            return `
              <div class="surface-card" style="display:flex;align-items:center;gap:12px;padding:13px 15px;">
                ${renderSprite(a.icon, 0.9)}
                <div style="flex:1;min-width:0;">
                  <div class="card-title" style="font-size:14.5px;">${a.name}</div>
                  <div class="menu-card-desc">${formatRp(amt)}</div>
                </div>
                <label class="alloc-pct-pill">
                  <input type="number" min="0" max="100" value="${a.percent}" data-payday-pct="${idx}" aria-label="${a.name} percentage" />
                  <span>%</span>
                </label>
              </div>
            `;
          }).join('')}
        </div>

        <div class="surface-card">
          <div class="row-between">
            <span class="kv-label">Total allocated</span>
            <span class="kv-value">${totalPct}% · ${formatRp(totalAmt)}</span>
          </div>
          <div style="font-size:13px;font-weight:700;color:${totalPct === 100 ? '#0b6b5e' : '#c93b2b'};margin-top:8px;">
            ${totalPct === 100 ? '✓ Allocation totals 100%.' : `Total is ${totalPct}% — adjust to equal 100%.`}
          </div>
        </div>

        <button type="button" class="primary-cta" data-action="save-payday-split">
          Save Preferences
        </button>
      </div>
    </div>
  `;
}

function renderPbi108Previous() {
  const p = state.paydayAutoSplit;

  return `
    <div class="screen-content">
      ${subHeader('Select Previous Payday')}
      <div class="page-body">
        <p class="menu-card-desc" style="font-size:14px;">
          Did your Payday arrive before you turned on Auto-Split? Choose it from your Main Account history.
        </p>

        <h2 class="section-subtitle">Incoming transactions</h2>

        <div class="stack-sm">
          ${p.previousTransactions.map((tx) => {
            const selected = p.selectedPreviousId === tx.id;
            return `
              <button type="button" class="radio-card ${selected ? 'selected' : ''}" data-select-payday="${tx.id}">
                <span class="icon-tile ${tx.type === 'company' ? 'cream' : 'mint'}">
                  ${tx.type === 'company' ? '🏢' : '👤'}
                </span>
                <div class="radio-card-body">
                  <div class="radio-card-title">${tx.sender}</div>
                  <div class="radio-card-desc">${tx.date}</div>
                </div>
                <div style="font-weight:800;font-size:14.5px;margin-right:4px;">+${formatRp(tx.amount)}</div>
                <span class="radio-circle"></span>
              </button>
            `;
          }).join('')}
        </div>

        <p class="helper-center">
          Only incoming transfers to your Main Account from the last 60 days are shown.
        </p>

        <button type="button" class="primary-cta" data-action="apply-previous-payday">
          Continue
        </button>
      </div>
    </div>
  `;
}

function renderPbi108Allocate() {
  const p = state.paydayAutoSplit;
  const tx = p.previousTransactions.find((t) => t.id === p.selectedPreviousId) || p.previousTransactions[2];
  const allocAmt = Math.min(tx.amount, Math.max(0, p.allocateAmount));
  const remainingInMain = Math.max(0, tx.amount - allocAmt);

  return `
    <div class="screen-content">
      ${subHeader('Allocation Amount')}
      <div class="page-body">
        <div class="surface-card" style="display:flex;align-items:center;gap:12px;">
          <span class="icon-tile cream">${tx.type === 'company' ? '🏢' : '👤'}</span>
          <div style="flex:1;min-width:0;">
            <div class="card-title">${tx.sender}</div>
            <div class="menu-card-desc">${tx.date}</div>
          </div>
          <strong style="font-size:14.5px;color:#0b6b5e;">+${formatRp(tx.amount)}</strong>
        </div>

        <div class="numeric-input-box">
          <div class="numeric-input-top">
            <span>Amount to allocate</span>
            ${EDIT_PENCIL_SVG}
          </div>
          <div class="numeric-input-row">
            <span class="numeric-prefix">Rp</span>
            <input
              type="text"
              inputmode="numeric"
              class="numeric-input"
              data-numeric-field="paydayAutoSplit.allocateAmount"
              data-live-rerender="true"
              value="${formatNumberInput(allocAmt)}"
            />
          </div>
          <div class="field-hint" style="margin-top:4px;">Available to allocate: ${formatRp(tx.amount)}</div>
        </div>

        <h2 class="section-subtitle">Distribution</h2>
        <div class="surface-card" style="padding:10px 16px;">
          ${p.allocations.map((a) => {
            const share = Math.round((allocAmt * a.percent) / 100);
            return `
              <div class="tx-row">
                ${renderSprite(a.icon, 0.85)}
                <div class="tx-info">
                  <div class="tx-title">${a.name}</div>
                  <div class="tx-sub">${a.percent}% of allocation</div>
                </div>
                <div class="tx-amount">${formatRp(share)}</div>
              </div>
            `;
          }).join('')}
          <div class="kv-row" style="padding-top:12px;border-top:1px solid #eceae4;">
            <span class="kv-label" style="font-size:13px;">Remaining in Main Account</span>
            <span class="kv-value">${formatRp(remainingInMain)}</span>
          </div>
        </div>

        <button type="button" class="primary-cta" data-action="confirm-payday-allocation">
          Confirm Allocation
        </button>
      </div>
    </div>
  `;
}

function renderPbi108Confirm() {
  const sim = state.paydayAutoSplit.simPayday;

  return `
    <div class="screen-content">
      ${subHeader('Confirm Payday')}
      <div class="page-body">
        <div class="success-hero-block">
          <div class="question-circle"><div class="question-circle-inner">?</div></div>
          <h2 style="font-size:21px;font-weight:800;">Is this your Payday?</h2>
          <p class="menu-card-desc" style="font-size:13.5px;max-width:290px;">
            We received ${formatRp(sim.amount)}. Confirm before we split it with Payday Auto-Split.
          </p>
        </div>

        <div class="surface-card">
          <div class="kv-row">
            <span class="kv-label">Amount</span>
            <span class="kv-value">${formatRp(sim.amount)}</span>
          </div>
          <div class="kv-row">
            <span class="kv-label">From</span>
            <span class="kv-value">${sim.sender}</span>
          </div>
          <div class="kv-row">
            <span class="kv-label">Credited to</span>
            <span class="kv-value">${sim.creditedTo}</span>
          </div>
          <div class="kv-row">
            <span class="kv-label">Date</span>
            <span class="kv-value">${sim.date}</span>
          </div>
        </div>

        <p class="helper-center">
          If this isn't your Payday, the money stays in your Main Account and nothing is allocated.
        </p>

        <div class="stack-sm" style="margin-top:auto;">
          <button type="button" class="pill-cta-primary" data-route="pbi-108-received">
            Yes, This Is My Payday
          </button>
          <button type="button" class="pill-cta-outline" data-action="decline-payday-sim">
            No, It's Not My Payday
          </button>
        </div>
      </div>
    </div>
  `;
}

function renderPbi108Received() {
  const sim = state.paydayAutoSplit.simPayday;

  return `
    <div class="screen-content">
      <div class="sub-header">
        <div class="sub-header-left">
          <button type="button" class="back-btn" data-route="pbi-108" aria-label="Close">✕</button>
          <h1 class="page-title">Salary Received</h1>
        </div>
      </div>

      <div class="page-body">
        <div class="success-hero-block">
          <span class="smm-circle" style="width:76px;height:76px;">${renderSprite('payday-envelope', 1.05)}</span>
          <h2 style="font-size:21px;font-weight:800;margin-top:4px;">Payday received</h2>
          <p class="menu-card-desc" style="font-size:13.5px;">
            ${formatRp(sim.amount)} has arrived in your Main Account.
          </p>
        </div>

        <div class="surface-card">
          <div class="kv-row">
            <span class="kv-label">From</span>
            <span class="kv-value">${sim.sender}</span>
          </div>
          <div class="kv-row">
            <span class="kv-label">Credited to</span>
            <span class="kv-value">${sim.creditedTo}</span>
          </div>
          <div class="kv-row">
            <span class="kv-label">Date</span>
            <span class="kv-value">${sim.date}</span>
          </div>
        </div>

        <div class="surface-card highlight-border" style="background:var(--sb-lime-tint);">
          <div class="card-title" style="font-size:14.5px;">⚡ Payday Auto-Split triggered</div>
          <div class="menu-card-desc" style="margin-top:3px;">We're splitting your Payday!</div>
          <div style="display:flex;align-items:center;gap:8px;margin-top:8px;">
            <span class="status-pill" style="background:#05463f;color:#b6f000;font-size:11px;padding:3px 10px;">Active</span>
            <span class="menu-card-desc">just now</span>
          </div>
        </div>

        <button type="button" class="primary-cta" data-action="complete-sim-payday">
          Continue
        </button>
      </div>
    </div>
  `;
}

function renderPbi108Success() {
  const s = state.paydayAutoSplit.lastSplit;

  return `
    <div class="screen-content">
      <div class="sub-header">
        <div class="sub-header-left">
          <button type="button" class="back-btn" data-route="pbi-108" aria-label="Close">✕</button>
          <h1 class="page-title">Allocation Successful</h1>
        </div>
      </div>

      <div class="page-body">
        <div class="success-hero-block">
          ${renderSuccessBadge()}
          <h2 style="font-size:20.5px;font-weight:800;margin-top:2px;">Payday split successfully</h2>
          <p class="menu-card-desc" style="font-size:13px;">
            ${formatRp(s.amount)} was distributed on ${s.date}.
          </p>
        </div>

        <div class="surface-card" style="padding:12px 16px;">
          <div class="card-title" style="margin-bottom:6px;">Updated balances</div>
          ${s.items.map((item) => `
            <div class="tx-row">
              ${renderSprite(item.icon, 0.85)}
              <div class="tx-info">
                <div class="tx-title">${item.name}</div>
                <div class="tx-sub" style="color:#0b6b5e;font-weight:700;">+${formatRp(item.added)}</div>
              </div>
              <div class="tx-amount">${formatRp(item.newBalance)}</div>
            </div>
          `).join('')}
        </div>

        <div class="surface-card">
          <div class="kv-row">
            <span class="kv-label">Total allocated</span>
            <span class="kv-value">${formatRp(s.amount)} · 100%</span>
          </div>
          <div class="kv-row">
            <span class="kv-label">Reference</span>
            <span class="kv-value">${s.reference}</span>
          </div>
          <div class="kv-row">
            <span class="kv-label">Status</span>
            <span class="kv-value teal">Completed</span>
          </div>
        </div>

        <button type="button" class="primary-cta" data-route="pbi-108">
          Back to Payday Auto-Split
        </button>
      </div>
    </div>
  `;
}


// --- js/app.js ---






const phoneShellEl = document.getElementById('phone-shell');
const viewportEl = document.getElementById('screen-viewport');
const bottomNavEl = document.getElementById('bottom-nav');
const sheetBackdropEl = document.getElementById('sheet-backdrop');
const bottomSheetEl = document.getElementById('bottom-sheet');
const toastEl = document.getElementById('toast');
const iosPushBannerEl = document.getElementById('ios-push-banner');

const TOP_LEVEL_TABS = new Set(['home', 'assets', 'rewards', 'profile']);

const ROUTES = {
  splash: renderSplashScreen,
  welcome: renderWelcomeScreen,
  auth: renderAuthScreen,
  home: renderHomeScreen,
  assets: renderAssetsTab,
  qris: renderQrisTab,
  rewards: renderRewardsTab,
  profile: renderProfileTab,

  'real-celengan': renderRealCelengan,
  'real-promos': renderRealPromos,
  'real-missions': renderRealMissions,
  'real-vouchers': renderRealVouchers,
  'real-voucher-detail': renderRealVoucherDetail,

  'grab-hub': renderGrabHub,
  'pbi-104': renderPbi104Overview,
  'pbi-104-details': renderPbi104Details,
  'pbi-104-alerts': renderPbi104Alerts,
  'pbi-104-blocked': renderPbi104Blocked,
  'pbi-104-edit': renderPbi104Edit,
  'pbi-102': renderPbi102Overview,
  'pbi-102-allocate': renderPbi102Allocate,
  'pbi-102-confirm': renderPbi102Confirm,
  'pbi-102-success': renderPbi102Success,
  'pbi-103': renderPbi103,
  'pbi-105': renderPbi105Overview,
  'pbi-105-create': renderPbi105Create,
  'pbi-105-detail': renderPbi105Detail,
  'pbi-105-plan': renderPbi105Plan,
  'pbi-106': renderPbi106Overview,
  'pbi-106-weekly': renderPbi106Weekly,
  'pbi-106-breakdown': renderPbi106Breakdown,
  'pbi-107': renderPbi107Overview,
  'pbi-107-create': renderPbi107Create,
  'pbi-107-detail': renderPbi107Detail,
  'pbi-107-contribute': renderPbi107Contribute,
  'pbi-107-success': renderPbi107Success,
  'pbi-108': renderPbi108Overview,
  'pbi-108-manage': renderPbi108Manage,
  'pbi-108-previous': renderPbi108Previous,
  'pbi-108-allocate': renderPbi108Allocate,
  'pbi-108-confirm': renderPbi108Confirm,
  'pbi-108-received': renderPbi108Received,
  'pbi-108-success': renderPbi108Success,
};

let toastTimer = null;
function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.remove('hidden');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.classList.add('hidden');
  }, 2400);
}

function setNestedValue(path, value) {
  const keys = path.split('.');
  let obj = state;
  for (let i = 0; i < keys.length - 1; i++) {
    obj = obj[keys[i]];
  }
  obj[keys[keys.length - 1]] = value;
}

function updateShellTheme(route) {
  phoneShellEl.classList.remove('theme-splash', 'theme-white', 'theme-dark', 'theme-celengan');
  if (route === 'splash') {
    phoneShellEl.classList.add('theme-splash');
  } else if (route === 'qris') {
    phoneShellEl.classList.add('theme-dark');
  } else if (route === 'real-celengan') {
    phoneShellEl.classList.add('theme-celengan');
  } else if (
    route === 'welcome' ||
    route === 'auth' ||
    route === 'rewards' ||
    route === 'real-promos' ||
    route === 'real-missions' ||
    route === 'real-vouchers' ||
    route === 'real-voucher-detail'
  ) {
    phoneShellEl.classList.add('theme-white');
  }
}

function navigateTo(route, pushHistory = true) {
  if (!ROUTES[route]) return;
  if (pushHistory && state.nav.route !== route) {
    state.nav.history.push(state.nav.route);
  }
  state.nav.route = route;
  if (TOP_LEVEL_TABS.has(route)) {
    state.nav.activeTab = route;
    state.nav.history = [];
  }
  closeSheet();
  render(true);
}

const PARENT_ROUTE = {
  'grab-hub': 'home',
  'pbi-104': 'grab-hub',
  'pbi-104-edit': 'pbi-104',
  'pbi-104-details': 'pbi-104',
  'pbi-104-alerts': 'pbi-104',
  'pbi-104-blocked': 'pbi-104-alerts',
  'pbi-102': 'grab-hub',
  'pbi-102-allocate': 'pbi-102',
  'pbi-102-confirm': 'pbi-102-allocate',
  'pbi-102-success': 'home',
  'pbi-103': 'home',
  'pbi-105': 'home',
  'pbi-105-create': 'pbi-105',
  'pbi-105-detail': 'pbi-105',
  'pbi-105-plan': 'pbi-105',
  'pbi-106': 'grab-hub',
  'pbi-106-weekly': 'pbi-106',
  'pbi-106-breakdown': 'pbi-106-weekly',
  'pbi-107': 'home',
  'pbi-107-create': 'pbi-107',
  'pbi-107-detail': 'pbi-107',
  'pbi-107-contribute': 'pbi-107-detail',
  'pbi-107-success': 'pbi-107',
  'pbi-108': 'home',
  'pbi-108-manage': 'pbi-108',
  'pbi-108-previous': 'pbi-108',
  'pbi-108-allocate': 'pbi-108-previous',
  'pbi-108-confirm': 'pbi-108',
  'pbi-108-received': 'pbi-108',
  'pbi-108-success': 'pbi-108',
  'real-celengan': 'home',
  'real-promos': 'home',
  'real-missions': 'rewards',
  'real-vouchers': 'rewards',
  'real-voucher-detail': 'real-vouchers',
  'qris': 'home',
};

function goBack() {
  const current = state.nav.route;
  if (PARENT_ROUTE[current]) {
    const target = PARENT_ROUTE[current];
    state.nav.route = target;
    if (TOP_LEVEL_TABS.has(target)) {
      state.nav.activeTab = target;
      state.nav.history = [];
    }
    render(true);
    return;
  }

  if (state.nav.history.length > 0) {
    const prev = state.nav.history.pop();
    state.nav.route = prev;
    if (TOP_LEVEL_TABS.has(prev)) {
      state.nav.activeTab = prev;
    }
  } else {
    state.nav.route = state.auth.isLoggedIn ? 'home' : 'welcome';
    state.nav.activeTab = 'home';
  }
  render(true);
}

let pushTimer = null;
function showPaydayPushNotification() {
  if (!iosPushBannerEl) return;
  iosPushBannerEl.classList.remove('hidden');
  clearTimeout(pushTimer);
  pushTimer = setTimeout(() => {
    iosPushBannerEl.classList.add('hidden');
  }, 9000);
}

function runPaydaySplit(amountToSplit) {
  const p = state.paydayAutoSplit;
  const items = p.allocations.map((a) => {
    const added = Math.round((amountToSplit * a.percent) / 100);
    let newBal = 0;
    if (a.id === 'main') {
      state.auth.totalBalance += added;
      newBal = state.auth.totalBalance;
    } else if (a.id === 'celengan') {
      state.realSuperbank.celenganBalance += added;
      newBal = state.realSuperbank.celenganBalance;
    } else {
      p.emergencyBalance += added;
      newBal = p.emergencyBalance;
    }
    return { name: a.name, icon: a.icon, added, newBalance: newBal };
  });

  p.lastSplit = {
    amount: amountToSplit,
    date: '26 Nov 2026',
    reference: 'PAS-261126-0042',
    items,
  };
}

function openNotificationsSheet() {
  bottomSheetEl.innerHTML = `
    <div class="sheet-handle"></div>
    <div class="row-between" style="margin-bottom:10px;">
      <div style="display:flex;align-items:center;gap:9px;">
        <img src="${LOGO_SRC}" alt="Superbank" class="notif-logo" />
        <h2 class="card-title" style="font-size:17px;">Superbank Notifications</h2>
      </div>
      <button type="button" class="card-action-link" data-action="close-sheet">Close</button>
    </div>
    <button type="button" class="notif-item" style="width:100%;text-align:left;background:#f2fce1;border-radius:14px;padding:10px;margin-bottom:6px;" data-action="open-payday-confirm">
      <img src="${LOGO_SRC}" alt="" class="notif-logo" />
      <div style="flex:1;">
        <div class="row-between">
          <strong style="font-size:13.5px;color:#05463f;">Is this your Payday? (Rp5,000,000)</strong>
          <span style="font-size:11px;color:#0b6b5e;font-weight:700;">now</span>
        </div>
        <p style="font-size:12.5px;color:#4a463f;margin-top:2px;line-height:1.4;">We received Rp5,000,000 from PT Nusantara Digital. Tap to confirm before splitting.</p>
      </div>
    </button>
    ${state.notifications.map((n) => `
      <button type="button" class="notif-item" style="width:100%;text-align:left;" data-route="${n.route}">
        <img src="${LOGO_SRC}" alt="" class="notif-logo" />
        <div style="flex:1;">
          <div class="row-between">
            <strong style="font-size:13.5px;">${escapeHtml(n.title)}</strong>
            <span style="font-size:11px;color:#6b665f;">${n.time}</span>
          </div>
          <p style="font-size:12.5px;color:#4a463f;margin-top:2px;line-height:1.4;">${escapeHtml(n.body)}</p>
        </div>
      </button>
    `).join('')}
  `;
  sheetBackdropEl.classList.remove('hidden');
  bottomSheetEl.classList.remove('hidden');
}

function openOtpMethodSheet() {
  const m = state.auth.otpMethod;
  bottomSheetEl.innerHTML = `
    <div class="sheet-handle"></div>
    <div class="row-between" style="margin-bottom:12px;">
      <h2 class="card-title" style="font-size:17px;">Choose OTP verification method</h2>
      <button type="button" class="card-action-link" data-action="close-sheet">Close</button>
    </div>
    <div class="stack-sm">
      <button type="button" class="radio-card ${m === 'WhatsApp' ? 'selected' : ''}" data-select-otp-method="WhatsApp">
        <div class="radio-card-body">
          <div style="display:flex;align-items:center;gap:8px;">
            <span class="radio-card-title">WhatsApp</span>
            <span class="pill-badge-completed" style="font-size:10.5px;padding:2px 8px;">Recommended</span>
          </div>
          <div class="radio-card-desc">Fastest delivery to your registered WhatsApp number</div>
        </div>
        <span class="radio-circle"></span>
      </button>

      <button type="button" class="radio-card ${m === 'SMS' ? 'selected' : ''}" data-select-otp-method="SMS">
        <div class="radio-card-body">
          <div class="radio-card-title">SMS</div>
          <div class="radio-card-desc">Standard carrier SMS verification code</div>
        </div>
        <span class="radio-circle"></span>
      </button>
    </div>
    <p class="helper-center" style="margin-top:14px;">
      Never share your OTP with anyone. Official Super Care: <strong>1500 333</strong>.
    </p>
  `;
  sheetBackdropEl.classList.remove('hidden');
  bottomSheetEl.classList.remove('hidden');
}

function closeSheet() {
  sheetBackdropEl.classList.add('hidden');
  bottomSheetEl.classList.add('hidden');
}

function render(resetScroll = false) {
  const prevScroll = viewportEl.scrollTop;
  const route = state.nav.route;
  updateShellTheme(route);

  const renderer = ROUTES[route] || renderHomeScreen;
  viewportEl.innerHTML = renderer();

  const showNav = state.auth.isLoggedIn && TOP_LEVEL_TABS.has(route);
  bottomNavEl.classList.toggle('hidden', !showNav);
  viewportEl.classList.toggle('has-bottom-nav', showNav);

  if (showNav) {
    bottomNavEl.innerHTML = renderBottomNav(state.nav.activeTab);
  }

  viewportEl.scrollTop = resetScroll ? 0 : prevScroll;
}

/* ==========================================================================
   Event Delegation
   ========================================================================== */
document.addEventListener('click', (e) => {
  // Tap anywhere on splash screen to continue immediately
  const splash = e.target.closest('[data-action="enter-welcome"]');
  if (splash && state.nav.route === 'splash') {
    navigateTo('welcome', false);
    return;
  }

  const btn = e.target.closest('button');
  if (!btn) {
    if (e.target === sheetBackdropEl) closeSheet();
    return;
  }

  // Open auth form directly from Welcome screen (Sign Up Now / Log In)
  if (btn.dataset.openAuth) {
    state.auth.mode = btn.dataset.openAuth;
    state.auth.step = 'phone';
    state.auth.otpCode = '';
    state.auth.pinCode = '';
    navigateTo('auth', true);
    return;
  }

  // Auth step navigation
  if (btn.dataset.authStep) {
    state.auth.step = btn.dataset.authStep;
    if (state.auth.step === 'pin') state.auth.pinCode = '';
    render();
    return;
  }

  // OTP method selection from bottom sheet
  if (btn.dataset.selectOtpMethod) {
    state.auth.otpMethod = btn.dataset.selectOtpMethod;
    state.auth.otpCode = '482910';
    closeSheet();
    showToast(`OTP sent via ${state.auth.otpMethod}`);
    render();
    return;
  }

  // In-app 6-digit PIN keypad
  if (btn.dataset.pinKey) {
    const key = btn.dataset.pinKey;
    if (key === '⌫') {
      state.auth.pinCode = state.auth.pinCode.slice(0, -1);
      render();
      return;
    }
    if (state.auth.pinCode.length < 6) {
      state.auth.pinCode += key;
      render();
      if (state.auth.pinCode.length === 6) {
        setTimeout(() => {
          state.auth.isLoggedIn = true;
          state.auth.pinCode = '';
          navigateTo('home', false);
          showToast(`Welcome, ${state.auth.userName}!`);
        }, 160);
      }
    }
    return;
  }

  // Auth mode toggle
  if (btn.dataset.authMode) {
    state.auth.mode = btn.dataset.authMode;
    render();
    return;
  }

  // Quick-fill demo name
  if (btn.dataset.quickName) {
    state.auth.userName = btn.dataset.quickName;
    render();
    return;
  }

  // Bottom tabs (including QRIS full-screen scanner)
  if (btn.dataset.tab) {
    navigateTo(btn.dataset.tab, btn.dataset.tab === 'qris');
    return;
  }

  // Open specific voucher detail
  if (btn.dataset.openVoucher) {
    state.realSuperbank.selectedVoucherId = btn.dataset.openVoucher;
    navigateTo('real-voucher-detail', true);
    return;
  }

  // Voucher filter pills
  if (btn.dataset.voucherFilter) {
    state.realSuperbank.voucherFilter = btn.dataset.voucherFilter;
    render();
    return;
  }

  // Missions tab
  if (btn.dataset.missionsTab) {
    state.realSuperbank.missionsTab = btn.dataset.missionsTab;
    render();
    return;
  }

  // Rewards hero slide switch
  if (btn.dataset.rewardsSlide !== undefined) {
    state.realSuperbank.rewardsHeroIndex = Number(btn.dataset.rewardsSlide);
    render();
    return;
  }

  // Open specific Shared Saku group detail
  if (btn.dataset.openSakuGroup) {
    state.sharedSaku.selectedGroupId = btn.dataset.openSakuGroup;
    navigateTo('pbi-107-detail', true);
    return;
  }

  // Feature route navigation
  if (btn.dataset.route) {
    navigateTo(btn.dataset.route, true);
    return;
  }

  // Spare Change segmented tabs
  if (btn.dataset.scTab) {
    state.spareChange.activeTab = btn.dataset.scTab;
    render();
    return;
  }

  // Grab limit period
  if (btn.dataset.setLimitPeriod) {
    state.grabLimit.period = btn.dataset.setLimitPeriod;
    render();
    return;
  }

  // Grab lock mode
  if (btn.dataset.setLock) {
    state.grabLimit.lockMode = btn.dataset.setLock;
    render();
    return;
  }

  // Final summary save destination
  if (btn.dataset.setSaveDest) {
    state.finalSummary.destination = btn.dataset.setSaveDest;
    render();
    return;
  }

  // Spare change rounding option
  if (btn.dataset.setRounding) {
    state.spareChange.roundingMode = btn.dataset.setRounding;
    render();
    return;
  }

  // Preset value chips
  if (btn.dataset.setField && btn.dataset.value !== undefined) {
    setNestedValue(btn.dataset.setField, Number(btn.dataset.value));
    render();
    return;
  }

  // Remove Shared Saku invited member
  if (btn.dataset.removeMember !== undefined) {
    const idx = Number(btn.dataset.removeMember);
    state.sharedSaku.draft.members.splice(idx, 1);
    render();
    return;
  }

  // Select Previous Payday transaction
  if (btn.dataset.selectPayday) {
    state.paydayAutoSplit.selectedPreviousId = btn.dataset.selectPayday;
    render();
    return;
  }

  // Named Actions
  switch (btn.dataset.action) {
    case 'back':
      goBack();
      break;
    case 'close-sheet':
      closeSheet();
      break;
    case 'open-notifications':
      openNotificationsSheet();
      break;
    case 'open-otp-sheet':
      openOtpMethodSheet();
      break;
    case 'autofill-otp':
      state.auth.otpCode = '482910';
      showToast('Demo OTP 482910 filled');
      render();
      break;
    case 'toggle-consent':
      state.auth.consentChecked = !state.auth.consentChecked;
      render();
      break;
    case 'toggle-balance':
      state.auth.balanceVisible = !state.auth.balanceVisible;
      render();
      break;
    case 'toggle-celengan-balance':
      state.realSuperbank.celenganVisible = !state.realSuperbank.celenganVisible;
      render();
      break;
    case 'toggle-celengan-autofill':
      state.realSuperbank.celenganAutoFill = !state.realSuperbank.celenganAutoFill;
      render();
      break;
    case 'toggle-qris-flash':
      state.realSuperbank.qrisFlashOn = !state.realSuperbank.qrisFlashOn;
      render();
      break;
    case 'copy-account':
      if (navigator.clipboard) {
        navigator.clipboard.writeText(state.auth.accountNumber).catch(() => {});
      }
      showToast(`Account number ${state.auth.accountNumber} copied`);
      break;
    case 'toggle-spare-change':
      state.spareChange.active = !state.spareChange.active;
      render();
      break;
    case 'save-grab-limit':
      showToast(`Grab ${state.grabLimit.period} limit set to ${formatRp(state.grabLimit.limitAmount)}`);
      goBack();
      break;
    case 'confirm-budget-allocation': {
      const amt = Math.min(state.finalSummary.remainingBudget, state.finalSummary.amountToSave);
      state.finalSummary.allocatedToSavings = amt;
      if (state.finalSummary.destination === 'celengan') {
        state.realSuperbank.celenganBalance += amt;
      }
      navigateTo('pbi-102-success', true);
      break;
    }
    case 'quick-add-goal-savings': {
      const g = state.savingsGoals.goals[0];
      g.savedAmount = Math.min(g.targetAmount, g.savedAmount + 500000);
      showToast(`Added Rp500,000 to ${g.name}!`);
      render();
      break;
    }
    case 'save-spare-change':
      state.spareChange.activeTab = 'overview';
      showToast('Spare Change Auto-Save settings updated');
      render();
      break;
    case 'save-goal': {
      const d = state.savingsGoals.draft;
      state.savingsGoals.goals[0] = {
        ...state.savingsGoals.goals[0],
        name: d.name.trim() || 'Savings Goal',
        targetAmount: Math.max(100000, d.targetAmount),
        savedAmount: Math.min(d.targetAmount, d.initialTransfer),
        deadlineMonths: d.deadlineMonths,
      };
      showToast(`Goal "${state.savingsGoals.goals[0].name}" saved`);
      goBack();
      break;
    }
    case 'add-saku-member': {
      const inp = document.getElementById('invite-member-input');
      const name = inp ? inp.value.trim() : '';
      if (name) {
        state.sharedSaku.draft.members.push(name);
        render();
        showToast(`Invited ${name} to Shared Saku`);
      } else {
        showToast('Type a Superbank contact name to invite');
      }
      break;
    }
    case 'save-shared-saku': {
      const d = state.sharedSaku.draft;
      const newId = 'saku-' + Date.now();
      state.sharedSaku.groups.unshift({
        id: newId,
        name: d.name.trim() || 'New Shared Saku',
        emoji: '✈️',
        savedAmount: 0,
        targetAmount: Math.max(100000, d.targetAmount),
        dueDate: d.deadline || '28 Feb 2027',
        members: [{ name: 'You', saved: 0 }, ...d.members.map((m) => ({ name: m, saved: 0 }))],
        activity: [],
      });
      state.sharedSaku.selectedGroupId = newId;
      showToast(`Shared Saku "${d.name || 'New Shared Saku'}" created`);
      goBack();
      break;
    }
    case 'confirm-saku-contribution': {
      const ss = state.sharedSaku;
      const grp = ss.groups.find((g) => g.id === ss.selectedGroupId) || ss.groups[0];
      const amt = Math.max(0, ss.contributionAmount);
      if (amt <= 0) {
        showToast('Please enter a contribution amount');
        break;
      }
      grp.savedAmount += amt;
      const youMember = grp.members.find((m) => m.name === 'You');
      if (youMember) youMember.saved += amt;
      grp.activity = grp.activity || [];
      grp.activity.unshift({ title: 'You added funds', date: 'Just now', amount: amt });
      state.auth.totalBalance = Math.max(0, state.auth.totalBalance - amt);
      const remaining = Math.max(0, grp.targetAmount - grp.savedAmount);
      const pct = grp.targetAmount > 0 ? ((grp.savedAmount / grp.targetAmount) * 100).toFixed(2) : '0.00';
      ss.lastContribution = {
        groupName: grp.name,
        amount: amt,
        newTotal: grp.savedAmount,
        remaining,
        progressPct: pct,
      };
      navigateTo('pbi-107-success', true);
      break;
    }
    case 'save-payday-split':
      showToast('Payday Auto-Split allocation saved');
      goBack();
      break;
    case 'apply-previous-payday': {
      const tx = state.paydayAutoSplit.previousTransactions.find(
        (t) => t.id === state.paydayAutoSplit.selectedPreviousId
      );
      if (tx) {
        state.paydayAutoSplit.allocateAmount = Math.min(5000000, tx.amount);
      }
      navigateTo('pbi-108-allocate', true);
      break;
    }
    case 'confirm-payday-allocation': {
      const amt = Math.max(0, state.paydayAutoSplit.allocateAmount);
      if (amt <= 0) {
        showToast('Enter an amount to allocate');
        break;
      }
      runPaydaySplit(amt);
      navigateTo('pbi-108-success', true);
      break;
    }
    case 'trigger-payday-sim':
      showPaydayPushNotification();
      break;
    case 'open-payday-confirm':
      if (iosPushBannerEl) iosPushBannerEl.classList.add('hidden');
      closeSheet();
      navigateTo('pbi-108-confirm', true);
      break;
    case 'decline-payday-sim':
      showToast('Kept in Main Account — nothing allocated');
      navigateTo('pbi-108', false);
      break;
    case 'complete-sim-payday':
      runPaydaySplit(state.paydayAutoSplit.simPayday.amount);
      navigateTo('pbi-108-success', true);
      break;
    case 'logout':
      state.auth.isLoggedIn = false;
      navigateTo('welcome', false);
      showToast('You have securely logged out');
      break;
    case 'toast':
      if (btn.dataset.message) showToast(btn.dataset.message);
      break;
    default:
      break;
  }
});

// Login / Sign Up Step 1 form submission
document.addEventListener('submit', (e) => {
  if (e.target && e.target.id === 'auth-step1-form') {
    e.preventDefault();
    const enteredName = String(state.auth.userName || '').trim();
    if (!enteredName) {
      showToast('Please enter your full name');
      return;
    }
    state.auth.step = state.auth.mode === 'signup' ? 'otp' : 'pin';
    state.auth.otpCode = '';
    state.auth.pinCode = '';
    render();
  }
});

// Live custom numeric, phone & text inputs
document.addEventListener('input', (e) => {
  const el = e.target;

  if (el.dataset.authPhone) {
    state.auth.phoneNumber = el.value.replace(/[^\d]/g, '').slice(0, 13);
    el.value = state.auth.phoneNumber;
    return;
  }

  if (el.dataset.numericField) {
    const val = parseNumericInput(el.value);
    setNestedValue(el.dataset.numericField, val);
    el.value = formatNumberInput(val);
    return;
  }

  if (el.dataset.textField) {
    setNestedValue(el.dataset.textField, el.value);
    return;
  }

  if (el.dataset.paydayPct !== undefined) {
    const idx = Number(el.dataset.paydayPct);
    const val = Math.max(0, Math.min(100, parseInt(el.value || '0', 10) || 0));
    state.paydayAutoSplit.allocations[idx].percent = val;
    render();
    return;
  }

  if (el.dataset.paydaySlider !== undefined) {
    const idx = Number(el.dataset.paydaySlider);
    state.paydayAutoSplit.allocations[idx].percent = Number(el.value);
    render();
  }
});

// Initial render starts on the real Superbank Splash Screen, auto-advancing to Welcome
render();
setTimeout(() => {
  if (state.nav.route === 'splash') {
    navigateTo('welcome', false);
  }
}, 1400);


})();
