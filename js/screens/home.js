import { state, formatRp, escapeHtml } from '../state.js';
import { renderSprite, LOGO_SRC } from '../icons.js';

export function renderHomeScreen() {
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
export function renderAssetsTab() {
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
export function renderQrisTab() {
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
export function renderRewardsTab() {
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

export function renderProfileTab() {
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
          Log Out / Switch User
        </button>
      </div>
    </div>
  `;
}

export function renderBottomNav(activeTab) {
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
