(function () {
  'use strict';

  /* =========================================================
     CẤU HÌNH MẶC ĐỊNH & THAM SỐ URL
     ========================================================= */
  const DEFAULT_STUDENTS = [
    { name: 'Nguyễn Văn An', class: '10A1', school: 'Trường mẫu' },
    { name: 'Trần Thị Bình', class: '10A1', school: 'Trường mẫu' },
    { name: 'Lê Văn Cường', class: '10A2', school: 'Trường mẫu' },
    { name: 'Phạm Thị Dung', class: '10A2', school: 'Trường mẫu' },
    { name: 'Hoàng Văn Đức', class: '10A3', school: 'Trường mẫu' },
    { name: 'Ngô Thị Hoa', class: '10A3', school: 'Trường mẫu' }
  ];

  const IMAGES = {
    email: 'assets/img/email.png',
    browser: 'assets/img/browser.png'
  };

  const WEBHOOK_URL =
    'https://script.google.com/macros/s/AKfycbxMV0t_gvxlfcFPct-mDywCPTwrJIcEcBYPAQ9D1_VWEpQOFFg1HryClHUgZmmhTeOO/exec';

  const SESSION_TTL_MS = 2 * 60 * 60 * 1000; // Lưu phiên tối đa 2 giờ
  const HISTORY_STORAGE_KEY = 'ic3_submission_history_v1';
  const HISTORY_RETENTION_DAYS = 14;
  const ADMIN_STUDENTS_KEY = 'ic3_admin_students_v1';
  const ADMIN_LESSON_PREFIX = 'ic3_admin_lesson_override_';
  const ACTIVE_SESSIONS_INDEX_KEY = 'ic3_active_sessions_v1';

  const params = new URLSearchParams(window.location.search);
  const lessonId = (params.get('lesson') || '').trim();
  const mode = params.get('mode') === 'testing' ? 'testing' : 'training';
  const isTestingMode = mode === 'testing';
  const SESSION_KEY = `ic3_session_${lessonId}_${mode}`;

  let TOTAL_TIME = 50 * 60;
  let lessonTitleText = '';
  let originalQuestions = [];
  let quizData = [];
  let SERVER_CONFIG = {
    url: WEBHOOK_URL,
    fileName: '',
    schoolName: ''
  };

  function icon(name, opts) {
    if (window.IC3_ICONS && typeof window.IC3_ICONS.svg === 'function') {
      return window.IC3_ICONS.svg(name, opts);
    }
    return '';
  }

  /* =========================================================
     STATE
     ========================================================= */
  let state = createInitialState();
  let pendingSavedSession = null;
  let timerSaveCounter = 0;
  let saveFlashTimeout = null;

  function createInitialState(keepStudent) {
    return {
      current: 0,
      answers: {},
      timeLeft: TOTAL_TIME,
      timerHandle: null,
      finished: false,
      clickPos: {},
      shuffleOrders: {},
      studentName: keepStudent ? keepStudent.studentName : '',
      studentClass: keepStudent ? keepStudent.studentClass : '',
      studentSchool: keepStudent ? keepStudent.studentSchool : '',
      isLoggedIn: !!keepStudent,
      hasSubmitted: false,
      feedbackShown: false,
      lockedQuestions: {}
    };
  }

  /* =========================================================
     LƯU & KHÔI PHỤC PHIÊN LÀM BÀI NGẮN HẠN (localStorage)
     ========================================================= */
  function flashSaveIndicator() {
    const el = document.getElementById('saveIndicator');
    if (!el) return;
    el.classList.add('saved-pulse');
    clearTimeout(saveFlashTimeout);
    saveFlashTimeout = setTimeout(() => el.classList.remove('saved-pulse'), 900);
  }

  function updateActiveSessionIndex(payload, removeOnly) {
    try {
      const raw = localStorage.getItem(ACTIVE_SESSIONS_INDEX_KEY);
      const map = raw ? JSON.parse(raw) : {};
      if (!map || typeof map !== 'object') return;
      const now = Date.now();
      Object.keys(map).forEach(k => {
        if (!map[k] || !map[k].expiresAt || map[k].expiresAt < now) delete map[k];
      });
      const stuName = (payload && payload.studentName) || state.studentName || '';
      const stuClass = (payload && payload.studentClass) || state.studentClass || '';
      const stuSchool = (payload && payload.studentSchool) || state.studentSchool || '';
      if (stuName && lessonId) {
        const entryKey = `${stuSchool}|${stuClass}|${stuName}|${lessonId}|${mode}`;
        if (removeOnly) {
          delete map[entryKey];
        } else {
          map[entryKey] = {
            studentName: stuName,
            studentClass: stuClass,
            studentSchool: stuSchool,
            lessonId,
            fileName: SERVER_CONFIG.fileName || `${lessonId}_${mode}`,
            lessonTitle: lessonTitleText || lessonId,
            mode,
            answeredCount: countAnsweredInSnapshot(payload),
            totalQuestions: quizData.length || originalQuestions.length,
            timeLeft: payload.timeLeft,
            savedAt: payload.savedAt,
            expiresAt: payload.expiresAt,
            dateKey: getTodayKey(new Date(payload.savedAt))
          };
        }
      }
      localStorage.setItem(ACTIVE_SESSIONS_INDEX_KEY, JSON.stringify(map));
    } catch (e) {}
  }

  function saveSession() {
    if (!lessonId || !state.isLoggedIn || state.finished || quizData.length === 0) return;
    try {
      const now = Date.now();
      const payload = {
        version: 1,
        lessonId,
        mode,
        savedAt: now,
        expiresAt: now + SESSION_TTL_MS,
        studentName: state.studentName,
        studentClass: state.studentClass,
        studentSchool: state.studentSchool,
        current: state.current,
        answers: state.answers,
        clickPos: state.clickPos,
        lockedQuestions: state.lockedQuestions,
        shuffleOrders: state.shuffleOrders,
        questionOrderIds: quizData.map(q => q.id),
        timeLeft: state.timeLeft
      };
      localStorage.setItem(SESSION_KEY, JSON.stringify(payload));
      updateActiveSessionIndex(payload, false);
      flashSaveIndicator();
    } catch (e) {}
  }

  function clearSavedSession() {
    try {
      const raw = localStorage.getItem(SESSION_KEY);
      if (raw) {
        try {
          const prev = JSON.parse(raw);
          updateActiveSessionIndex(prev, true);
        } catch (e2) {}
      } else {
        updateActiveSessionIndex(null, true);
      }
      localStorage.removeItem(SESSION_KEY);
    } catch (e) {}
    pendingSavedSession = null;
    const banner = document.getElementById('resumeBanner');
    if (banner) banner.classList.add('hidden');
  }

  function loadSavedSession() {
    if (!lessonId) return null;
    try {
      const raw = localStorage.getItem(SESSION_KEY);
      if (!raw) return null;
      const saved = JSON.parse(raw);
      if (!saved || saved.lessonId !== lessonId || saved.mode !== mode) return null;
      if (!saved.studentName || !saved.expiresAt || Date.now() > saved.expiresAt) {
        localStorage.removeItem(SESSION_KEY);
        return null;
      }
      if (typeof saved.timeLeft !== 'number' || saved.timeLeft <= 0) {
        localStorage.removeItem(SESSION_KEY);
        return null;
      }
      return saved;
    } catch (e) {
      return null;
    }
  }

  function countAnsweredInSnapshot(saved) {
    if (!saved || !saved.answers) return 0;
    const prevAnswers = state.answers;
    state.answers = saved.answers;
    let count = 0;
    originalQuestions.forEach(q => {
      if (isAnswered(q)) count++;
    });
    state.answers = prevAnswers;
    return count;
  }

  function showResumeBanner(saved) {
    const banner = document.getElementById('resumeBanner');
    const meta = document.getElementById('resumeMeta');
    if (!banner || !meta) return;

    const answered = countAnsweredInSnapshot(saved);
    const total = originalQuestions.length;
    meta.innerHTML =
      `<strong>${escapeHTML(saved.studentName)}</strong> (${escapeHTML(saved.studentClass)}) • ` +
      `Đã làm <strong>${answered}/${total}</strong> câu • Còn <strong>${fmtTime(saved.timeLeft)}</strong>`;
    banner.classList.remove('hidden');
  }

  function restoreSession(saved) {
    if (!saved) return;

    // Khôi phục đúng thứ tự câu hỏi đã lưu (quan trọng với chế độ Testing)
    if (Array.isArray(saved.questionOrderIds) && saved.questionOrderIds.length === originalQuestions.length) {
      const mapById = new Map(originalQuestions.map(q => [q.id, q]));
      const ordered = saved.questionOrderIds.map(id => mapById.get(id)).filter(Boolean);
      quizData = ordered.length === originalQuestions.length ? ordered : originalQuestions.slice();
    } else {
      quizData = originalQuestions.slice();
    }

    state = createInitialState({
      studentName: saved.studentName,
      studentClass: saved.studentClass,
      studentSchool: saved.studentSchool || ''
    });
    state.current = Math.max(0, Math.min(quizData.length - 1, saved.current || 0));
    state.answers = saved.answers && typeof saved.answers === 'object' ? saved.answers : {};
    state.clickPos = saved.clickPos && typeof saved.clickPos === 'object' ? saved.clickPos : {};
    state.lockedQuestions = saved.lockedQuestions && typeof saved.lockedQuestions === 'object' ? saved.lockedQuestions : {};
    state.shuffleOrders = saved.shuffleOrders && typeof saved.shuffleOrders === 'object' ? saved.shuffleOrders : {};
    state.timeLeft = Math.max(1, Math.min(TOTAL_TIME, saved.timeLeft));
    state.feedbackShown = !isTestingMode && isQuestionLocked(currentQuestion());

    // Đảm bảo có shuffleOrders cho tất cả câu hỏi
    if (Object.keys(state.shuffleOrders).length === 0) {
      initShuffleOrders();
    }

    pendingSavedSession = null;
    document.getElementById('resumeBanner').classList.add('hidden');
    document.getElementById('loginModal').classList.add('hidden');
    document.getElementById('quiz-screen').classList.remove('hidden');
    renderStudentHeaderBadge();
    updateAllHistoryUI();
    initViewportZoom();
    render();
    startTimer();
    saveSession();
  }

  /* =========================================================
     LỊCH SỬ & SỐ LẦN NỘP BÀI TRONG NGÀY
     ========================================================= */
  function getTodayKey(dateObj) {
    const d = dateObj || new Date();
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const dd = String(d.getDate()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}`;
  }

  function loadAllHistory() {
    try {
      const raw = localStorage.getItem(HISTORY_STORAGE_KEY);
      if (!raw) return [];
      const arr = JSON.parse(raw);
      return Array.isArray(arr) ? arr : [];
    } catch (e) {
      return [];
    }
  }

  function saveAllHistory(records) {
    try {
      const cutoff = Date.now() - HISTORY_RETENTION_DAYS * 24 * 60 * 60 * 1000;
      const pruned = records.filter(r => !r.timestampMs || r.timestampMs >= cutoff);
      localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(pruned));
    } catch (e) {}
  }

  function recordSubmissionHistory(entry) {
    const all = loadAllHistory();
    all.unshift(entry);
    saveAllHistory(all);
    updateAllHistoryUI();
  }

  function getStudentTodayHistory(name, cls, school) {
    if (!name || !cls) return [];
    const todayKey = getTodayKey();
    return loadAllHistory().filter(r =>
      r.dateKey === todayKey &&
      r.studentName === name &&
      r.studentClass === cls &&
      (!school || !r.studentSchool || r.studentSchool === school)
    );
  }

  function getActiveStudentForHistory() {
    if (state.isLoggedIn && state.studentName) {
      return {
        name: state.studentName,
        cls: state.studentClass,
        school: state.studentSchool
      };
    }
    const nameEl = document.getElementById('studentSelect');
    const clsEl = document.getElementById('classSelect');
    const schEl = document.getElementById('schoolSelect');
    return {
      name: nameEl ? nameEl.value : '',
      cls: clsEl ? clsEl.value : '',
      school: schEl ? schEl.value : ''
    };
  }

  function updateLoginHistoryBar() {
    const bar = document.getElementById('loginHistoryBar');
    const txt = document.getElementById('loginHistoryText');
    if (!bar || !txt) return;

    const studentSelect = document.getElementById('studentSelect');
    const classSelect = document.getElementById('classSelect');
    const schoolSelect = document.getElementById('schoolSelect');
    const name = studentSelect ? studentSelect.value : '';
    const cls = classSelect ? classSelect.value : '';
    const school = schoolSelect ? schoolSelect.value : '';

    if (!name || !cls) {
      bar.classList.add('hidden');
      return;
    }

    const todayList = getStudentTodayHistory(name, cls, school);
    txt.innerHTML = `Hôm nay đã nộp: <strong>${todayList.length} lần</strong>`;
    bar.classList.remove('hidden');
  }

  function updateAllHistoryUI() {
    updateLoginHistoryBar();

    if (state.studentName && state.studentClass) {
      const todayList = getStudentTodayHistory(state.studentName, state.studentClass, state.studentSchool);
      const count = todayList.length;
      const headerCount = document.getElementById('headerHistoryCount');
      const resultText = document.getElementById('resultHistoryText');
      if (headerCount) headerCount.textContent = `Hôm nay: ${count}`;
      if (resultText) resultText.textContent = `Đã nộp hôm nay: ${count} lần`;
    }
  }

  function openHistoryModal(targetStudent) {
    const info = targetStudent || getActiveStudentForHistory();
    if (!info.name || !info.cls) return;

    const todayList = getStudentTodayHistory(info.name, info.cls, info.school);
    const todayFormatted = formatDateVN(new Date());

    document.getElementById('historyStudentMeta').textContent =
      `${info.name} • Lớp ${info.cls} • Ngày ${todayFormatted}`;
    document.getElementById('historyCountBadge').textContent = `${todayList.length} lần`;

    const listEl = document.getElementById('historyList');
    if (todayList.length === 0) {
      listEl.innerHTML = `<div class="history-empty">
        ${icon('calendar', { size: 32, className: 'history-empty-icon' })}
        <p>Hôm nay bạn chưa nộp bài nào.</p>
      </div>`;
    } else {
      listEl.innerHTML = todayList.map((item, idx) => {
        const modeText = item.mode === 'testing' ? 'Testing' : 'Training';
        const modeCls = item.mode === 'testing' ? 'testing' : 'training';
        return `<div class="history-item">
          <div class="history-item-main">
            <div class="history-item-title">
              <span class="history-order">#${todayList.length - idx}</span>
              <span>${escapeHTML(item.lessonTitle || item.fileName || item.lessonId)}</span>
              <span class="mode-badge ${modeCls}">${modeText}</span>
            </div>
            <div class="history-item-sub">
              <span>${icon('clock', { size: 13 })} ${escapeHTML(item.timeStr || '')}</span>
              <span>Thời gian làm: ${escapeHTML(item.durationStr || '')}</span>
            </div>
          </div>
          <div class="history-item-score">
            <strong>${escapeHTML(String(item.totalCorrect))}/${escapeHTML(String(item.totalQuestions))}</strong>
            <span>${escapeHTML(item.percentage || '')}</span>
          </div>
        </div>`;
      }).join('');
    }

    document.getElementById('historyModal').classList.remove('hidden');
  }

  function escapeHTML(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /* =========================================================
     KHỞI TẠO & TẢI DỮ LIỆU BÀI HỌC
     ========================================================= */
  function getSelectorLinkForLesson(id, levelOverride) {
    if (levelOverride) return `pages/chon_bai_LV${levelOverride}.html`;
    const m = /^lv([123])_/i.exec(id || '');
    return m ? `pages/chon_bai_LV${m[1]}.html` : 'index.html';
  }

  function showLessonError(title, message) {
    document.getElementById('loginModal').classList.add('hidden');
    document.getElementById('quiz-screen').classList.add('hidden');
    document.getElementById('resultScreen').classList.add('hidden');

    const errScreen = document.getElementById('lessonErrorScreen');
    document.getElementById('lessonErrorTitle').textContent = title;
    document.getElementById('lessonErrorMessage').textContent = message;
    document.getElementById('errorBackLink').href = getSelectorLinkForLesson(lessonId);
    errScreen.classList.remove('hidden');
  }

  function getAdminLessonOverride(id) {
    try {
      const raw = localStorage.getItem(ADMIN_LESSON_PREFIX + id);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.questions) && parsed.questions.length > 0) {
        return parsed;
      }
    } catch (e) {}
    return null;
  }

  function loadLessonScript(id) {
    return new Promise((resolve, reject) => {
      if (!/^[a-z0-9_]+$/i.test(id)) {
        reject(new Error('Mã bài học không hợp lệ.'));
        return;
      }
      const override = getAdminLessonOverride(id);
      window.QUIZ_LESSON_DATA = null;
      const script = document.createElement('script');
      script.src = `data/${id}.js?t=${Date.now()}`;
      script.onload = () => {
        if (override) {
          const base = window.QUIZ_LESSON_DATA && typeof window.QUIZ_LESSON_DATA === 'object' ? window.QUIZ_LESSON_DATA : {};
          resolve(Object.assign({}, base, override));
          return;
        }
        if (window.QUIZ_LESSON_DATA && Array.isArray(window.QUIZ_LESSON_DATA.questions)) {
          resolve(window.QUIZ_LESSON_DATA);
        } else {
          reject(new Error('Dữ liệu bài học không hợp lệ hoặc trống.'));
        }
      };
      script.onerror = () => {
        if (override) {
          resolve(override);
        } else {
          reject(new Error(`Không tìm thấy tệp data/${id}.js`));
        }
      };
      document.head.appendChild(script);
    });
  }

  function initLesson(lesson) {
    TOTAL_TIME = typeof lesson.totalTime === 'number' ? lesson.totalTime : 50 * 60;
    state.timeLeft = TOTAL_TIME;

    originalQuestions = lesson.questions.slice();
    quizData = originalQuestions.slice();

    const modeLabel = isTestingMode ? 'Testing' : 'Training';
    const modeIcon = icon(isTestingMode ? 'trophy' : 'gamepad', { size: 14 });
    const pageTitle = (lesson.title && lesson.title[mode]) || `${lesson.id.toUpperCase()} (${mode.toUpperCase()})`;
    lessonTitleText = pageTitle;
    document.title = pageTitle;

    SERVER_CONFIG.fileName = (lesson.fileName && lesson.fileName[mode]) || `${lesson.id}_${mode}`;

    const backUrl = getSelectorLinkForLesson(lesson.id, lesson.level);
    const loginBackLink = document.getElementById('loginBackLink');
    const btnBackToSelector = document.getElementById('btnBackToSelector');
    if (loginBackLink) loginBackLink.href = backUrl;
    if (btnBackToSelector) btnBackToSelector.href = backUrl;

    const subtitleEl = document.getElementById('lessonSubtitle');
    if (subtitleEl) {
      subtitleEl.innerHTML = `<span>${escapeHTML(pageTitle)}</span> <span class="subtitle-dot">•</span> <span class="subtitle-mode">${modeIcon} ${modeLabel}</span>`;
    }

    const modeBadge = document.getElementById('modeBadge');
    if (modeBadge) {
      modeBadge.innerHTML = `${modeIcon} <span>${modeLabel}</span>`;
      modeBadge.className = `mode-badge ${mode}`;
    }

    initShuffleOrders();
    updateFullscreenBtn();

    // Kiểm tra xem có phiên làm bài ngắn hạn đã lưu hay không
    pendingSavedSession = loadSavedSession();
    if (pendingSavedSession) {
      showResumeBanner(pendingSavedSession);
    }
  }

  /* =========================================================
     TỐI ƯU KHUNG NHÌN AUTO-FIT & ZOOM CONTROL
     ========================================================= */
  let currentZoom = 100;
  let autoFitEnabled = true;
  let autoFitRaf = null;
  let resizeTimer = null;
  const MIN_ZOOM = 70;
  const MAX_ZOOM = 150;
  const AUTO_MIN_ZOOM = 82;
  const AUTO_MAX_ZOOM = 118;
  const ZOOM_STEP = 5;

  function updateAutoButtonUI() {
    const btn = document.getElementById('btnZoomAuto');
    if (btn) btn.classList.toggle('active', autoFitEnabled);
  }

  function applyZoom(zoomPercent, isManual) {
    currentZoom = Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, Math.round(zoomPercent)));
    const scale = currentZoom / 100;
    const content = document.getElementById('zoomContent');
    if (content) {
      if (currentZoom === 100) {
        content.style.transform = '';
        content.style.width = '100%';
      } else {
        content.style.transform = `scale(${scale})`;
        content.style.transformOrigin = 'top left';
        content.style.width = `${100 / scale}%`;
      }
    }
    const levelEl = document.getElementById('zoomLevel');
    if (levelEl) levelEl.textContent = currentZoom + '%';
    if (isManual) {
      autoFitEnabled = false;
      updateAutoButtonUI();
      try {
        localStorage.setItem('quizAutoFit', '0');
        localStorage.setItem('quizZoom', String(currentZoom));
      } catch (e) {}
    }
    syncAllPositionOverlays();
    requestAnimationFrame(syncAllPositionOverlays);
  }

  function computeAndApplyAutoFit() {
    if (!autoFitEnabled) return;
    const quizScreen = document.getElementById('quiz-screen');
    const body = document.getElementById('quizBody');
    const content = document.getElementById('zoomContent');
    if (!quizScreen || quizScreen.classList.contains('hidden') || !body || !content) return;

    // Tạm đưa về 100% để đo kích thước tự nhiên chính xác
    content.style.transform = '';
    content.style.width = '100%';

    const style = window.getComputedStyle(body);
    const padY = (parseFloat(style.paddingTop) || 0) + (parseFloat(style.paddingBottom) || 0);
    const availH = Math.max(200, body.clientHeight - padY - 12);
    const naturalH = content.scrollHeight;

    // Mức phóng cơ bản dễ đọc trên màn hình lớn (máy chiếu / 1080p)
    let targetScale = 1.0;
    if (window.innerWidth >= 1360 && window.innerHeight >= 800) {
      targetScale = 1.12;
    } else if (window.innerWidth >= 1100 && window.innerHeight >= 720) {
      targetScale = 1.05;
    } else if (window.innerWidth <= 520) {
      targetScale = 0.96;
    }

    // Nếu nội dung cao hơn vùng nhìn, tự động co vừa khung nhìn (giữ tối thiểu AUTO_MIN_ZOOM để dễ đọc)
    if (naturalH > 0) {
      const fitRatio = availH / naturalH;
      if (fitRatio < targetScale) {
        targetScale = fitRatio;
      }
    }

    const pct = Math.max(AUTO_MIN_ZOOM, Math.min(AUTO_MAX_ZOOM, Math.round(targetScale * 100)));
    applyZoom(pct, false);
    updateAutoButtonUI();
  }

  function scheduleAutoFit() {
    if (!autoFitEnabled) return;
    if (autoFitRaf) cancelAnimationFrame(autoFitRaf);
    autoFitRaf = requestAnimationFrame(() => {
      autoFitRaf = null;
      computeAndApplyAutoFit();
    });
  }

  function zoomIn() { applyZoom(currentZoom + ZOOM_STEP, true); }
  function zoomOut() { applyZoom(currentZoom - ZOOM_STEP, true); }

  function enableAutoFit() {
    autoFitEnabled = true;
    updateAutoButtonUI();
    try { localStorage.setItem('quizAutoFit', '1'); } catch (e) {}
    scheduleAutoFit();
  }

  function initViewportZoom() {
    try {
      const savedAuto = localStorage.getItem('quizAutoFit');
      if (savedAuto === '0') {
        autoFitEnabled = false;
        const saved = parseInt(localStorage.getItem('quizZoom') || '100', 10);
        applyZoom(!isNaN(saved) ? saved : 100, false);
        updateAutoButtonUI();
        return;
      }
    } catch (e) {}
    autoFitEnabled = true;
    updateAutoButtonUI();
    scheduleAutoFit();
  }

  /* =========================================================
     QUẢN LÝ DỮ LIỆU HỌC SINH (CSV)
     ========================================================= */
  let studentData = [];
  let classList = [];
  let schoolList = [];
  let currentClassStudents = [];

  function parseCSV(csvText) {
    const cleaned = String(csvText || '').replace(/^\uFEFF/, '');
    const lines = cleaned.split(/\r?\n/).filter(line => line.trim() !== '');
    if (lines.length < 2) return null;

    const header = lines[0].split(',').map(h => h.trim().toLowerCase());
    let nameIdx = -1, classIdx = -1, schoolIdx = -1;

    const nameKeywords = ['tên học sinh', 'tên', 'name', 'học sinh', 'student', 'full name', 'ten', 'ho ten', 'họ tên'];
    for (const kw of nameKeywords) {
      nameIdx = header.findIndex(h => h.includes(kw));
      if (nameIdx !== -1) break;
    }

    const classKeywords = ['lớp', 'class', 'lop', 'grade', 'classe'];
    for (const kw of classKeywords) {
      classIdx = header.findIndex(h => h.includes(kw));
      if (classIdx !== -1) break;
    }

    const schoolKeywords = ['trường', 'school', 'truong'];
    for (const kw of schoolKeywords) {
      schoolIdx = header.findIndex(h => h.includes(kw));
      if (schoolIdx !== -1) break;
    }

    if (nameIdx === -1) nameIdx = 0;
    if (classIdx === -1) classIdx = 1;

    const result = [];
    for (let i = 1; i < lines.length; i++) {
      const cols = lines[i].split(',').map(c => c.trim());
      if (cols.length > Math.max(nameIdx, classIdx)) {
        const name = cols[nameIdx] || '';
        const cls = cols[classIdx] || '';
        const school = schoolIdx !== -1 ? (cols[schoolIdx] || '') : '';
        if (name && cls) {
          result.push({ name: name.trim(), class: cls.trim(), school: school.trim() });
        }
      }
    }
    return result.length > 0 ? result : null;
  }

  function showFileStatus(message, type) {
    const el = document.getElementById('fileStatus');
    if (!el) return;
    const iconName = type === 'success' ? 'check-circle' : (type === 'error' ? 'alert-triangle' : 'folder');
    el.innerHTML = `${icon(iconName, { size: 16 })} <span>${escapeHTML(message)}</span>`;
    el.className = 'file-status ' + (type || 'info');
  }

  function getAdminStudentsOverride() {
    try {
      const raw = localStorage.getItem(ADMIN_STUDENTS_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed) || parsed.length === 0) return null;
      const valid = parsed
        .filter(s => s && typeof s.name === 'string' && s.name.trim() && typeof s.class === 'string' && s.class.trim())
        .map(s => ({
          name: s.name.trim(),
          class: s.class.trim(),
          school: (s.school || '').trim()
        }));
      return valid.length > 0 ? valid : null;
    } catch (e) {
      return null;
    }
  }

  function loadStudentData() {
    const loadingEl = document.getElementById('loginLoading');
    const formEl = document.getElementById('loginForm');

    loadingEl.style.display = 'block';
    formEl.style.display = 'none';

    const adminStudents = getAdminStudentsOverride();
    if (adminStudents) {
      studentData = adminStudents;
      showFileStatus(`Đã tải thành công ${studentData.length} học sinh`, 'success');
      finalizeStudentData();
      return;
    }

    fetch(`data/students.csv?t=${Date.now()}`, { cache: 'no-store' })
      .then(response => {
        if (!response.ok) throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        return response.text();
      })
      .then(csvText => {
        const parsed = parseCSV(csvText);
        if (parsed && parsed.length > 0) {
          studentData = parsed;
          showFileStatus(`Đã tải thành công ${studentData.length} học sinh`, 'success');
          finalizeStudentData();
        } else {
          throw new Error('Dữ liệu CSV không hợp lệ hoặc trống');
        }
      })
      .catch(() => {
        showFileStatus('Không tải được students.csv, đang dùng dữ liệu mẫu.', 'error');
        studentData = DEFAULT_STUDENTS.slice();
        finalizeStudentData();
      });
  }

  function finalizeStudentData() {
    const seen = new Set();
    studentData = studentData.filter(s => {
      const key = s.school + '|' + s.name + '|' + s.class;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });

    studentData.sort((a, b) => a.name.localeCompare(b.name, 'vi'));
    schoolList = [...new Set(studentData.map(s => s.school || ''))].sort((a, b) => a.localeCompare(b, 'vi'));

    document.getElementById('loginLoading').style.display = 'none';
    document.getElementById('loginForm').style.display = 'block';
    populateSchoolSelect();
  }

  function populateSchoolSelect() {
    const select = document.getElementById('schoolSelect');
    const schoolGroup = document.getElementById('schoolGroup');
    select.innerHTML = '';

    if (schoolList.length === 0 || (schoolList.length === 1 && schoolList[0] === '')) {
      schoolGroup.classList.add('hidden');
      populateClassSelect('');
      return;
    }

    schoolGroup.classList.remove('hidden');
    select.innerHTML = '<option value="">-- Chọn trường --</option>';
    schoolList.forEach(sch => {
      const opt = document.createElement('option');
      opt.value = sch;
      opt.textContent = sch;
      select.appendChild(opt);
    });
  }

  function populateClassSelect(selectedSchool) {
    const select = document.getElementById('classSelect');
    const pool = selectedSchool
      ? studentData.filter(s => s.school === selectedSchool)
      : studentData;
    classList = [...new Set(pool.map(s => s.class))].sort();

    select.innerHTML = '';
    if (classList.length === 0) {
      select.innerHTML = '<option value="">-- Không có lớp nào --</option>';
      select.disabled = true;
      return;
    }
    select.disabled = false;
    select.innerHTML = '<option value="">-- Chọn lớp --</option>';
    classList.forEach(cls => {
      const opt = document.createElement('option');
      opt.value = cls;
      opt.textContent = cls;
      select.appendChild(opt);
    });
  }

  /* =========================================================
     ĐĂNG NHẬP & BỘ LỌC TÊN HỌC SINH
     ========================================================= */
  function normalizeText(str) {
    return (str || '')
      .toString()
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd');
  }

  function renderStudentOptions(students) {
    const studentSelect = document.getElementById('studentSelect');
    const prevValue = studentSelect.value;

    if (students.length === 0) {
      studentSelect.innerHTML = '<option value="">-- Không tìm thấy học sinh --</option>';
      studentSelect.disabled = true;
      updateLoginHistoryBar();
      return;
    }

    studentSelect.disabled = false;
    studentSelect.innerHTML = '<option value="">-- Chọn học sinh --</option>';
    students.forEach(s => {
      const opt = document.createElement('option');
      opt.value = s.name;
      opt.textContent = s.name;
      studentSelect.appendChild(opt);
    });

    if (prevValue && students.some(s => s.name === prevValue)) {
      studentSelect.value = prevValue;
    } else if (students.length === 1) {
      studentSelect.value = students[0].name;
    }
    updateLoginHistoryBar();
  }

  function getFirstLetterOfGivenName(fullName) {
    const parts = (fullName || '').trim().split(/\s+/);
    const lastWord = parts.length > 0 ? parts[parts.length - 1] : '';
    const normalized = normalizeText(lastWord);
    return normalized.charAt(0).toUpperCase();
  }

  const LETTER_LIST = ['A', 'B', 'C', 'D', 'E', 'G', 'H', 'I', 'K', 'L', 'M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'X', 'Y', 'Z', 'W'];
  let selectedLetter = '';
  const LETTER_COLORS = [
    '#e63946', '#f3722c', '#f9a825', '#43aa8b', '#2a9d8f',
    '#118ab2', '#4361ee', '#7209b7', '#b5179e', '#ef476f',
    '#ff6b6b', '#06a77d', '#3a86ff', '#9d4edd', '#e76f51',
    '#0077b6', '#d62828', '#2b9348', '#8338ec', '#fb5607',
    '#ff006e', '#219ebc', '#c9184a', '#588157'
  ];
  const LETTER_COLOR_MAP = {};
  LETTER_LIST.forEach((letter, i) => {
    LETTER_COLOR_MAP[letter] = LETTER_COLORS[i % LETTER_COLORS.length];
  });

  function renderLetterFilter() {
    const box = document.getElementById('letterFilter');
    const availableLetters = new Set(currentClassStudents.map(s => getFirstLetterOfGivenName(s.name)));

    let html = `<button type="button" class="letter-btn all-btn ${selectedLetter === '' ? 'active' : ''}" data-letter="">Tất cả</button>`;
    LETTER_LIST.forEach(letter => {
      const has = availableLetters.has(letter);
      const colorStyle = has ? ` style="--ltr-color:${LETTER_COLOR_MAP[letter]};"` : '';
      html += `<button type="button" class="letter-btn ${selectedLetter === letter ? 'active' : ''} ${has ? 'has-student' : 'disabled'}" data-letter="${letter}"${colorStyle}>${letter}</button>`;
    });
    box.innerHTML = html;

    box.querySelectorAll('.letter-btn').forEach(btn => {
      btn.addEventListener('click', function () {
        selectedLetter = this.getAttribute('data-letter');
        applyStudentFilter();
      });
    });
  }

  function applyStudentFilter() {
    document.getElementById('studentError').textContent = '';
    document.getElementById('loginError').textContent = '';

    let filtered = currentClassStudents;
    if (selectedLetter) {
      filtered = filtered.filter(s => getFirstLetterOfGivenName(s.name) === selectedLetter);
    }
    renderStudentOptions(filtered);
    document.querySelectorAll('#letterFilter .letter-btn').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-letter') === selectedLetter);
    });
  }

  function renderStudentHeaderBadge() {
    const el = document.getElementById('studentInfo');
    if (el) {
      el.innerHTML = `${icon('user', { size: 14 })} <span>${escapeHTML(state.studentName)} - ${escapeHTML(state.studentClass)}</span>`;
    }
  }

  /* =========================================================
     XỬ LÝ ẢNH & CÂU HỎI
     ========================================================= */
  function imgWithFallback(src, label, width, height) {
    const parts = [];
    if (width) parts.push(`width:${width}px`);
    if (height) parts.push(`height:${height}px`);
    if (width && height) parts.push('object-fit:contain');
    const style = parts.length ? ` style="${parts.join(';')}"` : '';
    if (!src) return `<div class="img-missing"${style}>Chưa gắn ảnh cho: ${escapeHTML(label)}</div>`;
    return `<img src="${src}" alt="${escapeHTML(label)}" data-key="${escapeHTML(label)}"${style} onload="window.__onQuizImgLoad && window.__onQuizImgLoad()" onerror="window.__imgFallback(this)">`;
  }

  window.__onQuizImgLoad = function () {
    syncAllPositionOverlays();
    scheduleAutoFit();
  };

  window.__imgFallback = function (imgEl) {
    const div = document.createElement('div');
    div.className = 'img-missing';
    div.innerHTML = `${icon('alert-triangle', { size: 18 })} <span>Không tải được ảnh: ${escapeHTML(imgEl.getAttribute('data-key') || '')}</span>`;
    imgEl.replaceWith(div);
    scheduleAutoFit();
  };

  function getMultipleAnswers(q) {
    if (Array.isArray(q.answers)) return q.answers;
    if (Array.isArray(q.answer)) return q.answer;
    return [];
  }

  function shuffleArray(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function shuffleQuestionsOrder() {
    quizData = shuffleArray(originalQuestions);
  }

  function initShuffleOrders() {
    state.shuffleOrders = {};
    quizData.forEach(q => {
      if (q.type === 'single' || q.type === 'multiple') {
        state.shuffleOrders[q.id] = shuffleArray(q.options.map((_, i) => i));
      } else if (q.type === 'tf') {
        state.shuffleOrders[q.id] = shuffleArray([0, 1]);
      } else if (q.type === 'group_tf') {
        state.shuffleOrders[q.id] = q.items.map((_, i) => i);
      } else if (q.type === 'match') {
        state.shuffleOrders[q.id] = {
          left: shuffleArray(q.left.map((_, i) => i)),
          right: q.keepRightOrder ? q.right.map((_, i) => i) : shuffleArray(q.right.map((_, i) => i))
        };
      }
    });
  }

  function fmtTime(sec) {
    sec = Math.max(0, sec);
    const h = Math.floor(sec / 3600);
    const m = Math.floor((sec % 3600) / 60);
    const s = sec % 60;
    const pad = n => n.toString().padStart(2, '0');
    return pad(h) + ':' + pad(m) + ':' + pad(s);
  }

  function startTimer() {
    clearInterval(state.timerHandle);
    timerSaveCounter = 0;
    state.timerHandle = setInterval(() => {
      if (state.finished) {
        clearInterval(state.timerHandle);
        return;
      }
      state.timeLeft--;
      updateTimerDisplay();
      timerSaveCounter++;
      if (timerSaveCounter >= 5) {
        timerSaveCounter = 0;
        saveSession();
      }
      if (state.timeLeft <= 0) {
        clearInterval(state.timerHandle);
        finishQuiz();
      }
    }, 1000);
  }

  function updateTimerDisplay() {
    const el = document.getElementById('qTimer');
    if (el) {
      el.innerHTML = `${icon('clock', { size: 15 })} <span>${fmtTime(state.timeLeft)}</span>`;
      el.classList.toggle('warn', state.timeLeft <= 60);
    }
  }

  function currentQuestion() {
    return quizData[state.current];
  }

  function isAnswered(q) {
    const a = state.answers[q.id];
    if (a === undefined || a === null) return false;
    if (q.type === 'single' || q.type === 'tf') return true;
    if (q.type === 'multiple') {
      const reqCount = getMultipleAnswers(q).length;
      if (!Array.isArray(a)) return false;
      return isTestingMode ? a.length > 0 : a.length === reqCount;
    }
    if (q.type === 'group_tf') return Object.keys(a).length === q.items.length;
    if (q.type === 'match') return Object.keys(a).length === q.left.length;
    if (q.type === 'position') return true;
    return false;
  }

  function isQuestionLocked(q) {
    return !isTestingMode && !!(state.lockedQuestions && state.lockedQuestions[q.id]);
  }

  function render() {
    const q = currentQuestion();
    if (!q) return;
    const quizBody = document.getElementById('quizBody');
    if (quizBody) quizBody.classList.toggle('matching-question', q.type === 'match');

    const qCountEl = document.getElementById('qCount');
    const progressFill = document.getElementById('progressFill');
    const btnBack = document.getElementById('btnBack');
    const btnNextLabel = document.getElementById('btnNextLabel');

    if (qCountEl) qCountEl.textContent = `Câu hỏi: ${state.current + 1}/${quizData.length}`;
    if (progressFill) {
      const pct = ((state.current + 1) / quizData.length) * 100;
      progressFill.style.width = pct + '%';
    }
    updateTimerDisplay();
    renderDots(q);
    renderQuestionText(q);
    renderContent(q);
    if (btnBack) btnBack.disabled = state.current === 0;
    if (btnNextLabel) btnNextLabel.textContent = (state.current === quizData.length - 1) ? 'Hoàn thành' : 'Tiếp theo';

    scheduleAutoFit();
  }

  function renderDots(q) {
    const row = document.getElementById('dotsRow');
    if (!row) return;
    let count = 0;
    if (q.type === 'match') count = q.left.length;
    else if (q.type === 'group_tf') count = q.items.length;
    else if (q.type === 'position') count = 1;
    else {
      row.classList.add('hidden');
      row.innerHTML = '';
      return;
    }
    row.classList.remove('hidden');
    row.innerHTML = '';
    const answeredCount = subAnswerCount(q);
    for (let i = 0; i < count; i++) {
      const d = document.createElement('div');
      d.className = 'dot' + (i < answeredCount ? ' filled' : '');
      row.appendChild(d);
    }
  }

  function subAnswerCount(q) {
    const a = state.answers[q.id];
    if (!a) return 0;
    if (q.type === 'match' || q.type === 'group_tf') return Object.keys(a).length;
    if (q.type === 'position') return 1;
    return 0;
  }

  /* =========================================================
     ĐỊNH DẠNG TỪ KHÓA TRONG ĐỀ BÀI (IN ĐẬM + VIẾT HOA)
     Chỉ áp dụng cho đề bài, tuyệt đối KHÔNG áp dụng cho đáp án.
     ========================================================= */
  const QUESTION_KEYWORDS = [
    // Từ xác định đáp án (ưu tiên cụm dài trước)
    'chọn tất cả các đáp án đúng',
    'không phù hợp', 'phù hợp nhất', 'phù hợp',
    'không thích hợp', 'thích hợp nhất', 'thích hợp',
    'không chuẩn mực', 'chuẩn mực',
    'không chính xác', 'chính xác',
    'không hợp lệ', 'hợp lệ',
    'không an toàn', 'an toàn nhất', 'an toàn',
    'không đúng', 'đúng', 'sai',
    'không nên', 'không phải', 'không thể', 'không được',
    'tích cực', 'tiêu cực', 'mạnh', 'yếu',
    'ngoại trừ', 'duy nhất', 'tốt nhất', 'nhanh nhất', 'quan trọng nhất',
    'chọn 2', 'chọn 3', 'chọn 4',
    'có (yes)', 'không (no)', 'yes', 'no', 'true', 'false',

    // Khái niệm tiếng Anh (IT / IC3 Spark)
    'negative digital citizen', 'digital presentation', 'digital collaboration',
    'digital communication', 'digital footprint', 'digital slide',
    'bookmarks/favorites', 'microsoft powerpoint', 'microsoft excel', 'microsoft word',
    'ms powerpoint', 'ms excel', 'ms word',
    'web application', 'text document', 'output device', 'input device',
    'media balance', 'peer review', 'search engine', 'social media',
    'web page', 'qr code', 'caps lock',
    'cyberbullying', 'collaboration', 'presentation', 'alignment', 'animation',
    'powerpoint', 'spreadsheet', 'touchscreen', 'smartphone', 'microphone',
    'bookmarks', 'favorites', 'bluetooth', 'microsoft', 'hyperlink', 'upstander',
    'footprint', 'hardware', 'software', 'download', 'document', 'trolling',
    'phishing', 'internet', 'password', 'username', 'bookmark', 'firewall',
    'keyboard', 'backspace', 'database', 'netiquette',
    'caption', 'posting', 'desktop', 'taskbar', 'browser', 'website', 'podcast',
    'monitor', 'printer', 'scanner', 'speaker', 'malware', 'cookies', 'cookie',
    'laptop', 'tablet', 'stream', 'camera', 'handle', 'titles', 'urgent',
    'delete', 'folder', 'router', 'server', 'client', 'upload', 'backup',
    'chrome', 'safari', 'margin', 'format',
    'email', 'excel', 'paint', 'close', 'facts', 'table', 'https', 'virus',
    'shift', 'enter', 'space', 'cloud', 'mouse', 'slide', 'inbox', 'reply',
    'draft', 'login', 'wi-fi', 'wifi', 'http', 'word', 'file', 'hack', 'font',
    'spam', 'ctrl', 'zoom', 'copy', 'undo', 'redo', 'save', 'chat', 'blog',
    'url', 'usb', 'rsi', 'web', 'tab', 'net', 'alt', 'esc', 'cpu', 'ram',
    'rom', 'cad', 'pdf', 'jpg', 'png', 'mp3', 'mp4', 'bcc', 'cut', 'os', 'pc', 'cc',

    // Khái niệm tiếng Việt (IT / IC3 Spark)
    'cân bằng phương tiện truyền thông',
    'công dân kỹ thuật số tiêu cực', 'công dân kỹ thuật số tích cực',
    'công dân kỹ thuật số', 'công dân số',
    'bài trình chiếu kỹ thuật số', 'trang trình chiếu kỹ thuật số',
    'bài trình chiếu', 'trang trình chiếu',
    'dấu chân kỹ thuật số', 'dấu chân số',
    'giao tiếp kỹ thuật số', 'cộng tác kỹ thuật số',
    'bắt nạt trực tuyến', 'bắt nạt trên mạng',
    'phần mềm diệt virus', 'phần mềm độc hại', 'phần mềm ứng dụng',
    'điện thoại thông minh', 'thiết bị đầu vào', 'thiết bị đầu ra',
    'thiết bị ngoại vi', 'thiết bị di động', 'thiết bị nhập', 'thiết bị xuất',
    'máy tính xách tay', 'máy tính để bàn', 'máy tính bảng', 'máy tính',
    'tài liệu văn bản', 'nghi thức trực tuyến', 'tấn công xâm nhập',
    'thông tin cá nhân', 'công cụ tìm kiếm', 'lịch sử duyệt web',
    'trình duyệt web', 'trình duyệt', 'ứng dụng web', 'trang web',
    'siêu liên kết', 'hệ điều hành', 'thư điện tử', 'mạng xã hội',
    'tổ hợp phím', 'công thái học', 'từ đồng nghĩa', 'đánh giá ngang hàng',
    'phát trực tuyến', 'thanh địa chỉ', 'quyền riêng tư', 'lưu trữ đám mây',
    'tệp đính kèm', 'tường lửa', 'phần cứng', 'phần mềm', 'bàn phím',
    'bàn di chuột', 'màn hình', 'con chuột', 'trang tính', 'bảng tính',
    'thư mục', 'tập tin', 'mật khẩu', 'mã qr', 'cộng tác', 'hợp tác',
    'sự thật', 'ý kiến', 'bộ đệm', 'máy chủ', 'phông chữ', 'chú thích',
    'bản quyền', 'đạo văn', 'lừa đảo', 'không dây', 'sao lưu', 'tải xuống',
    'tải lên', 'tên miền', 'ứng dụng', 'tài liệu', 'áp phích', 'quảng cáo',
    'dấu trang', 'đám mây',

    // Từ xác định phủ định độc lập
    'không'
  ];

  function escapeRegexLiteral(s) {
    return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  const QUESTION_KEYWORD_REGEX = (() => {
    const sorted = [...new Set(QUESTION_KEYWORDS)].sort((a, b) => b.length - a.length);
    const body = sorted.map(escapeRegexLiteral).join('|');
    // Thêm quy tắc ngữ cảnh cho từ "có" khi là nhãn đáp án (tránh in đậm "có thể", "có một"...)
    const coDecision = '(?:(?<=chọn\\s+|hoặc\\s+)có(?![\\p{L}\\p{N}_])|(?<![\\p{L}\\p{N}_])có(?=\\s*(?:\\(yes\\)|nếu|hoặc\\s+không|hay\\s+không|cho\\s+mỗi)))';
    return new RegExp(`(${coDecision}|(?<![\\p{L}\\p{N}_])(?:${body})(?![\\p{L}\\p{N}_]))`, 'giu');
  })();

  function formatQuestionHTML(rawHtml) {
    if (!rawHtml) return '';
    const container = document.createElement('div');
    container.innerHTML = rawHtml;

    const walker = document.createTreeWalker(container, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        if (!node.nodeValue || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
        const parent = node.parentElement;
        if (!parent) return NodeFilter.FILTER_ACCEPT;
        if (parent.closest('.highlight, .q-keyword, script, style')) {
          return NodeFilter.FILTER_REJECT;
        }
        return NodeFilter.FILTER_ACCEPT;
      }
    });

    const textNodes = [];
    let current;
    while ((current = walker.nextNode())) {
      textNodes.push(current);
    }

    textNodes.forEach(node => {
      const text = node.nodeValue;
      QUESTION_KEYWORD_REGEX.lastIndex = 0;
      if (!QUESTION_KEYWORD_REGEX.test(text)) return;

      QUESTION_KEYWORD_REGEX.lastIndex = 0;
      const frag = document.createDocumentFragment();
      let lastIdx = 0;
      let match;
      while ((match = QUESTION_KEYWORD_REGEX.exec(text)) !== null) {
        if (match.index > lastIdx) {
          frag.appendChild(document.createTextNode(text.slice(lastIdx, match.index)));
        }
        const span = document.createElement('span');
        span.className = 'q-keyword';
        span.textContent = match[0].toLocaleUpperCase('vi-VN');
        frag.appendChild(span);
        lastIdx = match.index + match[0].length;
        if (match[0].length === 0) QUESTION_KEYWORD_REGEX.lastIndex++;
      }
      if (lastIdx < text.length) {
        frag.appendChild(document.createTextNode(text.slice(lastIdx)));
      }
      node.parentNode.replaceChild(frag, node);
    });

    // Chuẩn hóa chữ hoa tiếng Việt bên trong các thẻ .highlight có sẵn
    container.querySelectorAll('.highlight').forEach(el => {
      el.textContent = el.textContent.toLocaleUpperCase('vi-VN');
    });

    return container.innerHTML;
  }

  function renderQuestionText(q) {
    const box = document.getElementById('questionText');
    if (!box) return;
    let html = `<div class="question-text">${formatQuestionHTML(q.question)}</div>`;
    if (q.note) html += `<div class="question-note">${q.note}</div>`;
    box.innerHTML = html;
  }

  /* =========================================================
     PHẢN HỒI TRAINING: HÌNH ẢNH TĨNH NGAY TẠI ĐÁP ÁN ĐÃ CHỌN
     ========================================================= */
  const TRAINING_FEEDBACK_IMAGES = {
    correct: encodeURI('assets/img/đúng.png'),
    wrong: encodeURI('assets/img/sai.jpg')
  };

  // Tải trước ảnh thông báo đúng/sai trong chế độ Training để hiển thị tức thì
  if (!isTestingMode) {
    Object.values(TRAINING_FEEDBACK_IMAGES).forEach(url => {
      const preloadImg = new Image();
      preloadImg.src = url;
    });
  }

  function feedbackImageHTML(type, extraClass) {
    if (type !== 'correct' && type !== 'wrong') return '';
    const src = TRAINING_FEEDBACK_IMAGES[type];
    const alt = type === 'correct' ? 'Đúng' : 'Chưa đúng';
    const cls = ['ans-feedback-img', type, extraClass || ''].filter(Boolean).join(' ');
    return `<img class="${cls}" src="${src}" alt="${alt}" draggable="false">`;
  }

  function getVisualFeedbackIndicator(q) {
    if (isTestingMode) return '';
    if (!state.feedbackShown && !isQuestionLocked(q)) return '';

    if (!isAnswered(q)) {
      return `<div class="visual-feedback-bar unanswered" role="status" aria-label="Chưa chọn đủ đáp án">
        <span class="vf-badge">${icon('alert-circle', { size: 28, strokeWidth: 2.4 })}</span>
      </div>`;
    }
    return '';
  }

  function statusIconHTML(type) {
    if (type === 'correct') {
      return `<span class="ans-status-icon correct" aria-hidden="true">${icon('check-circle', { size: 20, strokeWidth: 2.5 })}</span>`;
    }
    if (type === 'wrong') {
      return `<span class="ans-status-icon wrong" aria-hidden="true">${icon('x-circle', { size: 20, strokeWidth: 2.5 })}</span>`;
    }
    return '';
  }

  function renderContent(q) {
    const wrap = document.getElementById('contentWrap');
    if (!wrap) return;
    disconnectPositionObserver();
    wrap.innerHTML = '';
    wrap.classList.remove('needs-answer-pulse');

    switch (q.type) {
      case 'single': renderSingle(q, wrap); break;
      case 'multiple': renderMultiple(q, wrap); break;
      case 'tf': renderTF(q, wrap); break;
      case 'group_tf': renderGroupTF(q, wrap); break;
      case 'match': renderMatch(q, wrap); break;
      case 'position': renderPosition(q, wrap); break;
    }

    const feedback = getVisualFeedbackIndicator(q);
    if (feedback) {
      wrap.insertAdjacentHTML('beforeend', feedback);
      if (!isAnswered(q)) {
        wrap.classList.add('needs-answer-pulse');
      }
    }

    scheduleAutoFit();
  }

  function questionMediaHTML(q) {
    const src = q && (q.image || (q.mockup ? (IMAGES[q.mockup] || q.mockup) : ''));
    if (!src) return '';
    const align = (q.imageAlign === 'left' || q.imageAlign === 'right') ? q.imageAlign : 'center';
    const styles = [];
    if (q.imageHeight) styles.push(`max-height:min(${Number(q.imageHeight)}px, 38vh)`);
    if (q.imageWidth) styles.push(`max-width:min(${Number(q.imageWidth)}px, 100%)`);
    const styleAttr = styles.length ? ` style="${styles.join(';')}"` : '';
    return `<div class="question-media-block align-${align}"><img class="question-media-img" src="${escapeHTML(src)}" alt="Hình minh họa câu ${q.id}" data-key="media-${q.id}"${styleAttr} draggable="false" onload="window.__onQuizImgLoad && window.__onQuizImgLoad()" onerror="window.__imgFallback(this)"></div>`;
  }

  function mockupHTML(name, width, height) {
    let src = IMAGES[name];
    if (!src) src = name;
    const parts = [];
    if (width) parts.push(`width:${width}px`);
    if (height) parts.push(`height:${height}px`);
    const wrapStyle = parts.length ? ` style="${parts.join(';')}"` : '';
    return `<div class="mockup-img-wrap"${wrapStyle}>${imgWithFallback(src, name, width, height)}</div>`;
  }

  function renderSingle(q, wrap) {
    const order = state.shuffleOrders[q.id] || q.options.map((_, i) => i);
    const isImageOpts = q.options.some(o => typeof o === 'string' && o.startsWith('img:'));
    const locked = isQuestionLocked(q);
    const answer = state.answers[q.id];

    let inner = '';
    if (isImageOpts) {
      inner += '<div class="option-grid-image">';
      order.forEach(i => {
        const opt = q.options[i];
        const url = opt.replace('img:', '');
        const sel = answer === i;
        let resultClass = '';
        let badge = '';
        if (locked) {
          if (i === q.answer) {
            resultClass = 'answer-correct';
            badge = sel ? feedbackImageHTML('correct') : statusIconHTML('correct');
          } else if (sel) {
            resultClass = 'answer-wrong';
            badge = feedbackImageHTML('wrong');
          }
        }
        const cardStyle = q.imageWidth ? ` style="width:${q.imageWidth}px"` : '';
        inner += `<div class="option-image-card ${sel ? 'selected' : ''} ${resultClass}" data-i="${i}"${cardStyle} aria-disabled="${locked}">
          ${badge}
          ${imgWithFallback(url, 'option ' + (i + 1), q.imageWidth, q.imageHeight)}
          <input type="radio" name="single${q.id}" ${sel ? 'checked' : ''} ${locked ? 'disabled' : ''} style="pointer-events:none;">
        </div>`;
      });
      inner += '</div>';
    } else {
      inner += '<div class="option-list">';
      order.forEach(i => {
        const opt = q.options[i];
        const hasImg = typeof opt === 'string' && /<img\b/i.test(opt);
        const sel = answer === i;
        let resultClass = '';
        let badge = '';
        if (locked) {
          if (i === q.answer) {
            resultClass = 'answer-correct';
            badge = sel ? feedbackImageHTML('correct') : statusIconHTML('correct');
          } else if (sel) {
            resultClass = 'answer-wrong';
            badge = feedbackImageHTML('wrong');
          }
        }
        inner += `<label class="option-row ${hasImg ? 'option-has-image' : ''} ${sel ? 'selected' : ''} ${resultClass}" data-i="${i}" aria-disabled="${locked}">
          <input type="radio" name="single${q.id}" ${sel ? 'checked' : ''} ${locked ? 'disabled' : ''}>
          <span class="opt-label">${opt}</span>
          ${badge}
        </label>`;
      });
      inner += '</div>';
    }
    const mediaSrc = q.mockup || q.image || '';
    const mockup = mediaSrc ? `<div class="single-media-box">${mockupHTML(mediaSrc, q.imageWidth, q.imageHeight)}</div>` : '';
    wrap.innerHTML = mockup ? `<div class="single-with-media">${mockup}<div>${inner}</div></div>` : inner;
    wrap.querySelectorAll('[data-i]').forEach(el => {
      el.addEventListener('click', () => {
        if (isQuestionLocked(q)) return;
        state.answers[q.id] = parseInt(el.getAttribute('data-i'), 10);
        state.feedbackShown = false;
        saveSession();
        renderContent(q);
        renderDots(q);
      });
    });
  }

  function renderMultiple(q, wrap) {
    const order = state.shuffleOrders[q.id] || q.options.map((_, i) => i);
    const cur = Array.isArray(state.answers[q.id]) ? state.answers[q.id] : [];
    const locked = isQuestionLocked(q);
    const correctList = getMultipleAnswers(q);
    const requiredCount = correctList.length;

    let inner = '<div class="option-list">';
    order.forEach(i => {
      const opt = q.options[i];
      const hasImg = typeof opt === 'string' && /<img\b/i.test(opt);
      const sel = cur.includes(i);
      let resultClass = '';
      let badge = '';
      if (locked) {
        if (correctList.includes(i)) {
          resultClass = 'answer-correct';
          badge = sel ? feedbackImageHTML('correct') : statusIconHTML('correct');
        } else if (sel) {
          resultClass = 'answer-wrong';
          badge = feedbackImageHTML('wrong');
        }
      }
      inner += `<label class="option-row ${hasImg ? 'option-has-image' : ''} ${sel ? 'selected' : ''} ${resultClass}" data-i="${i}" aria-disabled="${locked}">
        <input type="checkbox" ${sel ? 'checked' : ''} ${locked ? 'disabled' : ''}>
        <span class="opt-label">${opt}</span>
        ${badge}
      </label>`;
    });
    inner += '</div>';
    if (!locked && requiredCount > 0) {
      inner += `<div class="answer-progress">Đã chọn <strong>${cur.length}/${requiredCount}</strong> đáp án</div>`;
    }
    const mediaHtml = questionMediaHTML(q);
    wrap.innerHTML = mediaHtml ? `${mediaHtml}${inner}` : inner;
    wrap.querySelectorAll('[data-i]').forEach(el => {
      el.addEventListener('click', e => {
        e.preventDefault();
        if (isQuestionLocked(q)) return;
        const i = parseInt(el.getAttribute('data-i'), 10);
        const arr = Array.isArray(state.answers[q.id]) ? state.answers[q.id].slice() : [];
        const idx = arr.indexOf(i);
        if (idx >= 0) {
          arr.splice(idx, 1);
        } else {
          if (requiredCount > 0 && arr.length >= requiredCount) return;
          arr.push(i);
        }
        state.answers[q.id] = arr;
        state.feedbackShown = false;
        saveSession();
        renderContent(q);
        renderDots(q);
      });
    });
  }

  function renderTF(q, wrap) {
    const cur = state.answers[q.id];
    const order = state.shuffleOrders[q.id] || [0, 1];
    const locked = isQuestionLocked(q);
    const trueState = locked ? (q.answer === true ? 'correct' : (cur === true ? 'wrong' : '')) : '';
    const falseState = locked ? (q.answer === false ? 'correct' : (cur === false ? 'wrong' : '')) : '';
    const trueBadge = trueState ? (cur === true ? feedbackImageHTML(trueState) : statusIconHTML(trueState)) : '';
    const falseBadge = falseState ? (cur === false ? feedbackImageHTML(falseState) : statusIconHTML(falseState)) : '';
    const btns = [
      `<div class="tf-btn ${cur === true ? 'selected' : ''} ${trueState ? 'answer-' + trueState : ''}" data-v="true" aria-disabled="${locked}"><span>Đúng</span>${trueBadge}</div>`,
      `<div class="tf-btn ${cur === false ? 'selected' : ''} ${falseState ? 'answer-' + falseState : ''}" data-v="false" aria-disabled="${locked}"><span>Sai</span>${falseBadge}</div>`
    ];
    const mediaHtml = questionMediaHTML(q);
    wrap.innerHTML = `${mediaHtml}<div class="tf-buttons">${order.map(i => btns[i]).join('')}</div>`;
    wrap.querySelectorAll('[data-v]').forEach(el => {
      el.addEventListener('click', () => {
        if (isQuestionLocked(q)) return;
        state.answers[q.id] = el.getAttribute('data-v') === 'true';
        state.feedbackShown = false;
        saveSession();
        renderContent(q);
      });
    });
  }

  function renderGroupTF(q, wrap) {
    const order = state.shuffleOrders[q.id] || q.items.map((_, i) => i);
    const cur = state.answers[q.id] || {};
    const locked = isQuestionLocked(q);
    let html = `<table class="group-tf-table"><thead><tr><th style="text-align:left;">&nbsp;</th><th>${q.labels[0]}</th><th>${q.labels[1]}</th>${locked ? '<th class="gtf-status-col"></th>' : ''}</tr></thead><tbody>`;
    order.forEach(i => {
      const item = q.items[i], val = cur[i];
      const rowOk = val === item.isTrue;
      const trueClass = locked ? (item.isTrue === true ? 'answer-correct' : (val === true ? 'answer-wrong' : '')) : '';
      const falseClass = locked ? (item.isTrue === false ? 'answer-correct' : (val === false ? 'answer-wrong' : '')) : '';
      const rowClass = locked ? (rowOk ? 'gtf-row-correct' : 'gtf-row-wrong') : '';
      html += `<tr class="${rowClass}"><td class="statement">${item.text}</td>
        <td><div class="gtf-choice"><span class="gtf-radio ${val === true ? 'checked' : ''} ${trueClass}" data-i="${i}" data-v="true" aria-disabled="${locked}"></span></div></td>
        <td><div class="gtf-choice"><span class="gtf-radio ${val === false ? 'checked' : ''} ${falseClass}" data-i="${i}" data-v="false" aria-disabled="${locked}"></span></div></td>
        ${locked ? `<td class="gtf-status-cell">${feedbackImageHTML(rowOk ? 'correct' : 'wrong', 'compact')}</td>` : ''}
      </tr>`;
    });
    html += '</tbody></table>';
    const mediaHtml = questionMediaHTML(q);
    wrap.innerHTML = mediaHtml ? `${mediaHtml}${html}` : html;
    wrap.querySelectorAll('[data-i]').forEach(el => {
      el.addEventListener('click', () => {
        if (isQuestionLocked(q)) return;
        const i = parseInt(el.getAttribute('data-i'), 10);
        const v = el.getAttribute('data-v') === 'true';
        const cur2 = state.answers[q.id] ? Object.assign({}, state.answers[q.id]) : {};
        cur2[i] = v;
        state.answers[q.id] = cur2;
        state.feedbackShown = false;
        saveSession();
        renderContent(q);
        renderDots(q);
      });
    });
  }

  /* =========================================================
     MATCH QUESTION & SPLITTER (TỶ LỆ MẶC ĐỊNH 3 : 5 : 3)
     ========================================================= */
  const DEFAULT_MATCH_SPLIT_RATIO = 3 / 11; // Trái 3 phần, Phải 8 phần (5 : 3) => 3 : 5 : 3
  let dragLeftIndex = null;
  let selectedLeftIndex = null;
  let matchSplitRatio = DEFAULT_MATCH_SPLIT_RATIO;
  let lastMatchQuestionId = null;

  function setupMatchSplitter(matchWrap, questionId) {
    const splitter = matchWrap ? matchWrap.querySelector('.match-splitter') : null;
    if (!splitter) return;

    if (lastMatchQuestionId !== questionId) {
      matchSplitRatio = DEFAULT_MATCH_SPLIT_RATIO;
      lastMatchQuestionId = questionId;
    }

    const minRatio = 0.2;
    const maxRatio = 0.7;
    const updateSplit = ratio => {
      matchSplitRatio = Math.max(minRatio, Math.min(maxRatio, ratio));
      matchWrap.style.gridTemplateColumns = `minmax(0, ${matchSplitRatio}fr) 12px minmax(0, ${1 - matchSplitRatio}fr)`;
      splitter.setAttribute('aria-valuenow', String(Math.round(matchSplitRatio * 100)));
    };
    const updateFromPointer = event => {
      const rect = matchWrap.getBoundingClientRect();
      const availableWidth = rect.width - splitter.offsetWidth;
      if (availableWidth <= 0) return;
      updateSplit((event.clientX - rect.left - splitter.offsetWidth / 2) / availableWidth);
    };

    updateSplit(matchSplitRatio);
    splitter.addEventListener('pointerdown', event => {
      if (event.button !== 0) return;
      event.preventDefault();
      splitter.classList.add('dragging');
      splitter.setPointerCapture(event.pointerId);
      updateFromPointer(event);
    });
    splitter.addEventListener('pointermove', event => {
      if (splitter.hasPointerCapture(event.pointerId)) updateFromPointer(event);
    });
    const finishDrag = event => {
      if (splitter.hasPointerCapture(event.pointerId)) splitter.releasePointerCapture(event.pointerId);
      splitter.classList.remove('dragging');
    };
    splitter.addEventListener('pointerup', finishDrag);
    splitter.addEventListener('pointercancel', finishDrag);
    splitter.addEventListener('keydown', event => {
      const step = event.shiftKey ? 0.1 : 0.03;
      if (event.key === 'ArrowLeft') updateSplit(matchSplitRatio - step);
      else if (event.key === 'ArrowRight') updateSplit(matchSplitRatio + step);
      else return;
      event.preventDefault();
      event.stopPropagation();
    });
  }

  function renderMatch(q, wrap) {
    const orders = state.shuffleOrders[q.id] || {
      left: q.left.map((_, i) => i),
      right: q.right.map((_, i) => i)
    };
    const leftOrder = orders.left, rightOrder = orders.right;
    const cur = state.answers[q.id] || {};
    const locked = isQuestionLocked(q);
    selectedLeftIndex = (selectedLeftIndex !== null && cur[selectedLeftIndex] === undefined) ? selectedLeftIndex : null;

    const leftHeading = q.leftTitle || 'Định nghĩa';
    const rightHeading = q.rightTitle || (q.left.length && q.right.some(r => r.capacity > 1) ? 'Thể loại' : 'Thuật ngữ');
    const slotPlaceholder = q.slotPlaceholder || 'Định nghĩa';

    let html = `<div class="match-wrap">
      <div class="match-col left-col">
        <h3>${escapeHTML(leftHeading)}</h3>
        <div class="left-items">`;
    leftOrder.forEach(li => {
      const txt = q.left[li];
      const used = cur[li] !== undefined;
      const sel = selectedLeftIndex === li;
      const st = locked && used ? (cur[li] === q.correctMap[li] ? 'correct' : 'wrong') : '';
      html += `<div class="left-item ${used ? 'used' : ''} ${sel ? 'selected' : ''} ${st ? 'answer-' + st : ''}" draggable="${!used && !locked}" data-li="${li}" aria-disabled="${locked}"><span>${txt}</span>${statusIconHTML(st)}</div>`;
    });
    html += `</div></div>
      <div class="match-splitter" role="separator" tabindex="0" aria-label="Điều chỉnh độ rộng hai cột" aria-orientation="vertical" aria-valuemin="25" aria-valuemax="75" aria-valuenow="50"></div>
      <div class="match-col right-col">
        <h3>${escapeHTML(rightHeading)}</h3>`;

    const oneToOne = q.right.every(r => r.capacity === 1);
    if (oneToOne) {
      rightOrder.forEach(ri => {
        const r = q.right[ri];
        const filledLeft = Object.keys(cur).find(li => cur[li] === ri);
        const text = filledLeft !== undefined ? q.left[filledLeft] : slotPlaceholder;
        const slotState = locked && filledLeft !== undefined
          ? (cur[filledLeft] === q.correctMap[filledLeft] ? 'correct' : 'wrong')
          : '';
        html += `<div class="right-group-inline">
          <div class="right-group-label-inline">${r.label}</div>
          <div class="drop-slot ${filledLeft !== undefined ? 'filled' : ''} ${slotState}" data-ri="${ri}"><span>${text}</span>${feedbackImageHTML(slotState, 'compact')}</div>
        </div>`;
      });
    } else {
      html += '<div class="right-groups-row">';
      rightOrder.forEach(ri => {
        const r = q.right[ri];
        html += `<div class="right-group"><div class="right-group-label-col">${r.label}</div>`;
        for (let slot = 0; slot < r.capacity; slot++) {
          const filledLeft = Object.keys(cur).filter(li => cur[li] === ri)[slot];
          const text = filledLeft !== undefined ? q.left[filledLeft] : slotPlaceholder;
          const slotState = locked && filledLeft !== undefined
            ? (cur[filledLeft] === q.correctMap[filledLeft] ? 'correct' : 'wrong')
            : '';
          html += `<div class="drop-slot ${filledLeft !== undefined ? 'filled' : ''} ${slotState}" data-ri="${ri}" data-slot="${slot}" data-filledli="${filledLeft !== undefined ? filledLeft : ''}"><span>${text}</span>${feedbackImageHTML(slotState, 'compact')}</div>`;
        }
        html += '</div>';
      });
      html += '</div>';
    }
    html += '</div></div>';
    wrap.innerHTML = html;
    setupMatchSplitter(wrap.querySelector('.match-wrap'), q.id);

    wrap.querySelectorAll('.left-item').forEach(el => {
      const li = parseInt(el.getAttribute('data-li'), 10);
      if (el.classList.contains('used') || locked) return;
      el.addEventListener('click', () => {
        selectedLeftIndex = (selectedLeftIndex === li) ? null : li;
        renderContent(q);
      });
      el.addEventListener('dragstart', e => {
        dragLeftIndex = li;
        el.classList.add('dragging');
        e.dataTransfer.setData('text/plain', String(li));
      });
      el.addEventListener('dragend', () => {
        el.classList.remove('dragging');
        dragLeftIndex = null;
      });
    });

    wrap.querySelectorAll('.drop-slot').forEach(el => {
      const ri = parseInt(el.getAttribute('data-ri'), 10);
      el.addEventListener('dragover', e => {
        if (locked) return;
        e.preventDefault();
        el.classList.add('drag-over');
      });
      el.addEventListener('dragleave', () => el.classList.remove('drag-over'));
      el.addEventListener('drop', e => {
        if (locked) return;
        e.preventDefault();
        el.classList.remove('drag-over');
        const li = dragLeftIndex !== null ? dragLeftIndex : parseInt(e.dataTransfer.getData('text/plain'), 10);
        placeMatch(q, li, ri);
      });
      el.addEventListener('click', () => {
        if (locked) return;
        const filledAttr = el.getAttribute('data-filledli');
        if (el.classList.contains('filled')) {
          const cur2 = Object.assign({}, state.answers[q.id] || {});
          const liToRemove = filledAttr !== '' && filledAttr !== null
            ? parseInt(filledAttr, 10)
            : Object.keys(cur2).find(li => cur2[li] === ri);
          if (liToRemove !== undefined) delete cur2[liToRemove];
          state.answers[q.id] = cur2;
          state.feedbackShown = false;
          saveSession();
          renderContent(q);
          renderDots(q);
          return;
        }
        if (selectedLeftIndex !== null) {
          placeMatch(q, selectedLeftIndex, ri);
          selectedLeftIndex = null;
        }
      });
    });
  }

  function placeMatch(q, li, ri) {
    if (isQuestionLocked(q)) return;
    if (li === null || li === undefined || isNaN(li)) return;
    const cur = Object.assign({}, state.answers[q.id] || {});
    const capacity = q.right[ri].capacity;
    const usedInRi = Object.keys(cur).filter(k => cur[k] === ri).length;
    if (usedInRi >= capacity) return;
    cur[li] = ri;
    state.answers[q.id] = cur;
    state.feedbackShown = false;
    saveSession();
    renderContent(q);
    renderDots(q);
  }

  let positionResizeObserver = null;
  let reviewResizeObserver = null;

  function disconnectPositionObserver() {
    if (positionResizeObserver) {
      positionResizeObserver.disconnect();
      positionResizeObserver = null;
    }
  }

  function disconnectReviewObserver() {
    if (reviewResizeObserver) {
      reviewResizeObserver.disconnect();
      reviewResizeObserver = null;
    }
  }

  function resolvePositionImageSrc(q) {
    if (!q) return '';
    if (q.image) return q.image;
    if (q.mockup) return IMAGES[q.mockup] || q.mockup;
    return '';
  }

  function getQuestionRevealTargets(q) {
    if (!q) return [];
    if (Array.isArray(q.targets) && q.targets.length > 0) return q.targets;
    return q.target ? [q.target] : [];
  }

  function getQuestionHitTargets(q) {
    const list = getQuestionRevealTargets(q).slice();
    if (q && Array.isArray(q.extraHitTargets) && q.extraHitTargets.length > 0) {
      q.extraHitTargets.forEach(t => { if (t) list.push(t); });
    }
    return list;
  }

  function isPointInQuestionTargets(pt, q) {
    if (!pt || !q) return false;
    const targets = getQuestionHitTargets(q);
    return targets.some(t => isPointInTarget(pt, t));
  }

  function syncPositionOverlay(area) {
    if (!area) return;
    const img = area.querySelector('img.position-base-img');
    const overlay = area.querySelector('.position-overlay-layer');
    if (!img || !overlay) return;
    const cs = window.getComputedStyle(img);
    const w = parseFloat(cs.width) || img.offsetWidth;
    const h = parseFloat(cs.height) || img.offsetHeight;
    if (w > 0 && h > 0) {
      overlay.style.left = img.offsetLeft + 'px';
      overlay.style.top = img.offsetTop + 'px';
      overlay.style.width = w + 'px';
      overlay.style.height = h + 'px';
    }
  }

  function syncAllPositionOverlays() {
    document.querySelectorAll('.position-target-area').forEach(syncPositionOverlay);
  }

  function bindPositionStageSync(area, isReview) {
    const img = area ? area.querySelector('img.position-base-img') : null;
    if (!img) return;
    const sync = () => syncPositionOverlay(area);
    if (img.complete && img.naturalWidth > 0) {
      sync();
    }
    img.addEventListener('load', () => {
      sync();
      requestAnimationFrame(sync);
    });
    if (typeof ResizeObserver === 'function') {
      if (isReview) {
        disconnectReviewObserver();
        reviewResizeObserver = new ResizeObserver(sync);
        reviewResizeObserver.observe(img);
      } else {
        disconnectPositionObserver();
        positionResizeObserver = new ResizeObserver(sync);
        positionResizeObserver.observe(img);
      }
    }
    requestAnimationFrame(sync);
  }

  function renderPositionOverlays(q, area) {
    const overlay = area ? area.querySelector('.position-overlay-layer') : null;
    if (!overlay) return;
    overlay.innerHTML = '';

    const pos = state.clickPos[q.id];
    const locked = isQuestionLocked(q);
    area.classList.toggle('is-locked', locked);

    if (locked) {
      getQuestionRevealTargets(q).forEach(t => {
        const reveal = document.createElement('div');
        reveal.className = 'target-reveal';
        reveal.style.left = t.x + '%';
        reveal.style.top = t.y + '%';
        reveal.style.width = t.w + '%';
        reveal.style.height = t.h + '%';
        overlay.appendChild(reveal);
      });
    }

    if (pos) {
      const marker = document.createElement('div');
      const ok = isPointInQuestionTargets(pos, q);
      marker.className = 'click-marker' + (locked ? (ok ? ' correct' : ' wrong') : '');
      marker.style.left = pos.x + '%';
      marker.style.top = pos.y + '%';
      if (locked) {
        marker.innerHTML = icon(ok ? 'check' : 'x', { size: 13, strokeWidth: 3 });
        const fbImg = document.createElement('img');
        const flipLeft = pos.x > 82 ? ' flip-left' : '';
        fbImg.className = `ans-feedback-img click-marker-feedback ${ok ? 'correct' : 'wrong'}${flipLeft}`;
        fbImg.src = TRAINING_FEEDBACK_IMAGES[ok ? 'correct' : 'wrong'];
        fbImg.alt = ok ? 'Đúng' : 'Chưa đúng';
        fbImg.draggable = false;
        fbImg.style.left = pos.x + '%';
        fbImg.style.top = Math.max(8, Math.min(92, pos.y)) + '%';
        overlay.appendChild(fbImg);
      }
      overlay.appendChild(marker);
    }

    syncPositionOverlay(area);
  }

  function renderPosition(q, wrap) {
    const src = resolvePositionImageSrc(q);
    const label = 'position-image-' + q.id;
    const imgHtml = src
      ? `<img class="position-base-img" src="${escapeHTML(src)}" alt="${escapeHTML(label)}" data-key="${escapeHTML(label)}" draggable="false" onload="window.__onQuizImgLoad && window.__onQuizImgLoad()" onerror="window.__imgFallback(this)">`
      : `<div class="img-missing">Chưa gắn ảnh cho câu hỏi vị trí #${q.id}</div>`;
    wrap.innerHTML = `<div class="position-wrap"><div class="position-target-area" id="posArea">${imgHtml}<div class="position-overlay-layer" id="posOverlay"></div></div></div>`;
    const area = document.getElementById('posArea');
    if (!area) return;

    renderPositionOverlays(q, area);
    bindPositionStageSync(area, false);

    area.addEventListener('click', e => {
      if (isQuestionLocked(q)) return;
      const img = area.querySelector('img.position-base-img');
      if (!img) return;
      const rect = img.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      if (e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom) {
        return;
      }
      const x = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
      const y = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100));
      state.clickPos[q.id] = { x, y };
      state.answers[q.id] = { x, y };
      state.feedbackShown = false;
      saveSession();
      renderPositionOverlays(q, area);
      const wrapEl = document.getElementById('contentWrap');
      if (wrapEl) {
        wrapEl.classList.remove('needs-answer-pulse');
        const oldBar = wrapEl.querySelector('.visual-feedback-bar');
        if (oldBar) oldBar.remove();
      }
      renderDots(q);
    });
  }

  /* =========================================================
     CHẤM ĐIỂM & KẾT QUẢ
     ========================================================= */
  function isPointInTarget(pt, target) {
    if (!pt || !target) return false;
    return pt.x >= target.x && pt.x <= target.x + target.w &&
           pt.y >= target.y && pt.y <= target.y + target.h;
  }

  function evaluateQuestion(q) {
    const a = state.answers[q.id];
    if (q.type === 'single' || q.type === 'tf') {
      const correct = a === q.answer;
      return { correctUnits: correct ? 1 : 0, totalUnits: 1, fullyCorrect: correct };
    }
    if (q.type === 'multiple') {
      if (!Array.isArray(a)) return { correctUnits: 0, totalUnits: 1, fullyCorrect: false };
      const setA = new Set(a);
      const setB = new Set(getMultipleAnswers(q));
      const equal = setA.size === setB.size && [...setA].every(v => setB.has(v));
      return { correctUnits: equal ? 1 : 0, totalUnits: 1, fullyCorrect: equal };
    }
    if (q.type === 'group_tf') {
      let correctUnits = 0;
      q.items.forEach((it, i) => { if (a && a[i] === it.isTrue) correctUnits++; });
      return { correctUnits, totalUnits: q.items.length, fullyCorrect: correctUnits === q.items.length };
    }
    if (q.type === 'match') {
      let correctUnits = 0;
      q.left.forEach((_, li) => { if (a && a[li] === q.correctMap[li]) correctUnits++; });
      return { correctUnits, totalUnits: q.left.length, fullyCorrect: correctUnits === q.left.length };
    }
    if (q.type === 'position') {
      const correct = a ? isPointInQuestionTargets(a, q) : false;
      return { correctUnits: correct ? 1 : 0, totalUnits: 1, fullyCorrect: correct };
    }
    return { correctUnits: 0, totalUnits: 1, fullyCorrect: false };
  }

  function computeScore() {
    let correctUnits = 0, totalUnits = 0;
    const wrongQuestions = [];
    quizData.forEach(q => {
      const r = evaluateQuestion(q);
      totalUnits += 1;
      if (r.fullyCorrect) correctUnits += 1;
      else wrongQuestions.push(q);
    });
    return { correctUnits, totalUnits, wrongQuestions };
  }

  function openSummary() {
    const grid = document.getElementById('summaryGrid');
    grid.innerHTML = '';
    quizData.forEach((q, i) => {
      const cell = document.createElement('div');
      cell.className = 'summary-cell' + (isAnswered(q) ? ' answered' : '') + (i === state.current ? ' current' : '');
      cell.textContent = i + 1;
      cell.addEventListener('click', () => {
        state.current = i;
        state.feedbackShown = !isTestingMode && isQuestionLocked(currentQuestion());
        document.getElementById('summaryModal').classList.add('hidden');
        saveSession();
        render();
      });
      grid.appendChild(cell);
    });
    document.getElementById('summaryModal').classList.remove('hidden');
  }

  function confirmAndFinish() {
    const unansweredCount = quizData.filter(q => !isAnswered(q)).length;
    if (unansweredCount === 0) {
      finishQuiz();
      return;
    }
    document.getElementById('confirmSubmitText').textContent =
      `Bạn còn ${unansweredCount} câu chưa trả lời trong tổng số ${quizData.length} câu.`;
    document.getElementById('confirmSubmitModal').classList.remove('hidden');
  }

  function finishQuiz() {
    state.finished = true;
    clearInterval(state.timerHandle);
    clearSavedSession();
    document.getElementById('quiz-screen').classList.add('hidden');
    document.getElementById('resultScreen').classList.remove('hidden');
    renderResult();

    if (isTestingMode) {
      const { correctUnits, totalUnits } = computeScore();
      const pct = totalUnits > 0 ? (correctUnits / totalUnits) * 100 : 0;
      if (pct >= 70) {
        sendQuizResult();
      }
    }
  }

  function resetSendScoreUI() {
    const btn = document.getElementById('btnSendScore');
    const statusEl = document.getElementById('sendStatus');
    if (statusEl) statusEl.innerHTML = '';
    if (btn) {
      btn.classList.toggle('hidden', !SERVER_CONFIG.url);
      btn.disabled = false;
      btn.style.opacity = '1';
      btn.innerHTML = `${icon('send', { size: 16 })} <span>Nộp bài</span>`;
    }
  }

  function splitFullName(fullName) {
    const parts = (fullName || '').trim().split(/\s+/).filter(Boolean);
    if (parts.length === 0) return { hoTenDem: '', ten: '' };
    const ten = parts.pop();
    return { hoTenDem: parts.join(' '), ten };
  }

  function formatDateVN(d) {
    const dd = String(d.getDate()).padStart(2, '0');
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    return `${dd}/${mm}/${d.getFullYear()}`;
  }

  function formatTimeVN(d) {
    const hh = String(d.getHours()).padStart(2, '0');
    const mi = String(d.getMinutes()).padStart(2, '0');
    return `${hh}:${mi}`;
  }

  function formatDuration(totalSeconds) {
    const s = Math.max(0, Math.round(totalSeconds));
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const sec = s % 60;
    let out = '';
    if (h > 0) out += h + 'h';
    if (h > 0 || m > 0) out += String(m).padStart(h > 0 ? 2 : 1, '0') + 'p';
    out += sec + 's';
    return out;
  }

  function sendQuizResult() {
    const statusEl = document.getElementById('sendStatus');
    const btn = document.getElementById('btnSendScore');
    if (!SERVER_CONFIG.url) {
      if (statusEl) {
        statusEl.innerHTML = `${icon('alert-triangle', { size: 15 })} <span>Chưa cấu hình URL gửi dữ liệu.</span>`;
        statusEl.style.color = 'var(--red)';
      }
      return;
    }
    if (state.hasSubmitted) {
      if (statusEl) {
        statusEl.innerHTML = `${icon('check-circle', { size: 15 })} <span>Bài làm đã được nộp trước đó.</span>`;
        statusEl.style.color = 'var(--green)';
      }
      return;
    }

    const { correctUnits, totalUnits } = computeScore();
    const pct = totalUnits > 0 ? Math.round((correctUnits / totalUnits) * 100) : 0;
    const fileName = SERVER_CONFIG.fileName || `${lessonId || 'quiz'}_${mode}`;

    const questionDetails = quizData.map((q, idx) => {
      const result = evaluateQuestion(q);
      return {
        questionNumber: idx + 1,
        questionId: q.id,
        questionType: q.type,
        questionText: q.question.substring(0, 50) + (q.question.length > 50 ? '...' : ''),
        isCorrect: result.fullyCorrect,
        score: result.correctUnits + '/' + result.totalUnits
      };
    });

    const now = new Date();
    const { hoTenDem, ten } = splitFullName(state.studentName);
    const durationSeconds = TOTAL_TIME - state.timeLeft;
    const dateStr = formatDateVN(now);
    const timeStr = formatTimeVN(now);
    const durationStr = formatDuration(durationSeconds);

    const payload = {
      school: state.studentSchool || SERVER_CONFIG.schoolName || '',
      hoTenDem,
      ten,
      studentClass: state.studentClass || '(Chưa chọn lớp)',
      fileName,
      score: `${correctUnits}`,
      dateStr,
      timeStr,
      durationStr,
      studentName: state.studentName || '(Chưa nhập tên)',
      percentage: `${pct}%`,
      totalCorrect: correctUnits,
      totalQuestions: totalUnits,
      timestamp: now.toISOString(),
      timeSpent: durationSeconds,
      questionDetails,
      rawAnswers: state.answers
    };

    if (btn) {
      btn.disabled = true;
      btn.innerHTML = `${icon('loader', { size: 16, className: 'spin-icon' })} <span>Đang gửi...</span>`;
    }
    if (statusEl) {
      statusEl.innerHTML = `${icon('loader', { size: 15, className: 'spin-icon' })} <span>Đang nộp bài tới giáo viên...</span>`;
      statusEl.style.color = '#666';
    }

    fetch(SERVER_CONFIG.url, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'application/json;charset=utf-8' },
      body: JSON.stringify(payload)
    })
      .then(() => {
        state.hasSubmitted = true;
        recordSubmissionHistory({
          dateKey: getTodayKey(now),
          timestampMs: now.getTime(),
          dateStr,
          timeStr,
          durationStr,
          studentName: state.studentName,
          studentClass: state.studentClass,
          studentSchool: state.studentSchool,
          lessonId,
          lessonTitle: lessonTitleText,
          fileName,
          mode,
          totalCorrect: correctUnits,
          totalQuestions: totalUnits,
          percentage: `${pct}%`
        });
        if (statusEl) {
          statusEl.innerHTML = `${icon('check-circle', { size: 15 })} <span>Nộp bài thành công! Giáo viên đã nhận được kết quả.</span>`;
          statusEl.style.color = 'var(--green)';
        }
        if (btn) {
          btn.disabled = false;
          btn.innerHTML = `${icon('check-circle', { size: 16 })} <span>Đã nộp</span>`;
          btn.style.opacity = '0.75';
        }
      })
      .catch(() => {
        if (statusEl) {
          statusEl.innerHTML = `${icon('alert-triangle', { size: 15 })} <span>Nộp bài thất bại, vui lòng thử lại.</span>`;
          statusEl.style.color = 'var(--red)';
        }
        if (btn) {
          btn.disabled = false;
          btn.style.opacity = '1';
          btn.innerHTML = `${icon('send', { size: 16 })} <span>Nộp lại bài</span>`;
        }
      });
  }

  function renderResult() {
    const { correctUnits, totalUnits, wrongQuestions } = computeScore();
    const pct = totalUnits > 0 ? Math.round((correctUnits / totalUnits) * 100) : 0;
    const perfect = correctUnits === totalUnits;

    resetSendScoreUI();
    updateAllHistoryUI();

    document.getElementById('trophyBox').innerHTML = perfect
      ? `<div class="trophy-badge">${icon('trophy', { size: 48, strokeWidth: 2 })}</div>`
      : '';
    document.getElementById('scoreBig').textContent = `${correctUnits}/${totalUnits} điểm (${pct}%)`;
    document.getElementById('scoreSub').textContent = perfect
      ? 'Xuất sắc! Bạn đã đạt điểm tuyệt đối.'
      : `Bạn đã trả lời đúng ${correctUnits} trên tổng số ${totalUnits} phần.`;

    const wrongList = document.getElementById('wrongList');
    if (wrongQuestions.length === 0) {
      wrongList.innerHTML = '';
    } else {
      let html = `<h3 class="wrong-list-title">${icon('file-text', { size: 18 })} <span>Xem lại các câu chưa chính xác</span></h3>`;
      wrongQuestions.forEach(q => {
        const idx = quizData.findIndex(x => x.id === q.id);
        html += `<div class="wrong-item">
          <div class="wq-text">Câu ${idx + 1}: ${q.question}</div>
          <button type="button" data-id="${q.id}">${icon('eye', { size: 14 })} <span>Xem lại</span></button>
        </div>`;
      });
      wrongList.innerHTML = html;
      wrongList.querySelectorAll('button[data-id]').forEach(btn => {
        btn.addEventListener('click', () => {
          const q = quizData.find(x => x.id === parseInt(btn.getAttribute('data-id'), 10));
          if (q) openReview(q);
        });
      });
    }
  }

  function optionLabelText(q, i) {
    const o = q.options[i];
    return o && o.startsWith('img:') ? '(hình ảnh đáp án ' + (i + 1) + ')' : o;
  }

  function openReview(q) {
    const box = document.getElementById('reviewBox');
    const a = state.answers[q.id];
    let html = `<h2 class="review-title">${icon('book-open', { size: 22 })} <span>Xem lại câu hỏi</span></h2><div class="question-text" style="margin-bottom:10px;">${formatQuestionHTML(q.question)}</div>`;

    if (q.type === 'single') {
      html += `<div class="review-answer-line wrong">${icon('x-circle', { size: 16 })} <span>Bạn chọn: ${a !== undefined ? optionLabelText(q, a) : '(chưa trả lời)'}</span></div>`;
      html += `<div class="review-answer-line correct">${icon('check-circle', { size: 16 })} <span>Đáp án đúng: ${optionLabelText(q, q.answer)}</span></div>`;
    } else if (q.type === 'tf') {
      html += `<div class="review-answer-line wrong">${icon('x-circle', { size: 16 })} <span>Bạn chọn: ${a === true ? 'Đúng' : a === false ? 'Sai' : '(chưa trả lời)'}</span></div>`;
      html += `<div class="review-answer-line correct">${icon('check-circle', { size: 16 })} <span>Đáp án đúng: ${q.answer ? 'Đúng' : 'Sai'}</span></div>`;
    } else if (q.type === 'multiple') {
      const correctList = getMultipleAnswers(q);
      const yourTxt = Array.isArray(a) && a.length > 0 ? a.map(i => q.options[i]).join('; ') : '(chưa trả lời)';
      const correctTxt = correctList.map(i => q.options[i]).join('; ');
      html += `<div class="review-answer-line wrong">${icon('x-circle', { size: 16 })} <span>Bạn chọn: ${yourTxt}</span></div>`;
      html += `<div class="review-answer-line correct">${icon('check-circle', { size: 16 })} <span>Đáp án đúng: ${correctTxt}</span></div>`;
    } else if (q.type === 'group_tf') {
      const lblTrue = (Array.isArray(q.labels) && q.labels[0]) ? q.labels[0] : 'Đúng';
      const lblFalse = (Array.isArray(q.labels) && q.labels[1]) ? q.labels[1] : 'Sai';
      q.items.forEach((it, i) => {
        const yourV = a ? a[i] : undefined;
        const ok = yourV === it.isTrue;
        html += `<div class="review-answer-line ${ok ? 'correct' : 'wrong'}">${icon(ok ? 'check-circle' : 'x-circle', { size: 16 })} <span>${it.text} — Bạn: ${yourV === undefined ? '(chưa)' : (yourV ? lblTrue : lblFalse)} | Đúng: ${it.isTrue ? lblTrue : lblFalse}</span></div>`;
      });
    } else if (q.type === 'match') {
      q.left.forEach((txt, li) => {
        const yourRi = a ? a[li] : undefined;
        const correctRi = q.correctMap[li];
        const ok = yourRi === correctRi;
        html += `<div class="review-answer-line ${ok ? 'correct' : 'wrong'}">${icon(ok ? 'check-circle' : 'x-circle', { size: 16 })} <span>${txt} → Bạn: ${yourRi !== undefined ? q.right[yourRi].label : '(chưa)'} | Đúng: ${q.right[correctRi].label}</span></div>`;
      });
    } else if (q.type === 'position') {
      const ok = a ? isPointInQuestionTargets(a, q) : false;
      const src = resolvePositionImageSrc(q);
      const revealHtml = getQuestionRevealTargets(q)
        .map(t => `<div class="target-reveal" style="left:${t.x}%;top:${t.y}%;width:${t.w}%;height:${t.h}%;"></div>`)
        .join('');
      const imgHtml = src
        ? `<img class="position-base-img" src="${escapeHTML(src)}" alt="position-review-${q.id}" draggable="false" onerror="window.__imgFallback(this)">`
        : `<div class="img-missing">Chưa gắn ảnh cho câu hỏi vị trí #${q.id}</div>`;
      html += `<div class="review-answer-line ${ok ? 'correct' : 'wrong'}">${icon(ok ? 'check-circle' : 'x-circle', { size: 16 })} <span>${ok ? 'Bạn đã chọn đúng vị trí.' : 'Bạn đã chọn sai vị trí.'}</span></div>`;
      html += `<div class="position-target-area review-position-stage" id="reviewPosArea">${imgHtml}
        <div class="position-overlay-layer">
          ${revealHtml}
          ${a ? `<div class="click-marker ${ok ? 'correct' : 'wrong'}" style="left:${a.x}%;top:${a.y}%;">${icon(ok ? 'check' : 'x', { size: 12, strokeWidth: 3 })}</div>` : ''}
        </div>
      </div>`;
    }

    html += '<div class="modal-actions"><button type="button" class="btn btn-primary" id="btnCloseReview">Đóng</button></div>';
    box.innerHTML = html;
    document.getElementById('btnCloseReview').addEventListener('click', () => {
      disconnectReviewObserver();
      document.getElementById('reviewModal').classList.add('hidden');
    });
    document.getElementById('reviewModal').classList.remove('hidden');
    const reviewArea = document.getElementById('reviewPosArea');
    if (reviewArea) {
      bindPositionStageSync(reviewArea, true);
    }
  }

  /* =========================================================
     FULLSCREEN
     ========================================================= */
  function isFullscreen() {
    return !!(document.fullscreenElement || document.webkitFullscreenElement || document.msFullscreenElement);
  }
  function enterFullscreen() {
    const el = document.documentElement;
    const req = el.requestFullscreen || el.webkitRequestFullscreen || el.msRequestFullscreen;
    if (req && !isFullscreen()) req.call(el).catch(() => {});
  }
  function exitFullscreen() {
    const exit = document.exitFullscreen || document.webkitExitFullscreen || document.msExitFullscreen;
    if (exit && isFullscreen()) exit.call(document);
  }
  function toggleFullscreen() {
    if (isFullscreen()) exitFullscreen(); else enterFullscreen();
  }
  function updateFullscreenBtn() {
    const btn = document.getElementById('btnFullscreen');
    if (btn) {
      btn.innerHTML = icon(isFullscreen() ? 'minimize' : 'maximize', { size: 16 });
    }
  }

  /* =========================================================
     GẮN SỰ KIỆN DOM
     ========================================================= */
  function bindEvents() {
    document.getElementById('btnResumeSession').addEventListener('click', () => {
      if (pendingSavedSession) {
        restoreSession(pendingSavedSession);
      }
    });

    document.getElementById('btnDiscardSession').addEventListener('click', () => {
      clearSavedSession();
    });

    document.getElementById('schoolSelect').addEventListener('change', function () {
      const selectedSchool = this.value;
      const studentSelect = document.getElementById('studentSelect');
      document.getElementById('schoolError').textContent = '';
      document.getElementById('classError').textContent = '';
      document.getElementById('studentError').textContent = '';
      document.getElementById('loginError').textContent = '';

      currentClassStudents = [];
      selectedLetter = '';
      studentSelect.innerHTML = '<option value="">-- Vui lòng chọn lớp trước --</option>';
      studentSelect.disabled = true;
      document.getElementById('letterFilter').innerHTML = '';
      updateLoginHistoryBar();

      if (!selectedSchool) {
        document.getElementById('classSelect').innerHTML = '<option value="">-- Vui lòng chọn trường trước --</option>';
        document.getElementById('classSelect').disabled = true;
        return;
      }
      populateClassSelect(selectedSchool);
    });

    document.getElementById('classSelect').addEventListener('change', function () {
      const selectedClass = this.value;
      const selectedSchool = document.getElementById('schoolSelect').value;
      const studentSelect = document.getElementById('studentSelect');
      document.getElementById('classError').textContent = '';
      document.getElementById('studentError').textContent = '';
      document.getElementById('loginError').textContent = '';

      selectedLetter = '';

      if (!selectedClass) {
        currentClassStudents = [];
        studentSelect.innerHTML = '<option value="">-- Vui lòng chọn lớp trước --</option>';
        studentSelect.disabled = true;
        document.getElementById('letterFilter').innerHTML = '';
        updateLoginHistoryBar();
        return;
      }
      currentClassStudents = studentData.filter(s => s.class === selectedClass && (!selectedSchool || s.school === selectedSchool));
      renderLetterFilter();
      renderStudentOptions(currentClassStudents);
    });

    document.getElementById('studentSelect').addEventListener('change', () => {
      document.getElementById('studentError').textContent = '';
      document.getElementById('loginError').textContent = '';
      updateLoginHistoryBar();
    });

    document.getElementById('btnLoginHistory').addEventListener('click', () => openHistoryModal());
    document.getElementById('btnOpenHistory').addEventListener('click', () => openHistoryModal());
    document.getElementById('btnResultHistory').addEventListener('click', () => openHistoryModal());
    document.getElementById('btnCloseHistory').addEventListener('click', () => {
      document.getElementById('historyModal').classList.add('hidden');
    });
    document.getElementById('historyModal').addEventListener('click', e => {
      if (e.target === e.currentTarget) {
        document.getElementById('historyModal').classList.add('hidden');
      }
    });

    document.getElementById('btnStartQuiz').addEventListener('click', () => {
      const schoolSelect = document.getElementById('schoolSelect');
      const classSelect = document.getElementById('classSelect');
      const studentSelect = document.getElementById('studentSelect');
      document.getElementById('schoolError').textContent = '';
      document.getElementById('classError').textContent = '';
      document.getElementById('studentError').textContent = '';
      document.getElementById('loginError').textContent = '';

      const schoolGroupVisible = !document.getElementById('schoolGroup').classList.contains('hidden');
      const selectedSchool = schoolSelect.value;
      const selectedClass = classSelect.value;
      const selectedStudent = studentSelect.value;

      if (schoolGroupVisible && !selectedSchool) {
        document.getElementById('schoolError').textContent = 'Vui lòng chọn trường';
        return;
      }
      if (!selectedClass) {
        document.getElementById('classError').textContent = 'Vui lòng chọn lớp';
        return;
      }
      if (!selectedStudent) {
        document.getElementById('studentError').textContent = 'Vui lòng chọn học sinh';
        return;
      }
      const valid = studentData.some(s =>
        s.name === selectedStudent &&
        s.class === selectedClass &&
        (!schoolGroupVisible || s.school === selectedSchool)
      );
      if (!valid) {
        document.getElementById('loginError').textContent = 'Học sinh không hợp lệ. Vui lòng chọn lại.';
        return;
      }

      clearSavedSession();
      state = createInitialState({
        studentName: selectedStudent,
        studentClass: selectedClass,
        studentSchool: selectedSchool || ''
      });

      document.getElementById('loginModal').classList.add('hidden');
      document.getElementById('quiz-screen').classList.remove('hidden');
      renderStudentHeaderBadge();
      updateAllHistoryUI();

      if (!quizData || quizData.length === 0) {
        document.getElementById('questionText').innerHTML =
          '<h3 style="color:var(--red)">Lỗi: Bộ câu hỏi đang trống.</h3>';
        return;
      }

      quizData = originalQuestions.slice();
      if (isTestingMode) shuffleQuestionsOrder();
      initShuffleOrders();
      initViewportZoom();
      render();
      startTimer();
      saveSession();
    });

    document.getElementById('btnNext').addEventListener('click', () => {
      const q = currentQuestion();
      if (!q) return;

      if (!isTestingMode) {
        if (!isAnswered(q) && !isQuestionLocked(q)) {
          state.feedbackShown = true;
          render();
          return;
        }
        if (!isQuestionLocked(q)) {
          state.lockedQuestions[q.id] = true;
          state.feedbackShown = true;
          saveSession();
          render();
          return;
        }
      }

      if (state.current === quizData.length - 1) {
        confirmAndFinish();
      } else {
        state.current++;
        state.feedbackShown = !isTestingMode && isQuestionLocked(currentQuestion());
        saveSession();
        render();
      }
    });

    document.getElementById('btnBack').addEventListener('click', () => {
      if (state.current > 0) {
        state.current--;
        state.feedbackShown = !isTestingMode && isQuestionLocked(currentQuestion());
        saveSession();
        render();
      }
    });

    document.addEventListener('keydown', e => {
      if (e.key !== 'Enter') return;
      const loginModalOpen = !document.getElementById('loginModal').classList.contains('hidden');
      const summaryOpen = !document.getElementById('summaryModal').classList.contains('hidden');
      const reviewOpen = !document.getElementById('reviewModal').classList.contains('hidden');
      const confirmOpen = !document.getElementById('confirmSubmitModal').classList.contains('hidden');
      const historyOpen = !document.getElementById('historyModal').classList.contains('hidden');
      const quizVisible = !document.getElementById('quiz-screen').classList.contains('hidden');
      if (loginModalOpen || summaryOpen || reviewOpen || confirmOpen || historyOpen || !quizVisible || state.finished) return;
      e.preventDefault();
      document.getElementById('btnNext').click();
    });

    document.getElementById('btnSummary').addEventListener('click', openSummary);
    document.getElementById('btnCloseSummary').addEventListener('click', () => {
      document.getElementById('summaryModal').classList.add('hidden');
    });
    document.getElementById('btnSubmitFromSummary').addEventListener('click', () => {
      document.getElementById('summaryModal').classList.add('hidden');
      confirmAndFinish();
    });

    document.getElementById('btnCancelSubmit').addEventListener('click', () => {
      document.getElementById('confirmSubmitModal').classList.add('hidden');
    });
    document.getElementById('btnConfirmSubmit').addEventListener('click', () => {
      document.getElementById('confirmSubmitModal').classList.add('hidden');
      finishQuiz();
    });

    document.getElementById('btnSendScore').addEventListener('click', sendQuizResult);

    document.getElementById('btnRetry').addEventListener('click', () => {
      clearInterval(state.timerHandle);
      clearSavedSession();
      const keepStudent = {
        studentName: state.studentName,
        studentClass: state.studentClass,
        studentSchool: state.studentSchool
      };
      state = createInitialState(keepStudent);
      quizData = originalQuestions.slice();
      if (isTestingMode) shuffleQuestionsOrder();
      initShuffleOrders();
      document.getElementById('resultScreen').classList.add('hidden');
      document.getElementById('quiz-screen').classList.remove('hidden');
      renderStudentHeaderBadge();
      updateAllHistoryUI();
      initViewportZoom();
      render();
      startTimer();
      saveSession();
    });

    document.getElementById('btnFullscreen').addEventListener('click', toggleFullscreen);
    document.addEventListener('fullscreenchange', () => {
      updateFullscreenBtn();
      scheduleAutoFit();
    });
    document.addEventListener('webkitfullscreenchange', () => {
      updateFullscreenBtn();
      scheduleAutoFit();
    });

    document.getElementById('btnZoomIn').addEventListener('click', zoomIn);
    document.getElementById('btnZoomOut').addEventListener('click', zoomOut);
    document.getElementById('btnZoomAuto').addEventListener('click', enableAutoFit);

    window.addEventListener('resize', () => {
      syncAllPositionOverlays();
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        scheduleAutoFit();
        syncAllPositionOverlays();
      }, 100);
    });

    // Lưu phiên tức thì khi học sinh đóng tab / reload / chuyển tab
    window.addEventListener('pagehide', saveSession);
    window.addEventListener('beforeunload', saveSession);
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'hidden') saveSession();
    });
  }

  /* =========================================================
     KHỞI CHẠY
     ========================================================= */
  bindEvents();

  if (!lessonId) {
    showLessonError(
      'Chưa chọn bài học',
      'Vui lòng quay lại trang chọn bài để chọn cấp độ, bài học và chế độ làm bài.'
    );
  } else if (window.LESSONS_MANIFEST && window.LESSONS_MANIFEST[lessonId] && !window.LESSONS_MANIFEST[lessonId].available && !getAdminLessonOverride(lessonId)) {
    showLessonError(
      'Bộ đề đang được cập nhật',
      `Bài học "${lessonId.toUpperCase()}" hiện đang được biên soạn và sẽ sớm ra mắt. Em hãy chọn bài ở Cấp độ 1 hoặc Cấp độ 2 nhé!`
    );
  } else {
    loadLessonScript(lessonId)
      .then(lesson => {
        initLesson(lesson);
        loadStudentData();
      })
      .catch(err => {
        showLessonError(
          'Bài học chưa sẵn sàng',
          `Không thể tải bài "${lessonId}" (${err.message}). Có thể bộ đề này đang được biên soạn.`
        );
      });
  }
})();
