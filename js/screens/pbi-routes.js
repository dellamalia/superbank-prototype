import { state, formatRp, formatNumberInput, escapeHtml } from '../state.js';
import { renderSprite } from '../icons.js';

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
export function renderGrabHub() {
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
export function renderPbi104Overview() {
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
          <div class="stat-card">
            <div class="stat-label">Total spending</div>
            <div class="stat-value">${formatRp(g.spentAmount)}</div>
          </div>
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
            <button type="button" class="card-action-link" data-route="pbi-104-edit">Settings</button>
          </div>
          <div style="display:flex;align-items:center;gap:14px;">
            ${renderSprite(g.lockMode === 'hard' ? 'spending-lock' : 'reminder-bell', 1)}
            <div>
              <div class="card-title" style="font-size:15px;">${g.lockMode === 'hard' ? 'Hard Mode' : 'Soft Mode'}</div>
              <div class="menu-card-desc">
                ${g.lockMode === 'hard'
                  ? `Grab payments are blocked once you reach ${formatRp(g.limitAmount)}.`
                  : `We warn you at 80% and 100%, but you can still pay with Superbank.`}
              </div>
            </div>
          </div>
        </div>

        <div class="surface-card">
          <div class="card-row-header">
            <span class="card-title">By category</span>
            <span class="kv-label" style="font-size:12.5px;">PBI-101</span>
          </div>
          ${g.categories.map((cat) => `
            <div class="tx-row">
              ${renderSprite(cat.icon, 0.9)}
              <div class="tx-info"><div class="tx-title">${cat.name}</div></div>
              <div class="tx-amount">${formatRp(cat.amount)}</div>
            </div>
          `).join('')}
        </div>

        <button type="button" class="primary-cta" data-route="pbi-104-edit">
          Set Spending Limit
        </button>
      </div>
    </div>
  `;
}

export function renderPbi104Edit() {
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
            <span aria-hidden="true">✎</span>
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
export function renderPbi102Overview() {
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

export function renderPbi102Allocate() {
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
            <span aria-hidden="true">✎</span>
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

        <button type="button" class="primary-cta" data-action="confirm-budget-allocation">
          Continue
        </button>
      </div>
    </div>
  `;
}

/* ==========================================================================
   PBI-103 — Spare Change Auto-Save (Overview / Settings / History)
   ========================================================================== */
export function renderPbi103() {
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
                <span>✎</span>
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
export function renderPbi105Overview() {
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
          <button type="button" class="card-action-link" data-route="pbi-105-create">Details</button>
        </div>

        <div class="hero-card">
          <div class="hero-eyebrow">${g.emoji} ${escapeHtml(g.name)}</div>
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
            <button type="button" class="card-action-link" data-route="pbi-105-create">View plan</button>
          </div>
          <div style="display:flex;align-items:center;gap:14px;">
            ${renderSprite('monthly-plan', 1)}
            <div>
              <div class="card-title" style="font-size:15.5px;">Save ${formatRp(monthlyPlan)} / month</div>
              <div class="menu-card-desc">to reach your goal by ${g.deadlineLabel}</div>
            </div>
          </div>
        </div>

        <button type="button" class="primary-cta" data-route="pbi-105-create">
          Create Goal
        </button>
      </div>
    </div>
  `;
}

export function renderPbi105Create() {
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
            <span>✎</span>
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

/* ==========================================================================
   PBI-106 — Spending Insights Overview & Weekly Insights Comparison
   ========================================================================== */
export function renderPbi106Overview() {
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

export function renderPbi106Weekly() {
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

        <div class="surface-card">
          <div class="card-row-header">
            <span class="card-title">Category breakdown</span>
          </div>
          ${s.breakdown.map((b) => `
            <div class="tx-row">
              ${renderSprite(b.icon, 0.88)}
              <div class="tx-info">
                <div class="tx-title">${b.name}</div>
                <div class="tx-sub">${b.share}% of weekly Grab spend</div>
              </div>
              <div class="tx-amount">${formatRp(b.amount)}</div>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `;
}

/* ==========================================================================
   PBI-107 — Shared Saku Overview & Create Shared Saku
   ========================================================================== */
export function renderPbi107Overview() {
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
            <div class="surface-card stack-sm">
              <div style="display:flex;align-items:center;gap:12px;">
                <span class="icon-tile mint">${grp.emoji}</span>
                <div style="flex:1;min-width:0;">
                  <div class="card-title">${escapeHtml(grp.name)}</div>
                  <div class="menu-card-desc">${grp.members.length} members · Due ${grp.dueDate}</div>
                </div>
                <strong style="font-size:15.5px;">${pct}%</strong>
              </div>
              <div class="progress-track light">
                <div class="progress-fill" style="width:${Math.min(100, Number(pct))}%;"></div>
              </div>
              <div class="row-between">
                <span class="kv-label" style="font-size:13.5px;">Saved</span>
                <span class="kv-value" style="font-size:14.5px;">${formatRp(grp.savedAmount)} / ${formatRp(grp.targetAmount)}</span>
              </div>
            </div>
          `;
        }).join('')}

        <button type="button" class="primary-cta" data-route="pbi-107-create">
          Create Shared Saku
        </button>
      </div>
    </div>
  `;
}

export function renderPbi107Create() {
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
            <span>✎</span>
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

/* ==========================================================================
   PBI-108 — Payday Auto-Split Overview, Manage Allocation & Previous Payday
   ========================================================================== */
export function renderPbi108Overview() {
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

        <button type="button" class="primary-cta" data-route="pbi-108-manage">
          Manage Allocation
        </button>
      </div>
    </div>
  `;
}

export function renderPbi108Manage() {
  const p = state.paydayAutoSplit;
  const totalPct = p.allocations.reduce((s, a) => s + a.percent, 0);

  return `
    <div class="screen-content">
      ${subHeader('Manage Allocation')}
      <div class="page-body">
        <div class="numeric-input-box">
          <div class="numeric-input-top">
            <span>Expected monthly Payday</span>
            <span>✎</span>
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

        <div class="surface-card stack-md">
          <div class="row-between">
            <span class="card-title">Split percentages</span>
            <span class="status-pill ${totalPct === 100 ? '' : 'inactive'}">Total ${totalPct}%</span>
          </div>
          ${p.allocations.map((a, idx) => {
            const amt = Math.round((p.expectedPayday * a.percent) / 100);
            return `
              <div class="stack-xs">
                <div class="row-between">
                  <span style="font-weight:700;font-size:14.5px;">${a.name}</span>
                  <span style="font-weight:800;color:${a.color};">${a.percent}% · ${formatRp(amt)}</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  step="5"
                  value="${a.percent}"
                  data-payday-slider="${idx}"
                  style="width:100%;accent-color:#05463f;"
                />
              </div>
            `;
          }).join('')}
        </div>

        <button type="button" class="primary-cta" data-action="save-payday-split">
          Save Allocation
        </button>
      </div>
    </div>
  `;
}

export function renderPbi108Previous() {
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
