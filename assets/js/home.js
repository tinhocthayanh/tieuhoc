(function () {
  'use strict';

  const CORRECT_PASSWORD_BASE64 = 'MDEyMw==';
  const HISTORY_STORAGE_KEY = 'ic3_submission_history_v1';

  const lockOverlay = document.getElementById('lock-overlay');
  const mainContent = document.getElementById('main-content-wrapper');
  const passwordInput = document.getElementById('password-input');
  const togglePwdBtn = document.getElementById('toggle-pwd-btn');
  const eyeShow = document.getElementById('eye-icon-show');
  const eyeHide = document.getElementById('eye-icon-hide');
  const unlockBtn = document.getElementById('unlock-btn');
  const errorMsg = document.getElementById('error-msg');

  function getTodayKey() {
    const d = new Date();
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const dd = String(d.getDate()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}`;
  }

  function renderTodayActivityPill() {
    const pill = document.getElementById('todayActivityPill');
    const txt = document.getElementById('todayActivityText');
    if (!pill || !txt) return;
    try {
      const raw = localStorage.getItem(HISTORY_STORAGE_KEY);
      if (!raw) return;
      const list = JSON.parse(raw);
      if (!Array.isArray(list)) return;
      const todayKey = getTodayKey();
      const count = list.filter(item => item && item.dateKey === todayKey).length;
      if (count > 0) {
        txt.textContent = `Hôm nay: ${count} lượt nộp`;
        pill.classList.remove('hidden');
      }
    } catch (e) {}
  }

  function showMainContentImmediate() {
    lockOverlay.style.display = 'none';
    lockOverlay.style.visibility = 'hidden';
    mainContent.style.display = 'block';
    renderTodayActivityPill();
  }

  function checkPassword() {
    const userPassword = passwordInput.value;
    const encodedInput = btoa(encodeURIComponent(userPassword));

    if (encodedInput === CORRECT_PASSWORD_BASE64) {
      try { sessionStorage.setItem('ic3_unlocked', '1'); } catch (e) {}
      errorMsg.style.display = 'none';
      lockOverlay.style.transform = 'translateY(-100%)';
      lockOverlay.style.opacity = '0';
      setTimeout(() => {
        lockOverlay.style.visibility = 'hidden';
        lockOverlay.style.display = 'none';
        mainContent.style.display = 'block';
        renderTodayActivityPill();
        const firstCard = document.getElementById('card-lv1');
        if (firstCard) firstCard.focus({ preventScroll: true });
      }, 360);
    } else {
      errorMsg.style.display = 'flex';
      passwordInput.style.borderColor = '#dc2626';
      passwordInput.value = '';
      passwordInput.focus();
    }
  }

  if (togglePwdBtn) {
    togglePwdBtn.addEventListener('click', function () {
      const isPassword = passwordInput.type === 'password';
      passwordInput.type = isPassword ? 'text' : 'password';
      togglePwdBtn.setAttribute('aria-pressed', String(isPassword));
      togglePwdBtn.setAttribute('aria-label', isPassword ? 'Ẩn mật khẩu' : 'Hiện mật khẩu');
      if (eyeShow) eyeShow.classList.toggle('hidden', isPassword);
      if (eyeHide) eyeHide.classList.toggle('hidden', !isPassword);
      passwordInput.focus();
    });
  }

  unlockBtn.addEventListener('click', checkPassword);

  passwordInput.addEventListener('keyup', function (event) {
    if (event.key === 'Enter') {
      checkPassword();
    }
  });

  window.addEventListener('load', function () {
    try {
      if (sessionStorage.getItem('ic3_unlocked') === '1') {
        showMainContentImmediate();
        return;
      }
    } catch (e) {}
    passwordInput.focus();
  });
})();
