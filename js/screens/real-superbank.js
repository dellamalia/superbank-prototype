import { state, formatRp } from '../state.js';

const VOUCHER_ICONS = {
  'v-pulsa': 'assets/real/icon-voucher-topup.png',
  'v-pln': 'assets/real/icon-voucher-topup.png',
  'v-molly': 'assets/real/icon-molly-tea.png',
  'v-sociolla': 'assets/real/icon-sociolla.png',
};

/**
 * Real Superbank Celengan Detail Screen (Matched to IMG_0353 — real mascot hero!)
 */
export function renderRealCelengan() {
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
export function renderRealPromos() {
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
export function renderRealMissions() {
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
export function renderRealVouchers() {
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
export function renderRealVoucherDetail() {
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
