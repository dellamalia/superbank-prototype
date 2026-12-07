import { state, escapeHtml } from '../state.js';
import { LOGO_SRC } from '../icons.js';

/**
 * 1. Real Superbank Splash Screen (Matched to real superbank/IMG_0356.PNG)
 */
export function renderSplashScreen() {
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
export function renderWelcomeScreen() {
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
export function renderAuthScreen() {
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

        <div class="auth-quick-chips">
          <button type="button" class="quick-chip ${a.userName === 'Katie Nicole Fraser' ? 'active' : ''}" data-quick-name="Katie Nicole Fraser">
            Katie Nicole Fraser
          </button>
          <button type="button" class="quick-chip ${a.userName === 'Della Amalia' ? 'active' : ''}" data-quick-name="Della Amalia">
            Della Amalia
          </button>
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
