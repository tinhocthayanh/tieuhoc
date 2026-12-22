/* =========================================================
   IC3 SPARK — TRANG QUẢN TRỊ GIÁO VIÊN (ADMIN CONTROLLER)
   Tách biệt hoàn toàn, kết nối an toàn với dữ liệu dự án.
   ========================================================= */
(function () {
  'use strict';

  /* =========================================================
     CẤU HÌNH & HẰNG SỐ ĐỒNG BỘ DỰ ÁN
     ========================================================= */
  const DEFAULT_ADMIN_PIN = 'admin';
  const DEFAULT_SHEET_ID = '1Ybd-H2zGDZlt_12lce-TncMZJJkGgv9oDbtOm9VUQo4';
  const DEFAULT_SHEET_TABS = [
    { name: 'TH Hoàng Minh Đạo', gid: '442270158' },
    { name: 'TH Châu Văn Liêm', gid: '1176789800' }
  ];
  const OPTIONAL_SHEET_TABS = [
    { name: 'Trường mẫu', gid: '384527163' }
  ];
  const AUTO_SYNC_INTERVAL_MS = 5 * 60 * 1000;

  const STORAGE_KEYS = {
    AUTH: 'ic3_admin_auth',
    SETTINGS: 'ic3_admin_settings_v1',
    GITHUB: 'ic3_admin_github_v1',
    STUDENTS: 'ic3_admin_students_v1',
    CUSTOM_MANIFEST: 'ic3_admin_custom_manifest_v1',
    LESSON_PREFIX: 'ic3_admin_lesson_override_',
    IMPORTED_SCORES: 'ic3_admin_imported_scores_v1',
    HISTORY: 'ic3_submission_history_v1',
    ACTIVE_SESSIONS: 'ic3_active_sessions_v1'
  };

  // Ánh xạ chính xác mã fileName hiện có trong các bộ đề LV1–LV3 sang { lessonId, mode }
  const KNOWN_FILENAME_MAP = {
    ot1_tr_lv1: { lessonId: 'lv1_ot1', mode: 'training' },
    ot1_test_l1: { lessonId: 'lv1_ot1', mode: 'testing' },
    ot1_test_lv1: { lessonId: 'lv1_ot1', mode: 'testing' },
    ot2_tr_lv1: { lessonId: 'lv1_ot2', mode: 'training' },
    ot2_test_l01: { lessonId: 'lv1_ot2', mode: 'testing' },
    ot2_test_lv1: { lessonId: 'lv1_ot2', mode: 'testing' },
    ot3_tr_lv1: { lessonId: 'lv1_ot3', mode: 'training' },
    ot3_test_l01: { lessonId: 'lv1_ot3', mode: 'testing' },
    ot3_test_lv1: { lessonId: 'lv1_ot3', mode: 'testing' },
    gm1_tr_lv1: { lessonId: 'lv1_gm1', mode: 'training' },
    gm1_test_lv1: { lessonId: 'lv1_gm1', mode: 'testing' },
    gm2_tr_lv1: { lessonId: 'lv1_gm2', mode: 'training' },
    gm2_test_lv1: { lessonId: 'lv1_gm2', mode: 'testing' },
    ot1_tr_lv2: { lessonId: 'lv2_ot1', mode: 'training' },
    ot1_test_lv2: { lessonId: 'lv2_ot1', mode: 'testing' },
    ot2_tr_lv2: { lessonId: 'lv2_ot2', mode: 'training' },
    ot2_test_lv2: { lessonId: 'lv2_ot2', mode: 'testing' },
    ot3_tr_lv2: { lessonId: 'lv2_ot3', mode: 'training' },
    ot3_te_lv2: { lessonId: 'lv2_ot3', mode: 'testing' },
    ot3_test_lv2: { lessonId: 'lv2_ot3', mode: 'testing' },
    ot4_tr_lv2: { lessonId: 'lv2_ot4', mode: 'training' },
    ot4_test_lv2: { lessonId: 'lv2_ot4', mode: 'testing' },
    ot5_tr_lv2: { lessonId: 'lv2_ot5', mode: 'training' },
    ot5_te_lv2: { lessonId: 'lv2_ot5', mode: 'testing' },
    ot5_test_lv2: { lessonId: 'lv2_ot5', mode: 'testing' },
    gm1_tr_lv2: { lessonId: 'lv2_gm1', mode: 'training' },
    gm1_test_lv2: { lessonId: 'lv2_gm1', mode: 'testing' },
    gm2_tr_lv2: { lessonId: 'lv2_gm2', mode: 'training' },
    gm2_test_lv2: { lessonId: 'lv2_gm2', mode: 'testing' },
    ot1_tr_lv3: { lessonId: 'lv3_ot1', mode: 'training' },
    ot1_test_lv3: { lessonId: 'lv3_ot1', mode: 'testing' },
    ot2_tr_lv3: { lessonId: 'lv3_ot2', mode: 'training' },
    ot2_test_lv3: { lessonId: 'lv3_ot2', mode: 'testing' },
    ot3_tr_lv3: { lessonId: 'lv3_ot3', mode: 'training' },
    ot3_test_lv3: { lessonId: 'lv3_ot3', mode: 'testing' },
    ot4_tr_lv3: { lessonId: 'lv3_ot4', mode: 'training' },
    ot4_test_lv3: { lessonId: 'lv3_ot4', mode: 'testing' },
    ot5_tr_lv3: { lessonId: 'lv3_ot5', mode: 'training' },
    ot5_test_lv3: { lessonId: 'lv3_ot5', mode: 'testing' }
  };

  // Tổng số câu chuẩn của từng bộ đề để tính chính xác tỷ lệ % từ điểm thô Google Sheets
  const KNOWN_LESSON_TOTALS = {
    lv1_ot1: 30, lv1_ot2: 30, lv1_ot3: 38, lv1_gm1: 30, lv1_gm2: 30,
    lv2_ot1: 36, lv2_ot2: 36, lv2_ot3: 36, lv2_ot4: 36, lv2_ot5: 14, lv2_gm1: 33, lv2_gm2: 33,
    lv3_ot1: 42, lv3_ot2: 42, lv3_ot3: 42, lv3_ot4: 34
  };

  const QUESTION_TYPE_LABELS = {
    single: 'Chọn 1 đáp án',
    multiple: 'Chọn nhiều đáp án',
    tf: 'Đúng / Sai',
    group_tf: 'Bảng Đúng / Sai',
    match: 'Kéo thả ghép nối',
    position: 'Chọn vị trí ảnh'
  };

  const viCollator = new Intl.Collator('vi', { sensitivity: 'variant', numeric: true });

  /* =========================================================
     STATE QUẢN TRỊ
     ========================================================= */
  const appState = {
    activeTab: 'reports',
    settings: loadSettings(),
    github: loadGithubConfig(),
    isPublishingGithub: false,
    publishedState: {
      students: null,
      lessons: {}
    },
    students: [],
    studentsFromOverride: false,
    studentsFileHandle: null,
    selectedStudentIds: new Set(),
    isSyncingSheet: false,
    importedScores: loadImportedScores(),
    reportViewMode: 'single',
    reportStatusFilter: 'all',
    lastReportRows: [],
    lastMatrixData: null,
    currentLessonId: 'lv1_ot1',
    currentLesson: null,
    currentLessonFromOverride: false,
    questionEditorDraft: null,
    confirmCallback: null
  };

  /* =========================================================
     TIỆN ÍCH CHUNG, SẮP XẾP TÊN TIẾNG VIỆT & CSV
     ========================================================= */
  function icon(name, opts) {
    if (window.IC3_ICONS && typeof window.IC3_ICONS.svg === 'function') {
      return window.IC3_ICONS.svg(name, opts);
    }
    return '';
  }

  function hydrateStaticIcons() {
    document.querySelectorAll('[data-icon]').forEach(el => {
      const name = el.getAttribute('data-icon');
      if (name) el.innerHTML = icon(name, { size: 16 });
    });
  }

  function escapeHTML(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function stripHTML(html) {
    const tmp = document.createElement('div');
    tmp.innerHTML = String(html || '');
    return (tmp.textContent || tmp.innerText || '').replace(/\s+/g, ' ').trim();
  }

  function normalizeText(str) {
    return String(str || '')
      .trim()
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd')
      .replace(/\s+/g, ' ');
  }

  function splitVietnameseName(fullName) {
    const parts = String(fullName || '').trim().split(/\s+/).filter(Boolean);
    if (parts.length === 0) return { hoTenDem: '', ten: '' };
    const ten = parts[parts.length - 1];
    const hoTenDem = parts.slice(0, -1).join(' ');
    return { hoTenDem, ten };
  }

  // Sắp xếp CỐ ĐỊNH theo từ cuối trong tên (Tên học sinh tiếng Việt A -> Z)
  function compareStudentsByGivenName(a, b) {
    const pa = splitVietnameseName(a.name);
    const pb = splitVietnameseName(b.name);
    const cmpTen = viCollator.compare(pa.ten, pb.ten);
    if (cmpTen !== 0) return cmpTen;
    const cmpHo = viCollator.compare(pa.hoTenDem, pb.hoTenDem);
    if (cmpHo !== 0) return cmpHo;
    return viCollator.compare(a.class || '', b.class || '');
  }

  function compareClassNames(a, b) {
    return viCollator.compare(String(a || ''), String(b || ''));
  }

  function makeStudentKey(s) {
    return `${normalizeText(s.school)}|${normalizeText(s.class)}|${normalizeText(s.name)}`;
  }

  function makeStudentId(s, idx) {
    return `${s.school || ''}__${s.class || ''}__${s.name || ''}__${idx}`;
  }

  function getTodayKey(dateObj) {
    const d = dateObj || new Date();
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const dd = String(d.getDate()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}`;
  }

  function parseDateKeyFromVN(dateStr) {
    const m = /^(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{4})$/.exec(String(dateStr || '').trim());
    if (m) {
      return `${m[3]}-${m[2].padStart(2, '0')}-${m[1].padStart(2, '0')}`;
    }
    const iso = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(dateStr || '').trim());
    if (iso) return `${iso[1]}-${iso[2]}-${iso[3]}`;
    return '';
  }

  function showToast(message, type) {
    const stack = document.getElementById('toastStack');
    if (!stack) return;
    const item = document.createElement('div');
    item.className = `toast-item ${type || 'info'}`;
    const iconName = type === 'success' ? 'check-circle' : (type === 'error' ? 'alert-triangle' : 'sparkles');
    item.innerHTML = `${icon(iconName, { size: 17 })} <span>${escapeHTML(message)}</span>`;
    stack.appendChild(item);
    setTimeout(() => {
      item.remove();
    }, 3400);
  }

  function detectCSVDelimiter(text) {
    const sampleLines = String(text || '')
      .replace(/^\uFEFF/, '')
      .split(/\r?\n/)
      .map(l => l.trim())
      .filter(Boolean)
      .slice(0, 8);
    if (sampleLines.length === 0) return ',';
    const score = delim => sampleLines.reduce((acc, line) => {
      let inQ = false;
      let count = 0;
      for (let i = 0; i < line.length; i++) {
        if (line[i] === '"') inQ = !inQ;
        else if (!inQ && line[i] === delim) count++;
      }
      return acc + count;
    }, 0);
    const tabs = score('\t');
    const semis = score(';');
    const commas = score(',');
    if (tabs >= sampleLines.length && tabs >= commas && tabs >= semis) return '\t';
    if (semis >= sampleLines.length && semis > commas) return ';';
    return ',';
  }

  function parseRFC4180CSV(text, delimiter) {
    const delim = delimiter || ',';
    const cleaned = String(text || '').replace(/^\uFEFF/, '');
    const rows = [];
    let row = [];
    let field = '';
    let inQuotes = false;

    for (let i = 0; i < cleaned.length; i++) {
      const ch = cleaned[i];
      const next = cleaned[i + 1];
      if (inQuotes) {
        if (ch === '"' && next === '"') {
          field += '"';
          i++;
        } else if (ch === '"') {
          inQuotes = false;
        } else {
          field += ch;
        }
      } else {
        if (ch === '"') {
          inQuotes = true;
        } else if (ch === delim) {
          row.push(field.trim());
          field = '';
        } else if (ch === '\r' && next === '\n') {
          row.push(field.trim());
          if (row.some(c => c !== '')) rows.push(row);
          row = [];
          field = '';
          i++;
        } else if (ch === '\n' || ch === '\r') {
          row.push(field.trim());
          if (row.some(c => c !== '')) rows.push(row);
          row = [];
          field = '';
        } else {
          field += ch;
        }
      }
    }
    row.push(field.trim());
    if (row.some(c => c !== '')) rows.push(row);
    return rows;
  }

  function csvEscapeCell(val) {
    const s = String(val == null ? '' : val);
    if (/[",\r\n]/.test(s)) {
      return `"${s.replace(/"/g, '""')}"`;
    }
    return s;
  }

  function triggerDownload(filename, content, mimeType) {
    const blob = new Blob([content], { type: mimeType || 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  /* =========================================================
     CÀI ĐẶT, BĂM MẬT KHẨU & ĐĂNG NHẬP QUẢN TRỊ
     ========================================================= */
  function hashAdminPassword(raw) {
    const str = `ic3spark_admin_salt_v1::${String(raw || '')}`;
    let h1 = 0xdeadbeef ^ str.length;
    let h2 = 0x41c6ce57 ^ str.length;
    for (let i = 0; i < str.length; i++) {
      const ch = str.charCodeAt(i);
      h1 = Math.imul(h1 ^ ch, 2654435761);
      h2 = Math.imul(h2 ^ ch, 1597334677);
    }
    h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
    h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
    return `h1_${(h2 >>> 0).toString(16).padStart(8, '0')}${(h1 >>> 0).toString(16).padStart(8, '0')}`;
  }

  function getDefaultPinHash() {
    return hashAdminPassword(DEFAULT_ADMIN_PIN);
  }

  function loadSettings() {
    const defaultHash = getDefaultPinHash();
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.SETTINGS);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') {
          let pinHash = parsed.pinHash || '';
          let isCustomPin = !!parsed.isCustomPin;
          // Tương thích ngược nếu bản cũ từng lưu plaintext pin
          if (!pinHash && parsed.pin) {
            pinHash = hashAdminPassword(parsed.pin);
            isCustomPin = parsed.pin !== DEFAULT_ADMIN_PIN;
          }
          if (!pinHash || !isCustomPin) {
            pinHash = defaultHash;
            isCustomPin = false;
          }
          return {
            sheetId: parsed.sheetId || DEFAULT_SHEET_ID,
            sheetName: parsed.sheetName || '',
            pinHash,
            isCustomPin
          };
        }
      }
    } catch (e) {}
    return {
      sheetId: DEFAULT_SHEET_ID,
      sheetName: '',
      pinHash: defaultHash,
      isCustomPin: false
    };
  }

  function saveSettings(next) {
    const merged = Object.assign({}, appState.settings, next);
    delete merged.pin; // Không lưu mật khẩu dạng rõ trong localStorage
    appState.settings = merged;
    try {
      localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(appState.settings));
    } catch (e) {}
    updateAuthHintUI();
  }

  /* =========================================================
     KẾT NỐI GITHUB API (ĐẨY THẲNG DỮ LIỆU LÊN SERVER / PAGES)
     ========================================================= */
  function detectDefaultGithubConfig() {
    let owner = 'tinhocthayanh';
    let repo = 'tieuhoc';
    try {
      const host = (window.location.hostname || '').toLowerCase();
      const mHost = /^([a-z0-9-]+)\.github\.io$/i.exec(host);
      if (mHost) {
        owner = mHost[1];
        const segs = (window.location.pathname || '').split('/').filter(Boolean);
        if (segs.length > 0 && !/\.html?$/i.test(segs[0])) {
          repo = segs[0];
        } else {
          repo = `${owner}.github.io`;
        }
      }
    } catch (e) {}
    return { owner, repo, branch: 'main', token: '', autoPublish: false };
  }

  function loadGithubConfig() {
    const defaults = detectDefaultGithubConfig();
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.GITHUB);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') {
          return {
            owner: String(parsed.owner || defaults.owner).trim(),
            repo: String(parsed.repo || defaults.repo).trim(),
            branch: String(parsed.branch || defaults.branch).trim() || 'main',
            token: String(parsed.token || '').trim(),
            autoPublish: !!parsed.autoPublish
          };
        }
      }
    } catch (e) {}
    return defaults;
  }

  function saveGithubConfig(next) {
    const merged = Object.assign({}, appState.github, next);
    appState.github = {
      owner: String(merged.owner || '').trim(),
      repo: String(merged.repo || '').trim(),
      branch: String(merged.branch || 'main').trim() || 'main',
      token: String(merged.token || '').trim(),
      autoPublish: !!merged.autoPublish
    };
    try {
      localStorage.setItem(STORAGE_KEYS.GITHUB, JSON.stringify(appState.github));
    } catch (e) {}
    updateGithubStatusUI();
  }

  function isGithubConfigured(cfg) {
    const g = cfg || appState.github;
    return !!(g && g.owner && g.repo && g.branch && g.token);
  }

  function updateGithubStatusUI() {
    const g = appState.github || detectDefaultGithubConfig();
    const ok = isGithubConfigured(g);
    const pill = document.getElementById('githubStatusPill');
    const txt = document.getElementById('githubStatusText');
    if (pill && txt) {
      pill.className = `gh-pill ${ok ? 'connected' : 'unconfigured'}`;
      txt.textContent = ok
        ? `GitHub: ${g.owner}/${g.repo}${g.autoPublish ? ' (Tự động)' : ''}`
        : 'Chưa kết nối GitHub';
      pill.title = ok
        ? `Đã kết nối ${g.owner}/${g.repo} (nhánh ${g.branch}). Bấm để chỉnh cấu hình GitHub.`
        : 'Bấm để cấu hình GitHub Token và lưu trực tiếp bộ đề lên server.';
    }
    const badge = document.getElementById('ghSettingsBadge');
    if (badge) {
      badge.className = `gh-mini-badge ${ok ? 'connected' : ''}`;
      badge.textContent = ok ? `Đã kết nối (${g.owner}/${g.repo})` : 'Chưa cấu hình';
    }
    const clearBtn = document.getElementById('btnClearGithubToken');
    if (clearBtn) clearBtn.classList.toggle('hidden', !(g && g.token));
  }

  function utf8ToBase64(str) {
    const bytes = new TextEncoder().encode(String(str || ''));
    let binary = '';
    const chunk = 0x8000;
    for (let i = 0; i < bytes.length; i += chunk) {
      binary += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
    }
    return btoa(binary);
  }

  function mapGithubHttpError(status, payload, cfg) {
    const apiMsg = (payload && payload.message) ? String(payload.message) : '';
    if (status === 401) {
      return 'Token GitHub không hợp lệ hoặc đã hết hạn (HTTP 401). Hãy kiểm tra lại Token trong Cài đặt kết nối.';
    }
    if (status === 403) {
      return `Token thiếu quyền ghi vào kho ${cfg.owner}/${cfg.repo} (HTTP 403). Hãy cấp quyền "Contents: Read and write" cho Token.`;
    }
    if (status === 404) {
      return `Không tìm thấy kho ${cfg.owner}/${cfg.repo} hoặc nhánh "${cfg.branch}" (HTTP 404). Hãy kiểm tra lại Owner, Repo, Branch và quyền truy cập repo của Token.`;
    }
    if (status === 409) {
      return 'Xung đột phiên bản tệp trên GitHub (HTTP 409). Vui lòng thử bấm lại một lần nữa.';
    }
    if (status === 422) {
      return `GitHub từ chối dữ liệu gửi lên (HTTP 422${apiMsg ? ': ' + apiMsg : ''}).`;
    }
    return `Lỗi GitHub API (HTTP ${status}${apiMsg ? ': ' + apiMsg : ''}).`;
  }

  async function githubApiRequest(cfg, apiPath, options) {
    const opts = options || {};
    const url = `https://api.github.com${apiPath}`;
    const headers = Object.assign({
      Accept: 'application/vnd.github+json',
      'X-GitHub-Api-Version': '2022-11-28',
      Authorization: `Bearer ${cfg.token}`
    }, opts.headers || {});
    const fetchOpts = {
      method: opts.method || 'GET',
      headers,
      cache: 'no-store'
    };
    if (opts.body !== undefined) {
      fetchOpts.body = typeof opts.body === 'string' ? opts.body : JSON.stringify(opts.body);
      if (!headers['Content-Type']) headers['Content-Type'] = 'application/json; charset=utf-8';
    }

    let res;
    try {
      res = await fetch(url, fetchOpts);
    } catch (netErr) {
      throw new Error('Không thể kết nối tới api.github.com. Hãy kiểm tra kết nối mạng Internet.');
    }

    let payload = null;
    try {
      payload = await res.json();
    } catch (e) {}

    return { ok: res.ok, status: res.status, payload };
  }

  function encodeRepoPath(repoPath) {
    return String(repoPath || '')
      .split('/')
      .filter(Boolean)
      .map(encodeURIComponent)
      .join('/');
  }

  async function githubGetFileSha(cfg, repoPath) {
    const encodedPath = encodeRepoPath(repoPath);
    const refParam = encodeURIComponent(cfg.branch || 'main');
    const resp = await githubApiRequest(
      cfg,
      `/repos/${encodeURIComponent(cfg.owner)}/${encodeURIComponent(cfg.repo)}/contents/${encodedPath}?ref=${refParam}`
    );
    if (resp.ok && resp.payload && resp.payload.sha) {
      return resp.payload.sha;
    }
    if (resp.status === 404) {
      return null; // Tệp mới chưa tồn tại trên repo
    }
    throw new Error(mapGithubHttpError(resp.status, resp.payload, cfg));
  }

  async function githubUpsertFile(cfg, repoPath, textContent, commitMessage, attempt) {
    const tries = attempt || 1;
    const sha = await githubGetFileSha(cfg, repoPath);
    const encodedPath = encodeRepoPath(repoPath);
    const body = {
      message: commitMessage,
      content: utf8ToBase64(textContent),
      branch: cfg.branch || 'main'
    };
    if (sha) body.sha = sha;

    const resp = await githubApiRequest(
      cfg,
      `/repos/${encodeURIComponent(cfg.owner)}/${encodeURIComponent(cfg.repo)}/contents/${encodedPath}`,
      { method: 'PUT', body }
    );
    if (resp.ok && resp.payload) {
      return {
        path: repoPath,
        sha: (resp.payload.content && resp.payload.content.sha) || '',
        commitSha: (resp.payload.commit && resp.payload.commit.sha) || '',
        commitUrl: (resp.payload.commit && resp.payload.commit.html_url) || `https://github.com/${cfg.owner}/${cfg.repo}/commits/${cfg.branch}`
      };
    }
    if (resp.status === 409 && tries < 2) {
      return githubUpsertFile(cfg, repoPath, textContent, commitMessage, tries + 1);
    }
    throw new Error(mapGithubHttpError(resp.status, resp.payload, cfg));
  }

  async function testGithubConnection(cfg) {
    if (!cfg.owner || !cfg.repo) {
      throw new Error('Vui lòng nhập đầy đủ Tài khoản (Owner) và Tên Repo.');
    }
    if (!cfg.token) {
      throw new Error('Vui lòng nhập GitHub Personal Access Token.');
    }
    const repoResp = await githubApiRequest(
      cfg,
      `/repos/${encodeURIComponent(cfg.owner)}/${encodeURIComponent(cfg.repo)}`
    );
    if (!repoResp.ok) {
      throw new Error(mapGithubHttpError(repoResp.status, repoResp.payload, cfg));
    }
    const branchName = cfg.branch || (repoResp.payload && repoResp.payload.default_branch) || 'main';
    const branchResp = await githubApiRequest(
      cfg,
      `/repos/${encodeURIComponent(cfg.owner)}/${encodeURIComponent(cfg.repo)}/branches/${encodeURIComponent(branchName)}`
    );
    if (!branchResp.ok) {
      throw new Error(`Không tìm thấy nhánh "${branchName}" trong kho ${cfg.owner}/${cfg.repo} (HTTP ${branchResp.status}).`);
    }
    const canPush = repoResp.payload && repoResp.payload.permissions ? repoResp.payload.permissions.push : null;
    if (canPush === false) {
      throw new Error(`Đã thấy kho ${cfg.owner}/${cfg.repo} nhưng Token chỉ có quyền đọc — hãy bật quyền "Contents: Read and write".`);
    }
    return {
      fullName: (repoResp.payload && repoResp.payload.full_name) || `${cfg.owner}/${cfg.repo}`,
      branch: branchName,
      isPrivate: !!(repoResp.payload && repoResp.payload.private)
    };
  }

  function openSettingsModal(focusGithub) {
    document.getElementById('setSheetId').value = appState.settings.sheetId || DEFAULT_SHEET_ID;
    document.getElementById('setSheetName').value = appState.settings.sheetName || '';
    const g = appState.github || detectDefaultGithubConfig();
    document.getElementById('setGhOwner').value = g.owner || '';
    document.getElementById('setGhRepo').value = g.repo || '';
    document.getElementById('setGhBranch').value = g.branch || 'main';
    const tokInp = document.getElementById('setGhToken');
    if (tokInp) {
      tokInp.value = g.token || '';
      tokInp.type = 'password';
    }
    document.getElementById('setGhAutoPublish').checked = !!g.autoPublish;
    const statusBox = document.getElementById('ghTestStatus');
    if (statusBox) {
      statusBox.className = 'gh-test-status hidden';
      statusBox.textContent = '';
    }
    updateAuthHintUI();
    updateGithubStatusUI();
    openModal('settingsModal');
    if (focusGithub && tokInp) {
      setTimeout(() => {
        const sec = document.getElementById('ghSettingsSection');
        if (sec && typeof sec.scrollIntoView === 'function') sec.scrollIntoView({ behavior: 'smooth', block: 'center' });
        tokInp.focus();
      }, 60);
    }
  }

  function verifyAdminPassword(candidate) {
    const entered = String(candidate || '');
    const currentHash = appState.settings.pinHash || getDefaultPinHash();
    return hashAdminPassword(entered) === currentHash;
  }

  function updateAuthHintUI() {
    const hintEl = document.getElementById('adminAuthHint');
    if (hintEl) {
      hintEl.textContent = '';
    }
    const settingsSummary = document.getElementById('settingsPwdSummary');
    if (settingsSummary) {
      settingsSummary.textContent = appState.settings.isCustomPin
        ? 'Đã thiết lập mật khẩu quản trị riêng.'
        : 'Đang sử dụng mật khẩu mặc định — nên đổi để tăng bảo mật.';
    }
  }

  function logoutAdmin() {
    try { sessionStorage.removeItem(STORAGE_KEYS.AUTH); } catch (e) {}
    document.getElementById('adminApp').classList.add('hidden');
    document.getElementById('adminAuthOverlay').classList.remove('hidden');
    document.getElementById('adminAuthError').textContent = '';
    updateAuthHintUI();
    const input = document.getElementById('adminPinInput');
    if (input) {
      input.value = '';
      input.type = 'password';
      input.focus();
    }
  }

  function openChangePasswordModal() {
    closeMobileSidebar();
    document.getElementById('pwdCurrentInput').value = '';
    document.getElementById('pwdNewInput').value = '';
    document.getElementById('pwdConfirmInput').value = '';
    document.getElementById('pwdLogoutAfter').checked = false;
    document.getElementById('changePwdError').textContent = '';
    document.getElementById('pwdStrengthHint').textContent = '';
    document.getElementById('pwdStrengthHint').className = 'pwd-strength-hint';

    ['pwdCurrentInput', 'pwdNewInput', 'pwdConfirmInput'].forEach(id => {
      const inp = document.getElementById(id);
      if (inp) inp.type = 'password';
    });

    const badge = document.getElementById('pwdStatusBadge');
    const txt = document.getElementById('pwdStatusText');
    const resetBtn = document.getElementById('btnResetDefaultPassword');
    if (appState.settings.isCustomPin) {
      badge.className = 'pwd-status-banner custom';
      txt.textContent = 'Đang sử dụng mật khẩu quản trị riêng';
      resetBtn.classList.remove('hidden');
    } else {
      badge.className = 'pwd-status-banner';
      txt.textContent = 'Đang dùng mật khẩu mặc định — hãy đặt mật khẩu mới';
      resetBtn.classList.add('hidden');
    }

    openModal('changePasswordModal');
    setTimeout(() => document.getElementById('pwdCurrentInput').focus(), 40);
  }

  function evaluatePasswordStrength(pwd) {
    if (!pwd) return { cls: '', text: '' };
    if (pwd.length < 4) return { cls: 'weak', text: 'Quá ngắn — cần tối thiểu 4 ký tự' };
    let score = 0;
    if (pwd.length >= 6) score++;
    if (pwd.length >= 8) score++;
    if (/[A-Za-z]/.test(pwd) && /\d/.test(pwd)) score++;
    if (/[^A-Za-z0-9]/.test(pwd)) score++;
    if (score >= 3) return { cls: 'strong', text: 'Độ mạnh: Tốt' };
    if (score >= 1) return { cls: 'medium', text: 'Độ mạnh: Trung bình (nên kết hợp chữ và số)' };
    return { cls: 'weak', text: 'Độ mạnh: Yếu (nên dùng từ 6 ký tự trở lên)' };
  }

  function handleChangePasswordSubmit(e) {
    e.preventDefault();
    const currentPwd = document.getElementById('pwdCurrentInput').value;
    const newPwd = document.getElementById('pwdNewInput').value.trim();
    const confirmPwd = document.getElementById('pwdConfirmInput').value.trim();
    const logoutAfter = document.getElementById('pwdLogoutAfter').checked;
    const errEl = document.getElementById('changePwdError');
    errEl.textContent = '';

    if (!verifyAdminPassword(currentPwd)) {
      errEl.textContent = 'Mật khẩu hiện tại không chính xác.';
      document.getElementById('pwdCurrentInput').focus();
      return;
    }
    if (newPwd.length < 4) {
      errEl.textContent = 'Mật khẩu mới cần tối thiểu 4 ký tự.';
      document.getElementById('pwdNewInput').focus();
      return;
    }
    if (newPwd !== confirmPwd) {
      errEl.textContent = 'Mật khẩu xác nhận không khớp với mật khẩu mới.';
      document.getElementById('pwdConfirmInput').focus();
      return;
    }
    if (verifyAdminPassword(newPwd)) {
      errEl.textContent = 'Mật khẩu mới phải khác mật khẩu hiện tại.';
      document.getElementById('pwdNewInput').focus();
      return;
    }

    const newHash = hashAdminPassword(newPwd);
    saveSettings({
      pinHash: newHash,
      isCustomPin: newHash !== getDefaultPinHash()
    });
    closeModal('changePasswordModal');
    showToast('Đã đổi mật khẩu truy cập trang quản trị thành công.', 'success');

    if (logoutAfter) {
      logoutAdmin();
    }
  }

  function initAuth() {
    const overlay = document.getElementById('adminAuthOverlay');
    const app = document.getElementById('adminApp');
    const form = document.getElementById('adminAuthForm');
    const input = document.getElementById('adminPinInput');
    const errEl = document.getElementById('adminAuthError');
    const btnToggle = document.getElementById('btnTogglePin');

    updateAuthHintUI();

    if (btnToggle) {
      btnToggle.addEventListener('click', () => {
        input.type = input.type === 'password' ? 'text' : 'password';
      });
    }

    function unlock() {
      try { sessionStorage.setItem(STORAGE_KEYS.AUTH, '1'); } catch (e) {}
      overlay.classList.add('hidden');
      app.classList.remove('hidden');
      bootDashboard();
    }

    if (form) {
      form.addEventListener('submit', e => {
        e.preventDefault();
        const entered = input.value.trim();
        if (verifyAdminPassword(entered)) {
          errEl.textContent = '';
          unlock();
        } else {
          errEl.textContent = 'Mật khẩu quản trị không chính xác. Vui lòng thử lại.';
          input.value = '';
          input.focus();
        }
      });
    }

    try {
      if (sessionStorage.getItem(STORAGE_KEYS.AUTH) === '1') {
        unlock();
        return;
      }
    } catch (e) {}
    if (input) input.focus();
  }

  /* =========================================================
     ĐIỀU HƯỚNG TAB & MODAL CHUNG
     ========================================================= */
  const TAB_META = {
    reports: {
      title: 'Báo cáo theo danh sách lớp',
      sub: 'Xem điểm cố định theo Tên (A→Z) và lọc nhanh học sinh chưa hoàn thành'
    },
    students: {
      title: 'Quản lý danh sách học sinh',
      sub: 'Thêm, sửa, xóa học sinh và xuất tệp data/students.csv chuẩn cho dự án'
    },
    questions: {
      title: 'Quản lý bộ câu hỏi & đáp án',
      sub: 'Chỉnh sửa câu hỏi, đáp án cho cả 6 dạng bài và xuất tệp data/*.js'
    }
  };

  function switchTab(tabId) {
    appState.activeTab = tabId;
    document.querySelectorAll('.sidebar-nav .nav-item[data-tab]').forEach(btn => {
      const active = btn.getAttribute('data-tab') === tabId;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', String(active));
    });
    document.querySelectorAll('.tab-panel').forEach(panel => {
      panel.classList.toggle('active', panel.id === `panel-${tabId}`);
    });
    const meta = TAB_META[tabId] || TAB_META.reports;
    document.getElementById('topbarTitle').textContent = meta.title;
    document.getElementById('topbarSubtitle').textContent = meta.sub;
    closeMobileSidebar();

    if (tabId === 'reports') renderReport();
    if (tabId === 'students') renderStudentsTable();
    if (tabId === 'questions' && !appState.currentLesson) loadLessonIntoEditor(appState.currentLessonId);
  }

  function closeMobileSidebar() {
    document.getElementById('adminSidebar').classList.remove('open');
    document.getElementById('sidebarBackdrop').classList.add('hidden');
  }

  function openModal(id) {
    const el = document.getElementById(id);
    if (el) el.classList.remove('hidden');
  }

  function closeModal(id) {
    const el = document.getElementById(id);
    if (el) el.classList.add('hidden');
  }

  function openConfirm(title, message, onConfirm) {
    document.getElementById('confirmTitle').textContent = title;
    document.getElementById('confirmMessage').textContent = message;
    appState.confirmCallback = onConfirm;
    openModal('confirmModal');
  }

  function loadCustomManifest() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.CUSTOM_MANIFEST);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) return parsed;
      }
    } catch (e) {}
    return {};
  }

  function saveCustomManifest(map) {
    try {
      localStorage.setItem(STORAGE_KEYS.CUSTOM_MANIFEST, JSON.stringify(map || {}));
    } catch (e) {
      showToast('Không thể lưu danh mục bộ đề mới vào trình duyệt.', 'error');
    }
  }

  function isBuiltInLesson(id) {
    return !!(window.LESSONS_MANIFEST && window.LESSONS_MANIFEST[id]);
  }

  function isCustomLesson(id) {
    const custom = loadCustomManifest();
    return !!custom[id] && !isBuiltInLesson(id);
  }

  function hasLocalLessonOverride(id) {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.LESSON_PREFIX + id);
      if (!raw) return false;
      const parsed = JSON.parse(raw);
      return !!(parsed && Array.isArray(parsed.questions));
    } catch (e) {
      return false;
    }
  }

  function getMergedManifest() {
    const base = window.LESSONS_MANIFEST || {};
    const custom = loadCustomManifest();
    const merged = {};
    Object.keys(base).forEach(id => {
      const entry = Object.assign({}, base[id]);
      if (!entry.available && hasLocalLessonOverride(id)) {
        try {
          const ov = JSON.parse(localStorage.getItem(STORAGE_KEYS.LESSON_PREFIX + id) || '{}');
          if (Array.isArray(ov.questions) && ov.questions.length > 0) entry.available = true;
        } catch (e) {}
      }
      merged[id] = entry;
    });
    Object.keys(custom).forEach(id => {
      merged[id] = Object.assign({ available: true, isCustom: true }, custom[id]);
    });
    return merged;
  }

  function updateGlobalSyncBadge() {
    const badge = document.getElementById('globalSyncBadge');
    const txt = document.getElementById('globalSyncText');
    if (!badge || !txt) return;

    let overrideLessonCount = 0;
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (k && k.startsWith(STORAGE_KEYS.LESSON_PREFIX)) overrideLessonCount++;
      }
    } catch (e) {}
    const customCount = Object.keys(loadCustomManifest()).length;

    const dirtyParts = [];
    if (appState.studentsFromOverride && !appState.publishedState.students) dirtyParts.push('DS học sinh');
    if (customCount > 0) dirtyParts.push(`${customCount} bộ đề mới`);
    else if (overrideLessonCount > 0) {
      let unpublishedLessons = 0;
      try {
        for (let i = 0; i < localStorage.length; i++) {
          const k = localStorage.key(i);
          if (k && k.startsWith(STORAGE_KEYS.LESSON_PREFIX)) {
            const lid = k.slice(STORAGE_KEYS.LESSON_PREFIX.length);
            if (!appState.publishedState.lessons[lid]) unpublishedLessons++;
          }
        }
      } catch (e) { unpublishedLessons = overrideLessonCount; }
      if (unpublishedLessons > 0) dirtyParts.push(`${unpublishedLessons} bộ đề`);
    }

    if (dirtyParts.length > 0) {
      badge.className = 'sync-pill dirty';
      txt.textContent = `Chưa đẩy lên server: ${dirtyParts.join(', ')}`;
    } else if (appState.publishedState.students || Object.keys(appState.publishedState.lessons).length > 0) {
      badge.className = 'sync-pill clean';
      txt.textContent = 'Đã đẩy bản mới lên GitHub';
    } else {
      badge.className = 'sync-pill clean';
      txt.textContent = 'Đang đồng bộ từ file gốc';
    }
  }

  /* =========================================================
     PHÂN HỆ 1: QUẢN LÝ DANH SÁCH HỌC SINH
     ========================================================= */
  function parseStudentsCSVText(csvText, fallbackSchool) {
    const delim = detectCSVDelimiter(csvText);
    const rows = parseRFC4180CSV(csvText, delim);
    if (rows.length === 0) return [];

    const defaultSchool = String(fallbackSchool || '').trim();
    let startRow = 0;
    let nameIdx = -1, hoDemIdx = -1, tenIdx = -1, classIdx = -1, schoolIdx = -1;
    const firstNorm = rows[0].map(c => normalizeText(c));
    const looksLikeHeader = firstNorm.some(h =>
      h.includes('ten') || h.includes('name') || h.includes('hoc sinh') || h.includes('lop') || h.includes('class') || h === 'ho' || h.includes('ho dem') || h.includes('ho va ten')
    );

    if (looksLikeHeader) {
      startRow = 1;
      hoDemIdx = firstNorm.findIndex(h => h.includes('ho va ten dem') || h.includes('ho ten dem') || h.includes('ho dem') || h === 'ho' || h === 'ho lot');
      tenIdx = firstNorm.findIndex(h => (h === 'ten' || h.includes('ten')) && !h.includes('ho') && !h.includes('dem') && !h.includes('lop') && !h.includes('truong') && !h.includes('file') && !h.includes('bai'));
      nameIdx = firstNorm.findIndex(h => (h.includes('ho va ten') || h.includes('ten hoc sinh') || h.includes('hoc sinh') || h.includes('full name') || h.includes('student name') || h === 'name') && !h.includes('dem'));
      classIdx = firstNorm.findIndex(h => h === 'lop' || h.includes('lop') || h.includes('class'));
      schoolIdx = firstNorm.findIndex(h => h === 'truong' || h.includes('truong') || h.includes('school'));
      if (nameIdx === -1 && hoDemIdx === -1 && tenIdx === -1) nameIdx = 0;
      if (classIdx === -1) classIdx = (hoDemIdx !== -1 && tenIdx !== -1) ? Math.max(hoDemIdx, tenIdx) + 1 : 1;
    }

    const list = [];
    const seen = new Set();
    for (let i = startRow; i < rows.length; i++) {
      const cols = rows[i];
      if (!cols || cols.length < 2) continue;

      let name = '';
      let cls = '';
      let school = '';

      if (looksLikeHeader) {
        if (nameIdx !== -1 && cols[nameIdx]) {
          name = cols[nameIdx];
        } else if (hoDemIdx !== -1 && tenIdx !== -1 && hoDemIdx !== tenIdx) {
          name = `${cols[hoDemIdx] || ''} ${cols[tenIdx] || ''}`.trim();
        } else if (tenIdx !== -1 && cols[tenIdx]) {
          name = cols[tenIdx];
        }
        cls = classIdx !== -1 ? (cols[classIdx] || '') : '';
        school = schoolIdx !== -1 ? (cols[schoolIdx] || '') : '';
      } else {
        // Bỏ qua cột STT số nguyên ở đầu nếu dán từ Excel (VD: 1 | Nguyễn Văn An | 5/2 | TH Châu Văn Liêm)
        const offset = (cols.length >= 3 && /^\d+$/.test(cols[0])) ? 1 : 0;
        const cLen = cols.length - offset;
        // Hỗ trợ 4 cột không tiêu đề (Họ đệm, Tên, Lớp, Trường) hoặc 3 cột không tiêu đề (Họ đệm, Tên, Lớp)
        const looksLikeClass = v => /^\d{1,2}\s*[\/A-Za-z.-]\s*[A-Za-z0-9]+$/.test(String(v || '').trim());
        if (cLen >= 4 && looksLikeClass(cols[offset + 2])) {
          name = `${cols[offset] || ''} ${cols[offset + 1] || ''}`.trim();
          cls = cols[offset + 2] || '';
          school = cols[offset + 3] || '';
        } else if (cLen === 3 && !/\d/.test(cols[offset + 1] || '') && looksLikeClass(cols[offset + 2])) {
          name = `${cols[offset] || ''} ${cols[offset + 1] || ''}`.trim();
          cls = cols[offset + 2] || '';
          school = '';
        } else {
          name = cols[offset] || '';
          cls = cols[offset + 1] || '';
          school = cols[offset + 2] || '';
        }
      }

      name = String(name || '').trim().replace(/\s+/g, ' ');
      cls = String(cls || '').trim();
      school = String(school || defaultSchool).trim();
      if (!name || !cls) continue;

      const item = { name, class: cls, school };
      const k = makeStudentKey(item);
      if (seen.has(k)) continue;
      seen.add(k);
      list.push(item);
    }
    return list;
  }

  function loadStudents() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.STUDENTS);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) {
          appState.students = parsed.map(s => ({
            name: String(s.name || '').trim(),
            class: String(s.class || '').trim(),
            school: String(s.school || '').trim()
          })).filter(s => s.name && s.class);
          appState.studentsFromOverride = true;
          onStudentsUpdated();
          return Promise.resolve();
        }
      }
    } catch (e) {}

    return fetchOriginalStudentsCSV();
  }

  function fetchOriginalStudentsCSV() {
    return fetch(`data/students.csv?t=${Date.now()}`)
      .then(res => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.text();
      })
      .then(text => {
        appState.students = parseStudentsCSVText(text);
        appState.studentsFromOverride = false;
        onStudentsUpdated();
      })
      .catch(err => {
        if (window.location.protocol === 'file:') {
          showToast('Trình duyệt chặn đọc data/students.csv khi mở trực tiếp (file://). Hãy mở qua web/server hoặc bấm "Nhập hàng loạt → Chọn file students.csv".', 'warning');
        } else {
          showToast(`Không tải được data/students.csv (${err.message})`, 'error');
        }
        appState.students = [];
        appState.studentsFromOverride = false;
        onStudentsUpdated();
      });
  }

  function persistStudentsOverride() {
    appState.students.sort((a, b) => {
      const sCmp = viCollator.compare(a.school || '', b.school || '');
      if (sCmp !== 0) return sCmp;
      const cCmp = compareClassNames(a.class, b.class);
      if (cCmp !== 0) return cCmp;
      return compareStudentsByGivenName(a, b);
    });
    try {
      localStorage.setItem(STORAGE_KEYS.STUDENTS, JSON.stringify(appState.students));
      appState.studentsFromOverride = true;
      appState.publishedState.students = null;
    } catch (e) {
      showToast('Không lưu được vào bộ nhớ trình duyệt.', 'error');
    }
    onStudentsUpdated();
    if (appState.github && appState.github.autoPublish && isGithubConfigured()) {
      publishStudentsToGithub({ silentPrompt: true });
    }
  }

  function onStudentsUpdated() {
    document.getElementById('navStudentCount').textContent = String(appState.students.length);

    const banner = document.getElementById('studentsSyncBanner');
    const titleEl = document.getElementById('studentsSyncTitle');
    const descEl = document.getElementById('studentsSyncDesc');
    const revertBtn = document.getElementById('btnRevertStudents');
    const pubInfo = appState.publishedState.students;
    if (pubInfo) {
      banner.classList.remove('has-changes');
      banner.classList.add('is-published');
      titleEl.textContent = `Đã đẩy danh sách học sinh lên GitHub (${appState.students.length} HS • lúc ${pubInfo.at})`;
      if (descEl) {
        descEl.innerHTML = `Tệp <code>data/students.csv</code> đã được commit lên server. GitHub Pages sẽ cập nhật cho mọi máy sau khoảng 30–60 giây. <a class="sync-commit-link" href="${escapeHTML(pubInfo.commitUrl)}" target="_blank" rel="noopener noreferrer">Xem commit ↗</a>`;
      }
      revertBtn.classList.toggle('hidden', !appState.studentsFromOverride);
    } else if (appState.studentsFromOverride) {
      banner.classList.remove('is-published');
      banner.classList.add('has-changes');
      titleEl.textContent = `Đã chỉnh sửa cục bộ (${appState.students.length} học sinh) — bấm "Lưu lên GitHub" để áp dụng cho mọi máy`;
      if (descEl) {
        descEl.innerHTML = 'Thay đổi hiện chỉ mới lưu trong trình duyệt này. Bấm <b>Lưu lên GitHub</b> để đẩy thẳng tệp <code>data/students.csv</code> lên server (hoặc lưu về máy).';
      }
      revertBtn.classList.remove('hidden');
    } else {
      banner.classList.remove('has-changes', 'is-published');
      titleEl.textContent = `Đang sử dụng danh sách gốc từ data/students.csv (${appState.students.length} học sinh)`;
      if (descEl) {
        descEl.innerHTML = 'Mọi chỉnh sửa áp dụng ngay trên trình duyệt này. Bấm <b>Lưu lên GitHub</b> để cập nhật thẳng tệp <code>data/students.csv</code> lên server hoặc lưu về máy.';
      }
      revertBtn.classList.add('hidden');
    }

    populateSheetSelectDropdown();
    populateStudentFilterDropdowns();
    populateReportFilterDropdowns();
    updateDatalists();
    renderStudentsTable();
    renderReport();
    updateGlobalSyncBadge();
  }

  function getUniqueSchools() {
    return [...new Set(appState.students.map(s => s.school || '').filter(Boolean))].sort((a, b) => viCollator.compare(a, b));
  }

  function getUniqueClasses(schoolFilter) {
    const pool = schoolFilter
      ? appState.students.filter(s => s.school === schoolFilter)
      : appState.students;
    return [...new Set(pool.map(s => s.class).filter(Boolean))].sort(compareClassNames);
  }

  function updateDatalists() {
    const classDl = document.getElementById('classDatalist');
    const schoolDl = document.getElementById('schoolDatalist');
    if (classDl) {
      classDl.innerHTML = getUniqueClasses('').map(c => `<option value="${escapeHTML(c)}"></option>`).join('');
    }
    if (schoolDl) {
      schoolDl.innerHTML = getUniqueSchools().map(s => `<option value="${escapeHTML(s)}"></option>`).join('');
    }
  }

  function populateStudentFilterDropdowns() {
    const schSel = document.getElementById('stuFilterSchool');
    const clsSel = document.getElementById('stuFilterClass');
    if (!schSel || !clsSel) return;

    const prevSch = schSel.value;
    const prevCls = clsSel.value;
    const schools = getUniqueSchools();
    schSel.innerHTML = `<option value="">Tất cả trường (${schools.length})</option>` +
      schools.map(s => `<option value="${escapeHTML(s)}">${escapeHTML(s)}</option>`).join('');
    if (schools.includes(prevSch)) schSel.value = prevSch;

    const classes = getUniqueClasses(schSel.value);
    clsSel.innerHTML = `<option value="">Tất cả lớp (${classes.length})</option>` +
      classes.map(c => `<option value="${escapeHTML(c)}">Lớp ${escapeHTML(c)}</option>`).join('');
    if (classes.includes(prevCls)) clsSel.value = prevCls;
  }

  function getFilteredStudentsWithIndex() {
    const q = normalizeText(document.getElementById('stuSearchInput').value);
    const sch = document.getElementById('stuFilterSchool').value;
    const cls = document.getElementById('stuFilterClass').value;

    const items = [];
    appState.students.forEach((s, idx) => {
      if (sch && s.school !== sch) return;
      if (cls && s.class !== cls) return;
      if (q && !normalizeText(s.name).includes(q) && !normalizeText(s.class).includes(q)) return;
      items.push({ student: s, index: idx });
    });

    items.sort((a, b) => {
      const cCmp = compareClassNames(a.student.class, b.student.class);
      if (!cls && cCmp !== 0) return cCmp;
      return compareStudentsByGivenName(a.student, b.student);
    });
    return items;
  }

  function renderStudentsByClassChart() {
    const mount = document.getElementById('chartStudentsByClass');
    const badge = document.getElementById('chartStudentsClassBadge');
    if (!mount) return;

    const schFilter = document.getElementById('stuFilterSchool').value;
    const activeCls = document.getElementById('stuFilterClass').value;
    const pool = schFilter
      ? appState.students.filter(s => s.school === schFilter)
      : appState.students;

    const countsMap = new Map();
    pool.forEach(s => {
      countsMap.set(s.class, (countsMap.get(s.class) || 0) + 1);
    });
    const classes = [...countsMap.keys()].sort(compareClassNames);
    if (badge) badge.textContent = `${classes.length} lớp • ${pool.length} HS`;

    if (classes.length === 0) {
      mount.innerHTML = `<div class="chart-empty">Chưa có dữ liệu lớp học để hiển thị biểu đồ.</div>`;
      return;
    }

    const maxVal = Math.max(1, ...classes.map(c => countsMap.get(c)));
    const padL = 22, padR = 22, padT = 26, padB = 34;
    const slotW = Math.max(46, Math.min(68, Math.floor(820 / Math.max(classes.length, 1))));
    const svgW = Math.max(540, padL + padR + classes.length * slotW);
    const svgH = 196;
    const plotH = svgH - padT - padB;
    const barW = Math.min(34, Math.max(18, slotW - 18));

    const gridLines = [0.25, 0.5, 0.75, 1].map(ratio => {
      const y = (padT + plotH * (1 - ratio)).toFixed(1);
      return `<line x1="${padL}" y1="${y}" x2="${svgW - padR}" y2="${y}" stroke="#1e293b" stroke-dasharray="4 4" stroke-width="1"/>`;
    }).join('');

    const bars = classes.map((cls, i) => {
      const count = countsMap.get(cls);
      const h = Math.max(4, (count / maxVal) * plotH);
      const cx = padL + i * slotW + slotW / 2;
      const x = (cx - barW / 2).toFixed(1);
      const y = (padT + plotH - h).toFixed(1);
      const isSelected = activeCls === cls;
      const gradId = cls.startsWith('3') ? 'stuGradG3' : (cls.startsWith('4') ? 'stuGradG4' : 'stuGradOther');
      return `<g class="chart-bar-hit ${isSelected ? 'is-selected' : ''}" data-stu-cls="${escapeHTML(cls)}" tabindex="0" role="button" aria-label="Lớp ${escapeHTML(cls)}: ${count} học sinh">
        <title>Lớp ${escapeHTML(cls)}: ${count} học sinh (nhấn để lọc)</title>
        <rect class="bar-rect" x="${x}" y="${y}" width="${barW}" height="${h.toFixed(1)}" rx="6" fill="url(#${gradId})" opacity="${activeCls && !isSelected ? '0.42' : '1'}"/>
        <text x="${cx.toFixed(1)}" y="${(parseFloat(y) - 7).toFixed(1)}" text-anchor="middle" fill="#f8fafc" font-size="12" font-weight="800">${count}</text>
        <text x="${cx.toFixed(1)}" y="${(svgH - 11).toFixed(1)}" text-anchor="middle" fill="${isSelected ? '#38bdf8' : '#94a3b8'}" font-size="12" font-weight="${isSelected ? '800' : '700'}">${escapeHTML(cls)}</text>
      </g>`;
    }).join('');

    mount.innerHTML = `<div class="svg-chart-wrap">
      <svg class="svg-chart" viewBox="0 0 ${svgW} ${svgH}" role="img" aria-label="Biểu đồ sĩ số học sinh theo lớp">
        <defs>
          <linearGradient id="stuGradG3" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#34d399"/><stop offset="100%" stop-color="#059669"/>
          </linearGradient>
          <linearGradient id="stuGradG4" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#38bdf8"/><stop offset="100%" stop-color="#2563eb"/>
          </linearGradient>
          <linearGradient id="stuGradOther" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#a78bfa"/><stop offset="100%" stop-color="#7c3aed"/>
          </linearGradient>
        </defs>
        ${gridLines}
        <line x1="${padL}" y1="${padT + plotH}" x2="${svgW - padR}" y2="${padT + plotH}" stroke="#334155" stroke-width="1.2"/>
        ${bars}
      </svg>
    </div>`;

    mount.querySelectorAll('[data-stu-cls]').forEach(el => {
      const toggleCls = () => {
        const c = el.getAttribute('data-stu-cls');
        const sel = document.getElementById('stuFilterClass');
        sel.value = sel.value === c ? '' : c;
        renderStudentsTable();
      };
      el.addEventListener('click', toggleCls);
      el.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggleCls(); }
      });
    });
  }

  function renderStudentsTable() {
    const tbody = document.getElementById('studentsTableBody');
    if (!tbody) return;

    const filtered = getFilteredStudentsWithIndex();
    document.getElementById('stuKpiTotal').textContent = String(appState.students.length);
    document.getElementById('stuKpiClasses').textContent = String(getUniqueClasses('').length);
    document.getElementById('stuKpiSchools').textContent = `${getUniqueSchools().length} trường`;
    document.getElementById('stuKpiFiltered').textContent = String(filtered.length);
    renderStudentsByClassChart();

    // Dọn checkbox không còn trong tập hiển thị
    const visibleKeys = new Set(filtered.map(it => makeStudentId(it.student, it.index)));
    appState.selectedStudentIds.forEach(id => {
      if (!visibleKeys.has(id)) appState.selectedStudentIds.delete(id);
    });
    updateBulkDeleteButton();

    if (filtered.length === 0) {
      tbody.innerHTML = `<tr><td colspan="7"><div class="empty-state">Không tìm thấy học sinh nào phù hợp với bộ lọc.</div></td></tr>`;
      document.getElementById('stuSelectAll').checked = false;
      return;
    }

    const html = filtered.map((item, pos) => {
      const s = item.student;
      const sid = makeStudentId(s, item.index);
      const { hoTenDem, ten } = splitVietnameseName(s.name);
      const checked = appState.selectedStudentIds.has(sid) ? 'checked' : '';
      return `<tr>
        <td class="col-check"><input type="checkbox" class="stu-row-check" data-sid="${escapeHTML(sid)}" data-idx="${item.index}" ${checked} aria-label="Chọn ${escapeHTML(s.name)}"></td>
        <td class="col-stt">${pos + 1}</td>
        <td>${escapeHTML(hoTenDem)}</td>
        <td class="given-name-cell">${escapeHTML(ten)}</td>
        <td><span class="class-tag">${escapeHTML(s.class)}</span></td>
        <td>${escapeHTML(s.school)}</td>
        <td class="col-actions">
          <div class="row-actions">
            <button type="button" class="icon-ghost-btn btn-edit-stu" data-idx="${item.index}" title="Sửa học sinh" aria-label="Sửa ${escapeHTML(s.name)}">${icon('edit', { size: 16 })}</button>
            <button type="button" class="icon-ghost-btn danger btn-del-stu" data-idx="${item.index}" title="Xóa học sinh" aria-label="Xóa ${escapeHTML(s.name)}">${icon('trash', { size: 16 })}</button>
          </div>
        </td>
      </tr>`;
    }).join('');

    tbody.innerHTML = html;

    const allChecked = filtered.length > 0 && filtered.every(it => appState.selectedStudentIds.has(makeStudentId(it.student, it.index)));
    document.getElementById('stuSelectAll').checked = allChecked;

    tbody.querySelectorAll('.stu-row-check').forEach(cb => {
      cb.addEventListener('change', () => {
        const sid = cb.getAttribute('data-sid');
        if (cb.checked) appState.selectedStudentIds.add(sid);
        else appState.selectedStudentIds.delete(sid);
        updateBulkDeleteButton();
      });
    });

    tbody.querySelectorAll('.btn-edit-stu').forEach(btn => {
      btn.addEventListener('click', () => openStudentModal(parseInt(btn.getAttribute('data-idx'), 10)));
    });

    tbody.querySelectorAll('.btn-del-stu').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.getAttribute('data-idx'), 10);
        const s = appState.students[idx];
        if (!s) return;
        openConfirm(
          'Xóa học sinh',
          `Bạn có chắc muốn xóa học sinh "${s.name}" (Lớp ${s.class}) khỏi danh sách không?`,
          () => {
            appState.students.splice(idx, 1);
            appState.selectedStudentIds.clear();
            persistStudentsOverride();
            showToast(`Đã xóa học sinh ${s.name}`, 'success');
          }
        );
      });
    });
  }

  function updateBulkDeleteButton() {
    const count = appState.selectedStudentIds.size;
    const btn = document.getElementById('btnBulkDeleteStudents');
    const lbl = document.getElementById('bulkDeleteCount');
    if (btn && lbl) {
      btn.classList.toggle('hidden', count === 0);
      lbl.textContent = `Xóa đã chọn (${count})`;
    }
  }

  function openStudentModal(editIndex) {
    const isEdit = typeof editIndex === 'number' && editIndex >= 0 && appState.students[editIndex];
    document.getElementById('studentModalTitle').textContent = isEdit ? 'Chỉnh sửa thông tin học sinh' : 'Thêm học sinh mới';
    document.getElementById('stuEditIndex').value = isEdit ? String(editIndex) : '-1';
    document.getElementById('stuFormError').textContent = '';

    const defaultSchool = document.getElementById('stuFilterSchool').value || getUniqueSchools()[0] || 'TH Hoàng Minh Đạo';
    const defaultClass = document.getElementById('stuFilterClass').value || '';

    if (isEdit) {
      const s = appState.students[editIndex];
      document.getElementById('stuFormName').value = s.name;
      document.getElementById('stuFormClass').value = s.class;
      document.getElementById('stuFormSchool').value = s.school;
    } else {
      document.getElementById('stuFormName').value = '';
      document.getElementById('stuFormClass').value = defaultClass;
      document.getElementById('stuFormSchool').value = defaultSchool;
    }

    openModal('studentModal');
    setTimeout(() => document.getElementById('stuFormName').focus(), 40);
  }

  function handleStudentFormSubmit(e) {
    e.preventDefault();
    const idx = parseInt(document.getElementById('stuEditIndex').value, 10);
    const name = document.getElementById('stuFormName').value.trim().replace(/\s+/g, ' ');
    const cls = document.getElementById('stuFormClass').value.trim();
    const school = document.getElementById('stuFormSchool').value.trim();
    const errEl = document.getElementById('stuFormError');

    if (!name || !cls || !school) {
      errEl.textContent = 'Vui lòng nhập đầy đủ Họ và tên, Lớp và Trường.';
      return;
    }

    const candidate = { name, class: cls, school };
    const candKey = makeStudentKey(candidate);
    const duplicateIdx = appState.students.findIndex((s, i) => i !== idx && makeStudentKey(s) === candKey);
    if (duplicateIdx !== -1) {
      errEl.textContent = `Học sinh "${name}" trong lớp ${cls} đã tồn tại.`;
      return;
    }

    if (idx >= 0 && appState.students[idx]) {
      appState.students[idx] = candidate;
      showToast(`Đã cập nhật học sinh ${name}`, 'success');
    } else {
      appState.students.push(candidate);
      showToast(`Đã thêm học sinh ${name} vào lớp ${cls}`, 'success');
    }

    persistStudentsOverride();
    closeModal('studentModal');
  }

  function buildStudentsCSVContent() {
    const sorted = appState.students.slice().sort((a, b) => {
      const sCmp = viCollator.compare(a.school || '', b.school || '');
      if (sCmp !== 0) return sCmp;
      const cCmp = compareClassNames(a.class, b.class);
      if (cCmp !== 0) return cCmp;
      return compareStudentsByGivenName(a, b);
    });
    const lines = ['Tên học sinh,Lớp,Trường'];
    sorted.forEach(s => {
      lines.push(`${csvEscapeCell(s.name)}, ${csvEscapeCell(s.class)}, ${csvEscapeCell(s.school)}`);
    });
    return '\uFEFF' + lines.join('\r\n') + '\r\n';
  }

  function downloadStudentsCSVCopy() {
    const content = buildStudentsCSVContent();
    triggerDownload('students.csv', content, 'text/csv;charset=utf-8');
    showToast(`Đã tải students.csv (${appState.students.length} HS) — chép đè vào thư mục data/students.csv (và push lên GitHub nếu chạy online).`, 'success');
  }

  async function exportStudentsCSV() {
    const content = buildStudentsCSVContent();
    const saveLbl = document.getElementById('btnSaveStudentsCsvLabel');
    const copyBtn = document.getElementById('btnDownloadStudentsCopy');

    // Ưu tiên ghi đè trực tiếp tệp data/students.csv qua File System Access API (Chrome/Edge trên localhost hoặc HTTPS)
    if (typeof window.showSaveFilePicker === 'function') {
      try {
        let handle = appState.studentsFileHandle;
        if (!handle) {
          handle = await window.showSaveFilePicker({
            suggestedName: 'students.csv',
            types: [{ description: 'CSV File (UTF-8)', accept: { 'text/csv': ['.csv'] } }]
          });
        }
        const writable = await handle.createWritable();
        await writable.write(content);
        await writable.close();
        appState.studentsFileHandle = handle;
        if (saveLbl) saveLbl.textContent = `Ghi thẳng ${handle.name || 'students.csv'}`;
        if (copyBtn) copyBtn.classList.remove('hidden');
        showToast(`Đã ghi trực tiếp ${appState.students.length} học sinh vào tệp "${handle.name || 'students.csv'}"! (Nếu chạy GitHub Pages, hãy push tệp lên repo.)`, 'success');
        return;
      } catch (err) {
        if (err && err.name === 'AbortError') {
          return;
        }
        // Nếu handle cũ bị thu hồi quyền hoặc trình duyệt chặn API, đặt lại handle và tải file về
        appState.studentsFileHandle = null;
        if (saveLbl) saveLbl.textContent = 'Lưu vào students.csv';
      }
    }

    downloadStudentsCSVCopy();
  }

  async function publishStudentsToGithub(opts) {
    const options = opts || {};
    if (appState.isPublishingGithub) {
      if (!options.silentPrompt) showToast('Đang có tiến trình đẩy dữ liệu lên GitHub, vui lòng đợi vài giây...', 'info');
      return false;
    }
    if (!isGithubConfigured()) {
      if (!options.silentPrompt) {
        showToast('Chưa cấu hình GitHub Token. Hãy nhập thông tin kho GitHub trong Cài đặt kết nối.', 'warning');
        openSettingsModal(true);
      }
      return false;
    }
    const btn = document.getElementById('btnPublishStudentsGithub');
    const lbl = document.getElementById('btnPublishStudentsGithubLabel');
    const prevLabel = lbl ? lbl.textContent : 'Lưu lên GitHub';
    appState.isPublishingGithub = true;
    if (btn) btn.disabled = true;
    if (lbl) lbl.textContent = 'Đang đẩy lên GitHub...';

    try {
      const content = buildStudentsCSVContent();
      const msg = `Admin: cập nhật data/students.csv (${appState.students.length} học sinh)`;
      const res = await githubUpsertFile(appState.github, 'data/students.csv', content, msg);
      appState.publishedState.students = {
        at: new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }),
        commitUrl: res.commitUrl,
        sha: res.sha
      };
      onStudentsUpdated();
      showToast(`Đã đẩy data/students.csv (${appState.students.length} HS) lên GitHub! Trang web sẽ cập nhật sau ~30–60 giây.`, 'success');
      return true;
    } catch (err) {
      showToast(err && err.message ? err.message : 'Đẩy data/students.csv lên GitHub thất bại.', 'error');
      return false;
    } finally {
      appState.isPublishingGithub = false;
      if (btn) btn.disabled = false;
      if (lbl) lbl.textContent = prevLabel;
    }
  }

  function mergeStudentsFromRecords(records, opts) {
    const options = opts || {};
    const includeSampleSchool = !!options.includeSampleSchool;
    const existingKeys = new Set(appState.students.map(makeStudentKey));
    const addedBySchool = {};
    let added = 0;

    (records || []).forEach(r => {
      const name = String(r.studentName || '').trim().replace(/\s+/g, ' ');
      const cls = String(r.studentClass || '').trim();
      const school = String(r.studentSchool || '').trim();
      if (!name || !cls || !school) return;
      if (!includeSampleSchool && normalizeText(school) === 'truong mau') return;
      const item = { name, class: cls, school };
      const k = makeStudentKey(item);
      if (existingKeys.has(k)) return;
      existingKeys.add(k);
      appState.students.push(item);
      added++;
      addedBySchool[school] = (addedBySchool[school] || 0) + 1;
    });

    if (added > 0) {
      persistStudentsOverride();
      const breakdown = Object.entries(addedBySchool).map(([sch, cnt]) => `${sch}: +${cnt}`).join(' • ');
      showToast(`Đã thêm ${added} học sinh từ Google Sheets (${breakdown}). Bấm "Lưu vào students.csv" để ghi vào file gốc.`, 'success');
    } else if (!options.silentIfEmpty) {
      showToast('Tất cả học sinh trên Google Sheets đã có trong danh sách hiện tại.', 'info');
    }
    return added;
  }

  async function syncStudentsFromGoogleSheets() {
    const btn = document.getElementById('btnSyncStudentsFromSheet');
    const prevHtml = btn ? btn.innerHTML : '';
    if (btn) {
      btn.disabled = true;
      btn.innerHTML = `${icon('loader', { size: 15, className: 'spin-icon' })} <span>Đang đồng bộ...</span>`;
    }
    try {
      const records = await syncFromGoogleSheets({ silent: true, targetTab: '__ALL__' });
      if (!records || records.length === 0) {
        showToast('Không lấy được dữ liệu từ Google Sheets để đồng bộ học sinh.', 'warning');
        return;
      }
      mergeStudentsFromRecords(records, { includeSampleSchool: false });
    } catch (err) {
      showToast(`Không đồng bộ được từ Google Sheets (${err && err.message ? err.message : 'lỗi mạng'}).`, 'warning');
    } finally {
      if (btn) {
        btn.disabled = false;
        btn.innerHTML = prevHtml;
      }
    }
  }

  /* =========================================================
     PHÂN HỆ 2: LẬP BÁO CÁO THEO DANH SÁCH LỚP
     ========================================================= */
  function loadImportedScores() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.IMPORTED_SCORES);
      if (!raw) return { sourceLabel: '', syncedAt: null, records: [] };
      const parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.records)) return parsed;
    } catch (e) {}
    return { sourceLabel: '', syncedAt: null, records: [] };
  }

  function saveImportedScores(payload) {
    appState.importedScores = payload;
    try {
      localStorage.setItem(STORAGE_KEYS.IMPORTED_SCORES, JSON.stringify(payload));
    } catch (e) {}
  }

  function resolveLessonAndModeFromFileName(fileName, explicitLessonId, explicitMode) {
    let lid = explicitLessonId || '';
    let md = explicitMode || '';
    const fnKey = String(fileName || '').trim().toLowerCase();

    if (fnKey && KNOWN_FILENAME_MAP[fnKey]) {
      return KNOWN_FILENAME_MAP[fnKey];
    }

    if (!md && fnKey) {
      if (/(?:^|_)test(?:_|ing|$)|_te_/i.test(fnKey)) md = 'testing';
      else if (/(?:^|_)tr(?:_|aining|$)/i.test(fnKey)) md = 'training';
    }

    if (!lid && fnKey) {
      const m1 = /^(lv[123]_[a-z0-9]+)/i.exec(fnKey);
      if (m1) lid = m1[1].toLowerCase();
      else {
        const mCode = /^([a-z]+\d+)_(?:tr|test|te)/i.exec(fnKey) || /(ot\d+|gm\d+)/i.exec(fnKey);
        const mLv = /l(?:v)?0?([123])/i.exec(fnKey);
        if (mCode && mLv) {
          lid = `lv${mLv[1]}_${mCode[1].toLowerCase()}`;
        }
      }
    }

    return { lessonId: lid, mode: md || 'training' };
  }

  function getLessonDisplayName(lessonId) {
    const manifest = getMergedManifest();
    const m = manifest[lessonId];
    if (m) return `LV${m.level} • ${m.name} (${m.code})`;
    return lessonId ? lessonId.toUpperCase() : 'Không rõ bài';
  }

  function loadLocalSubmissionRecords() {
    const records = [];
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.HISTORY);
      if (raw) {
        const arr = JSON.parse(raw);
        if (Array.isArray(arr)) {
          arr.forEach(item => {
            if (!item || !item.studentName) return;
            const resolved = resolveLessonAndModeFromFileName(item.fileName, item.lessonId, item.mode);
            const pctNum = parseInt(String(item.percentage || '').replace(/[^\d]/g, ''), 10);
            const totalC = Number(item.totalCorrect);
            const totalQ = Number(item.totalQuestions);
            records.push({
              source: 'local',
              studentName: String(item.studentName || '').trim(),
              studentClass: String(item.studentClass || '').trim(),
              studentSchool: String(item.studentSchool || '').trim(),
              lessonId: resolved.lessonId,
              fileName: item.fileName || '',
              mode: resolved.mode,
              score: !isNaN(totalC) ? totalC : null,
              totalQuestions: !isNaN(totalQ) && totalQ > 0 ? totalQ : null,
              percentage: !isNaN(pctNum) ? pctNum : (!isNaN(totalC) && totalQ > 0 ? Math.round((totalC / totalQ) * 100) : null),
              dateKey: item.dateKey || parseDateKeyFromVN(item.dateStr),
              dateStr: item.dateStr || '',
              timeStr: item.timeStr || '',
              durationStr: item.durationStr || '',
              timestampMs: item.timestampMs || 0
            });
          });
        }
      }
    } catch (e) {}
    return records;
  }

  function loadActiveInProgressSessions() {
    const sessions = [];
    const now = Date.now();
    const seen = new Set();

    // 1. Đọc từ chỉ mục ic3_active_sessions_v1 (nhiều học sinh / nhiều bài)
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.ACTIVE_SESSIONS);
      if (raw) {
        const map = JSON.parse(raw);
        if (map && typeof map === 'object') {
          Object.values(map).forEach(entry => {
            if (!entry || !entry.studentName || (entry.expiresAt && entry.expiresAt < now)) return;
            const k = `${makeStudentKey({ name: entry.studentName, class: entry.studentClass, school: entry.studentSchool })}|${entry.lessonId}|${entry.mode}`;
            seen.add(k);
            sessions.push(entry);
          });
        }
      }
    } catch (e) {}

    // 2. Quét thêm mọi khóa ic3_session_* đang hoạt động (tương thích ngược phiên bản trước)
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (!key || !key.startsWith('ic3_session_')) continue;
        const raw = localStorage.getItem(key);
        if (!raw) continue;
        const saved = JSON.parse(raw);
        if (!saved || !saved.studentName || !saved.expiresAt || saved.expiresAt < now) continue;
        const k = `${makeStudentKey({ name: saved.studentName, class: saved.studentClass, school: saved.studentSchool })}|${saved.lessonId}|${saved.mode}`;
        if (seen.has(k)) continue;
        seen.add(k);
        const answeredCount = saved.answers && typeof saved.answers === 'object' ? Object.keys(saved.answers).length : 0;
        const totalQuestions = Array.isArray(saved.questionOrderIds) ? saved.questionOrderIds.length : 0;
        sessions.push({
          studentName: saved.studentName,
          studentClass: saved.studentClass || '',
          studentSchool: saved.studentSchool || '',
          lessonId: saved.lessonId,
          mode: saved.mode === 'testing' ? 'testing' : 'training',
          answeredCount,
          totalQuestions,
          timeLeft: saved.timeLeft || 0,
          savedAt: saved.savedAt || now,
          dateKey: getTodayKey(new Date(saved.savedAt || now))
        });
      }
    } catch (e) {}

    return sessions;
  }

  function getLessonQuestionTotal(lessonId) {
    if (!lessonId) return null;
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.LESSON_PREFIX + lessonId);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.questions) && parsed.questions.length > 0) {
          return parsed.questions.length;
        }
      }
    } catch (e) {}
    if (appState.currentLesson && appState.currentLesson.id === lessonId && Array.isArray(appState.currentLesson.questions) && appState.currentLesson.questions.length > 0) {
      return appState.currentLesson.questions.length;
    }
    return KNOWN_LESSON_TOTALS[lessonId] || null;
  }

  function enrichScoreRecord(rec) {
    if (!rec) return rec;
    const resolved = resolveLessonAndModeFromFileName(rec.fileName, rec.lessonId, rec.mode);
    const lessonId = rec.lessonId || resolved.lessonId;
    const mode = rec.mode || resolved.mode || 'training';
    let totalQuestions = (typeof rec.totalQuestions === 'number' && rec.totalQuestions > 0) ? rec.totalQuestions : null;
    if (!totalQuestions && lessonId) {
      totalQuestions = getLessonQuestionTotal(lessonId);
    }
    let percentage = (typeof rec.percentage === 'number' && !isNaN(rec.percentage)) ? rec.percentage : null;
    if (percentage === null && typeof rec.score === 'number' && !isNaN(rec.score) && totalQuestions && totalQuestions > 0) {
      percentage = Math.max(0, Math.min(100, Math.round((rec.score / totalQuestions) * 100)));
    }
    return Object.assign({}, rec, { lessonId, mode, totalQuestions, percentage });
  }

  function parseScoresRows(rows, defaultSchoolName) {
    if (!Array.isArray(rows) || rows.length < 2) return [];

    const fallbackSchool = String(defaultSchoolName || '').trim();
    const headers = rows[0].map(h => normalizeText(h));
    const findCol = (patterns, excludePatterns) => {
      const excludes = excludePatterns || [];
      for (const p of patterns) {
        const idx = headers.findIndex(h =>
          (h === p || h.includes(p)) && !excludes.some(ex => h.includes(ex))
        );
        if (idx !== -1) return idx;
      }
      return -1;
    };

    const idxSchool = findCol(['truong', 'school']);
    const idxHoDem = findCol(['ho va ten dem', 'ho ten dem', 'ho dem', 'hotendem']);
    const idxTen = findCol(['ten'], ['ho', 'dem', 'bai', 'lop', 'truong', 'file']);
    const idxFullName = findCol(['ho va ten', 'ten hoc sinh', 'hoc sinh', 'studentname', 'student name', 'full name'], ['dem']);
    const idxClass = findCol(['lop', 'class', 'studentclass']);
    const idxFile = findCol(['ten file', 'bai', 'de', 'filename', 'file', 'ma bai', 'lesson', 'noi dung'], ['dem']);
    const idxScore = findCol(['diem', 'score', 'so cau dung', 'dung', 'totalcorrect'], ['thoi diem']);
    const idxTotalQ = findCol(['tong cau', 'totalquestions', 'tong so cau']);
    const idxPct = findCol(['ty le', 'phan tram', 'percentage', '%']);
    const idxDate = findCol(['ngay lam', 'ngay', 'datestr', 'date']);
    const idxTime = findCol(['gio lam', 'gio', 'timestr', 'thoi diem', 'luc']);
    const idxDuration = findCol(['lam trong bao lau', 'thoi gian lam', 'duration', 'thoi luong', 'bao lau']);

    const records = [];
    for (let r = 1; r < rows.length; r++) {
      const cols = rows[r];
      if (!cols || cols.length < 3) continue;

      let studentName = '';
      if (idxFullName !== -1 && cols[idxFullName]) {
        studentName = cols[idxFullName];
      } else if (idxHoDem !== -1 && idxTen !== -1 && idxHoDem !== idxTen) {
        studentName = `${cols[idxHoDem] || ''} ${cols[idxTen] || ''}`.trim();
      } else if (idxTen !== -1 && cols[idxTen]) {
        studentName = cols[idxTen];
      } else if (cols.length >= 6) {
        studentName = `${cols[1] || ''} ${cols[2] || ''}`.trim();
      }
      studentName = String(studentName || '').trim().replace(/\s+/g, ' ');
      if (!studentName) continue;

      const rawSchool = idxSchool !== -1 ? (cols[idxSchool] || '') : (cols.length >= 6 ? cols[0] : '');
      const studentSchool = String(rawSchool || fallbackSchool).trim();
      const studentClass = String(idxClass !== -1 ? (cols[idxClass] || '') : (cols.length >= 6 ? cols[3] : '')).trim();
      const fileName = String(idxFile !== -1 ? (cols[idxFile] || '') : (cols.length >= 6 ? cols[4] : '')).trim();
      const rawScore = String(idxScore !== -1 ? (cols[idxScore] || '') : (cols.length >= 6 ? cols[5] : '')).trim();
      const rawDate = String(idxDate !== -1 ? (cols[idxDate] || '') : (cols.length >= 7 ? cols[6] : '')).trim();
      const rawTime = String(idxTime !== -1 ? (cols[idxTime] || '') : (cols.length >= 8 ? cols[7] : '')).trim();
      const rawDur = String(idxDuration !== -1 ? (cols[idxDuration] || '') : (cols.length >= 10 ? cols[9] : (cols.length >= 9 ? cols[8] : ''))).trim();
      const rawPct = String(idxPct !== -1 ? (cols[idxPct] || '') : '').trim();
      const rawTotalQ = String(idxTotalQ !== -1 ? (cols[idxTotalQ] || '') : '').trim();

      let score = null;
      let totalQuestions = null;
      const fracMatch = /^(\d+(?:\.\d+)?)\s*\/\s*(\d+)$/.exec(rawScore);
      if (fracMatch) {
        score = parseFloat(fracMatch[1]);
        totalQuestions = parseInt(fracMatch[2], 10);
      } else if (rawScore !== '' && !isNaN(Number(rawScore.replace(',', '.')))) {
        score = Number(rawScore.replace(',', '.'));
      }
      if (!totalQuestions && rawTotalQ && !isNaN(parseInt(rawTotalQ, 10))) {
        totalQuestions = parseInt(rawTotalQ, 10);
      }

      const resolved = resolveLessonAndModeFromFileName(fileName, '', '');
      if (!totalQuestions && resolved.lessonId) {
        totalQuestions = getLessonQuestionTotal(resolved.lessonId);
      }

      let percentage = null;
      if (rawPct) {
        const pVal = parseFloat(rawPct.replace('%', '').replace(',', '.').trim());
        if (!isNaN(pVal)) percentage = Math.max(0, Math.min(100, Math.round(pVal)));
      }
      if (percentage === null && score !== null && totalQuestions && totalQuestions > 0) {
        percentage = Math.max(0, Math.min(100, Math.round((score / totalQuestions) * 100)));
      }

      const dateKey = parseDateKeyFromVN(rawDate);
      let tsMs = 0;
      if (dateKey) {
        const timePart = /^\d{1,2}:\d{2}/.test(rawTime) ? rawTime.padStart(5, '0') : '00:00';
        const d = new Date(`${dateKey}T${timePart}:00`);
        if (!isNaN(d.getTime())) tsMs = d.getTime();
      }

      records.push({
        source: 'sheet',
        sheetTab: fallbackSchool || studentSchool,
        studentName,
        studentClass,
        studentSchool,
        lessonId: resolved.lessonId,
        fileName,
        mode: resolved.mode,
        score,
        totalQuestions,
        percentage,
        dateKey,
        dateStr: rawDate,
        timeStr: rawTime,
        durationStr: rawDur,
        timestampMs: tsMs || r
      });
    }
    return records;
  }

  function parseScoresCSV(csvText, defaultSchoolName) {
    const delim = detectCSVDelimiter(csvText);
    const rows = parseRFC4180CSV(csvText, delim);
    return parseScoresRows(rows, defaultSchoolName);
  }

  function gvizJsonToRows(resp) {
    if (!resp || resp.status === 'error' || !resp.table) {
      const msg = resp && Array.isArray(resp.errors) && resp.errors[0]
        ? (resp.errors[0].detailed_message || resp.errors[0].message)
        : 'Không đọc được dữ liệu từ Google Sheets';
      throw new Error(msg);
    }
    const cols = Array.isArray(resp.table.cols) ? resp.table.cols : [];
    const headerRow = cols.map(c => String((c && (c.label || c.id)) || '').trim());
    const dataRows = (Array.isArray(resp.table.rows) ? resp.table.rows : []).map(r => {
      const cells = (r && Array.isArray(r.c)) ? r.c : [];
      return cols.map((_, ci) => {
        const cell = cells[ci];
        if (!cell) return '';
        if (cell.f !== undefined && cell.f !== null && cell.f !== '') return String(cell.f).trim();
        if (cell.v !== undefined && cell.v !== null) return String(cell.v).trim();
        return '';
      });
    }).filter(r => r.some(c => c !== ''));
    return [headerRow, ...dataRows];
  }

  let gvizJsonpSeq = 0;
  function loadGvizViaJSONP(sheetId, selectorParam) {
    return new Promise((resolve, reject) => {
      const cbName = `__ic3GvizCb_${Date.now()}_${++gvizJsonpSeq}`;
      const script = document.createElement('script');
      let settled = false;

      const cleanup = () => {
        clearTimeout(timer);
        if (script.parentNode) script.parentNode.removeChild(script);
        try { delete window[cbName]; } catch (e) { window[cbName] = undefined; }
      };

      const timer = setTimeout(() => {
        if (settled) return;
        settled = true;
        cleanup();
        reject(new Error('Hết thời gian kết nối Google Sheets'));
      }, 15000);

      window[cbName] = function (resp) {
        if (settled) return;
        settled = true;
        cleanup();
        try {
          resolve(gvizJsonToRows(resp));
        } catch (err) {
          reject(err);
        }
      };

      const query = selectorParam ? `&${selectorParam}` : '';
      script.src = `https://docs.google.com/spreadsheets/d/${encodeURIComponent(sheetId)}/gviz/tq?tqx=responseHandler:${cbName}${query}&_=${Date.now()}`;
      script.async = true;
      script.onerror = () => {
        if (settled) return;
        settled = true;
        cleanup();
        reject(new Error('Không thể tải Google Sheets (kiểm tra mạng hoặc quyền xem công khai)'));
      };
      document.head.appendChild(script);
    });
  }

  function fetchGvizRows(sheetId, selectorParam) {
    const query = selectorParam ? `&${selectorParam}` : '';
    const csvUrl = `https://docs.google.com/spreadsheets/d/${encodeURIComponent(sheetId)}/gviz/tq?tqx=out:csv${query}`;

    // Khi mở trực tiếp qua file://, dùng JSONP ngay để tránh lỗi CORS Origin: null
    if (window.location.protocol === 'file:') {
      return loadGvizViaJSONP(sheetId, selectorParam);
    }

    return fetch(csvUrl, { cache: 'no-store' })
      .then(res => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.text();
      })
      .then(csvText => {
        if (/<!doctype html|<html/i.test(csvText.slice(0, 300))) {
          throw new Error('Google Sheet chưa bật quyền xem công khai');
        }
        return parseRFC4180CSV(csvText, ',');
      })
      .catch(err => {
        if (err && /quyền xem công khai/i.test(err.message)) throw err;
        // Fallback tự động sang JSONP nếu fetch bị CORS/mạng chặn
        return loadGvizViaJSONP(sheetId, selectorParam);
      });
  }

  function buildRowsFingerprint(rows) {
    if (!Array.isArray(rows) || rows.length === 0) return '';
    const head = rows.slice(0, 5).map(r => r.join('|')).join('\n');
    const tail = rows.length > 5 ? rows.slice(-2).map(r => r.join('|')).join('\n') : '';
    return `${rows.length}::${head}::${tail}`;
  }

  function getConfiguredSheetTabs() {
    const sheetId = (appState.settings.sheetId || DEFAULT_SHEET_ID).trim();
    const rawCustom = (appState.settings.sheetName || '').trim();
    const tabs = [];
    const seen = new Set();

    const addTab = (name, gid, isDefaultAll) => {
      const clean = String(name || '').trim();
      if (!clean) return;
      const key = normalizeText(clean);
      if (seen.has(key)) return;
      seen.add(key);
      tabs.push({ name: clean, gid: gid || '', includeInAll: isDefaultAll !== false });
    };

    if (rawCustom) {
      rawCustom.split(/[,;\n]+/).forEach(part => {
        const clean = part.trim();
        if (!clean) return;
        const known = [...DEFAULT_SHEET_TABS, ...OPTIONAL_SHEET_TABS].find(t => normalizeText(t.name) === normalizeText(clean));
        addTab(clean, sheetId === DEFAULT_SHEET_ID && known ? known.gid : '', true);
      });
    }

    if (sheetId === DEFAULT_SHEET_ID) {
      DEFAULT_SHEET_TABS.forEach(t => addTab(t.name, t.gid, true));
    }

    // Tự động nhận thêm sheet trùng tên với các trường đang có trong danh sách học sinh
    getUniqueSchools().forEach(sch => {
      const isSample = normalizeText(sch) === 'truong mau';
      addTab(sch, '', !isSample);
    });

    if (sheetId === DEFAULT_SHEET_ID) {
      OPTIONAL_SHEET_TABS.forEach(t => addTab(t.name, t.gid, false));
    }

    return tabs;
  }

  function populateSheetSelectDropdown() {
    const sel = document.getElementById('repSheetSelect');
    if (!sel) return;
    const prev = sel.value || '__ALL__';
    const tabs = getConfiguredSheetTabs();
    const allCount = tabs.filter(t => t.includeInAll).length;

    let html = `<option value="__ALL__">Tất cả sheet (${allCount > 0 ? allCount : 'mặc định'})</option>`;
    tabs.forEach(t => {
      const tag = t.includeInAll ? '' : ' (mẫu)';
      html += `<option value="${escapeHTML(t.name)}">Sheet: ${escapeHTML(t.name)}${tag}</option>`;
    });
    sel.innerHTML = html;

    const validValues = new Set(['__ALL__', ...tabs.map(t => t.name)]);
    sel.value = validValues.has(prev) ? prev : '__ALL__';
  }

  async function fetchSingleSheetTab(sheetId, tabSpec, defaultTabFingerprint) {
    let rows = null;
    if (tabSpec && tabSpec.name) {
      rows = await fetchGvizRows(sheetId, `sheet=${encodeURIComponent(tabSpec.name)}`);
      let fp = buildRowsFingerprint(rows);
      // Google gviz lặng lẽ trả về tab đầu tiên nếu không khớp tên sheet -> thử lại bằng gid nếu có
      if (defaultTabFingerprint && fp === defaultTabFingerprint && tabSpec.gid) {
        const byGid = await fetchGvizRows(sheetId, `gid=${encodeURIComponent(tabSpec.gid)}`);
        if (byGid && byGid.length > 0) {
          rows = byGid;
          fp = buildRowsFingerprint(rows);
        }
      }
      return { rows, fingerprint: fp };
    }
    rows = await fetchGvizRows(sheetId, '');
    return { rows, fingerprint: buildRowsFingerprint(rows) };
  }

  function deduplicateScoreRecords(list) {
    const out = [];
    const seen = new Set();
    (list || []).forEach(r => {
      const enriched = enrichScoreRecord(r);
      const k = `${normalizeText(enriched.studentSchool)}|${normalizeText(enriched.studentClass)}|${normalizeText(enriched.studentName)}|${enriched.lessonId || enriched.fileName}|${enriched.mode}|${enriched.dateKey}|${enriched.timeStr}|${enriched.score}`;
      if (seen.has(k)) return;
      seen.add(k);
      out.push(enriched);
    });
    return out;
  }

  async function syncFromGoogleSheets(options) {
    const opts = options || {};
    const silent = !!opts.silent;
    const sheetId = (appState.settings.sheetId || DEFAULT_SHEET_ID).trim();
    if (!sheetId) {
      if (!silent) showToast('Chưa cấu hình Google Sheet ID trong phần Cài đặt.', 'error');
      return [];
    }
    if (appState.isSyncingSheet) return appState.importedScores.records || [];
    appState.isSyncingSheet = true;

    const sheetSel = document.getElementById('repSheetSelect');
    const selectedTabVal = opts.targetTab || (sheetSel ? sheetSel.value : '__ALL__') || '__ALL__';
    const allTabs = getConfiguredSheetTabs();

    const btn = document.getElementById('btnSyncGoogleSheet');
    const prevHtml = btn ? btn.innerHTML : '';
    if (btn) {
      btn.disabled = true;
      btn.innerHTML = `${icon('loader', { size: 15, className: 'spin-icon' })} <span>Đang đồng bộ...</span>`;
    }

    try {
      let targetTabs = [];
      let isMulti = false;
      if (selectedTabVal === '__ALL__') {
        targetTabs = allTabs.filter(t => t.includeInAll);
        isMulti = targetTabs.length > 1;
      } else {
        const found = allTabs.find(t => t.name === selectedTabVal);
        targetTabs = [found || { name: selectedTabVal, gid: '', includeInAll: true }];
      }

      const mergedRecords = [];
      const tabCounts = [];

      if (targetTabs.length === 0) {
        const res = await fetchSingleSheetTab(sheetId, null, '');
        const recs = parseScoresRows(res.rows, '');
        mergedRecords.push(...recs);
        tabCounts.push({ name: 'Sheet mặc định', count: recs.length });
      } else if (!isMulti) {
        const tab = targetTabs[0];
        const res = await fetchSingleSheetTab(sheetId, tab, '');
        const recs = parseScoresRows(res.rows, tab.name);
        // Nếu người dùng chọn riêng 1 sheet nhưng sheet đó trả về dữ liệu của trường khác (gviz fallback về tab 1)
        const expectedNorm = normalizeText(tab.name);
        const hasExpectedSchool = recs.some(r => normalizeText(r.studentSchool) === expectedNorm);
        if (recs.length > 0 && !hasExpectedSchool && tab.gid) {
          const byGidRows = await fetchGvizRows(sheetId, `gid=${encodeURIComponent(tab.gid)}`);
          const gidRecs = parseScoresRows(byGidRows, tab.name);
          mergedRecords.push(...gidRecs);
          tabCounts.push({ name: tab.name, count: gidRecs.length });
        } else {
          mergedRecords.push(...recs);
          tabCounts.push({ name: tab.name, count: recs.length });
        }
      } else {
        // Lấy tab mặc định trước làm dấu vân tay chống trùng do Google gviz fallback về tab 1 khi tên sheet chưa tồn tại
        const firstTab = targetTabs[0];
        const firstRes = await fetchSingleSheetTab(sheetId, firstTab, '');
        const firstFp = firstRes.fingerprint;
        const firstRecs = parseScoresRows(firstRes.rows, firstTab.name);
        if (firstRecs.length > 0) {
          mergedRecords.push(...firstRecs);
          tabCounts.push({ name: firstTab.name, count: firstRecs.length });
        }
        const seenFingerprints = new Set([firstFp]);

        const restResults = await Promise.allSettled(
          targetTabs.slice(1).map(tab =>
            fetchSingleSheetTab(sheetId, tab, firstFp).then(res => ({ tab, res }))
          )
        );

        restResults.forEach(item => {
          if (item.status !== 'fulfilled' || !item.value) return;
          const { tab, res } = item.value;
          if (!res || !res.rows || res.rows.length < 2) return;
          if (seenFingerprints.has(res.fingerprint)) return;
          const recs = parseScoresRows(res.rows, tab.name);
          if (recs.length === 0) return;
          // Kiểm tra tránh trùng khi gviz fallback về tab khác
          const tabNorm = normalizeText(tab.name);
          const firstSchoolNorm = firstRecs[0] ? normalizeText(firstRecs[0].studentSchool) : '';
          const returnedSchoolNorm = normalizeText(recs[0].studentSchool);
          if (firstSchoolNorm && returnedSchoolNorm === firstSchoolNorm && tabNorm !== firstSchoolNorm) {
            return;
          }
          seenFingerprints.add(res.fingerprint);
          mergedRecords.push(...recs);
          tabCounts.push({ name: tab.name, count: recs.length });
        });
      }

      const deduped = deduplicateScoreRecords(mergedRecords);
      const breakdownText = tabCounts.map(t => `${t.name}: ${t.count}`).join(' • ');
      const sourceLabel = tabCounts.length > 1
        ? `Google Sheets (${breakdownText})`
        : `Google Sheets — ${tabCounts[0] ? tabCounts[0].name : 'Mặc định'}`;

      saveImportedScores({
        sourceLabel,
        tabCounts,
        syncedAt: new Date().toLocaleString('vi-VN'),
        syncedAtMs: Date.now(),
        records: deduped
      });

      populateReportFilterDropdowns();

      // Nếu người dùng chọn đồng bộ riêng 1 sheet (VD: TH Châu Văn Liêm), tự động chuyển bộ lọc Trường sang đúng trường đó
      if (selectedTabVal !== '__ALL__') {
        const schSel = document.getElementById('repSchool');
        if (schSel) {
          const matchOpt = Array.from(schSel.options).find(o => normalizeText(o.value) === normalizeText(selectedTabVal));
          if (matchOpt) {
            schSel.value = matchOpt.value;
            populateReportClassSelect();
          }
        }
      }

      renderReport();
      if (!silent) {
        const detail = breakdownText ? ` (${breakdownText})` : '';
        showToast(`Đã đồng bộ ${deduped.length} lượt nộp từ Google Sheets${detail}.`, 'success');
      }
      return deduped;
    } catch (err) {
      if (!silent) {
        showToast(`Không đồng bộ trực tiếp được (${err.message}). Hãy tải CSV từ Google Sheets rồi bấm "Nhập CSV điểm".`, 'warning');
      }
      return [];
    } finally {
      appState.isSyncingSheet = false;
      if (btn) {
        btn.disabled = false;
        btn.innerHTML = prevHtml;
      }
    }
  }

  function getAllCombinedScoreRecords() {
    const localRecs = loadLocalSubmissionRecords();
    const importedRecs = (appState.importedScores && Array.isArray(appState.importedScores.records))
      ? appState.importedScores.records
      : [];
    return {
      localRecs,
      importedRecs,
      combined: deduplicateScoreRecords([...importedRecs, ...localRecs])
    };
  }

  function getReportSchools() {
    const set = new Map();
    const add = s => {
      const clean = String(s || '').trim();
      if (!clean) return;
      const k = normalizeText(clean);
      if (!set.has(k)) set.set(k, clean);
    };
    appState.students.forEach(s => add(s.school));
    const { combined } = getAllCombinedScoreRecords();
    combined.forEach(r => add(r.studentSchool));
    loadActiveInProgressSessions().forEach(ses => add(ses.studentSchool));
    return [...set.values()].sort((a, b) => viCollator.compare(a, b));
  }

  function getReportClasses(schoolFilter) {
    const schNorm = normalizeText(schoolFilter || '');
    const set = new Map();
    const add = (cls, sch) => {
      const clean = String(cls || '').trim();
      if (!clean) return;
      if (schNorm && normalizeText(sch || '') !== schNorm) return;
      const k = normalizeText(clean);
      if (!set.has(k)) set.set(k, clean);
    };
    appState.students.forEach(s => add(s.class, s.school));
    const { combined } = getAllCombinedScoreRecords();
    combined.forEach(r => add(r.studentClass, r.studentSchool));
    loadActiveInProgressSessions().forEach(ses => add(ses.studentClass, ses.studentSchool));
    return [...set.values()].sort(compareClassNames);
  }

  function getMergedClassRoster(school, cls, combined, activeSessions) {
    const schNorm = normalizeText(school || '');
    const clsNorm = normalizeText(cls || '');
    const roster = [];
    const seen = new Set();

    appState.students.forEach(s => {
      if (schNorm && normalizeText(s.school) !== schNorm) return;
      if (clsNorm && normalizeText(s.class) !== clsNorm) return;
      const k = makeStudentKey(s);
      if (seen.has(k)) return;
      seen.add(k);
      roster.push({ name: s.name, class: s.class, school: s.school, fromSheetOnly: false });
    });

    const addExtra = (name, c, sch) => {
      const cleanName = String(name || '').trim().replace(/\s+/g, ' ');
      const cleanCls = String(c || '').trim();
      const cleanSch = String(sch || '').trim();
      if (!cleanName || !cleanCls) return;
      if (schNorm && normalizeText(cleanSch) !== schNorm) return;
      if (clsNorm && normalizeText(cleanCls) !== clsNorm) return;
      const candidate = { name: cleanName, class: cleanCls, school: cleanSch, fromSheetOnly: true };
      const k = makeStudentKey(candidate);
      if (seen.has(k)) return;
      seen.add(k);
      roster.push(candidate);
    };

    (combined || []).forEach(r => addExtra(r.studentName, r.studentClass, r.studentSchool));
    (activeSessions || []).forEach(ses => addExtra(ses.studentName, ses.studentClass, ses.studentSchool));

    return roster.sort(compareStudentsByGivenName);
  }

  function getMissingSheetStudents(importedRecs) {
    const existingKeys = new Set(appState.students.map(makeStudentKey));
    const missing = [];
    const seen = new Set();
    (importedRecs || []).forEach(r => {
      const name = String(r.studentName || '').trim().replace(/\s+/g, ' ');
      const cls = String(r.studentClass || '').trim();
      const school = String(r.studentSchool || '').trim();
      if (!name || !cls || !school) return;
      if (normalizeText(school) === 'truong mau') return;
      const item = { name, class: cls, school };
      const k = makeStudentKey(item);
      if (existingKeys.has(k) || seen.has(k)) return;
      seen.add(k);
      missing.push(item);
    });
    return missing;
  }

  function populateReportFilterDropdowns() {
    const schSel = document.getElementById('repSchool');
    const clsSel = document.getElementById('repClass');
    const lesSel = document.getElementById('repLesson');
    if (!schSel || !clsSel || !lesSel) return;

    const prevSch = schSel.value;
    const schools = getReportSchools();
    schSel.innerHTML = (schools.length > 1 ? `<option value="">Tất cả trường</option>` : '') +
      schools.map(s => `<option value="${escapeHTML(s)}">${escapeHTML(s)}</option>`).join('');
    if (prevSch && schools.includes(prevSch)) schSel.value = prevSch;
    else if (prevSch === '' && schools.length > 1 && schSel.dataset.userSelectedAll === '1') schSel.value = '';
    else if (schools.length > 0) schSel.value = schools[0];

    populateReportClassSelect();

    const prevLes = lesSel.value;
    const manifest = getMergedManifest();
    const lessonIds = Object.keys(manifest).filter(id => manifest[id].available);
    lesSel.innerHTML = `<option value="all">Tất cả bài học (${lessonIds.length} bài)</option>` +
      lessonIds.map(id => {
        const m = manifest[id];
        const customTag = m.isCustom ? ' [Mới]' : '';
        return `<option value="${escapeHTML(id)}">LV${m.level} — ${escapeHTML(m.name)} (${escapeHTML(m.code)})${customTag}</option>`;
      }).join('');
    if (prevLes && (prevLes === 'all' || lessonIds.includes(prevLes))) {
      lesSel.value = prevLes;
    }

    const scopeSel = document.getElementById('repMatrixScope');
    if (scopeSel) {
      const prevScope = scopeSel.value || 'active';
      const c1 = lessonIds.filter(id => Number(manifest[id].level) === 1).length;
      const c2 = lessonIds.filter(id => Number(manifest[id].level) === 2).length;
      const c3 = lessonIds.filter(id => Number(manifest[id].level) === 3).length;
      scopeSel.innerHTML = [
        `<option value="active">Chỉ các bài lớp đã làm (tự động)</option>`,
        c1 > 0 ? `<option value="lv1">Cấp độ 1 (LV1 — ${c1} bài)</option>` : '',
        c2 > 0 ? `<option value="lv2">Cấp độ 2 (LV2 — ${c2} bài)</option>` : '',
        c3 > 0 ? `<option value="lv3">Cấp độ 3 (LV3 — ${c3} bài)</option>` : '',
        `<option value="all">Tất cả bộ đề đang mở (${lessonIds.length} bài)</option>`
      ].filter(Boolean).join('');
      if (Array.from(scopeSel.options).some(o => o.value === prevScope)) {
        scopeSel.value = prevScope;
      }
    }
  }

  function populateReportClassSelect() {
    const sch = document.getElementById('repSchool').value;
    const clsSel = document.getElementById('repClass');
    const prevCls = clsSel.value;
    const classes = getReportClasses(sch);
    if (classes.length === 0) {
      clsSel.innerHTML = '<option value="">-- Không có lớp --</option>';
      return;
    }
    clsSel.innerHTML = classes.map(c => `<option value="${escapeHTML(c)}">Lớp ${escapeHTML(c)}</option>`).join('');
    if (classes.includes(prevCls)) clsSel.value = prevCls;
    else clsSel.value = classes[0];
  }

  function matchesDateFilter(dateKey, dateRange, customDate) {
    if (dateRange === 'all') return true;
    if (!dateKey) return false;
    const today = getTodayKey();
    if (dateRange === 'today') return dateKey === today;
    if (dateRange === 'custom') return !customDate || dateKey === customDate;
    if (dateRange === '7days') {
      const d = new Date(`${dateKey}T00:00:00`);
      const now = new Date(`${today}T23:59:59`);
      if (isNaN(d.getTime())) return false;
      const diffDays = (now.getTime() - d.getTime()) / (24 * 60 * 60 * 1000);
      return diffDays >= 0 && diffDays <= 7;
    }
    return true;
  }

  /* =========================================================
     BIỂU ĐỒ TRỰC QUAN CHO BÁO CÁO LỚP (SVG KHÔNG PHỤ THUỘC CDN)
     ========================================================= */
  function setReportStatusFilter(statusKey) {
    appState.reportStatusFilter = statusKey;
    document.querySelectorAll('[data-rep-status]').forEach(b => {
      b.classList.toggle('active', b.getAttribute('data-rep-status') === statusKey);
    });
    renderReport();
  }

  function renderCompletionDonutChart(completedCount, doingCount, notStartedCount, total) {
    const mount = document.getElementById('chartCompletionDonut');
    const badge = document.getElementById('chartDonutBadge');
    if (!mount) return;

    const donePct = total > 0 ? Math.round((completedCount / total) * 100) : 0;
    if (badge) badge.textContent = `${donePct}% hoàn thành`;

    if (total === 0) {
      mount.innerHTML = `<div class="chart-empty">Chưa có học sinh trong lớp đang chọn.</div>`;
      return;
    }

    const r = 68;
    const C = 2 * Math.PI * r;
    const segments = [
      { key: 'completed', label: 'Đã hoàn thành', count: completedCount, color: '#34d399' },
      { key: 'in_progress', label: 'Đang làm dở', count: doingCount, color: '#fbbf24' },
      { key: 'not_started', label: 'Chưa làm', count: notStartedCount, color: '#fb7185' }
    ];

    let offset = 0;
    const nonZeroCount = segments.filter(s => s.count > 0).length;
    const gap = nonZeroCount > 1 ? 3 : 0;

    const arcsHtml = segments.map(seg => {
      if (seg.count <= 0) return '';
      const rawLen = (seg.count / total) * C;
      const drawLen = Math.max(2, rawLen - gap);
      const dashOffset = (-offset).toFixed(2);
      offset += rawLen;
      const pct = Math.round((seg.count / total) * 100);
      return `<circle class="donut-slice" data-donut-filter="${seg.key}" cx="90" cy="90" r="${r}"
        fill="none" stroke="${seg.color}" stroke-width="18"
        stroke-dasharray="${drawLen.toFixed(2)} ${(C - drawLen).toFixed(2)}"
        stroke-dashoffset="${dashOffset}" stroke-linecap="butt">
        <title>${seg.label}: ${seg.count} HS (${pct}%)</title>
      </circle>`;
    }).join('');

    const legendHtml = segments.map(seg => {
      const pct = Math.round((seg.count / total) * 100);
      const filterTarget = seg.key;
      const isActive = appState.reportStatusFilter === filterTarget;
      return `<button type="button" class="legend-row ${isActive ? 'active' : ''}" data-donut-filter="${filterTarget}">
        <span class="legend-left">
          <span class="legend-swatch" style="background:${seg.color};"></span>
          <span>${seg.label}</span>
        </span>
        <span class="legend-nums"><strong>${seg.count}</strong> HS (${pct}%)</span>
      </button>`;
    }).join('');

    mount.innerHTML = `
      <div class="donut-svg-wrap">
        <svg viewBox="0 0 180 180" role="img" aria-label="Biểu đồ tròn tỷ lệ hoàn thành: ${donePct}%">
          <circle cx="90" cy="90" r="${r}" fill="none" stroke="#1e293b" stroke-width="18"/>
          <g transform="rotate(-90 90 90)">${arcsHtml}</g>
        </svg>
        <div class="donut-center">
          <div class="donut-center-val">${donePct}%</div>
          <div class="donut-center-lbl">${completedCount}/${total} HS</div>
        </div>
      </div>
      <div class="donut-legend">${legendHtml}</div>
    `;

    mount.querySelectorAll('[data-donut-filter]').forEach(el => {
      el.addEventListener('click', () => {
        const target = el.getAttribute('data-donut-filter');
        setReportStatusFilter(appState.reportStatusFilter === target ? 'all' : target);
      });
    });
  }

  function renderScoreDistributionChart(completedRows) {
    const mount = document.getElementById('chartScoreDistribution');
    const badge = document.getElementById('chartDistBadge');
    if (!mount) return;

    const pcts = completedRows
      .map(r => r.chosen && r.chosen.percentage)
      .filter(v => typeof v === 'number' && !isNaN(v));

    if (badge) badge.textContent = `${pcts.length} bài có điểm %`;

    const bands = [
      { label: '90–100%', sub: 'Xuất sắc', count: 0, c1: '#34d399', c2: '#059669' },
      { label: '80–89%', sub: 'Giỏi', count: 0, c1: '#38bdf8', c2: '#0284c7' },
      { label: '70–79%', sub: 'Khá', count: 0, c1: '#818cf8', c2: '#4f46e5' },
      { label: '50–69%', sub: 'Trung bình', count: 0, c1: '#fbbf24', c2: '#d97706' },
      { label: '< 50%', sub: 'Cần cố gắng', count: 0, c1: '#fb7185', c2: '#e11d48' }
    ];

    pcts.forEach(p => {
      if (p >= 90) bands[0].count++;
      else if (p >= 80) bands[1].count++;
      else if (p >= 70) bands[2].count++;
      else if (p >= 50) bands[3].count++;
      else bands[4].count++;
    });

    if (pcts.length === 0) {
      mount.innerHTML = `<div class="chart-empty">
        <span>Chưa có bài nộp nào trong bộ lọc hiện tại</span>
        <span style="font-size:12px;font-weight:600;">Hãy bấm "Đồng bộ Google Sheets" hoặc "Nhập CSV điểm" để xem phổ điểm trực quan.</span>
      </div>`;
      return;
    }

    const maxCount = Math.max(1, ...bands.map(b => b.count));
    const svgW = 480, svgH = 192;
    const padL = 22, padR = 22, padT = 26, padB = 46;
    const plotW = svgW - padL - padR;
    const plotH = svgH - padT - padB;
    const slotW = plotW / bands.length;
    const barW = 46;

    const defs = bands.map((b, i) => `
      <linearGradient id="scoreBandGrad${i}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${b.c1}"/><stop offset="100%" stop-color="${b.c2}"/>
      </linearGradient>
    `).join('');

    const gridLines = [0.25, 0.5, 0.75, 1].map(r => {
      const y = (padT + plotH * (1 - r)).toFixed(1);
      return `<line x1="${padL}" y1="${y}" x2="${svgW - padR}" y2="${y}" stroke="#1e293b" stroke-dasharray="4 4" stroke-width="1"/>`;
    }).join('');

    const barsHtml = bands.map((b, i) => {
      const cx = padL + i * slotW + slotW / 2;
      const x = (cx - barW / 2).toFixed(1);
      const h = b.count > 0 ? Math.max(8, (b.count / maxCount) * plotH) : 3;
      const y = (padT + plotH - h).toFixed(1);
      const share = Math.round((b.count / pcts.length) * 100);
      return `<g>
        <title>${b.sub} (${b.label}): ${b.count} HS (${share}%)</title>
        <rect x="${x}" y="${y}" width="${barW}" height="${h.toFixed(1)}" rx="7" fill="${b.count > 0 ? `url(#scoreBandGrad${i})` : '#1e293b'}"/>
        <text x="${cx.toFixed(1)}" y="${(parseFloat(y) - 7).toFixed(1)}" text-anchor="middle" fill="${b.count > 0 ? '#f8fafc' : '#64748b'}" font-size="13" font-weight="800">${b.count}</text>
        <text x="${cx.toFixed(1)}" y="${(svgH - 25).toFixed(1)}" text-anchor="middle" fill="#e2e8f0" font-size="11.5" font-weight="800">${b.label}</text>
        <text x="${cx.toFixed(1)}" y="${(svgH - 9).toFixed(1)}" text-anchor="middle" fill="#94a3b8" font-size="10.5" font-weight="700">${b.sub}</text>
      </g>`;
    }).join('');

    mount.innerHTML = `<div class="svg-chart-wrap">
      <svg class="svg-chart" viewBox="0 0 ${svgW} ${svgH}" role="img" aria-label="Biểu đồ phổ điểm theo 5 mức">
        <defs>${defs}</defs>
        ${gridLines}
        <line x1="${padL}" y1="${padT + plotH}" x2="${svgW - padR}" y2="${padT + plotH}" stroke="#334155" stroke-width="1.2"/>
        ${barsHtml}
      </svg>
    </div>`;
  }

  function renderClassComparisonChart(school, activeClass, combined, activeSessions, lessonFilter, modeFilter, dateRange, customDate) {
    const mount = document.getElementById('chartClassComparison');
    const badge = document.getElementById('chartClassesBadge');
    if (!mount) return;

    const classes = getReportClasses(school);
    if (badge) badge.textContent = `${classes.length} lớp`;
    if (classes.length === 0) {
      mount.innerHTML = `<div class="chart-empty">Chưa có danh sách lớp để so sánh.</div>`;
      return;
    }

    const filteredSubs = combined.filter(rec => {
      if (school && rec.studentSchool && normalizeText(rec.studentSchool) !== normalizeText(school)) return false;
      if (lessonFilter !== 'all' && rec.lessonId !== lessonFilter) return false;
      if (modeFilter !== 'all' && rec.mode !== modeFilter) return false;
      if (!matchesDateFilter(rec.dateKey, dateRange, customDate)) return false;
      return true;
    });

    const filteredActive = activeSessions.filter(ses => {
      if (school && ses.studentSchool && normalizeText(ses.studentSchool) !== normalizeText(school)) return false;
      if (lessonFilter !== 'all' && ses.lessonId !== lessonFilter) return false;
      if (modeFilter !== 'all' && ses.mode !== modeFilter) return false;
      if (!matchesDateFilter(ses.dateKey, dateRange, customDate)) return false;
      return true;
    });

    const cards = classes.map(cls => {
      const clsStudents = getMergedClassRoster(school, cls, combined, activeSessions);
      const clsNorm = normalizeText(cls);
      let done = 0;
      let doing = 0;
      const pcts = [];

      clsStudents.forEach(st => {
        const stNorm = normalizeText(st.name);
        const stSchNorm = normalizeText(st.school);
        const subs = filteredSubs.filter(r =>
          normalizeText(r.studentName) === stNorm &&
          (!r.studentClass || normalizeText(r.studentClass) === clsNorm) &&
          (!r.studentSchool || !stSchNorm || normalizeText(r.studentSchool) === stSchNorm)
        );
        if (subs.length > 0) {
          done++;
          const best = subs.reduce((acc, cur) => (cur.percentage != null && cur.percentage > acc ? cur.percentage : acc), -1);
          if (best >= 0) pcts.push(best);
        } else {
          const act = filteredActive.some(a =>
            normalizeText(a.studentName) === stNorm &&
            (!a.studentClass || normalizeText(a.studentClass) === clsNorm)
          );
          if (act) doing++;
        }
      });

      const total = clsStudents.length;
      const pct = total > 0 ? Math.round((done / total) * 100) : 0;
      const avg = pcts.length > 0 ? Math.round(pcts.reduce((a, b) => a + b, 0) / pcts.length) : null;
      const barColor = pct >= 80 ? 'linear-gradient(90deg,#10b981,#34d399)'
        : (pct >= 40 ? 'linear-gradient(90deg,#0284c7,#38bdf8)'
          : (pct > 0 ? 'linear-gradient(90deg,#d97706,#fbbf24)' : '#334155'));
      const isCurrent = cls === activeClass;

      return `<button type="button" class="hbar-item ${isCurrent ? 'active' : ''}" data-jump-class="${escapeHTML(cls)}">
        <div class="hbar-top">
          <span>Lớp ${escapeHTML(cls)}</span>
          <span class="hbar-stat">${done}/${total} (${pct}%)${avg !== null ? ` • TB ${avg}%` : (doing > 0 ? ` • ${doing} đang làm` : '')}</span>
        </div>
        <div class="hbar-track"><div class="hbar-fill" style="width:${pct}%;background:${barColor};"></div></div>
      </button>`;
    }).join('');

    mount.innerHTML = `<div class="hbar-grid">${cards}</div>`;
    mount.querySelectorAll('[data-jump-class]').forEach(btn => {
      btn.addEventListener('click', () => {
        const targetCls = btn.getAttribute('data-jump-class');
        document.getElementById('repClass').value = targetCls;
        renderReport();
      });
    });
  }

  function renderQuestionTypesChart(lesson) {
    const mount = document.getElementById('chartQuestionTypes');
    const badge = document.getElementById('chartQuestionTypesBadge');
    if (!mount || !lesson) return;

    const total = lesson.questions.length;
    if (badge) badge.textContent = `${total} câu hỏi`;

    const activeType = document.getElementById('qbFilterType').value || 'all';
    const typeDefs = [
      { key: 'single', label: 'Chọn 1 đáp án', color: 'linear-gradient(90deg,#0284c7,#38bdf8)' },
      { key: 'multiple', label: 'Chọn nhiều đáp án', color: 'linear-gradient(90deg,#7c3aed,#a78bfa)' },
      { key: 'group_tf', label: 'Bảng Đúng / Sai', color: 'linear-gradient(90deg,#0891b2,#22d3ee)' },
      { key: 'match', label: 'Kéo thả ghép nối', color: 'linear-gradient(90deg,#d97706,#fbbf24)' },
      { key: 'position', label: 'Chọn vị trí ảnh', color: 'linear-gradient(90deg,#db2777,#f472b6)' },
      { key: 'tf', label: 'Đúng / Sai đơn', color: 'linear-gradient(90deg,#059669,#34d399)' }
    ];

    const counts = {};
    lesson.questions.forEach(q => {
      counts[q.type] = (counts[q.type] || 0) + 1;
    });

    const visibleTypes = typeDefs.filter(t => (counts[t.key] || 0) > 0 || activeType === t.key);
    if (visibleTypes.length === 0) {
      mount.innerHTML = `<div class="chart-empty">Bộ đề hiện chưa có câu hỏi nào.</div>`;
      return;
    }

    mount.innerHTML = `<div class="hbar-grid">${visibleTypes.map(t => {
      const c = counts[t.key] || 0;
      const pct = total > 0 ? Math.round((c / total) * 100) : 0;
      const isAct = activeType === t.key;
      return `<button type="button" class="hbar-item ${isAct ? 'active' : ''}" data-qb-type="${t.key}">
        <div class="hbar-top">
          <span>${t.label}</span>
          <span class="hbar-stat">${c} câu (${pct}%)</span>
        </div>
        <div class="hbar-track"><div class="hbar-fill" style="width:${pct}%;background:${t.color};"></div></div>
      </button>`;
    }).join('')}</div>`;

    mount.querySelectorAll('[data-qb-type]').forEach(btn => {
      btn.addEventListener('click', () => {
        const k = btn.getAttribute('data-qb-type');
        const sel = document.getElementById('qbFilterType');
        sel.value = sel.value === k ? 'all' : k;
        renderQuestionList();
      });
    });
  }

  function compareLessonMeta(a, b) {
    const lvDiff = (Number(a.level) || 99) - (Number(b.level) || 99);
    if (lvDiff !== 0) return lvDiff;
    const rank = code => {
      const u = String(code || '').toUpperCase();
      if (u.startsWith('OT')) return 1;
      if (u.startsWith('GM')) return 2;
      return 3;
    };
    const rDiff = rank(a.code) - rank(b.code);
    if (rDiff !== 0) return rDiff;
    return viCollator.compare(String(a.code || a.id), String(b.code || b.id));
  }

  function inferLevelFromClassName(cls) {
    const m = /^(\d+)/.exec(String(cls || '').trim());
    if (!m) return null;
    const g = parseInt(m[1], 10);
    if (g === 3) return 1;
    if (g === 4) return 2;
    if (g === 5) return 3;
    return null;
  }

  function pickPreferredSubmission(list, scorePolicy) {
    if (!Array.isArray(list) || list.length === 0) return null;
    return list.slice().sort((a, b) => {
      if (scorePolicy === 'highest') {
        const pa = a.percentage != null ? a.percentage : (a.score != null ? a.score : -1);
        const pb = b.percentage != null ? b.percentage : (b.score != null ? b.score : -1);
        if (pb !== pa) return pb - pa;
        const sa = a.score != null ? a.score : -1;
        const sb = b.score != null ? b.score : -1;
        if (sb !== sa) return sb - sa;
      }
      return (b.timestampMs || 0) - (a.timestampMs || 0);
    })[0];
  }

  function getMatrixLessonColumns(scope, cls, classSubs, classActive) {
    const manifest = getMergedManifest();
    const map = new Map();

    Object.keys(manifest).forEach(id => {
      const m = manifest[id];
      if (!m || !m.available) return;
      map.set(id, {
        id,
        level: Number(m.level) || 0,
        code: String(m.code || id).toUpperCase(),
        name: m.name || m.code || id,
        maxScore: getLessonQuestionTotal(id)
      });
    });

    const activeIds = new Set();
    const registerSeen = rec => {
      const lid = rec && rec.lessonId ? rec.lessonId : '';
      if (!lid) return;
      activeIds.add(lid);
      if (!map.has(lid)) {
        const mLv = /^lv(\d+)_(.+)$/i.exec(lid);
        map.set(lid, {
          id: lid,
          level: mLv ? parseInt(mLv[1], 10) : 0,
          code: mLv ? mLv[2].toUpperCase() : lid.toUpperCase(),
          name: lid.toUpperCase(),
          maxScore: (rec.totalQuestions > 0 ? rec.totalQuestions : null) || getLessonQuestionTotal(lid)
        });
      }
    };
    (classSubs || []).forEach(registerSeen);
    (classActive || []).forEach(registerSeen);

    const allCols = [...map.values()].sort(compareLessonMeta);

    if (scope === 'lv1') return allCols.filter(c => c.level === 1);
    if (scope === 'lv2') return allCols.filter(c => c.level === 2);
    if (scope === 'lv3') return allCols.filter(c => c.level === 3);
    if (scope === 'all') return allCols;

    // scope === 'active': ưu tiên hiển thị các bộ đề lớp đã có lượt nộp/đang làm
    const activeCols = allCols.filter(c => activeIds.has(c.id));
    if (activeCols.length > 0) return activeCols;

    // Nếu lớp chưa có lượt nào, hiển thị gọn các bộ đề đúng khối lớp (3→LV1, 4→LV2, 5→LV3)
    const guessedLv = inferLevelFromClassName(cls);
    if (guessedLv) {
      const lvCols = allCols.filter(c => c.level === guessedLv);
      if (lvCols.length > 0) return lvCols;
    }
    return allCols;
  }

  function setReportViewMode(mode, opts) {
    const nextMode = mode === 'matrix' ? 'matrix' : 'single';
    appState.reportViewMode = nextMode;

    if (opts && opts.lessonId) {
      const lesSel = document.getElementById('repLesson');
      if (lesSel && Array.from(lesSel.options).some(o => o.value === opts.lessonId)) {
        lesSel.value = opts.lessonId;
      }
    }

    document.querySelectorAll('[data-rep-view]').forEach(btn => {
      const active = btn.getAttribute('data-rep-view') === nextMode;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });

    const lessonWrap = document.getElementById('repLessonWrap');
    const scopeWrap = document.getElementById('repMatrixScopeWrap');
    const hintNote = document.getElementById('matrixHintNote');
    if (lessonWrap) lessonWrap.classList.toggle('hidden', nextMode === 'matrix');
    if (scopeWrap) scopeWrap.classList.toggle('hidden', nextMode !== 'matrix');
    if (hintNote) hintNote.classList.toggle('hidden', nextMode !== 'matrix');

    const lblDone = document.getElementById('pillLabelDone');
    const lblDoing = document.getElementById('pillLabelDoing');
    const lblMiss = document.getElementById('pillLabelMiss');
    if (lblDone) lblDone.textContent = nextMode === 'matrix' ? 'Đủ tất cả bài' : 'Đã hoàn thành';
    if (lblDoing) lblDoing.textContent = nextMode === 'matrix' ? 'Xong một phần' : 'Đang làm dở';
    if (lblMiss) lblMiss.textContent = nextMode === 'matrix' ? 'Còn thiếu bài' : 'Chưa hoàn thành';

    if (!opts || opts.skipRender !== true) {
      renderReport();
    }
  }

  function renderMatrixReport(ctx) {
    const { school, cls, modeFilter, dateRange, customDate, scorePolicy, roster, combined, activeSessions } = ctx;
    const table = document.getElementById('reportTable');
    const thead = document.getElementById('reportTableHead');
    const tbody = document.getElementById('reportTableBody');
    const tfoot = document.getElementById('reportTableFoot');
    const scopeEl = document.getElementById('repMatrixScope');
    const scope = (scopeEl && scopeEl.value) || 'active';

    const schNorm = normalizeText(school || '');
    const clsNorm = normalizeText(cls || '');

    const classSubs = combined.filter(rec => {
      if (schNorm && rec.studentSchool && normalizeText(rec.studentSchool) !== schNorm) return false;
      if (clsNorm && rec.studentClass && normalizeText(rec.studentClass) !== clsNorm) return false;
      if (modeFilter !== 'all' && rec.mode !== modeFilter) return false;
      if (!matchesDateFilter(rec.dateKey, dateRange, customDate)) return false;
      return true;
    });

    const classActive = activeSessions.filter(ses => {
      if (schNorm && ses.studentSchool && normalizeText(ses.studentSchool) !== schNorm) return false;
      if (clsNorm && ses.studentClass && normalizeText(ses.studentClass) !== clsNorm) return false;
      if (modeFilter !== 'all' && ses.mode !== modeFilter) return false;
      if (!matchesDateFilter(ses.dateKey, dateRange, customDate)) return false;
      return true;
    });

    const columns = getMatrixLessonColumns(scope, cls, classSubs, classActive);
    const colCount = columns.length;
    const colStats = {};
    columns.forEach(col => {
      colStats[col.id] = { done: 0, pctSum: 0, pctCount: 0, scoreSum: 0, scoreCount: 0 };
    });

    const allCompletedEntriesForChart = [];
    const rows = roster.map((student, index) => {
      const sNameNorm = normalizeText(student.name);
      const sClassNorm = normalizeText(student.class);
      const sSchoolNorm = normalizeText(student.school);

      const stuSubs = classSubs.filter(rec =>
        normalizeText(rec.studentName) === sNameNorm &&
        (!rec.studentClass || normalizeText(rec.studentClass) === sClassNorm) &&
        (!rec.studentSchool || !sSchoolNorm || normalizeText(rec.studentSchool) === sSchoolNorm)
      );
      const stuAct = classActive.filter(ses =>
        normalizeText(ses.studentName) === sNameNorm &&
        (!ses.studentClass || normalizeText(ses.studentClass) === sClassNorm)
      );

      const cells = {};
      let completedCount = 0;
      let inProgressCount = 0;
      let totalAttempts = 0;
      const pctVals = [];
      let rawScoreSum = 0;
      let rawMaxSum = 0;
      const missingCols = [];

      columns.forEach(col => {
        const subs = stuSubs.filter(r => r.lessonId === col.id);
        const acts = stuAct.filter(a => a.lessonId === col.id);
        if (subs.length > 0) {
          const chosen = pickPreferredSubmission(subs, scorePolicy);
          completedCount++;
          totalAttempts += subs.length;
          colStats[col.id].done++;
          if (chosen && typeof chosen.percentage === 'number' && !isNaN(chosen.percentage)) {
            pctVals.push(chosen.percentage);
            colStats[col.id].pctSum += chosen.percentage;
            colStats[col.id].pctCount++;
          }
          if (chosen && typeof chosen.score === 'number' && !isNaN(chosen.score)) {
            rawScoreSum += chosen.score;
            colStats[col.id].scoreSum += chosen.score;
            colStats[col.id].scoreCount++;
            const denom = chosen.totalQuestions || col.maxScore || 0;
            if (denom > 0) rawMaxSum += denom;
          }
          allCompletedEntriesForChart.push({ chosen });
          cells[col.id] = { status: 'completed', chosen, attempts: subs.length, activeInfo: null };
        } else if (acts.length > 0) {
          inProgressCount++;
          const latestAct = acts.slice().sort((a, b) => (b.savedAt || 0) - (a.savedAt || 0))[0];
          missingCols.push(col);
          cells[col.id] = { status: 'in_progress', chosen: null, attempts: 0, activeInfo: latestAct };
        } else {
          missingCols.push(col);
          cells[col.id] = { status: 'not_started', chosen: null, attempts: 0, activeInfo: null };
        }
      });

      let status = 'not_started';
      if (colCount > 0 && completedCount === colCount) status = 'completed';
      else if (completedCount > 0 || inProgressCount > 0) status = 'in_progress';

      const avgPct = pctVals.length > 0
        ? Math.round(pctVals.reduce((a, b) => a + b, 0) / pctVals.length)
        : null;
      const { hoTenDem, ten } = splitVietnameseName(student.name);

      return {
        stt: index + 1,
        student,
        hoTenDem,
        ten,
        status,
        cells,
        completedCount,
        inProgressCount,
        totalCols: colCount,
        missingCols,
        totalAttempts,
        avgPct,
        rawScoreSum,
        rawMaxSum
      };
    });

    appState.lastMatrixData = { school, cls, scope, modeFilter, columns, rows, colStats };
    appState.lastReportRows = rows;

    // Cập nhật KPI cho chế độ bảng điểm tổng hợp
    const total = rows.length;
    const fullDoneRows = rows.filter(r => r.status === 'completed');
    const partialRows = rows.filter(r => r.status === 'in_progress');
    const zeroRows = rows.filter(r => r.status === 'not_started');
    const missingAnyCount = partialRows.length + zeroRows.length;
    const totalCellSlots = total * colCount;
    const totalCellsDone = rows.reduce((acc, r) => acc + r.completedCount, 0);
    const cellDonePct = totalCellSlots > 0 ? Math.round((totalCellsDone / totalCellSlots) * 100) : 0;

    document.getElementById('kpiTotal').textContent = String(total);
    document.getElementById('kpiClassLabel').textContent = cls ? `Lớp ${cls} • ${colCount} bộ đề` : 'Chưa có lớp';
    document.getElementById('kpiCompleted').textContent = String(fullDoneRows.length);
    document.getElementById('kpiCompletedPct').textContent = totalCellSlots > 0
      ? `Đủ ${colCount}/${colCount} bài • ${totalCellsDone}/${totalCellSlots} lượt (${cellDonePct}%)`
      : '0% sĩ số';
    document.getElementById('kpiIncomplete').textContent = String(missingAnyCount);
    document.getElementById('kpiInProgressNote').textContent = `${partialRows.length} xong 1 phần • ${zeroRows.length} chưa làm bài nào`;

    const allPcts = allCompletedEntriesForChart
      .map(e => e.chosen && e.chosen.percentage)
      .filter(v => typeof v === 'number' && !isNaN(v));
    if (allPcts.length > 0) {
      const avgAllPct = Math.round(allPcts.reduce((a, b) => a + b, 0) / allPcts.length);
      document.getElementById('kpiAvgScore').textContent = `${avgAllPct}%`;
      document.getElementById('kpiAvgMeta').textContent = `Trên ${allPcts.length} bài đã hoàn thành (${colCount} đề)`;
    } else {
      document.getElementById('kpiAvgScore').textContent = '—';
      document.getElementById('kpiAvgMeta').textContent = 'Chưa có bài nộp khớp bộ lọc';
    }

    // Pill counters
    document.getElementById('pillCountAll').textContent = String(total);
    document.getElementById('pillCountDone').textContent = String(fullDoneRows.length);
    document.getElementById('pillCountDoing').textContent = String(partialRows.length);
    document.getElementById('pillCountMiss').textContent = String(missingAnyCount);

    // Biểu đồ trực quan
    renderCompletionDonutChart(fullDoneRows.length, partialRows.length, zeroRows.length, total);
    renderScoreDistributionChart(allCompletedEntriesForChart);
    renderClassComparisonChart(school, cls, combined, activeSessions, 'all', modeFilter, dateRange, customDate);

    // Tiêu đề khi in
    const scopeLabelMap = {
      active: `Các bộ đề lớp đã làm (${colCount} đề)`,
      lv1: `Tất cả bộ đề LV1 (${colCount} đề)`,
      lv2: `Tất cả bộ đề LV2 (${colCount} đề)`,
      lv3: `Tất cả bộ đề LV3 (${colCount} đề)`,
      all: `Tất cả bộ đề (${colCount} đề)`
    };
    const modeText = modeFilter === 'testing' ? 'Kiểm tra (Testing)' : (modeFilter === 'training' ? 'Luyện tập (Training)' : 'Kiểm tra & Luyện tập');
    document.getElementById('printReportTitle').textContent = `BẢNG ĐIỂM TỔNG HỢP LỚP ${cls || ''} — ${school || ''}`;
    document.getElementById('printReportMeta').textContent = `${scopeLabelMap[scope] || ''} • Phiên: ${modeText} • Sắp xếp cố định theo Tên (A→Z) • Ngày xuất: ${new Date().toLocaleDateString('vi-VN')}`;

    // Dựng header bảng ma trận
    if (table) table.classList.add('matrix-mode');
    if (thead) {
      const lessonThs = columns.map(col => {
        const st = colStats[col.id];
        const lvCls = col.level === 1 ? 'lv1' : (col.level === 2 ? 'lv2' : 'lv3');
        const maxPart = col.maxScore ? `/${col.maxScore}` : '';
        const lvLabel = col.level ? `LV${col.level}` : 'ĐỀ';
        return `<th class="matrix-lesson-th" data-drill-lesson="${escapeHTML(col.id)}" title="Nhấn để xem báo cáo chi tiết riêng bộ đề ${escapeHTML(lvLabel)} ${escapeHTML(col.code)}">
          <button type="button" class="matrix-th-btn">
            <span class="matrix-th-lv ${lvCls}">${escapeHTML(lvLabel)}</span>
            <span class="matrix-th-code">${escapeHTML(col.code)}</span>
            <span class="matrix-th-meta">${st.done}/${total}${maxPart ? ` • ${maxPart}` : ''}</span>
          </button>
        </th>`;
      }).join('');

      thead.innerHTML = `<tr>
        <th class="col-stt sticky-col sticky-stt">STT</th>
        <th class="sticky-col sticky-ho">Họ và tên đệm</th>
        <th class="sticky-col sticky-ten">Tên (A→Z)</th>
        ${lessonThs}
        <th class="col-num">Hoàn thành</th>
        <th class="col-num">TB (%)</th>
      </tr>`;

      thead.querySelectorAll('[data-drill-lesson]').forEach(th => {
        th.addEventListener('click', () => {
          const lid = th.getAttribute('data-drill-lesson');
          if (lid) setReportViewMode('single', { lessonId: lid });
        });
      });
    }

    const visibleRows = rows.filter(r => {
      if (appState.reportStatusFilter === 'all') return true;
      if (appState.reportStatusFilter === 'completed') return r.status === 'completed';
      if (appState.reportStatusFilter === 'in_progress') return r.status === 'in_progress';
      if (appState.reportStatusFilter === 'not_started') return r.status !== 'completed';
      return true;
    });

    if (visibleRows.length === 0) {
      tbody.innerHTML = `<tr><td colspan="${colCount + 5}"><div class="empty-state">Không có học sinh nào thuộc nhóm trạng thái đang chọn.</div></td></tr>`;
      if (tfoot) tfoot.innerHTML = '';
      return;
    }

    tbody.innerHTML = visibleRows.map(r => {
      const rowCls = r.status === 'completed' ? '' : (r.status === 'in_progress' ? 'row-doing' : 'row-incomplete');
      const sheetTag = r.student && r.student.fromSheetOnly
        ? `<span class="sheet-only-tag" title="Học sinh có điểm trên Google Sheets nhưng chưa có trong data/students.csv">Từ Sheet</span>`
        : '';

      const lessonTds = columns.map(col => {
        const cell = r.cells[col.id];
        if (cell.status === 'completed' && cell.chosen) {
          const c = cell.chosen;
          const denom = c.totalQuestions || col.maxScore;
          const scoreStr = c.score !== null ? (denom ? `${c.score}/${denom}` : String(c.score)) : '✓';
          const pct = c.percentage;
          const pctStr = pct !== null ? `${pct}%` : '';
          const bandCls = pct === null ? 'band-good' : (pct >= 80 ? 'band-high' : (pct >= 70 ? 'band-good' : (pct >= 50 ? 'band-mid' : 'band-low')));
          const modeLbl = c.mode === 'testing' ? 'Testing' : 'Training';
          const tip = [
            `LV${col.level} ${col.code} (${modeLbl})`,
            `Điểm: ${scoreStr}${pctStr ? ` (${pctStr})` : ''}`,
            `Số lần nộp: ${cell.attempts}`,
            [c.dateStr, c.timeStr, c.durationStr].filter(Boolean).join(' • ')
          ].filter(Boolean).join(' | ');
          const attSub = cell.attempts > 1 ? ` ×${cell.attempts}` : '';
          return `<td class="matrix-cell">
            <span class="mx-chip ${bandCls}" title="${escapeHTML(tip)}">
              <span class="mx-chip-score">${escapeHTML(scoreStr)}</span>
              ${pctStr ? `<span class="mx-chip-pct">${escapeHTML(pctStr)}${escapeHTML(attSub)}</span>` : ''}
            </span>
          </td>`;
        }
        if (cell.status === 'in_progress' && cell.activeInfo) {
          const a = cell.activeInfo;
          const prog = a.totalQuestions ? `${a.answeredCount}/${a.totalQuestions}` : `${a.answeredCount}c`;
          return `<td class="matrix-cell">
            <span class="mx-chip band-doing" title="Đang làm dở: ${escapeHTML(prog)} câu">
              <span class="mx-chip-score">${escapeHTML(prog)}</span>
              <span class="mx-chip-pct">Đang làm</span>
            </span>
          </td>`;
        }
        return `<td class="matrix-cell"><span class="mx-miss" title="Chưa nộp bài LV${col.level} ${escapeHTML(col.code)}">—</span></td>`;
      }).join('');

      const doneCls = colCount > 0 && r.completedCount === colCount ? 'full' : (r.completedCount > 0 ? 'partial' : 'none');
      const avgHtml = r.avgPct !== null
        ? `<span class="score-strong" title="${r.rawMaxSum > 0 ? `Tổng điểm: ${r.rawScoreSum}/${r.rawMaxSum}` : ''}">${r.avgPct}%</span>`
        : '—';

      return `<tr class="${rowCls}">
        <td class="col-stt sticky-col sticky-stt">${r.stt}</td>
        <td class="sticky-col sticky-ho">${escapeHTML(r.hoTenDem)}</td>
        <td class="given-name-cell sticky-col sticky-ten">${escapeHTML(r.ten)}${sheetTag}</td>
        ${lessonTds}
        <td class="col-num"><span class="mx-sum-done ${doneCls}">${r.completedCount}/${colCount}</span></td>
        <td class="col-num">${avgHtml}</td>
      </tr>`;
    }).join('');

    // Dòng tổng kết trung bình lớp ở cuối bảng
    if (tfoot) {
      const footCols = columns.map(col => {
        const st = colStats[col.id];
        const avgP = st.pctCount > 0 ? `${Math.round(st.pctSum / st.pctCount)}%` : '—';
        const avgS = st.scoreCount > 0 ? (st.scoreSum / st.scoreCount).toFixed(1) : '';
        return `<td>${avgP}<span class="foot-sub">${st.done}/${total} HS${avgS ? ` • ${avgS}đ` : ''}</span></td>`;
      }).join('');
      const overallAvg = allPcts.length > 0 ? `${Math.round(allPcts.reduce((a, b) => a + b, 0) / allPcts.length)}%` : '—';
      tfoot.innerHTML = `<tr>
        <td class="sticky-col sticky-stt">Σ</td>
        <td class="sticky-col sticky-ho foot-label">Trung bình lớp</td>
        <td class="sticky-col sticky-ten">${total} HS</td>
        ${footCols}
        <td>${totalCellsDone}/${totalCellSlots}<span class="foot-sub">${cellDonePct}%</span></td>
        <td>${overallAvg}</td>
      </tr>`;
    }
  }

  function renderReport() {
    const table = document.getElementById('reportTable');
    const thead = document.getElementById('reportTableHead');
    const tbody = document.getElementById('reportTableBody');
    const tfoot = document.getElementById('reportTableFoot');
    if (!tbody) return;

    const school = document.getElementById('repSchool').value;
    const cls = document.getElementById('repClass').value;
    const lessonFilter = document.getElementById('repLesson').value || 'all';
    const modeFilter = document.getElementById('repMode').value || 'all';
    const dateRange = document.getElementById('repDateRange').value || 'all';
    const customDate = document.getElementById('repCustomDate').value || '';
    const scorePolicy = document.getElementById('repScorePolicy').value || 'highest';

    // Cập nhật thông tin nguồn dữ liệu & tự bổ sung tỷ lệ % nếu dữ liệu cũ chưa có
    const { localRecs, importedRecs, combined } = getAllCombinedScoreRecords();
    const activeSessions = loadActiveInProgressSessions();
    const sourceMetaEl = document.getElementById('reportSourceMeta');
    const clearBtn = document.getElementById('btnClearImportedScores');
    const addMissingBtn = document.getElementById('btnAddMissingSheetStudents');
    const addMissingLbl = document.getElementById('btnAddMissingSheetStudentsLabel');

    if (importedRecs.length > 0) {
      sourceMetaEl.textContent = `Đã gộp: ${importedRecs.length} lượt từ ${appState.importedScores.sourceLabel} (${appState.importedScores.syncedAt || ''}) + ${localRecs.length} lượt cục bộ + ${activeSessions.length} phiên đang làm dở.`;
      clearBtn.classList.remove('hidden');
    } else {
      sourceMetaEl.textContent = `Dữ liệu cục bộ: ${localRecs.length} lượt đã nộp, ${activeSessions.length} phiên đang làm dở. Bấm "Đồng bộ Google Sheets" hoặc "Nhập CSV điểm" để tải điểm cả lớp.`;
      clearBtn.classList.add('hidden');
    }

    const missingStudents = getMissingSheetStudents(importedRecs);
    if (addMissingBtn && addMissingLbl) {
      if (missingStudents.length > 0) {
        addMissingLbl.textContent = `Thêm ${missingStudents.length} HS từ Sheet`;
        addMissingBtn.classList.remove('hidden');
      } else {
        addMissingBtn.classList.add('hidden');
      }
    }

    // Lấy danh sách lớp (gộp students.csv + học sinh đã nộp trên Google Sheets) và SẮP XẾP CỐ ĐỊNH THEO TÊN (A -> Z)
    const roster = getMergedClassRoster(school, cls, combined, activeSessions);

    // Chế độ Bảng điểm tổng hợp tất cả bộ đề (Matrix)
    if (appState.reportViewMode === 'matrix') {
      renderMatrixReport({ school, cls, modeFilter, dateRange, customDate, scorePolicy, roster, combined, activeSessions });
      return;
    }

    // Khôi phục cấu trúc bảng chuẩn cho chế độ xem theo từng bộ đề
    appState.lastMatrixData = null;
    if (table) table.classList.remove('matrix-mode');
    if (thead) {
      thead.innerHTML = `<tr>
        <th class="col-stt">STT</th>
        <th>Họ và tên đệm</th>
        <th>Tên (A→Z)</th>
        <th>Trạng thái</th>
        <th class="col-num">Điểm</th>
        <th class="col-pct">Tỷ lệ</th>
        <th class="col-num">Lần nộp</th>
        <th>Bài / Thời gian</th>
      </tr>`;
    }
    if (tfoot) tfoot.innerHTML = '';

    const rows = roster.map((student, index) => {
      const sNameNorm = normalizeText(student.name);
      const sClassNorm = normalizeText(student.class);
      const sSchoolNorm = normalizeText(student.school);

      const matchedSubmissions = combined.filter(rec => {
        if (normalizeText(rec.studentName) !== sNameNorm) return false;
        if (rec.studentClass && normalizeText(rec.studentClass) !== sClassNorm) return false;
        if (rec.studentSchool && sSchoolNorm && normalizeText(rec.studentSchool) !== sSchoolNorm) return false;
        if (lessonFilter !== 'all' && rec.lessonId !== lessonFilter) return false;
        if (modeFilter !== 'all' && rec.mode !== modeFilter) return false;
        if (!matchesDateFilter(rec.dateKey, dateRange, customDate)) return false;
        return true;
      });

      const matchedActive = activeSessions.filter(ses => {
        if (normalizeText(ses.studentName) !== sNameNorm) return false;
        if (ses.studentClass && normalizeText(ses.studentClass) !== sClassNorm) return false;
        if (lessonFilter !== 'all' && ses.lessonId !== lessonFilter) return false;
        if (modeFilter !== 'all' && ses.mode !== modeFilter) return false;
        if (!matchesDateFilter(ses.dateKey, dateRange, customDate)) return false;
        return true;
      });

      let status = 'not_started';
      let chosen = null;
      let activeInfo = null;

      if (matchedSubmissions.length > 0) {
        status = 'completed';
        const sortedSubs = matchedSubmissions.slice().sort((a, b) => {
          if (scorePolicy === 'highest') {
            const pa = a.percentage != null ? a.percentage : (a.score != null ? a.score : -1);
            const pb = b.percentage != null ? b.percentage : (b.score != null ? b.score : -1);
            if (pb !== pa) return pb - pa;
          }
          return (b.timestampMs || 0) - (a.timestampMs || 0);
        });
        chosen = sortedSubs[0];
      } else if (matchedActive.length > 0) {
        status = 'in_progress';
        activeInfo = matchedActive.sort((a, b) => (b.savedAt || 0) - (a.savedAt || 0))[0];
      }

      const { hoTenDem, ten } = splitVietnameseName(student.name);
      return {
        stt: index + 1,
        student,
        hoTenDem,
        ten,
        status,
        attempts: matchedSubmissions.length,
        chosen,
        activeInfo
      };
    });

    appState.lastReportRows = rows;

    // Tính KPI
    const total = rows.length;
    const completedRows = rows.filter(r => r.status === 'completed');
    const doingRows = rows.filter(r => r.status === 'in_progress');
    const notStartedRows = rows.filter(r => r.status === 'not_started');
    const incompleteTotal = doingRows.length + notStartedRows.length;

    document.getElementById('kpiTotal').textContent = String(total);
    document.getElementById('kpiClassLabel').textContent = cls ? `Lớp ${cls} • ${school || ''}` : 'Chưa có lớp';
    document.getElementById('kpiCompleted').textContent = String(completedRows.length);
    document.getElementById('kpiCompletedPct').textContent = total > 0
      ? `${Math.round((completedRows.length / total) * 100)}% sĩ số`
      : '0% sĩ số';
    document.getElementById('kpiIncomplete').textContent = String(incompleteTotal);
    document.getElementById('kpiInProgressNote').textContent = `${doingRows.length} đang làm dở • ${notStartedRows.length} chưa làm`;

    const pctList = completedRows.map(r => r.chosen && r.chosen.percentage).filter(v => typeof v === 'number' && !isNaN(v));
    const scoreList = completedRows.map(r => r.chosen && r.chosen.score).filter(v => typeof v === 'number' && !isNaN(v));
    if (pctList.length > 0) {
      const avgPct = Math.round(pctList.reduce((a, b) => a + b, 0) / pctList.length);
      document.getElementById('kpiAvgScore').textContent = `${avgPct}%`;
      if (scoreList.length > 0) {
        const avgRaw = (scoreList.reduce((a, b) => a + b, 0) / scoreList.length).toFixed(1);
        document.getElementById('kpiAvgMeta').textContent = `TB ${avgRaw} điểm (${completedRows.length} HS đã nộp)`;
      } else {
        document.getElementById('kpiAvgMeta').textContent = `Trên ${completedRows.length} HS đã nộp`;
      }
    } else if (scoreList.length > 0) {
      const avgRaw = (scoreList.reduce((a, b) => a + b, 0) / scoreList.length).toFixed(1);
      document.getElementById('kpiAvgScore').textContent = avgRaw;
      document.getElementById('kpiAvgMeta').textContent = `Điểm TB trên ${completedRows.length} HS đã nộp`;
    } else {
      document.getElementById('kpiAvgScore').textContent = '—';
      document.getElementById('kpiAvgMeta').textContent = 'Chưa có lượt nộp khớp bộ lọc';
    }

    // Pill counters
    document.getElementById('pillCountAll').textContent = String(total);
    document.getElementById('pillCountDone').textContent = String(completedRows.length);
    document.getElementById('pillCountDoing').textContent = String(doingRows.length);
    document.getElementById('pillCountMiss').textContent = String(incompleteTotal);

    // Cập nhật các biểu đồ trực quan
    renderCompletionDonutChart(completedRows.length, doingRows.length, notStartedRows.length, total);
    renderScoreDistributionChart(completedRows);
    renderClassComparisonChart(school, cls, combined, activeSessions, lessonFilter, modeFilter, dateRange, customDate);

    // Print header metadata
    const lessonText = lessonFilter === 'all' ? 'Tất cả bài học' : getLessonDisplayName(lessonFilter);
    const modeText = modeFilter === 'testing' ? 'Kiểm tra (Testing)' : (modeFilter === 'training' ? 'Luyện tập (Training)' : 'Kiểm tra & Luyện tập');
    document.getElementById('printReportTitle').textContent = `BÁO CÁO KẾT QUẢ LỚP ${cls || ''} — ${school || ''}`;
    document.getElementById('printReportMeta').textContent = `Bài: ${lessonText} • Phiên: ${modeText} • Sắp xếp cố định theo Tên (A→Z) • Ngày xuất: ${new Date().toLocaleDateString('vi-VN')}`;

    // Lọc hiển thị bảng theo trạng thái (nhưng giữ nguyên STT cố định theo sổ điểm lớp!)
    const visibleRows = rows.filter(r => {
      if (appState.reportStatusFilter === 'all') return true;
      if (appState.reportStatusFilter === 'completed') return r.status === 'completed';
      if (appState.reportStatusFilter === 'in_progress') return r.status === 'in_progress';
      if (appState.reportStatusFilter === 'not_started') return r.status !== 'completed';
      return true;
    });

    if (visibleRows.length === 0) {
      tbody.innerHTML = `<tr><td colspan="8"><div class="empty-state">Không có học sinh nào thuộc nhóm trạng thái đang chọn.</div></td></tr>`;
      return;
    }

    tbody.innerHTML = visibleRows.map(r => {
      let rowCls = '';
      let statusHtml = '';
      let scoreHtml = '—';
      let pctHtml = '—';
      let attemptsHtml = '0';
      let metaHtml = '<span class="meta-sub">Chưa có lượt nộp</span>';

      if (r.status === 'completed' && r.chosen) {
        const c = r.chosen;
        statusHtml = `<span class="status-badge completed">${icon('check-circle', { size: 14 })} Đã hoàn thành</span>`;
        if (c.score !== null) {
          scoreHtml = c.totalQuestions
            ? `<span class="score-strong">${c.score}/${c.totalQuestions}</span>`
            : `<span class="score-strong">${c.score}</span>`;
        }
        if (c.percentage !== null) {
          const levelCls = c.percentage >= 80 ? 'high' : (c.percentage >= 50 ? 'mid' : 'low');
          pctHtml = `<div class="pct-bar-wrap"><span>${c.percentage}%</span><span class="pct-bar"><span class="pct-bar-fill ${levelCls}" style="width:${Math.max(0, Math.min(100, c.percentage))}%"></span></span></div>`;
        }
        attemptsHtml = String(r.attempts);
        const lessonLbl = c.lessonId ? getLessonDisplayName(c.lessonId) : (c.fileName || '');
        const modeLbl = c.mode === 'testing' ? 'Testing' : 'Training';
        const timePart = [c.dateStr, c.timeStr, c.durationStr].filter(Boolean).join(' • ');
        metaHtml = `<strong>${escapeHTML(lessonLbl)}</strong> (${modeLbl})<span class="meta-sub">${escapeHTML(timePart || 'Đã nộp')}</span>`;
      } else if (r.status === 'in_progress' && r.activeInfo) {
        rowCls = 'row-doing';
        const a = r.activeInfo;
        const progressTxt = a.totalQuestions ? `${a.answeredCount}/${a.totalQuestions} câu` : `${a.answeredCount} câu`;
        statusHtml = `<span class="status-badge in_progress">${icon('clock', { size: 14 })} Đang làm dở (${escapeHTML(progressTxt)})</span>`;
        const lessonLbl = a.lessonId ? getLessonDisplayName(a.lessonId) : '';
        const modeLbl = a.mode === 'testing' ? 'Testing' : 'Training';
        const savedTime = a.savedAt ? new Date(a.savedAt).toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }) : '';
        metaHtml = `<strong>${escapeHTML(lessonLbl)}</strong> (${modeLbl})<span class="meta-sub">Lưu gần nhất lúc ${escapeHTML(savedTime)}</span>`;
      } else {
        rowCls = 'row-incomplete';
        statusHtml = `<span class="status-badge not_started">${icon('x-circle', { size: 14 })} Chưa hoàn thành</span>`;
      }

      const sheetTag = r.student && r.student.fromSheetOnly
        ? `<span class="sheet-only-tag" title="Học sinh có điểm trên Google Sheets nhưng chưa có trong data/students.csv">Từ Sheet</span>`
        : '';

      return `<tr class="${rowCls}">
        <td class="col-stt">${r.stt}</td>
        <td>${escapeHTML(r.hoTenDem)}</td>
        <td class="given-name-cell">${escapeHTML(r.ten)}${sheetTag}</td>
        <td>${statusHtml}</td>
        <td class="col-num">${scoreHtml}</td>
        <td class="col-pct">${pctHtml}</td>
        <td class="col-num">${attemptsHtml}</td>
        <td>${metaHtml}</td>
      </tr>`;
    }).join('');
  }

  function copyIncompleteList() {
    const cls = document.getElementById('repClass').value;
    const modeVal = document.getElementById('repMode').value;
    const modeLabel = modeVal === 'testing' ? 'Kiểm tra' : (modeVal === 'training' ? 'Luyện tập' : 'Kiểm tra / Luyện tập');

    if (appState.reportViewMode === 'matrix' && appState.lastMatrixData) {
      const mx = appState.lastMatrixData;
      const incompleteMx = mx.rows.filter(r => r.missingCols && r.missingCols.length > 0);
      if (incompleteMx.length === 0) {
        showToast(`Tuyệt vời! Tất cả học sinh lớp ${cls} đã hoàn thành đủ ${mx.columns.length} bộ đề.`, 'success');
        return;
      }
      const colNames = mx.columns.map(c => (c.level ? `LV${c.level}-${c.code}` : c.code)).join(', ');
      const lines = [
        `DANH SÁCH CÒN THIẾU BÀI — LỚP ${cls} (${incompleteMx.length}/${mx.rows.length} HS)`,
        `Bộ đề: ${colNames} | Phiên: ${modeLabel}`,
        ...incompleteMx.map((r, i) => {
          const miss = r.missingCols.map(c => (c.level ? `LV${c.level}-${c.code}` : c.code)).join(', ');
          return `${i + 1}. ${r.student.name} — xong ${r.completedCount}/${mx.columns.length}, thiếu: ${miss}`;
        })
      ];
      const text = lines.join('\n');
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text)
          .then(() => showToast(`Đã sao chép ${incompleteMx.length} học sinh còn thiếu bài (kèm mã bài thiếu).`, 'success'))
          .catch(() => fallbackCopyText(text, incompleteMx.length));
      } else {
        fallbackCopyText(text, incompleteMx.length);
      }
      return;
    }

    const lessonVal = document.getElementById('repLesson').value;
    const incomplete = appState.lastReportRows.filter(r => r.status !== 'completed');

    if (incomplete.length === 0) {
      showToast(`Tuyệt vời! Tất cả học sinh lớp ${cls} đã hoàn thành.`, 'success');
      return;
    }

    const lessonLabel = lessonVal === 'all' ? 'Tất cả bài' : getLessonDisplayName(lessonVal);
    const lines = [
      `DANH SÁCH CHƯA HOÀN THÀNH — LỚP ${cls} (${incomplete.length}/${appState.lastReportRows.length} HS)`,
      `Bài: ${lessonLabel} | Phiên: ${modeLabel}`,
      ...incomplete.map((r, i) => {
        const note = r.status === 'in_progress' && r.activeInfo
          ? ` (đang làm dở ${r.activeInfo.answeredCount}/${r.activeInfo.totalQuestions || '?'} câu)`
          : ' (chưa nộp)';
        return `${i + 1}. ${r.student.name}${note}`;
      })
    ];
    const text = lines.join('\n');

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text)
        .then(() => showToast(`Đã sao chép ${incomplete.length} học sinh chưa hoàn thành.`, 'success'))
        .catch(() => fallbackCopyText(text, incomplete.length));
    } else {
      fallbackCopyText(text, incomplete.length);
    }
  }

  function fallbackCopyText(text, count) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      showToast(`Đã sao chép ${count} học sinh chưa hoàn thành.`, 'success');
    } catch (e) {
      showToast('Trình duyệt không cho phép sao chép tự động.', 'error');
    }
    ta.remove();
  }

  function exportReportCSV() {
    const cls = document.getElementById('repClass').value || 'lop';
    const safeClass = cls.replace(/[^\w\-]+/g, '_');

    // Xuất bảng điểm ma trận tất cả bộ đề: STT, Họ và tên đệm, Tên, Lớp, [điểm từng bộ đề], Số bài xong, Tổng số bài, Tỷ lệ xong (%), Điểm TB (%)
    if (appState.reportViewMode === 'matrix' && appState.lastMatrixData) {
      const mx = appState.lastMatrixData;
      if (mx.rows.length === 0) {
        showToast('Không có dữ liệu lớp để xuất bảng điểm.', 'warning');
        return;
      }
      const header = ['STT', 'Họ và tên đệm', 'Tên', 'Lớp'];
      mx.columns.forEach(col => {
        header.push(col.level ? `LV${col.level} ${col.code}` : col.code);
      });
      header.push('Số bài xong', 'Tổng số bài', 'Tỷ lệ xong (%)', 'Điểm TB (%)');

      const lines = [header.map(csvEscapeCell).join(',')];
      mx.rows.forEach(r => {
        const rowOut = [r.stt, r.hoTenDem, r.ten, r.student.class];
        mx.columns.forEach(col => {
          const cell = r.cells[col.id];
          if (cell && cell.status === 'completed' && cell.chosen && typeof cell.chosen.score === 'number' && !isNaN(cell.chosen.score)) {
            rowOut.push(String(cell.chosen.score));
          } else {
            rowOut.push('');
          }
        });
        const donePct = mx.columns.length > 0 ? Math.round((r.completedCount / mx.columns.length) * 100) : 0;
        rowOut.push(r.completedCount, mx.columns.length, `${donePct}%`, r.avgPct !== null ? `${r.avgPct}%` : '');
        lines.push(rowOut.map(csvEscapeCell).join(','));
      });

      const filename = `BangDiemTongHop_Lop_${safeClass}_${getTodayKey()}.csv`;
      triggerDownload(filename, '\uFEFF' + lines.join('\r\n') + '\r\n', 'text/csv;charset=utf-8');
      showToast(`Đã xuất bảng điểm tổng hợp ${filename}`, 'success');
      return;
    }

    const rows = appState.lastReportRows;
    if (rows.length === 0) {
      showToast('Không có dữ liệu lớp để xuất báo cáo.', 'warning');
      return;
    }

    // Đồng bộ định dạng cột đầu & số điểm đơn lẻ giống Bảng điểm tất cả bộ đề:
    // STT, Họ và tên đệm, Tên, Lớp, [LVx CODE hoặc Điểm], Tỷ lệ (%), Trạng thái, Số lần nộp, [Bài học nếu chọn tất cả], Chế độ, Ngày nộp, Giờ nộp, Thời gian làm
    const selectedLessonId = (document.getElementById('repLesson') && document.getElementById('repLesson').value) || 'all';
    const isSingleLesson = selectedLessonId && selectedLessonId !== 'all';
    const manifest = getMergedManifest();
    const lessonMeta = isSingleLesson ? manifest[selectedLessonId] : null;
    const scoreColHeader = lessonMeta
      ? (lessonMeta.level ? `LV${lessonMeta.level} ${lessonMeta.code}` : lessonMeta.code)
      : (isSingleLesson ? selectedLessonId.toUpperCase() : 'Điểm');

    const header = isSingleLesson
      ? ['STT', 'Họ và tên đệm', 'Tên', 'Lớp', scoreColHeader, 'Tỷ lệ (%)', 'Trạng thái', 'Số lần nộp', 'Chế độ', 'Ngày nộp', 'Giờ nộp', 'Thời gian làm']
      : ['STT', 'Họ và tên đệm', 'Tên', 'Lớp', scoreColHeader, 'Tỷ lệ (%)', 'Trạng thái', 'Số lần nộp', 'Bài học', 'Chế độ', 'Ngày nộp', 'Giờ nộp', 'Thời gian làm'];
    const lines = [header.map(csvEscapeCell).join(',')];

    rows.forEach(r => {
      const statusText = r.status === 'completed'
        ? 'Đã hoàn thành'
        : (r.status === 'in_progress' ? `Đang làm dở (${r.activeInfo ? r.activeInfo.answeredCount : 0}/${r.activeInfo ? r.activeInfo.totalQuestions : '?'})` : 'Chưa hoàn thành');
      const c = r.chosen;
      const scoreVal = c && typeof c.score === 'number' && !isNaN(c.score) ? String(c.score) : '';
      const pctVal = c && c.percentage !== null && c.percentage !== undefined ? `${c.percentage}%` : '';
      const lessonVal = c ? (c.lessonId ? getLessonDisplayName(c.lessonId) : c.fileName) : '';
      const modeVal = c ? (c.mode === 'testing' ? 'Testing' : 'Training') : '';

      const rowOut = [
        r.stt,
        r.hoTenDem,
        r.ten,
        r.student.class,
        scoreVal,
        pctVal,
        statusText,
        r.attempts
      ];
      if (!isSingleLesson) rowOut.push(lessonVal);
      rowOut.push(
        modeVal,
        c ? c.dateStr : '',
        c ? c.timeStr : '',
        c ? c.durationStr : ''
      );
      lines.push(rowOut.map(csvEscapeCell).join(','));
    });

    const safeLesson = isSingleLesson ? '_' + scoreColHeader.replace(/[^\w\-]+/g, '_') : '';
    const filename = `BaoCao_Lop_${safeClass}${safeLesson}_${getTodayKey()}.csv`;
    triggerDownload(filename, '\uFEFF' + lines.join('\r\n') + '\r\n', 'text/csv;charset=utf-8');
    showToast(`Đã xuất báo cáo ${filename}`, 'success');
  }

  /* =========================================================
     PHÂN HỆ 3: QUẢN LÝ BỘ CÂU HỎI & ĐÁP ÁN
     ========================================================= */
  function populateLessonSelector() {
    const sel = document.getElementById('qbLessonSelect');
    if (!sel) return;
    const manifest = getMergedManifest();
    const ids = Object.keys(manifest).sort((a, b) => {
      const ma = manifest[a], mb = manifest[b];
      if ((ma.level || 0) !== (mb.level || 0)) return (ma.level || 0) - (mb.level || 0);
      return viCollator.compare(a, b);
    });
    const availableCount = ids.filter(id => manifest[id].available).length;
    document.getElementById('navLessonCount').textContent = String(availableCount);

    sel.innerHTML = ids.map(id => {
      const m = manifest[id];
      const tag = m.isCustom ? ' [Mới tạo]' : (m.available ? '' : ' [Chưa có file gốc]');
      return `<option value="${escapeHTML(id)}">LV${m.level} — ${escapeHTML(m.name)} (${escapeHTML(m.code)})${tag}</option>`;
    }).join('');
    if (!manifest[appState.currentLessonId] && ids.length > 0) {
      appState.currentLessonId = ids[0];
    }
    sel.value = appState.currentLessonId;
  }

  function loadOriginalLessonScript(lessonId) {
    return new Promise((resolve, reject) => {
      if (!/^[a-z0-9_]+$/i.test(lessonId)) {
        reject(new Error('Mã bộ đề không hợp lệ'));
        return;
      }
      window.QUIZ_LESSON_DATA = null;
      const script = document.createElement('script');
      script.src = `data/${lessonId}.js?t=${Date.now()}`;
      script.onload = () => {
        if (window.QUIZ_LESSON_DATA && Array.isArray(window.QUIZ_LESSON_DATA.questions)) {
          resolve(JSON.parse(JSON.stringify(window.QUIZ_LESSON_DATA)));
        } else {
          reject(new Error('File bộ đề trống hoặc sai định dạng'));
        }
        script.remove();
      };
      script.onerror = () => {
        script.remove();
        reject(new Error(`Chưa có tệp data/${lessonId}.js`));
      };
      document.head.appendChild(script);
    });
  }

  function createEmptyLessonSkeleton(lessonId) {
    const manifest = getMergedManifest();
    const m = manifest[lessonId] || { level: 3, code: 'OT1', name: 'Ôn tập 1' };
    return {
      id: lessonId,
      level: m.level,
      code: m.code,
      title: {
        training: `LV${m.level} ${m.code} TRAINING`,
        testing: `LV${m.level} ${m.code} TESTING`
      },
      fileName: {
        training: `${m.code}_TR_LV${m.level}`,
        testing: `${m.code}_Test_LV${m.level}`
      },
      totalTime: 50 * 60,
      questions: []
    };
  }

  function loadLessonIntoEditor(lessonId) {
    appState.currentLessonId = lessonId;
    document.getElementById('qbLessonSelect').value = lessonId;
    document.getElementById('btnPreviewLesson').href = `quiz.html?lesson=${encodeURIComponent(lessonId)}&mode=training`;
    document.getElementById('btnExportLessonLabel').textContent = `Lưu / Xuất ${lessonId}.js`;

    // Kiểm tra bản chỉnh sửa cục bộ trước
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.LESSON_PREFIX + lessonId);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.questions)) {
          appState.currentLesson = parsed;
          appState.currentLessonFromOverride = true;
          renderLessonEditorUI();
          return;
        }
      }
    } catch (e) {}

    document.getElementById('questionListContainer').innerHTML = `<div class="empty-state">Đang tải bộ đề ${escapeHTML(lessonId)}...</div>`;
    loadOriginalLessonScript(lessonId)
      .then(data => {
        appState.currentLesson = data;
        appState.currentLessonFromOverride = false;
        renderLessonEditorUI();
      })
      .catch(() => {
        appState.currentLesson = createEmptyLessonSkeleton(lessonId);
        appState.currentLessonFromOverride = false;
        renderLessonEditorUI();
      });
  }

  function persistCurrentLessonOverride() {
    if (!appState.currentLesson) return;
    try {
      localStorage.setItem(
        STORAGE_KEYS.LESSON_PREFIX + appState.currentLessonId,
        JSON.stringify(appState.currentLesson)
      );
      appState.currentLessonFromOverride = true;
      delete appState.publishedState.lessons[appState.currentLessonId];
    } catch (e) {
      showToast('Không thể lưu bộ đề vào bộ nhớ trình duyệt.', 'error');
    }
    populateLessonSelector();
    populateReportFilterDropdowns();
    renderLessonEditorUI();
    updateGlobalSyncBadge();
    if (appState.github && appState.github.autoPublish && isGithubConfigured()) {
      publishCurrentLessonToGithub({ silentPrompt: true });
    }
  }

  function renderLessonEditorUI() {
    const lesson = appState.currentLesson;
    if (!lesson) return;

    const titleEl = document.getElementById('lessonSyncTitle');
    const descEl = document.getElementById('lessonSyncDesc');
    const revertBtn = document.getElementById('btnRevertLesson');
    const delBtn = document.getElementById('btnDeleteCustomLesson');
    const manifestBtn = document.getElementById('btnExportManifestJs');
    const banner = titleEl.closest('.sync-banner');
    const customEntry = isCustomLesson(lesson.id);
    const hasAnyCustom = Object.keys(loadCustomManifest()).length > 0;
    const pubInfo = appState.publishedState.lessons[lesson.id];

    if (pubInfo) {
      banner.classList.remove('has-changes');
      banner.classList.add('is-published');
      titleEl.textContent = `Đã đẩy bộ đề ${lesson.id.toUpperCase()} (${lesson.questions.length} câu) lên GitHub lúc ${pubInfo.at}`;
      if (descEl) {
        descEl.innerHTML = `Tệp <code>data/${escapeHTML(lesson.id)}.js</code>${pubInfo.withManifest ? ' & <code>data/lessons-manifest.js</code>' : ''} đã được commit lên server. GitHub Pages sẽ cập nhật cho mọi học sinh sau ~30–60 giây. <a class="sync-commit-link" href="${escapeHTML(pubInfo.commitUrl)}" target="_blank" rel="noopener noreferrer">Xem commit ↗</a>`;
      }
      revertBtn.classList.toggle('hidden', customEntry || !appState.currentLessonFromOverride);
      if (delBtn) delBtn.classList.toggle('hidden', !customEntry);
    } else if (customEntry) {
      banner.classList.remove('is-published');
      banner.classList.add('has-changes');
      titleEl.textContent = `Bộ đề mới tạo ${lesson.id.toUpperCase()} (${lesson.questions.length} câu) — bấm "Lưu lên GitHub" để phát hành cho mọi máy`;
      if (descEl) {
        descEl.innerHTML = `Bấm <b>Lưu lên GitHub</b> để đẩy đồng thời <code>data/${escapeHTML(lesson.id)}.js</code> và <code>data/lessons-manifest.js</code> lên server (hoặc xuất file về máy).`;
      }
      revertBtn.classList.add('hidden');
      if (delBtn) delBtn.classList.remove('hidden');
    } else if (appState.currentLessonFromOverride) {
      banner.classList.remove('is-published');
      banner.classList.add('has-changes');
      titleEl.textContent = `Bộ đề ${lesson.id.toUpperCase()} đang có chỉnh sửa chưa đẩy lên server (${lesson.questions.length} câu)`;
      if (descEl) {
        descEl.innerHTML = `Thay đổi mới lưu tạm trên trình duyệt này. Bấm <b>Lưu lên GitHub</b> để ghi đè <code>data/${escapeHTML(lesson.id)}.js</code> lên server cho mọi học sinh thấy ngay.`;
      }
      revertBtn.classList.remove('hidden');
      if (delBtn) delBtn.classList.add('hidden');
    } else {
      banner.classList.remove('has-changes', 'is-published');
      titleEl.textContent = `Bộ đề ${lesson.id.toUpperCase()} — bản gốc từ data/${lesson.id}.js (${lesson.questions.length} câu)`;
      if (descEl) {
        descEl.innerHTML = 'Mọi chỉnh sửa áp dụng ngay trên máy này; bấm <b>Lưu lên GitHub</b> để cập nhật trực tiếp lên server cho mọi học sinh (hoặc xuất file .js về máy).';
      }
      revertBtn.classList.add('hidden');
      if (delBtn) delBtn.classList.add('hidden');
    }

    if (manifestBtn) {
      manifestBtn.classList.toggle('hidden', !hasAnyCustom && !appState.currentLessonFromOverride);
    }

    document.getElementById('qbTitleTraining').value = (lesson.title && lesson.title.training) || '';
    document.getElementById('qbTitleTesting').value = (lesson.title && lesson.title.testing) || '';
    document.getElementById('qbTotalMinutes').value = Math.max(1, Math.round((lesson.totalTime || 3000) / 60));

    renderQuestionList();
  }

  function summarizeAnswer(q) {
    if (q.type === 'single') {
      const opts = Array.isArray(q.options) ? q.options : [];
      const ans = opts[q.answer];
      const letter = typeof q.answer === 'number' ? String.fromCharCode(65 + q.answer) : '?';
      if (typeof ans === 'string' && /<img\b/i.test(ans)) return `Đáp án đúng: Phương án ${letter} (Hình ảnh)`;
      return `Đáp án đúng: ${letter}. ${stripHTML(ans || '(Trống)')}`;
    }
    if (q.type === 'multiple') {
      const list = Array.isArray(q.answers) ? q.answers : (Array.isArray(q.answer) ? q.answer : []);
      const opts = Array.isArray(q.options) ? q.options : [];
      const labels = list.map(idx => {
        const ch = String.fromCharCode(65 + idx);
        const raw = opts[idx] || '';
        const text = /<img\b/i.test(raw) ? '(Hình ảnh)' : stripHTML(raw).slice(0, 32);
        return `${ch}: ${text}`;
      });
      return `Đáp án đúng (${list.length}): ${labels.join(' | ')}`;
    }
    if (q.type === 'tf') {
      return `Đáp án đúng: ${q.answer === true ? 'Đúng' : 'Sai'}`;
    }
    if (q.type === 'group_tf') {
      const items = Array.isArray(q.items) ? q.items : [];
      const lbls = Array.isArray(q.labels) && q.labels.length >= 2 ? q.labels : ['Đúng', 'Sai'];
      return `Bảng ${items.length} phát biểu (${lbls[0]} / ${lbls[1]})`;
    }
    if (q.type === 'match') {
      const left = Array.isArray(q.left) ? q.left : [];
      const right = Array.isArray(q.right) ? q.right : [];
      return `Kéo thả ${left.length} thẻ trái → ${right.length} mục phải`;
    }
    if (q.type === 'position') {
      const t = q.target || { x: 0, y: 0, w: 0, h: 0 };
      return `Vùng chọn đúng: x=${Number(t.x).toFixed(1)}%, y=${Number(t.y).toFixed(1)}%, w=${Number(t.w).toFixed(1)}%, h=${Number(t.h).toFixed(1)}%`;
    }
    return '';
  }

  function renderQuestionList() {
    const container = document.getElementById('questionListContainer');
    const lesson = appState.currentLesson;
    if (!container || !lesson) return;
    renderQuestionTypesChart(lesson);

    const query = normalizeText(document.getElementById('qbSearchInput').value);
    const typeFilter = document.getElementById('qbFilterType').value || 'all';

    const list = [];
    lesson.questions.forEach((q, idx) => {
      if (typeFilter !== 'all' && q.type !== typeFilter) return;
      if (query) {
        const hay = normalizeText(`${q.id} ${idx + 1} ${stripHTML(q.question)} ${summarizeAnswer(q)}`);
        if (!hay.includes(query)) return;
      }
      list.push({ q, idx });
    });

    document.getElementById('qbCountLabel').textContent = `${list.length}/${lesson.questions.length} câu hỏi`;

    if (list.length === 0) {
      container.innerHTML = `<div class="empty-state">Chưa có câu hỏi nào khớp bộ lọc. Bấm "+ Thêm câu hỏi" để tạo mới.</div>`;
      return;
    }

    container.innerHTML = list.map(({ q, idx }) => {
      const typeLabel = QUESTION_TYPE_LABELS[q.type] || q.type;
      const hasMedia = !!(q.mockup || q.image);
      const qPreview = stripHTML(q.question);
      const ansSummary = summarizeAnswer(q);

      return `<article class="q-card">
        <div class="q-card-main">
          <div class="q-card-head">
            <span class="q-num-badge">Câu ${idx + 1} (ID #${escapeHTML(q.id)})</span>
            <span class="q-type-badge type-${escapeHTML(q.type)}">${escapeHTML(typeLabel)}</span>
            ${hasMedia ? `<span class="q-media-tag">Có ảnh: ${escapeHTML(q.mockup || q.image)}</span>` : ''}
          </div>
          <div class="q-card-text">${escapeHTML(qPreview)}</div>
          <div class="q-card-answer-summary">${escapeHTML(ansSummary)}</div>
        </div>
        <div class="q-card-actions">
          <button type="button" class="icon-ghost-btn btn-q-up" data-idx="${idx}" title="Đưa lên trên" ${idx === 0 ? 'disabled' : ''}>${icon('chevron-up', { size: 16 })}</button>
          <button type="button" class="icon-ghost-btn btn-q-down" data-idx="${idx}" title="Đưa xuống dưới" ${idx === lesson.questions.length - 1 ? 'disabled' : ''}>${icon('chevron-down', { size: 16 })}</button>
          <button type="button" class="icon-ghost-btn btn-q-dup" data-idx="${idx}" title="Nhân bản câu hỏi">${icon('copy', { size: 16 })}</button>
          <button type="button" class="icon-ghost-btn btn-q-edit" data-idx="${idx}" title="Sửa câu hỏi & đáp án">${icon('edit', { size: 16 })}</button>
          <button type="button" class="icon-ghost-btn danger btn-q-del" data-idx="${idx}" title="Xóa câu hỏi">${icon('trash', { size: 16 })}</button>
        </div>
      </article>`;
    }).join('');

    container.querySelectorAll('.btn-q-edit').forEach(btn => {
      btn.addEventListener('click', () => openQuestionModal(parseInt(btn.getAttribute('data-idx'), 10)));
    });
    container.querySelectorAll('.btn-q-up').forEach(btn => {
      btn.addEventListener('click', () => moveQuestion(parseInt(btn.getAttribute('data-idx'), 10), -1));
    });
    container.querySelectorAll('.btn-q-down').forEach(btn => {
      btn.addEventListener('click', () => moveQuestion(parseInt(btn.getAttribute('data-idx'), 10), 1));
    });
    container.querySelectorAll('.btn-q-dup').forEach(btn => {
      btn.addEventListener('click', () => duplicateQuestion(parseInt(btn.getAttribute('data-idx'), 10)));
    });
    container.querySelectorAll('.btn-q-del').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.getAttribute('data-idx'), 10);
        const q = lesson.questions[idx];
        if (!q) return;
        openConfirm(
          'Xóa câu hỏi',
          `Bạn có chắc muốn xóa Câu ${idx + 1} (ID #${q.id}): "${stripHTML(q.question).slice(0, 70)}..."?`,
          () => {
            lesson.questions.splice(idx, 1);
            persistCurrentLessonOverride();
            showToast(`Đã xóa Câu ${idx + 1}.`, 'success');
          }
        );
      });
    });
  }

  function moveQuestion(idx, delta) {
    const qs = appState.currentLesson && appState.currentLesson.questions;
    if (!qs) return;
    const target = idx + delta;
    if (target < 0 || target >= qs.length) return;
    const tmp = qs[idx];
    qs[idx] = qs[target];
    qs[target] = tmp;
    persistCurrentLessonOverride();
  }

  function duplicateQuestion(idx) {
    const qs = appState.currentLesson && appState.currentLesson.questions;
    if (!qs || !qs[idx]) return;
    const maxId = qs.reduce((m, item) => Math.max(m, Number(item.id) || 0), 0);
    const clone = JSON.parse(JSON.stringify(qs[idx]));
    clone.id = maxId + 1;
    qs.splice(idx + 1, 0, clone);
    persistCurrentLessonOverride();
    showToast(`Đã nhân bản thành câu ID #${clone.id}.`, 'success');
  }

  /* =========================================================
     TRÌNH CHỈNH SỬA TRỰC QUAN 6 DẠNG CÂU HỎI & ĐÁP ÁN
     ========================================================= */
  function buildQuestionDraft(sourceQ, nextId) {
    if (!sourceQ) {
      return {
        id: nextId,
        type: 'single',
        question: '',
        note: '',
        mockup: '',
        options: ['Đáp án A', 'Đáp án B', 'Đáp án C', 'Đáp án D'],
        answer: 0,
        answers: [0, 1],
        tfAnswer: true,
        labels: ['Đúng', 'Sai'],
        items: [
          { text: 'Phát biểu 1', isTrue: true },
          { text: 'Phát biểu 2', isTrue: false }
        ],
        left: ['Mục trái 1', 'Mục trái 2'],
        right: [
          { label: 'Mục phải 1', capacity: 1 },
          { label: 'Mục phải 2', capacity: 1 }
        ],
        correctMap: [0, 1],
        target: { x: 10, y: 10, w: 20, h: 20 },
        extra: {}
      };
    }

    const q = JSON.parse(JSON.stringify(sourceQ));
    const extra = {};
    if (q.image) extra.image = q.image;
    if (q.imageWidth) extra.imageWidth = q.imageWidth;
    if (q.imageHeight) extra.imageHeight = q.imageHeight;
    if (q.keepRightOrder !== undefined) extra.keepRightOrder = !!q.keepRightOrder;
    if (q.leftTitle) extra.leftTitle = q.leftTitle;
    if (q.rightTitle) extra.rightTitle = q.rightTitle;
    if (q.slotPlaceholder) extra.slotPlaceholder = q.slotPlaceholder;
    if (Array.isArray(q.targets) && q.targets.length > 0) extra.targets = q.targets;
    if (Array.isArray(q.extraHitTargets) && q.extraHitTargets.length > 0) extra.extraHitTargets = q.extraHitTargets;
    if (q.target && typeof q.target === 'object') extra.origTarget = JSON.parse(JSON.stringify(q.target));

    const multiAns = Array.isArray(q.answers) ? q.answers.slice() : (Array.isArray(q.answer) ? q.answer.slice() : [0]);

    return {
      id: Number(q.id) || nextId,
      type: q.type || 'single',
      question: q.question || '',
      note: q.note || '',
      mockup: q.mockup || q.image || '',
      options: Array.isArray(q.options) && q.options.length ? q.options.slice() : ['Đáp án A', 'Đáp án B', 'Đáp án C', 'Đáp án D'],
      answer: typeof q.answer === 'number' ? q.answer : 0,
      answers: multiAns,
      tfAnswer: q.type === 'tf' ? q.answer === true : true,
      labels: Array.isArray(q.labels) && q.labels.length >= 2 ? q.labels.slice(0, 2) : ['Đúng', 'Sai'],
      items: Array.isArray(q.items) && q.items.length
        ? q.items.map(it => ({ text: it.text || '', isTrue: !!it.isTrue }))
        : [{ text: 'Phát biểu 1', isTrue: true }],
      left: Array.isArray(q.left) && q.left.length ? q.left.slice() : ['Mục trái 1', 'Mục trái 2'],
      right: Array.isArray(q.right) && q.right.length
        ? q.right.map(r => ({ label: r.label || '', capacity: Number(r.capacity) || 1 }))
        : [{ label: 'Mục phải 1', capacity: 1 }, { label: 'Mục phải 2', capacity: 1 }],
      correctMap: Array.isArray(q.correctMap) ? q.correctMap.slice() : [0, 1],
      target: q.target && typeof q.target === 'object'
        ? {
            x: Number(q.target.x) || 0,
            y: Number(q.target.y) || 0,
            w: Number(q.target.w) || 15,
            h: Number(q.target.h) || 15
          }
        : { x: 10, y: 10, w: 20, h: 20 },
      extra
    };
  }

  function resolveMockupPathForPreview(path) {
    if (!path) return '';
    if (path === 'email') return 'assets/img/email.png';
    if (path === 'browser') return 'assets/img/browser.png';
    return path;
  }

  function updateMockupPreview() {
    const val = document.getElementById('qFormMockup').value.trim();
    const wrap = document.getElementById('qMockupPreviewWrap');
    const img = document.getElementById('qMockupPreviewImg');
    if (appState.questionEditorDraft) appState.questionEditorDraft.mockup = val;

    if (val && appState.questionEditorDraft && appState.questionEditorDraft.type !== 'position') {
      img.src = resolveMockupPathForPreview(val);
      wrap.classList.remove('hidden');
    } else {
      wrap.classList.add('hidden');
    }
    if (appState.questionEditorDraft && appState.questionEditorDraft.type === 'position') {
      renderAnswerEditor();
    }
  }

  function openQuestionModal(editIndex) {
    const lesson = appState.currentLesson;
    if (!lesson) return;
    const isEdit = typeof editIndex === 'number' && editIndex >= 0 && lesson.questions[editIndex];
    const maxId = lesson.questions.reduce((m, item) => Math.max(m, Number(item.id) || 0), 0);

    appState.questionEditorDraft = buildQuestionDraft(isEdit ? lesson.questions[editIndex] : null, maxId + 1);
    const d = appState.questionEditorDraft;

    document.getElementById('questionModalTitle').textContent = isEdit
      ? `Chỉnh sửa Câu ${editIndex + 1} (ID #${d.id})`
      : 'Thêm câu hỏi mới';
    document.getElementById('qEditIndex').value = isEdit ? String(editIndex) : '-1';
    document.getElementById('qFormId').value = String(d.id);
    document.getElementById('qFormType').value = d.type;
    document.getElementById('qFormText').value = d.question;
    document.getElementById('qFormNote').value = d.note;
    document.getElementById('qFormMockup').value = d.mockup;
    document.getElementById('qFormError').textContent = '';

    updateMockupPreview();
    renderAnswerEditor();
    openModal('questionModal');
  }

  function renderAnswerEditor() {
    const mount = document.getElementById('qAnswerEditorMount');
    const d = appState.questionEditorDraft;
    if (!mount || !d) return;

    if (d.type === 'single' || d.type === 'multiple') {
      const isMulti = d.type === 'multiple';
      const rowsHtml = d.options.map((opt, idx) => {
        const isCorrect = isMulti ? d.answers.includes(idx) : d.answer === idx;
        const letter = String.fromCharCode(65 + idx);
        const imgMatch = /<img[^>]+src=['"]([^'"]+)['"]/i.exec(opt || '');
        const thumb = imgMatch ? `<img class="editor-opt-thumb" src="${escapeHTML(imgMatch[1])}" alt="">` : '';
        return `<div class="editor-option-row ${isCorrect ? 'is-correct-row' : ''}">
          <input type="${isMulti ? 'checkbox' : 'radio'}" name="qCorrectPick" class="ed-opt-correct" data-idx="${idx}" ${isCorrect ? 'checked' : ''} title="Đánh dấu đáp án đúng">
          <span class="editor-option-key">${letter}</span>
          ${thumb}
          <input type="text" class="ed-opt-text" data-idx="${idx}" value="${escapeHTML(opt)}" placeholder="Nhập nội dung đáp án ${letter}...">
          <button type="button" class="icon-ghost-btn danger ed-opt-del" data-idx="${idx}" title="Xóa phương án" ${d.options.length <= 2 ? 'disabled' : ''}>${icon('x', { size: 15 })}</button>
        </div>`;
      }).join('');

      mount.innerHTML = `
        <div class="answer-editor-head">
          <h3>${isMulti ? 'Danh sách đáp án (tích chọn TẤT CẢ đáp án đúng)' : 'Danh sách đáp án (chọn 1 đáp án đúng)'}</h3>
          <button type="button" class="btn btn-secondary btn-xs" id="btnEdAddOpt">${icon('plus', { size: 14 })} Thêm đáp án</button>
        </div>
        ${rowsHtml}
      `;

      mount.querySelectorAll('.ed-opt-text').forEach(inp => {
        inp.addEventListener('input', () => {
          const i = parseInt(inp.getAttribute('data-idx'), 10);
          d.options[i] = inp.value;
        });
      });
      mount.querySelectorAll('.ed-opt-correct').forEach(inp => {
        inp.addEventListener('change', () => {
          const i = parseInt(inp.getAttribute('data-idx'), 10);
          if (isMulti) {
            const set = new Set(d.answers);
            if (inp.checked) set.add(i);
            else set.delete(i);
            d.answers = [...set].sort((a, b) => a - b);
          } else {
            d.answer = i;
          }
          renderAnswerEditor();
        });
      });
      mount.querySelectorAll('.ed-opt-del').forEach(btn => {
        btn.addEventListener('click', () => {
          const i = parseInt(btn.getAttribute('data-idx'), 10);
          if (d.options.length <= 2) return;
          d.options.splice(i, 1);
          if (d.answer >= d.options.length) d.answer = d.options.length - 1;
          else if (d.answer > i) d.answer--;
          d.answers = d.answers.filter(x => x !== i).map(x => (x > i ? x - 1 : x));
          renderAnswerEditor();
        });
      });
      document.getElementById('btnEdAddOpt').addEventListener('click', () => {
        d.options.push(`Đáp án ${String.fromCharCode(65 + d.options.length)}`);
        renderAnswerEditor();
      });
      return;
    }

    if (d.type === 'tf') {
      mount.innerHTML = `
        <div class="answer-editor-head"><h3>Chọn đáp án đúng</h3></div>
        <div class="tf-radio-group">
          <label class="tf-radio-pill ${d.tfAnswer === true ? 'active' : ''}">
            <input type="radio" name="edTfPick" value="true" ${d.tfAnswer === true ? 'checked' : ''}>
            <span>Đúng (True)</span>
          </label>
          <label class="tf-radio-pill ${d.tfAnswer === false ? 'active' : ''}">
            <input type="radio" name="edTfPick" value="false" ${d.tfAnswer === false ? 'checked' : ''}>
            <span>Sai (False)</span>
          </label>
        </div>
      `;
      mount.querySelectorAll('input[name="edTfPick"]').forEach(r => {
        r.addEventListener('change', () => {
          d.tfAnswer = r.value === 'true';
          renderAnswerEditor();
        });
      });
      return;
    }

    if (d.type === 'group_tf') {
      const col1 = d.labels[0] || 'Đúng';
      const col2 = d.labels[1] || 'Sai';
      const itemsHtml = d.items.map((it, idx) => `
        <div class="editor-option-row">
          <span class="editor-option-key">${idx + 1}</span>
          <input type="text" class="ed-gtf-text" data-idx="${idx}" value="${escapeHTML(it.text)}" placeholder="Nội dung phát biểu...">
          <select class="ed-gtf-val" data-idx="${idx}" style="width:auto;min-width:125px;">
            <option value="true" ${it.isTrue ? 'selected' : ''}>${escapeHTML(col1)}</option>
            <option value="false" ${!it.isTrue ? 'selected' : ''}>${escapeHTML(col2)}</option>
          </select>
          <button type="button" class="icon-ghost-btn danger ed-gtf-del" data-idx="${idx}" ${d.items.length <= 1 ? 'disabled' : ''}>${icon('x', { size: 15 })}</button>
        </div>
      `).join('');

      mount.innerHTML = `
        <div class="answer-editor-head">
          <h3>Bảng Đúng / Sai nhiều phát biểu</h3>
          <button type="button" class="btn btn-secondary btn-xs" id="btnEdAddGtf">${icon('plus', { size: 14 })} Thêm phát biểu</button>
        </div>
        <div class="form-row-2">
          <div class="field-group">
            <label>Nhãn cột 1 (giá trị True)</label>
            <input type="text" id="edGtfLbl0" value="${escapeHTML(col1)}">
          </div>
          <div class="field-group">
            <label>Nhãn cột 2 (giá trị False)</label>
            <input type="text" id="edGtfLbl1" value="${escapeHTML(col2)}">
          </div>
        </div>
        ${itemsHtml}
      `;

      document.getElementById('edGtfLbl0').addEventListener('input', e => {
        d.labels[0] = e.target.value;
        mount.querySelectorAll('.ed-gtf-val option[value="true"]').forEach(o => { o.textContent = e.target.value || 'Cột 1'; });
      });
      document.getElementById('edGtfLbl1').addEventListener('input', e => {
        d.labels[1] = e.target.value;
        mount.querySelectorAll('.ed-gtf-val option[value="false"]').forEach(o => { o.textContent = e.target.value || 'Cột 2'; });
      });
      mount.querySelectorAll('.ed-gtf-text').forEach(inp => {
        inp.addEventListener('input', () => { d.items[parseInt(inp.getAttribute('data-idx'), 10)].text = inp.value; });
      });
      mount.querySelectorAll('.ed-gtf-val').forEach(sel => {
        sel.addEventListener('change', () => { d.items[parseInt(sel.getAttribute('data-idx'), 10)].isTrue = sel.value === 'true'; });
      });
      mount.querySelectorAll('.ed-gtf-del').forEach(btn => {
        btn.addEventListener('click', () => {
          if (d.items.length <= 1) return;
          d.items.splice(parseInt(btn.getAttribute('data-idx'), 10), 1);
          renderAnswerEditor();
        });
      });
      document.getElementById('btnEdAddGtf').addEventListener('click', () => {
        d.items.push({ text: `Phát biểu ${d.items.length + 1}`, isTrue: true });
        renderAnswerEditor();
      });
      return;
    }

    if (d.type === 'match') {
      while (d.correctMap.length < d.left.length) d.correctMap.push(0);
      d.correctMap = d.correctMap.slice(0, d.left.length).map(v => Math.min(Math.max(0, Number(v) || 0), Math.max(0, d.right.length - 1)));

      const rightOpts = d.right.map((r, ri) => `<option value="${ri}">${ri + 1}. ${escapeHTML(r.label || `Mục phải ${ri + 1}`)}</option>`).join('');

      const leftHtml = d.left.map((txt, li) => `
        <div class="match-item-row">
          <div class="match-item-top">
            <span class="editor-option-key">${li + 1}</span>
            <input type="text" class="ed-m-left" data-li="${li}" value="${escapeHTML(txt)}" placeholder="Thẻ kéo bên trái...">
            <button type="button" class="icon-ghost-btn danger ed-m-left-del" data-li="${li}" ${d.left.length <= 1 ? 'disabled' : ''}>${icon('x', { size: 15 })}</button>
          </div>
          <select class="ed-m-map" data-li="${li}" aria-label="Ghép với mục phải">
            ${d.right.map((r, ri) => `<option value="${ri}" ${d.correctMap[li] === ri ? 'selected' : ''}>→ Ghép với ${ri + 1}. ${escapeHTML(r.label || `Mục phải ${ri + 1}`)}</option>`).join('')}
          </select>
        </div>
      `).join('');

      const rightHtml = d.right.map((r, ri) => `
        <div class="match-item-row">
          <div class="match-item-top">
            <span class="editor-option-key">${ri + 1}</span>
            <input type="text" class="ed-m-right-lbl" data-ri="${ri}" value="${escapeHTML(r.label)}" placeholder="Nhãn mục bên phải...">
            <input type="number" class="ed-m-right-cap" data-ri="${ri}" value="${r.capacity || 1}" min="1" max="10" style="width:66px;" title="Số chỗ chứa (capacity)">
            <button type="button" class="icon-ghost-btn danger ed-m-right-del" data-ri="${ri}" ${d.right.length <= 1 ? 'disabled' : ''}>${icon('x', { size: 15 })}</button>
          </div>
        </div>
      `).join('');

      mount.innerHTML = `
        <div class="answer-editor-head">
          <h3>Cấu trúc kéo thả (Thẻ trái → Mục phải)</h3>
        </div>
        <div class="match-editor-grid">
          <div class="match-editor-col">
            <div class="label-row">
              <strong>Cột trái (Thẻ kéo & đáp án ghép)</strong>
              <button type="button" class="btn btn-secondary btn-xs" id="btnEdAddLeft">${icon('plus', { size: 13 })} Thêm thẻ trái</button>
            </div>
            ${leftHtml}
          </div>
          <div class="match-editor-col">
            <div class="label-row">
              <strong>Cột phải (Đích thả & số ô)</strong>
              <button type="button" class="btn btn-secondary btn-xs" id="btnEdAddRight">${icon('plus', { size: 13 })} Thêm mục phải</button>
            </div>
            ${rightHtml}
          </div>
        </div>
      `;

      mount.querySelectorAll('.ed-m-left').forEach(inp => {
        inp.addEventListener('input', () => { d.left[parseInt(inp.getAttribute('data-li'), 10)] = inp.value; });
      });
      mount.querySelectorAll('.ed-m-map').forEach(sel => {
        sel.addEventListener('change', () => { d.correctMap[parseInt(sel.getAttribute('data-li'), 10)] = parseInt(sel.value, 10); });
      });
      mount.querySelectorAll('.ed-m-left-del').forEach(btn => {
        btn.addEventListener('click', () => {
          if (d.left.length <= 1) return;
          const li = parseInt(btn.getAttribute('data-li'), 10);
          d.left.splice(li, 1);
          d.correctMap.splice(li, 1);
          renderAnswerEditor();
        });
      });
      mount.querySelectorAll('.ed-m-right-lbl').forEach(inp => {
        inp.addEventListener('input', () => {
          const ri = parseInt(inp.getAttribute('data-ri'), 10);
          d.right[ri].label = inp.value;
          mount.querySelectorAll(`.ed-m-map option[value="${ri}"]`).forEach(o => {
            o.textContent = `→ Ghép với ${ri + 1}. ${inp.value || `Mục phải ${ri + 1}`}`;
          });
        });
      });
      mount.querySelectorAll('.ed-m-right-cap').forEach(inp => {
        inp.addEventListener('input', () => {
          const ri = parseInt(inp.getAttribute('data-ri'), 10);
          d.right[ri].capacity = Math.max(1, parseInt(inp.value, 10) || 1);
        });
      });
      mount.querySelectorAll('.ed-m-right-del').forEach(btn => {
        btn.addEventListener('click', () => {
          if (d.right.length <= 1) return;
          const ri = parseInt(btn.getAttribute('data-ri'), 10);
          d.right.splice(ri, 1);
          d.correctMap = d.correctMap.map(m => (m === ri ? 0 : (m > ri ? m - 1 : m)));
          renderAnswerEditor();
        });
      });
      document.getElementById('btnEdAddLeft').addEventListener('click', () => {
        d.left.push(`Mục trái ${d.left.length + 1}`);
        d.correctMap.push(0);
        renderAnswerEditor();
      });
      document.getElementById('btnEdAddRight').addEventListener('click', () => {
        d.right.push({ label: `Mục phải ${d.right.length + 1}`, capacity: 1 });
        renderAnswerEditor();
      });
      return;
    }

    if (d.type === 'position') {
      const imgUrl = resolveMockupPathForPreview(d.mockup);
      const t = d.target;
      mount.innerHTML = `
        <div class="answer-editor-head">
          <h3>Vùng chọn đúng trên hình (tọa độ % — kéo chuột trực tiếp trên ảnh để vẽ vùng chọn)</h3>
        </div>
        ${imgUrl ? `
          <div style="text-align:center;">
            <div class="pos-editor-stage" id="posEditorStage">
              <img src="${escapeHTML(imgUrl)}" alt="Ảnh chọn vị trí" id="posEditorImg">
              <div class="pos-editor-overlay" id="posEditorOverlay">
                <div class="pos-target-box" id="posTargetBox" style="left:${t.x}%;top:${t.y}%;width:${t.w}%;height:${t.h}%;"></div>
              </div>
            </div>
          </div>
        ` : `<p class="helper-text">Hãy nhập đường dẫn ảnh ở ô "Ảnh minh họa / mockup" phía trên (VD: <code>assets/img/LV1_OT1/15.png</code>) để vẽ vùng chọn trực quan.</p>`}
        <div class="pos-coords-grid">
          <div class="field-group"><label>X (%)</label><input type="number" step="0.5" id="edPosX" value="${t.x}"></div>
          <div class="field-group"><label>Y (%)</label><input type="number" step="0.5" id="edPosY" value="${t.y}"></div>
          <div class="field-group"><label>Rộng W (%)</label><input type="number" step="0.5" id="edPosW" value="${t.w}"></div>
          <div class="field-group"><label>Cao H (%)</label><input type="number" step="0.5" id="edPosH" value="${t.h}"></div>
        </div>
      `;

      const syncBox = () => {
        const box = document.getElementById('posTargetBox');
        if (box) {
          box.style.left = `${d.target.x}%`;
          box.style.top = `${d.target.y}%`;
          box.style.width = `${d.target.w}%`;
          box.style.height = `${d.target.h}%`;
        }
      };
      ['X', 'Y', 'W', 'H'].forEach(axis => {
        const key = axis.toLowerCase();
        document.getElementById(`edPos${axis}`).addEventListener('input', e => {
          d.target[key] = parseFloat(e.target.value) || 0;
          syncBox();
        });
      });

      const stage = document.getElementById('posEditorStage');
      const stageImg = document.getElementById('posEditorImg');
      const stageOverlay = document.getElementById('posEditorOverlay');
      if (stage && stageImg) {
        const syncEditorOverlay = () => {
          if (!stageOverlay) return;
          const cs = window.getComputedStyle(stageImg);
          const w = parseFloat(cs.width) || stageImg.offsetWidth;
          const h = parseFloat(cs.height) || stageImg.offsetHeight;
          if (w > 0 && h > 0) {
            stageOverlay.style.left = stageImg.offsetLeft + 'px';
            stageOverlay.style.top = stageImg.offsetTop + 'px';
            stageOverlay.style.width = w + 'px';
            stageOverlay.style.height = h + 'px';
          }
        };
        if (stageImg.complete && stageImg.naturalWidth > 0) syncEditorOverlay();
        stageImg.addEventListener('load', syncEditorOverlay);
        if (typeof ResizeObserver === 'function') {
          const ro = new ResizeObserver(syncEditorOverlay);
          ro.observe(stageImg);
        }
        requestAnimationFrame(syncEditorOverlay);

        let dragStart = null;
        const getPct = e => {
          const rect = stageImg.getBoundingClientRect();
          if (!rect.width || !rect.height) return { x: 0, y: 0 };
          return {
            x: Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100)),
            y: Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100))
          };
        };
        stage.addEventListener('pointerdown', e => {
          e.preventDefault();
          stage.setPointerCapture(e.pointerId);
          dragStart = getPct(e);
        });
        stage.addEventListener('pointermove', e => {
          if (!dragStart) return;
          const cur = getPct(e);
          d.target.x = Number(Math.min(dragStart.x, cur.x).toFixed(1));
          d.target.y = Number(Math.min(dragStart.y, cur.y).toFixed(1));
          d.target.w = Number(Math.max(2, Math.abs(cur.x - dragStart.x)).toFixed(1));
          d.target.h = Number(Math.max(2, Math.abs(cur.y - dragStart.y)).toFixed(1));
          document.getElementById('edPosX').value = d.target.x;
          document.getElementById('edPosY').value = d.target.y;
          document.getElementById('edPosW').value = d.target.w;
          document.getElementById('edPosH').value = d.target.h;
          syncBox();
        });
        const endDrag = () => { dragStart = null; };
        stage.addEventListener('pointerup', endDrag);
        stage.addEventListener('pointercancel', endDrag);
      }
    }
  }

  function handleQuestionFormSubmit(e) {
    e.preventDefault();
    const d = appState.questionEditorDraft;
    const lesson = appState.currentLesson;
    const errEl = document.getElementById('qFormError');
    if (!d || !lesson) return;

    const editIdx = parseInt(document.getElementById('qEditIndex').value, 10);
    const id = parseInt(document.getElementById('qFormId').value, 10);
    const type = document.getElementById('qFormType').value;
    const questionText = document.getElementById('qFormText').value.trim();
    const note = document.getElementById('qFormNote').value.trim();
    const mockup = document.getElementById('qFormMockup').value.trim();

    if (!questionText) {
      errEl.textContent = 'Vui lòng nhập nội dung câu hỏi.';
      return;
    }

    const built = {
      id: !isNaN(id) && id > 0 ? id : lesson.questions.length + 1,
      type,
      question: questionText
    };
    if (note) built.note = note;
    if (mockup) built.mockup = mockup;
    if (d.extra.image && !mockup) built.image = d.extra.image;
    if (d.extra.imageWidth) built.imageWidth = d.extra.imageWidth;
    if (d.extra.imageHeight) built.imageHeight = d.extra.imageHeight;

    if (type === 'single') {
      const opts = d.options.map(o => String(o || '').trim()).filter(Boolean);
      if (opts.length < 2) {
        errEl.textContent = 'Câu hỏi chọn 1 đáp án cần ít nhất 2 phương án không trống.';
        return;
      }
      built.options = opts;
      built.answer = Math.max(0, Math.min(opts.length - 1, Number(d.answer) || 0));
    } else if (type === 'multiple') {
      const opts = d.options.map(o => String(o || '').trim()).filter(Boolean);
      if (opts.length < 2) {
        errEl.textContent = 'Câu hỏi chọn nhiều đáp án cần ít nhất 2 phương án.';
        return;
      }
      const ans = d.answers.filter(i => i >= 0 && i < opts.length);
      if (ans.length === 0) {
        errEl.textContent = 'Vui lòng tích chọn ít nhất 1 đáp án đúng.';
        return;
      }
      built.options = opts;
      built.answers = ans;
    } else if (type === 'tf') {
      built.answer = d.tfAnswer === true;
    } else if (type === 'group_tf') {
      const items = d.items.filter(it => String(it.text || '').trim() !== '').map(it => ({
        text: it.text.trim(),
        isTrue: !!it.isTrue
      }));
      if (items.length === 0) {
        errEl.textContent = 'Cần ít nhất 1 phát biểu trong bảng Đúng/Sai.';
        return;
      }
      built.labels = [(d.labels[0] || 'Đúng').trim(), (d.labels[1] || 'Sai').trim()];
      built.items = items;
    } else if (type === 'match') {
      const left = d.left.map(x => String(x || '').trim()).filter(Boolean);
      const right = d.right.filter(r => String(r.label || '').trim() !== '').map(r => ({
        label: r.label.trim(),
        capacity: Math.max(1, Number(r.capacity) || 1)
      }));
      if (left.length === 0 || right.length === 0) {
        errEl.textContent = 'Câu hỏi kéo thả cần ít nhất 1 thẻ trái và 1 mục phải.';
        return;
      }
      built.left = left;
      built.right = right;
      built.correctMap = left.map((_, i) => Math.max(0, Math.min(right.length - 1, Number(d.correctMap[i]) || 0)));
      if (d.extra.keepRightOrder) built.keepRightOrder = true;
      if (d.extra.leftTitle) built.leftTitle = d.extra.leftTitle;
      if (d.extra.rightTitle) built.rightTitle = d.extra.rightTitle;
      if (d.extra.slotPlaceholder) built.slotPlaceholder = d.extra.slotPlaceholder;
    } else if (type === 'position') {
      if (!mockup && !built.image) {
        errEl.textContent = 'Câu hỏi chọn vị trí cần đường dẫn ảnh minh họa (mockup).';
        return;
      }
      built.target = {
        x: Number(d.target.x) || 0,
        y: Number(d.target.y) || 0,
        w: Math.max(1, Number(d.target.w) || 10),
        h: Math.max(1, Number(d.target.h) || 10)
      };
      // Giữ lại vùng đáp án phụ (nếu có) khi không thay đổi target chính
      const ot = d.extra.origTarget;
      const targetUnchanged = ot && ot.x === built.target.x && ot.y === built.target.y && ot.w === built.target.w && ot.h === built.target.h;
      if (targetUnchanged && Array.isArray(d.extra.targets)) built.targets = d.extra.targets;
      if (targetUnchanged && Array.isArray(d.extra.extraHitTargets)) built.extraHitTargets = d.extra.extraHitTargets;
    }

    if (editIdx >= 0 && lesson.questions[editIdx]) {
      lesson.questions[editIdx] = built;
      showToast(`Đã cập nhật Câu ${editIdx + 1} (ID #${built.id}).`, 'success');
    } else {
      lesson.questions.push(built);
      showToast(`Đã thêm câu hỏi mới (ID #${built.id}).`, 'success');
    }

    persistCurrentLessonOverride();
    closeModal('questionModal');
  }

  function buildLessonsManifestJSContent() {
    const merged = getMergedManifest();
    const clean = {};
    Object.keys(merged)
      .sort((a, b) => {
        const ma = merged[a], mb = merged[b];
        if ((ma.level || 0) !== (mb.level || 0)) return (ma.level || 0) - (mb.level || 0);
        return viCollator.compare(a, b);
      })
      .forEach(id => {
        const m = merged[id];
        clean[id] = {
          level: Number(m.level) || 1,
          code: String(m.code || '').toUpperCase(),
          name: String(m.name || m.code || id),
          available: !!m.available
        };
      });
    return `window.LESSONS_MANIFEST = ${JSON.stringify(clean, null, 2)};\n`;
  }

  function buildLessonJSContent(lesson) {
    return `window.QUIZ_LESSON_DATA = ${JSON.stringify(lesson, null, 2)};\n`;
  }

  async function saveTextFileLocally(filename, content, mimeType) {
    if (typeof window.showSaveFilePicker === 'function') {
      try {
        const handle = await window.showSaveFilePicker({
          suggestedName: filename,
          types: [{ description: 'JavaScript File', accept: { 'application/javascript': ['.js'] } }]
        });
        const writable = await handle.createWritable();
        await writable.write(content);
        await writable.close();
        return { savedDirectly: true, name: handle.name || filename };
      } catch (err) {
        if (err && err.name === 'AbortError') return { aborted: true };
      }
    }
    triggerDownload(filename, content, mimeType || 'application/javascript;charset=utf-8');
    return { savedDirectly: false, name: filename };
  }

  async function exportLessonsManifestJS() {
    const output = buildLessonsManifestJSContent();
    const res = await saveTextFileLocally('lessons-manifest.js', output, 'application/javascript;charset=utf-8');
    if (res.aborted) return;
    showToast(
      res.savedDirectly
        ? `Đã ghi trực tiếp tệp "${res.name}"! (Hãy push lên GitHub hoặc dùng nút "Lưu lên GitHub".)`
        : 'Đã xuất tệp lessons-manifest.js — chép đè vào thư mục data/ để đồng bộ danh mục bộ đề.',
      'success'
    );
  }

  function updateCreateLessonPreview() {
    const level = document.getElementById('newLesLevel').value || '1';
    const rawCode = document.getElementById('newLesCode').value.trim().replace(/[^a-zA-Z0-9]/g, '').toUpperCase();
    const code = rawCode || 'OT4';
    const id = `lv${level}_${code.toLowerCase()}`;
    document.getElementById('newLesIdText').textContent = id;
    document.getElementById('newLesFileText').textContent = `data/${id}.js`;

    const trInput = document.getElementById('newLesTitleTr');
    const teInput = document.getElementById('newLesTitleTe');
    if (trInput && !trInput.dataset.touched) trInput.value = `LV${level} ${code} TRAINING`;
    if (teInput && !teInput.dataset.touched) teInput.value = `LV${level} ${code} TESTING`;

    const codeBox = document.getElementById('newLesCodePreview');
    const initialRaw = document.getElementById('newLesInitialCode').value;
    if (!initialRaw.trim()) {
      codeBox.classList.add('hidden');
      codeBox.innerHTML = '';
      return;
    }
    try {
      const parsed = parseBulkLessonPaste(initialRaw);
      codeBox.className = 'parse-preview-box valid';
      codeBox.innerHTML = `<div>Hợp lệ: sẽ khởi tạo bộ đề mới với ${parsed.questions.length} câu hỏi vừa dán.</div>`;
    } catch (err) {
      codeBox.className = 'parse-preview-box invalid';
      codeBox.innerHTML = `<div>Mã câu hỏi chưa hợp lệ: ${escapeHTML(err.message)}</div>`;
    }
  }

  function openCreateLessonModal() {
    document.getElementById('newLesLevel').value = '1';
    // Gợi ý mã bài tiếp theo chưa trùng
    const merged = getMergedManifest();
    let suggested = 'OT4';
    for (let n = 1; n <= 99; n++) {
      const cand = `lv1_ot${n}`;
      if (!merged[cand]) { suggested = `OT${n}`; break; }
    }
    document.getElementById('newLesCode').value = suggested;
    document.getElementById('newLesName').value = suggested.startsWith('OT') ? `Ôn tập ${suggested.slice(2)}` : suggested;
    document.getElementById('newLesMinutes').value = '50';
    const trInput = document.getElementById('newLesTitleTr');
    const teInput = document.getElementById('newLesTitleTe');
    delete trInput.dataset.touched;
    delete teInput.dataset.touched;
    document.getElementById('newLesInitialCode').value = '';
    document.getElementById('createLessonError').textContent = '';
    updateCreateLessonPreview();
    openModal('createLessonModal');
    setTimeout(() => document.getElementById('newLesCode').focus(), 40);
  }

  function handleCreateLessonSubmit(e) {
    e.preventDefault();
    const errEl = document.getElementById('createLessonError');
    errEl.textContent = '';

    const level = parseInt(document.getElementById('newLesLevel').value, 10) || 1;
    const rawCode = document.getElementById('newLesCode').value.trim().toUpperCase();
    const name = document.getElementById('newLesName').value.trim();
    const minutes = Math.max(1, parseInt(document.getElementById('newLesMinutes').value, 10) || 50);

    if (!/^[A-Z0-9]{2,16}$/.test(rawCode)) {
      errEl.textContent = 'Mã bài chỉ gồm chữ cái không dấu và chữ số (2–16 ký tự, VD: OT4, GM3, KT1).';
      return;
    }
    if (!name) {
      errEl.textContent = 'Vui lòng nhập tên hiển thị cho bộ đề.';
      return;
    }

    const lessonId = `lv${level}_${rawCode.toLowerCase()}`;
    const merged = getMergedManifest();
    if (merged[lessonId]) {
      errEl.textContent = `Bộ đề "${lessonId}" đã tồn tại. Vui lòng chọn mã bài khác hoặc chỉnh sửa trực tiếp bộ đề đó.`;
      return;
    }

    let initialQuestions = [];
    let pastedMeta = null;
    const initialRaw = document.getElementById('newLesInitialCode').value.trim();
    if (initialRaw) {
      try {
        const parsed = parseBulkLessonPaste(initialRaw);
        initialQuestions = parsed.questions;
        pastedMeta = parsed.meta;
      } catch (err) {
        errEl.textContent = `Lỗi mã câu hỏi dán kèm: ${err.message}`;
        return;
      }
    }

    const titleTr = document.getElementById('newLesTitleTr').value.trim()
      || (pastedMeta && pastedMeta.title && pastedMeta.title.training)
      || `LV${level} ${rawCode} TRAINING`;
    const titleTe = document.getElementById('newLesTitleTe').value.trim()
      || (pastedMeta && pastedMeta.title && pastedMeta.title.testing)
      || `LV${level} ${rawCode} TESTING`;

    const newLesson = {
      id: lessonId,
      level,
      code: rawCode,
      title: {
        training: titleTr,
        testing: titleTe
      },
      fileName: {
        training: `${rawCode}_TR_LV${level}`,
        testing: `${rawCode}_Test_LV${level}`
      },
      totalTime: minutes * 60,
      questions: initialQuestions
    };

    const custom = loadCustomManifest();
    custom[lessonId] = {
      level,
      code: rawCode,
      name,
      available: true
    };
    saveCustomManifest(custom);

    appState.currentLessonId = lessonId;
    appState.currentLesson = newLesson;
    persistCurrentLessonOverride();
    populateLessonSelector();
    populateReportFilterDropdowns();
    document.getElementById('qbLessonSelect').value = lessonId;
    document.getElementById('btnPreviewLesson').href = `quiz.html?lesson=${encodeURIComponent(lessonId)}&mode=training`;
    document.getElementById('btnExportLessonLabel').textContent = `Lưu / Xuất ${lessonId}.js`;
    renderLessonEditorUI();
    closeModal('createLessonModal');
    showToast(`Đã tạo bộ đề mới ${lessonId.toUpperCase()} (${initialQuestions.length} câu hỏi).`, 'success');
  }

  async function exportCurrentLessonJS() {
    const lesson = appState.currentLesson;
    if (!lesson) return;
    const output = buildLessonJSContent(lesson);
    const filename = `${lesson.id}.js`;
    const res = await saveTextFileLocally(filename, output, 'application/javascript;charset=utf-8');
    if (res.aborted) return;
    showToast(
      res.savedDirectly
        ? `Đã ghi trực tiếp tệp "${res.name}"!`
        : `Đã xuất tệp ${filename} — chép đè vào thư mục data/ để áp dụng vĩnh viễn.`,
      'success'
    );
  }

  async function publishCurrentLessonToGithub(opts) {
    const options = opts || {};
    const lesson = appState.currentLesson;
    if (!lesson) return false;
    if (appState.isPublishingGithub) {
      if (!options.silentPrompt) showToast('Đang có tiến trình đẩy dữ liệu lên GitHub, vui lòng đợi vài giây...', 'info');
      return false;
    }
    if (!isGithubConfigured()) {
      if (!options.silentPrompt) {
        showToast('Chưa cấu hình GitHub Token. Hãy nhập thông tin kho GitHub trong Cài đặt kết nối.', 'warning');
        openSettingsModal(true);
      }
      return false;
    }

    const btn = document.getElementById('btnPublishLessonGithub');
    const lbl = document.getElementById('btnPublishLessonGithubLabel');
    const prevLabel = lbl ? lbl.textContent : 'Lưu lên GitHub';
    appState.isPublishingGithub = true;
    if (btn) btn.disabled = true;
    if (lbl) lbl.textContent = 'Đang đẩy lên GitHub...';

    try {
      const lessonPath = `data/${lesson.id}.js`;
      const lessonContent = buildLessonJSContent(lesson);
      const lessonMsg = `Admin: cập nhật ${lessonPath} (${lesson.questions.length} câu)`;
      const res = await githubUpsertFile(appState.github, lessonPath, lessonContent, lessonMsg);

      const baseManifest = window.LESSONS_MANIFEST || {};
      const needManifest = isCustomLesson(lesson.id) ||
        Object.keys(loadCustomManifest()).length > 0 ||
        (!baseManifest[lesson.id] || (!baseManifest[lesson.id].available && lesson.questions.length > 0));

      let withManifest = false;
      let finalCommitUrl = res.commitUrl;
      if (needManifest) {
        if (lbl) lbl.textContent = 'Đang cập nhật manifest...';
        const manifestContent = buildLessonsManifestJSContent();
        const mRes = await githubUpsertFile(
          appState.github,
          'data/lessons-manifest.js',
          manifestContent,
          `Admin: cập nhật data/lessons-manifest.js (${lesson.id})`
        );
        withManifest = true;
        if (mRes && mRes.commitUrl) finalCommitUrl = mRes.commitUrl;
        // Cập nhật manifest runtime trong phiên hiện tại
        const merged = getMergedManifest();
        if (window.LESSONS_MANIFEST && merged[lesson.id]) {
          window.LESSONS_MANIFEST[lesson.id] = {
            level: merged[lesson.id].level,
            code: merged[lesson.id].code,
            name: merged[lesson.id].name,
            available: true
          };
        }
      }

      appState.publishedState.lessons[lesson.id] = {
        at: new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }),
        commitUrl: finalCommitUrl,
        sha: res.sha,
        withManifest
      };
      renderLessonEditorUI();
      updateGlobalSyncBadge();
      showToast(
        `Đã đẩy ${lessonPath}${withManifest ? ' + lessons-manifest.js' : ''} lên GitHub! GitHub Pages sẽ cập nhật sau ~30–60 giây.`,
        'success'
      );
      return true;
    } catch (err) {
      showToast(err && err.message ? err.message : `Đẩy data/${lesson.id}.js lên GitHub thất bại.`, 'error');
      return false;
    } finally {
      appState.isPublishingGithub = false;
      if (btn) btn.disabled = false;
      if (lbl) lbl.textContent = prevLabel;
    }
  }

  /* =========================================================
     DÁN NGUYÊN BỘ CÂU HỎI ĐỊNH DẠNG LV1_OT1.JS / JSON
     ========================================================= */
  const VALID_Q_TYPES = new Set(['single', 'multiple', 'tf', 'group_tf', 'match', 'position']);

  function evaluateLessonSourceText(rawText) {
    const trimmed = String(rawText || '').replace(/^\uFEFF/, '').trim();
    if (!trimmed) throw new Error('Chưa có nội dung để phân tích.');

    // 1. Thử JSON chuẩn trước (nhanh và an toàn nhất)
    try {
      return JSON.parse(trimmed);
    } catch (e) {}

    // 2. Xử lý đoạn bắt đầu bằng "questions: [...]"
    let code = trimmed;
    if (/^questions\s*:\s*\[/i.test(code)) {
      code = `{ ${code.replace(/,\s*$/, '')} }`;
    }

    // 3. Thử đánh giá như biểu thức object/array JS (hỗ trợ comment //, biểu thức 50*60, dấu phẩy cuối...)
    const withoutLeadingAssign = code
      .replace(/^(?:window\s*\.\s*)?QUIZ_LESSON_DATA\s*=\s*/i, '')
      .replace(/^(?:const|let|var)\s+(?:quizData|questions|QUIZ_LESSON_DATA)\s*=\s*/i, '')
      .replace(/;\s*$/, '');

    try {
      const fnExpr = new Function(`"use strict"; return (${withoutLeadingAssign});`);
      const val = fnExpr();
      if (val && typeof val === 'object') return val;
    } catch (eExpr) {
      // 4. Thử bọc dấu [...] nếu dán nhiều object câu hỏi nối nhau bằng dấu phẩy ({...}, {...})
      if (/^\{/.test(withoutLeadingAssign)) {
        try {
          const fnList = new Function(`"use strict"; return ([${withoutLeadingAssign.replace(/,\s*$/, '')}]);`);
          const arr = fnList();
          if (Array.isArray(arr) && arr.length > 0) return arr;
        } catch (eList) {}
      }
      // 5. Fallback: chạy trong sandbox window giả để lấy window.QUIZ_LESSON_DATA hoặc quizData / questions
      try {
        const fakeWindow = {};
        const fnScript = new Function(
          'window',
          `var QUIZ_LESSON_DATA, quizData, questions;\n${code}\nreturn window.QUIZ_LESSON_DATA || QUIZ_LESSON_DATA || quizData || questions;`
        );
        const val = fnScript(fakeWindow);
        if (val && typeof val === 'object') return val;
      } catch (eScript) {
        throw new Error(`Lỗi cú pháp JavaScript/JSON: ${eScript.message || eExpr.message}`);
      }
      throw new Error(`Lỗi cú pháp JavaScript/JSON: ${eExpr.message}`);
    }

    throw new Error('Không tìm thấy mảng câu hỏi (questions) hoặc đối tượng bộ đề hợp lệ.');
  }

  function validateAndNormalizeQuestions(rawQuestions) {
    if (!Array.isArray(rawQuestions) || rawQuestions.length === 0) {
      throw new Error('Danh sách câu hỏi đang trống.');
    }

    const normalized = [];
    for (let idx = 0; idx < rawQuestions.length; idx++) {
      const raw = rawQuestions[idx];
      const label = `Câu #${idx + 1}`;
      if (!raw || typeof raw !== 'object') {
        throw new Error(`${label} không phải là đối tượng hợp lệ.`);
      }
      const type = String(raw.type || '').trim();
      if (!VALID_Q_TYPES.has(type)) {
        throw new Error(`${label} có loại không hợp lệ ("${type || 'trống'}"). Hỗ trợ: single, multiple, tf, group_tf, match, position.`);
      }
      const question = String(raw.question || '').trim();
      if (!question) {
        throw new Error(`${label} bị thiếu nội dung "question".`);
      }

      const q = JSON.parse(JSON.stringify(raw));
      q.id = Number.isFinite(Number(q.id)) && Number(q.id) > 0 ? Number(q.id) : (idx + 1);
      q.type = type;
      q.question = question;

      if (type === 'single') {
        if (!Array.isArray(q.options) || q.options.length < 2) {
          throw new Error(`${label} (single) cần mảng "options" có ít nhất 2 phương án.`);
        }
        if (typeof q.answer !== 'number' || q.answer < 0 || q.answer >= q.options.length) {
          throw new Error(`${label} (single) có chỉ số "answer" (${q.answer}) không hợp lệ (phải từ 0 đến ${q.options.length - 1}).`);
        }
      } else if (type === 'multiple') {
        if (!Array.isArray(q.options) || q.options.length < 2) {
          throw new Error(`${label} (multiple) cần mảng "options" có ít nhất 2 phương án.`);
        }
        const ansArr = Array.isArray(q.answers) ? q.answers : (Array.isArray(q.answer) ? q.answer : null);
        if (!ansArr || ansArr.length === 0) {
          throw new Error(`${label} (multiple) cần mảng "answers" (VD: [0, 2]).`);
        }
        q.answers = [...new Set(ansArr.map(Number))].filter(n => n >= 0 && n < q.options.length).sort((a, b) => a - b);
        if (q.answers.length === 0) {
          throw new Error(`${label} (multiple) không có chỉ số đáp án đúng hợp lệ.`);
        }
        delete q.answer;
      } else if (type === 'tf') {
        if (typeof q.answer !== 'boolean') {
          throw new Error(`${label} (tf) cần "answer" là true hoặc false.`);
        }
      } else if (type === 'group_tf') {
        if (!Array.isArray(q.items) || q.items.length === 0) {
          throw new Error(`${label} (group_tf) cần mảng "items" có ít nhất 1 phát biểu.`);
        }
        if (!Array.isArray(q.labels) || q.labels.length < 2) {
          q.labels = ['Đúng', 'Sai'];
        }
      } else if (type === 'match') {
        if (!Array.isArray(q.left) || !Array.isArray(q.right) || !Array.isArray(q.correctMap)) {
          throw new Error(`${label} (match) cần đầy đủ "left", "right" và "correctMap".`);
        }
      } else if (type === 'position') {
        if (!q.target || typeof q.target !== 'object') {
          throw new Error(`${label} (position) thiếu vùng chọn "target: { x, y, w, h }".`);
        }
      }

      normalized.push(q);
    }
    return normalized;
  }

  function parseBulkLessonPaste(rawText) {
    const evaluated = evaluateLessonSourceText(rawText);
    let rawQuestions = null;
    let meta = null;

    if (Array.isArray(evaluated)) {
      rawQuestions = evaluated;
    } else if (evaluated && typeof evaluated === 'object') {
      if (Array.isArray(evaluated.questions)) {
        rawQuestions = evaluated.questions;
        meta = {};
        if (evaluated.title && typeof evaluated.title === 'object') meta.title = evaluated.title;
        if (evaluated.fileName && typeof evaluated.fileName === 'object') meta.fileName = evaluated.fileName;
        if (typeof evaluated.totalTime === 'number' && evaluated.totalTime > 0) meta.totalTime = evaluated.totalTime;
        if (Object.keys(meta).length === 0) meta = null;
      } else if (evaluated.type && evaluated.question) {
        rawQuestions = [evaluated];
      }
    }

    if (!rawQuestions) {
      throw new Error('Không tìm thấy thuộc tính "questions: [...]" hoặc mảng câu hỏi hợp lệ.');
    }

    const questions = validateAndNormalizeQuestions(rawQuestions);
    return { questions, meta };
  }

  let bulkQuestionsPreviewTimer = null;

  function updateBulkQuestionsPreview() {
    const raw = document.getElementById('bulkQuestionsText').value;
    const box = document.getElementById('bulkQuestionsPreview');
    const errEl = document.getElementById('bulkQuestionsError');
    const metaWrap = document.getElementById('bulkQApplyMetaWrap');
    errEl.textContent = '';

    if (!raw.trim()) {
      box.classList.add('hidden');
      box.classList.remove('valid', 'invalid');
      box.innerHTML = '';
      if (metaWrap) metaWrap.classList.add('hidden');
      return null;
    }

    try {
      const parsed = parseBulkLessonPaste(raw);
      const counts = {};
      parsed.questions.forEach(q => { counts[q.type] = (counts[q.type] || 0) + 1; });
      const breakdown = Object.keys(counts)
        .map(k => `${counts[k]} ${QUESTION_TYPE_LABELS[k] || k}`)
        .join(' • ');

      let metaLine = '';
      if (parsed.meta) {
        const parts = [];
        if (parsed.meta.title && parsed.meta.title.training) parts.push(`Training: ${parsed.meta.title.training}`);
        if (parsed.meta.title && parsed.meta.title.testing) parts.push(`Testing: ${parsed.meta.title.testing}`);
        if (parsed.meta.totalTime) parts.push(`${Math.round(parsed.meta.totalTime / 60)} phút`);
        if (parts.length > 0) metaLine = `<div class="parse-preview-sub">Thông tin bộ đề tìm thấy: ${escapeHTML(parts.join(' • '))}</div>`;
        if (metaWrap) metaWrap.classList.remove('hidden');
      } else {
        if (metaWrap) metaWrap.classList.add('hidden');
      }

      box.className = 'parse-preview-box valid';
      box.innerHTML = `<div>Hợp lệ: nhận diện được ${parsed.questions.length} câu hỏi</div><div class="parse-preview-sub">${escapeHTML(breakdown)}</div>${metaLine}`;
      return parsed;
    } catch (err) {
      if (metaWrap) metaWrap.classList.add('hidden');
      box.className = 'parse-preview-box invalid';
      box.innerHTML = `<div>Chưa hợp lệ: ${escapeHTML(err.message)}</div>`;
      return null;
    }
  }

  /* =========================================================
     GẮN SỰ KIỆN & KHỞI CHẠY DASHBOARD
     ========================================================= */
  let dashboardBooted = false;

  function bootDashboard() {
    if (dashboardBooted) {
      loadStudents();
      return;
    }
    dashboardBooted = true;
    hydrateStaticIcons();
    populateLessonSelector();

    // Navigation tabs
    document.querySelectorAll('.sidebar-nav .nav-item[data-tab]').forEach(btn => {
      btn.addEventListener('click', () => switchTab(btn.getAttribute('data-tab')));
    });

    document.getElementById('btnToggleSidebar').addEventListener('click', () => {
      document.getElementById('adminSidebar').classList.toggle('open');
      document.getElementById('sidebarBackdrop').classList.toggle('hidden');
    });
    document.getElementById('sidebarBackdrop').addEventListener('click', closeMobileSidebar);

    // Logout
    document.getElementById('btnAdminLogout').addEventListener('click', logoutAdmin);

    // Change Password modal
    document.getElementById('btnOpenChangePassword').addEventListener('click', openChangePasswordModal);
    document.getElementById('btnSettingsOpenPwd').addEventListener('click', () => {
      closeModal('settingsModal');
      openChangePasswordModal();
    });
    document.getElementById('changePasswordForm').addEventListener('submit', handleChangePasswordSubmit);
    document.getElementById('pwdNewInput').addEventListener('input', e => {
      const st = evaluatePasswordStrength(e.target.value.trim());
      const hint = document.getElementById('pwdStrengthHint');
      hint.className = `pwd-strength-hint ${st.cls}`;
      hint.textContent = st.text;
    });
    document.querySelectorAll('.btn-toggle-eye').forEach(btn => {
      btn.addEventListener('click', () => {
        const targetId = btn.getAttribute('data-target-input');
        const inp = targetId ? document.getElementById(targetId) : null;
        if (inp) inp.type = inp.type === 'password' ? 'text' : 'password';
      });
    });
    document.getElementById('btnResetDefaultPassword').addEventListener('click', () => {
      const currentPwd = document.getElementById('pwdCurrentInput').value;
      const errEl = document.getElementById('changePwdError');
      if (!verifyAdminPassword(currentPwd)) {
        errEl.textContent = 'Hãy nhập đúng mật khẩu hiện tại trước khi khôi phục mật khẩu mặc định.';
        document.getElementById('pwdCurrentInput').focus();
        return;
      }
      errEl.textContent = '';
      openConfirm(
        'Khôi phục mật khẩu mặc định',
        'Đưa mật khẩu trang quản trị về mặc định?',
        () => {
          saveSettings({ pinHash: getDefaultPinHash(), isCustomPin: false });
          closeModal('changePasswordModal');
          showToast('Đã khôi phục mật khẩu quản trị về mặc định.', 'success');
        }
      );
    });

    // Modal close buttons & backdrop click
    document.querySelectorAll('[data-close-modal]').forEach(btn => {
      btn.addEventListener('click', () => closeModal(btn.getAttribute('data-close-modal')));
    });
    document.querySelectorAll('.modal-overlay').forEach(ov => {
      ov.addEventListener('click', e => {
        if (e.target === ov) ov.classList.add('hidden');
      });
    });

    // Confirm modal
    document.getElementById('btnConfirmCancel').addEventListener('click', () => closeModal('confirmModal'));
    document.getElementById('btnConfirmOk').addEventListener('click', () => {
      closeModal('confirmModal');
      if (typeof appState.confirmCallback === 'function') {
        const fn = appState.confirmCallback;
        appState.confirmCallback = null;
        fn();
      }
    });

    // Settings modal & GitHub config
    updateGithubStatusUI();
    document.getElementById('btnOpenSettings').addEventListener('click', () => openSettingsModal(false));
    const ghPill = document.getElementById('githubStatusPill');
    if (ghPill) ghPill.addEventListener('click', () => openSettingsModal(true));

    document.getElementById('btnTestGithubConn').addEventListener('click', async () => {
      const btn = document.getElementById('btnTestGithubConn');
      const statusBox = document.getElementById('ghTestStatus');
      const cfg = {
        owner: document.getElementById('setGhOwner').value.trim(),
        repo: document.getElementById('setGhRepo').value.trim(),
        branch: document.getElementById('setGhBranch').value.trim() || 'main',
        token: document.getElementById('setGhToken').value.trim()
      };
      btn.disabled = true;
      statusBox.className = 'gh-test-status loading';
      statusBox.textContent = 'Đang kiểm tra kết nối tới GitHub...';
      try {
        const info = await testGithubConnection(cfg);
        statusBox.className = 'gh-test-status ok';
        statusBox.textContent = `Kết nối thành công tới ${info.fullName} (nhánh ${info.branch})! Hãy bấm "Lưu cài đặt" để hoàn tất.`;
      } catch (err) {
        statusBox.className = 'gh-test-status error';
        statusBox.textContent = (err && err.message) ? err.message : 'Kiểm tra kết nối thất bại.';
      } finally {
        btn.disabled = false;
      }
    });

    document.getElementById('btnClearGithubToken').addEventListener('click', () => {
      document.getElementById('setGhToken').value = '';
      document.getElementById('setGhAutoPublish').checked = false;
      saveGithubConfig({ token: '', autoPublish: false });
      const statusBox = document.getElementById('ghTestStatus');
      if (statusBox) {
        statusBox.className = 'gh-test-status hidden';
        statusBox.textContent = '';
      }
      showToast('Đã xóa GitHub Token khỏi trình duyệt này.', 'info');
    });

    document.getElementById('settingsForm').addEventListener('submit', e => {
      e.preventDefault();
      const sheetId = document.getElementById('setSheetId').value.trim() || DEFAULT_SHEET_ID;
      const sheetName = document.getElementById('setSheetName').value.trim();
      saveSettings({ sheetId, sheetName });

      const defaults = detectDefaultGithubConfig();
      const ghOwner = document.getElementById('setGhOwner').value.trim() || defaults.owner;
      const ghRepo = document.getElementById('setGhRepo').value.trim() || defaults.repo;
      const ghBranch = document.getElementById('setGhBranch').value.trim() || 'main';
      const ghToken = document.getElementById('setGhToken').value.trim();
      const ghAutoPublish = document.getElementById('setGhAutoPublish').checked;
      saveGithubConfig({ owner: ghOwner, repo: ghRepo, branch: ghBranch, token: ghToken, autoPublish: ghAutoPublish });

      populateSheetSelectDropdown();
      closeModal('settingsModal');
      showToast(
        ghToken
          ? `Đã lưu cài đặt (kết nối GitHub: ${ghOwner}/${ghRepo}).`
          : 'Đã lưu cài đặt kết nối. Bấm "Đồng bộ Google Sheets" để tải dữ liệu mới.',
        'success'
      );
    });

    // ===== EVENTS: REPORTS =====
    document.getElementById('btnSyncGoogleSheet').addEventListener('click', () => syncFromGoogleSheets({ silent: false }));
    const btnAddMissing = document.getElementById('btnAddMissingSheetStudents');
    if (btnAddMissing) {
      btnAddMissing.addEventListener('click', () => {
        const recs = (appState.importedScores && appState.importedScores.records) || [];
        mergeStudentsFromRecords(recs, { includeSampleSchool: false });
      });
    }
    document.getElementById('reportCsvFileInput').addEventListener('change', e => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        const records = deduplicateScoreRecords(parseScoresCSV(String(reader.result || '')));
        saveImportedScores({
          sourceLabel: file.name,
          syncedAt: new Date().toLocaleString('vi-VN'),
          syncedAtMs: Date.now(),
          records
        });
        populateReportFilterDropdowns();
        showToast(`Đã nhập ${records.length} lượt điểm từ ${file.name}.`, 'success');
        renderReport();
      };
      reader.readAsText(file, 'utf-8');
      e.target.value = '';
    });
    document.getElementById('btnClearImportedScores').addEventListener('click', () => {
      saveImportedScores({ sourceLabel: '', syncedAt: null, syncedAtMs: 0, records: [] });
      populateReportFilterDropdowns();
      showToast('Đã xóa dữ liệu điểm nhập tạm thời.', 'success');
      renderReport();
    });

    document.getElementById('repSchool').addEventListener('change', e => {
      e.target.dataset.userSelectedAll = e.target.value === '' ? '1' : '0';
      populateReportClassSelect();
      renderReport();
    });
    ['repClass', 'repLesson', 'repMatrixScope', 'repMode', 'repScorePolicy', 'repCustomDate'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.addEventListener('change', renderReport);
    });
    document.querySelectorAll('[data-rep-view]').forEach(btn => {
      btn.addEventListener('click', () => {
        setReportViewMode(btn.getAttribute('data-rep-view'));
      });
    });
    document.getElementById('repDateRange').addEventListener('change', e => {
      const isCustom = e.target.value === 'custom';
      document.getElementById('repCustomDateWrap').classList.toggle('hidden', !isCustom);
      if (isCustom && !document.getElementById('repCustomDate').value) {
        document.getElementById('repCustomDate').value = getTodayKey();
      }
      renderReport();
    });

    document.querySelectorAll('[data-rep-status]').forEach(btn => {
      btn.addEventListener('click', () => {
        appState.reportStatusFilter = btn.getAttribute('data-rep-status');
        document.querySelectorAll('[data-rep-status]').forEach(b => b.classList.toggle('active', b === btn));
        renderReport();
      });
    });

    document.getElementById('btnCopyIncomplete').addEventListener('click', copyIncompleteList);
    document.getElementById('btnExportReportCsv').addEventListener('click', exportReportCSV);
    document.getElementById('btnPrintReport').addEventListener('click', () => window.print());

    // ===== EVENTS: STUDENTS =====
    document.getElementById('btnAddStudent').addEventListener('click', () => openStudentModal(-1));
    document.getElementById('studentForm').addEventListener('submit', handleStudentFormSubmit);
    const btnSyncStuSheet = document.getElementById('btnSyncStudentsFromSheet');
    if (btnSyncStuSheet) btnSyncStuSheet.addEventListener('click', syncStudentsFromGoogleSheets);
    document.getElementById('btnSaveStudentsCsv').addEventListener('click', () => { exportStudentsCSV(); });
    const btnCopyCsv = document.getElementById('btnDownloadStudentsCopy');
    if (btnCopyCsv) btnCopyCsv.addEventListener('click', downloadStudentsCSVCopy);
    document.getElementById('btnRevertStudents').addEventListener('click', () => {
      openConfirm(
        'Khôi phục danh sách gốc',
        'Xóa các chỉnh sửa học sinh cục bộ và tải lại từ tệp data/students.csv gốc?',
        () => {
          try { localStorage.removeItem(STORAGE_KEYS.STUDENTS); } catch (e) {}
          appState.selectedStudentIds.clear();
          fetchOriginalStudentsCSV().then(() => showToast('Đã khôi phục danh sách từ data/students.csv.', 'success'));
        }
      );
    });

    document.getElementById('stuSearchInput').addEventListener('input', renderStudentsTable);
    document.getElementById('stuFilterSchool').addEventListener('change', () => {
      populateStudentFilterDropdowns();
      renderStudentsTable();
    });
    document.getElementById('stuFilterClass').addEventListener('change', renderStudentsTable);

    document.getElementById('stuSelectAll').addEventListener('change', e => {
      const checked = e.target.checked;
      getFilteredStudentsWithIndex().forEach(it => {
        const sid = makeStudentId(it.student, it.index);
        if (checked) appState.selectedStudentIds.add(sid);
        else appState.selectedStudentIds.delete(sid);
      });
      renderStudentsTable();
    });

    document.getElementById('btnBulkDeleteStudents').addEventListener('click', () => {
      const count = appState.selectedStudentIds.size;
      if (count === 0) return;
      openConfirm(
        'Xóa nhiều học sinh',
        `Bạn có chắc muốn xóa ${count} học sinh đã chọn khỏi danh sách không?`,
        () => {
          const toDelete = new Set(appState.selectedStudentIds);
          appState.students = appState.students.filter((s, idx) => !toDelete.has(makeStudentId(s, idx)));
          appState.selectedStudentIds.clear();
          persistStudentsOverride();
          showToast(`Đã xóa ${count} học sinh.`, 'success');
        }
      );
    });

    // Bulk import students
    document.getElementById('btnBulkImportStudents').addEventListener('click', () => {
      document.getElementById('bulkStudentsText').value = '';
      const defSch = document.getElementById('bulkDefaultSchool');
      if (defSch) defSch.value = document.getElementById('stuFilterSchool').value || '';
      document.getElementById('bulkReplaceMode').checked = false;
      document.getElementById('bulkImportError').textContent = '';
      openModal('bulkImportModal');
    });
    document.getElementById('bulkCsvFileInput').addEventListener('change', e => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        document.getElementById('bulkStudentsText').value = String(reader.result || '');
      };
      reader.readAsText(file, 'utf-8');
      e.target.value = '';
    });
    document.getElementById('btnConfirmBulkImport').addEventListener('click', () => {
      const raw = document.getElementById('bulkStudentsText').value.trim();
      const defSchEl = document.getElementById('bulkDefaultSchool');
      const fallbackSchool = defSchEl ? defSchEl.value.trim() : '';
      const replace = document.getElementById('bulkReplaceMode').checked;
      const errEl = document.getElementById('bulkImportError');
      const parsed = parseStudentsCSVText(raw, fallbackSchool);
      if (parsed.length === 0) {
        errEl.textContent = 'Không nhận diện được học sinh hợp lệ (hỗ trợ: Tên, Lớp, Trường hoặc dán từ Excel).';
        return;
      }

      if (replace) {
        appState.students = parsed;
      } else {
        const existingKeys = new Set(appState.students.map(makeStudentKey));
        let added = 0;
        parsed.forEach(s => {
          const k = makeStudentKey(s);
          if (!existingKeys.has(k)) {
            existingKeys.add(k);
            appState.students.push(s);
            added++;
          }
        });
        showToast(`Đã thêm mới ${added} học sinh (bỏ qua ${parsed.length - added} trùng lặp).`, 'success');
      }
      if (replace) showToast(`Đã thay thế bằng ${parsed.length} học sinh.`, 'success');
      persistStudentsOverride();
      closeModal('bulkImportModal');
    });

    // ===== EVENTS: QUESTION BANK =====
    document.getElementById('qbLessonSelect').addEventListener('change', e => {
      loadLessonIntoEditor(e.target.value);
    });
    document.getElementById('qbSearchInput').addEventListener('input', renderQuestionList);
    document.getElementById('qbFilterType').addEventListener('change', renderQuestionList);

    document.getElementById('btnSaveLessonMeta').addEventListener('click', () => {
      const lesson = appState.currentLesson;
      if (!lesson) return;
      const tr = document.getElementById('qbTitleTraining').value.trim();
      const te = document.getElementById('qbTitleTesting').value.trim();
      const mins = Math.max(1, parseInt(document.getElementById('qbTotalMinutes').value, 10) || 50);
      lesson.title = {
        training: tr || `${lesson.id.toUpperCase()} TRAINING`,
        testing: te || `${lesson.id.toUpperCase()} TESTING`
      };
      lesson.totalTime = mins * 60;
      persistCurrentLessonOverride();
      showToast('Đã lưu thông tin chung của bộ đề.', 'success');
    });

    document.getElementById('btnCreateLesson').addEventListener('click', openCreateLessonModal);
    document.getElementById('createLessonForm').addEventListener('submit', handleCreateLessonSubmit);
    ['newLesLevel', 'newLesCode', 'newLesInitialCode'].forEach(id => {
      document.getElementById(id).addEventListener('input', updateCreateLessonPreview);
      document.getElementById(id).addEventListener('change', updateCreateLessonPreview);
    });
    document.getElementById('newLesTitleTr').addEventListener('input', e => { e.target.dataset.touched = '1'; });
    document.getElementById('newLesTitleTe').addEventListener('input', e => { e.target.dataset.touched = '1'; });
    document.getElementById('btnExportManifestJs').addEventListener('click', exportLessonsManifestJS);
    document.getElementById('btnDeleteCustomLesson').addEventListener('click', () => {
      const lid = appState.currentLessonId;
      if (!isCustomLesson(lid)) return;
      openConfirm(
        'Xóa bộ đề mới tạo',
        `Bạn có chắc muốn xóa bộ đề "${lid.toUpperCase()}" cùng toàn bộ câu hỏi trong bộ đề này không?`,
        () => {
          const custom = loadCustomManifest();
          delete custom[lid];
          saveCustomManifest(custom);
          try { localStorage.removeItem(STORAGE_KEYS.LESSON_PREFIX + lid); } catch (e) {}
          appState.currentLessonId = 'lv1_ot1';
          populateLessonSelector();
          populateReportFilterDropdowns();
          loadLessonIntoEditor(appState.currentLessonId);
          updateGlobalSyncBadge();
          showToast(`Đã xóa bộ đề ${lid.toUpperCase()}.`, 'success');
        }
      );
    });
    document.getElementById('btnAddQuestion').addEventListener('click', () => openQuestionModal(-1));
    document.getElementById('btnBulkPasteQuestions').addEventListener('click', () => {
      document.getElementById('bulkQuestionsText').value = '';
      document.getElementById('bulkQReplaceMode').checked = true;
      document.getElementById('bulkQApplyMeta').checked = false;
      document.getElementById('bulkQuestionsError').textContent = '';
      updateBulkQuestionsPreview();
      openModal('bulkQuestionsModal');
      setTimeout(() => document.getElementById('bulkQuestionsText').focus(), 40);
    });
    document.getElementById('bulkQuestionsText').addEventListener('input', () => {
      clearTimeout(bulkQuestionsPreviewTimer);
      bulkQuestionsPreviewTimer = setTimeout(updateBulkQuestionsPreview, 180);
    });
    document.getElementById('bulkLessonJsFileInput').addEventListener('change', e => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        document.getElementById('bulkQuestionsText').value = String(reader.result || '');
        updateBulkQuestionsPreview();
      };
      reader.readAsText(file, 'utf-8');
      e.target.value = '';
    });
    document.getElementById('btnLoadCurrentLessonCode').addEventListener('click', () => {
      if (!appState.currentLesson) return;
      document.getElementById('bulkQuestionsText').value =
        `window.QUIZ_LESSON_DATA = ${JSON.stringify(appState.currentLesson, null, 2)};\n`;
      updateBulkQuestionsPreview();
    });
    document.getElementById('btnClearBulkQuestions').addEventListener('click', () => {
      document.getElementById('bulkQuestionsText').value = '';
      updateBulkQuestionsPreview();
      document.getElementById('bulkQuestionsText').focus();
    });
    document.getElementById('btnConfirmBulkQuestions').addEventListener('click', () => {
      const lesson = appState.currentLesson;
      const errEl = document.getElementById('bulkQuestionsError');
      if (!lesson) return;
      const raw = document.getElementById('bulkQuestionsText').value;
      if (!raw.trim()) {
        errEl.textContent = 'Vui lòng dán mã bộ câu hỏi trước khi nhập.';
        return;
      }
      let parsed;
      try {
        parsed = parseBulkLessonPaste(raw);
      } catch (err) {
        updateBulkQuestionsPreview();
        errEl.textContent = err.message;
        return;
      }

      const replaceAll = document.getElementById('bulkQReplaceMode').checked;
      const applyMeta = document.getElementById('bulkQApplyMeta').checked;

      if (replaceAll) {
        lesson.questions = parsed.questions;
      } else {
        let maxId = lesson.questions.reduce((m, item) => Math.max(m, Number(item.id) || 0), 0);
        const appended = parsed.questions.map(q => {
          const copy = JSON.parse(JSON.stringify(q));
          maxId++;
          copy.id = maxId;
          return copy;
        });
        lesson.questions = lesson.questions.concat(appended);
      }

      if (applyMeta && parsed.meta) {
        if (parsed.meta.title) {
          lesson.title = Object.assign({}, lesson.title || {}, parsed.meta.title);
        }
        if (parsed.meta.fileName) {
          lesson.fileName = Object.assign({}, lesson.fileName || {}, parsed.meta.fileName);
        }
        if (parsed.meta.totalTime) {
          lesson.totalTime = parsed.meta.totalTime;
        }
      }

      persistCurrentLessonOverride();
      closeModal('bulkQuestionsModal');
      showToast(
        replaceAll
          ? `Đã thay thế bộ đề ${lesson.id.toUpperCase()} bằng ${parsed.questions.length} câu hỏi.`
          : `Đã nối thêm ${parsed.questions.length} câu hỏi vào bộ đề ${lesson.id.toUpperCase()}.`,
        'success'
      );
    });
    document.getElementById('btnPublishLessonGithub').addEventListener('click', () => publishCurrentLessonToGithub({ silentPrompt: false }));
    document.getElementById('btnPublishStudentsGithub').addEventListener('click', () => publishStudentsToGithub({ silentPrompt: false }));
    document.getElementById('btnExportLessonJs').addEventListener('click', exportCurrentLessonJS);
    document.getElementById('btnRevertLesson').addEventListener('click', () => {
      const lid = appState.currentLessonId;
      openConfirm(
        'Khôi phục bộ đề gốc',
        `Xóa toàn bộ chỉnh sửa cục bộ của bộ đề ${lid.toUpperCase()} và tải lại từ tệp data/${lid}.js gốc?`,
        () => {
          try { localStorage.removeItem(STORAGE_KEYS.LESSON_PREFIX + lid); } catch (e) {}
          loadLessonIntoEditor(lid);
          updateGlobalSyncBadge();
          showToast(`Đã khôi phục bộ đề ${lid.toUpperCase()} từ tệp gốc.`, 'success');
        }
      );
    });

    document.getElementById('qFormType').addEventListener('change', e => {
      if (!appState.questionEditorDraft) return;
      appState.questionEditorDraft.type = e.target.value;
      updateMockupPreview();
      renderAnswerEditor();
    });
    document.getElementById('qFormMockup').addEventListener('input', updateMockupPreview);
    document.getElementById('btnWrapHighlight').addEventListener('click', () => {
      const ta = document.getElementById('qFormText');
      const start = ta.selectionStart;
      const end = ta.selectionEnd;
      const val = ta.value;
      const selected = val.slice(start, end) || 'từ khóa';
      const wrapped = `<span class='highlight'>${selected}</span>`;
      ta.value = val.slice(0, start) + wrapped + val.slice(end);
      ta.focus();
      ta.setSelectionRange(start + 24, start + 24 + selected.length);
    });
    document.getElementById('questionForm').addEventListener('submit', handleQuestionFormSubmit);

    // Tải dữ liệu ban đầu & tự động đồng bộ Google Sheets nếu chưa có hoặc đã cũ (> 5 phút)
    loadStudents().then(() => {
      const lastMs = (appState.importedScores && appState.importedScores.syncedAtMs) || 0;
      const hasRecords = appState.importedScores && Array.isArray(appState.importedScores.records) && appState.importedScores.records.length > 0;
      const hasCvl = hasRecords && appState.importedScores.records.some(r => normalizeText(r.studentSchool).includes('chau van liem'));
      if (!hasRecords || !hasCvl || (Date.now() - lastMs) > AUTO_SYNC_INTERVAL_MS) {
        syncFromGoogleSheets({ silent: true, targetTab: '__ALL__' });
      }
    });
    loadLessonIntoEditor(appState.currentLessonId);
  }

  initAuth();
})();
