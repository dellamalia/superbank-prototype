import { state, parseNumericInput, formatNumberInput, formatRp, escapeHtml } from './state.js';
import { LOGO_SRC } from './icons.js';
import { renderSplashScreen, renderWelcomeScreen, renderAuthScreen } from './screens/auth.js';
import {
  renderHomeScreen,
  renderAssetsTab,
  renderQrisTab,
  renderRewardsTab,
  renderProfileTab,
  renderBottomNav,
} from './screens/home.js';
import {
  renderRealCelengan,
  renderRealPromos,
  renderRealMissions,
  renderRealVouchers,
  renderRealVoucherDetail,
} from './screens/real-superbank.js';
import {
  renderGrabHub,
  renderPbi104Overview,
  renderPbi104Edit,
  renderPbi102Overview,
  renderPbi102Allocate,
  renderPbi103,
  renderPbi105Overview,
  renderPbi105Create,
  renderPbi106Overview,
  renderPbi106Weekly,
  renderPbi107Overview,
  renderPbi107Create,
  renderPbi108Overview,
  renderPbi108Manage,
  renderPbi108Previous,
} from './screens/pbi-routes.js';

const phoneShellEl = document.getElementById('phone-shell');
const viewportEl = document.getElementById('screen-viewport');
const bottomNavEl = document.getElementById('bottom-nav');
const sheetBackdropEl = document.getElementById('sheet-backdrop');
const bottomSheetEl = document.getElementById('bottom-sheet');
const toastEl = document.getElementById('toast');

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
  'pbi-104-edit': renderPbi104Edit,
  'pbi-102': renderPbi102Overview,
  'pbi-102-allocate': renderPbi102Allocate,
  'pbi-103': renderPbi103,
  'pbi-105': renderPbi105Overview,
  'pbi-105-create': renderPbi105Create,
  'pbi-106': renderPbi106Overview,
  'pbi-106-weekly': renderPbi106Weekly,
  'pbi-107': renderPbi107Overview,
  'pbi-107-create': renderPbi107Create,
  'pbi-108': renderPbi108Overview,
  'pbi-108-manage': renderPbi108Manage,
  'pbi-108-previous': renderPbi108Previous,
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

function goBack() {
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
      const dest = state.finalSummary.destination === 'celengan' ? 'Celengan' : 'Main Savings Account';
      showToast(`Allocated ${formatRp(amt)} to ${dest}`);
      goBack();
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
      state.sharedSaku.groups.unshift({
        id: 'saku-' + Date.now(),
        name: d.name.trim() || 'New Shared Saku',
        emoji: '✈️',
        savedAmount: 0,
        targetAmount: Math.max(100000, d.targetAmount),
        dueDate: d.deadline || '28 Feb 2027',
        members: ['You', ...d.members],
      });
      showToast(`Shared Saku "${d.name || 'New Shared Saku'}" created`);
      goBack();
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
        state.paydayAutoSplit.expectedPayday = tx.amount;
        showToast(`Selected ${tx.sender} (${formatRp(tx.amount)}) for split`);
      }
      goBack();
      break;
    }
    case 'logout':
      state.auth.isLoggedIn = false;
      navigateTo('welcome', false);
      showToast('Signed out — switch user or log back in');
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
