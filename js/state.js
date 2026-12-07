/**
 * Centralized reactive state store for the Superbank Mobile Prototype
 * Combines Real Superbank App State + Agile Project Upgrades (PBI-101 – PBI-108)
 */

export const state = {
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
    groups: [
      {
        id: 'saku-family',
        name: 'Family Emergency Fund',
        emoji: '🏠',
        savedAmount: 1400000,
        targetAmount: 5000000,
        dueDate: '31 Dec 2027',
        members: ['You', 'Della Amalia', 'Kalina Putri'],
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

export function formatRp(value) {
  const num = Math.max(0, Math.round(Number(value) || 0));
  return 'Rp' + num.toLocaleString('en-US');
}

export function formatNumberInput(value) {
  const num = Math.max(0, Math.round(Number(value) || 0));
  return num.toLocaleString('en-US');
}

export function parseNumericInput(str) {
  const digits = String(str || '').replace(/[^\d]/g, '');
  return digits ? parseInt(digits, 10) : 0;
}

export function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
