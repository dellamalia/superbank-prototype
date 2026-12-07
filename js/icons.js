/**
 * 3D Sprite Icon & Asset Helper
 * Uses the exact Superbank Figma sprite sheets in assets/1.png..4.png
 * and the brand logo asset in assets/superbank logo.png
 */

export const LOGO_SRC = 'assets/superbank logo.png';
export const PROMO_BANNER_SRC = 'assets/figma/promo-banner.png';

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
  'reminder-bell': {
    src: 'assets/2.png',
    boxW: 46, boxH: 46,
    imgW: '345%', imgH: '435%', left: '-122%', top: '-295%',
  },
  'success-check': {
    src: 'assets/2.png',
    boxW: 54, boxH: 54,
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

export function renderSprite(name, scale = 1) {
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
