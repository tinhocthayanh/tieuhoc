(function () {
  'use strict';

  const modeDisplayNames = {
    training: 'Luyện tập (Training)',
    testing: 'Thi thử (Testing)'
  };

  let currentLink = '';

  const form = document.getElementById('lessonForm');
  const alertEl = document.getElementById('customAlert');
  const alertMessageEl = document.getElementById('alertMessage');
  const alertIconEl = alertEl ? alertEl.querySelector('.modal-icon') : null;
  const goBtn = document.getElementById('btnGoToLesson');
  const level = document.body.getAttribute('data-level') || '1';

  // Tự động hiển thị các bộ đề mới từ data/lessons-manifest.js (đã đẩy lên server) & bản cục bộ trong trang Quản trị
  (function appendAdminCustomLessons() {
    try {
      const mergedEntries = {};
      if (window.LESSONS_MANIFEST && typeof window.LESSONS_MANIFEST === 'object') {
        Object.keys(window.LESSONS_MANIFEST).forEach(id => {
          const entry = window.LESSONS_MANIFEST[id];
          if (entry && entry.available) mergedEntries[id] = entry;
        });
      }
      const raw = localStorage.getItem('ic3_admin_custom_manifest_v1');
      if (raw) {
        const customManifest = JSON.parse(raw);
        if (customManifest && typeof customManifest === 'object') {
          Object.keys(customManifest).forEach(id => {
            if (customManifest[id]) mergedEntries[id] = customManifest[id];
          });
        }
      }
      const keys = Object.keys(mergedEntries);
      if (keys.length === 0) return;
      const firstLessonInput = form && form.querySelector('input[name="lesson"]');
      const lessonGrid = firstLessonInput && firstLessonInput.closest('.options-grid');
      if (!lessonGrid) return;

      const existingCodes = new Set(
        Array.from(lessonGrid.querySelectorAll('input[name="lesson"]'))
          .map(inp => String(inp.value || '').trim().toUpperCase())
      );

      keys.forEach(id => {
        const entry = mergedEntries[id];
        if (!entry || String(entry.level) !== String(level) || !entry.code) return;
        const codeUpper = String(entry.code).trim().toUpperCase();
        if (!codeUpper || existingCodes.has(codeUpper)) return;
        existingCodes.add(codeUpper);

        const card = document.createElement('div');
        card.className = 'option-card lesson-card';
        const inputId = 'custom_' + codeUpper.toLowerCase().replace(/[^a-z0-9_]/g, '');

        const input = document.createElement('input');
        input.type = 'radio';
        input.id = inputId;
        input.name = 'lesson';
        input.value = codeUpper;

        const label = document.createElement('label');
        label.className = 'option-label lesson-label';
        label.setAttribute('for', inputId);
        label.title = entry.name || codeUpper;

        const iconSpan = document.createElement('span');
        iconSpan.className = 'option-icon';
        iconSpan.setAttribute('aria-hidden', 'true');

        const textSpan = document.createElement('span');
        textSpan.className = 'lesson-code';
        textSpan.textContent = codeUpper;

        label.appendChild(iconSpan);
        label.appendChild(textSpan);
        card.appendChild(input);
        card.appendChild(label);
        lessonGrid.appendChild(card);
      });
    } catch (e) {}
  })();

  // Gắn đồ họa linh vật động vật dễ thương cho tất cả thẻ bộ đề (mặc định + tự tạo)
  (function hydrateLessonAnimalIcons() {
    if (!form || !window.IC3_ANIMALS) return;
    const cards = form.querySelectorAll('.lesson-card');
    cards.forEach(function (card, idx) {
      const input = card.querySelector('input[name="lesson"]');
      const label = card.querySelector('.lesson-label');
      const iconEl = card.querySelector('.option-icon');
      if (!input || !label || !iconEl) return;

      const code = String(input.value || '').trim();
      const lessonId = `lv${level}_${code.toLowerCase()}`;
      const animalKey = window.IC3_ANIMALS.getKeyForLesson(lessonId, idx);
      const animal = window.IC3_ANIMALS.get(animalKey);

      iconEl.innerHTML = animal.svg;
      label.setAttribute('data-animal', animalKey);

      const baseTitle = label.getAttribute('title');
      label.title = baseTitle ? `${baseTitle} (${animal.name})` : `${code} — ${animal.name}`;

      // Đảm bảo mã bài học có class .lesson-code
      const codeSpan = label.querySelector('.lesson-code') || label.querySelector('span:not(.option-icon):not(.lesson-animal-name)');
      if (codeSpan) codeSpan.classList.add('lesson-code');

      // Gắn nhãn tên linh vật gọn gàng bên dưới mã bộ đề
      let nameSpan = label.querySelector('.lesson-animal-name');
      if (!nameSpan) {
        nameSpan = document.createElement('span');
        nameSpan.className = 'lesson-animal-name';
        label.appendChild(nameSpan);
      }
      nameSpan.textContent = animal.name;
    });
  })();

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    const selectedMode = document.querySelector('input[name="mode"]:checked');
    const selectedLesson = document.querySelector('input[name="lesson"]:checked');

    if (selectedMode && selectedLesson) {
      const lessonCode = selectedLesson.value.toLowerCase();
      const lessonId = `lv${level}_${lessonCode}`;
      currentLink = `../quiz.html?lesson=${encodeURIComponent(lessonId)}&mode=${encodeURIComponent(selectedMode.value)}`;

      let animalSuffix = '';
      if (window.IC3_ANIMALS) {
        const card = selectedLesson.closest('.lesson-card');
        const label = card ? card.querySelector('.lesson-label') : null;
        const animalKey = (label && label.getAttribute('data-animal')) || window.IC3_ANIMALS.getKeyForLesson(lessonId, 0);
        const animal = window.IC3_ANIMALS.get(animalKey);
        if (alertIconEl && animal) {
          alertIconEl.innerHTML = animal.svg;
          alertIconEl.classList.add('animal-modal-icon');
        }
        if (animal && animal.name) {
          animalSuffix = ` (${animal.name})`;
        }
      }

      const modeName = modeDisplayNames[selectedMode.value] || selectedMode.value;
      alertMessageEl.innerHTML =
        `Em đã chọn bài <b>${selectedLesson.value}</b>${animalSuffix}<br>Chế độ: <b>${modeName}</b>.<br>Chúc em làm bài thật tốt nhé!`;
      alertEl.style.display = 'flex';
    }
  });

  if (goBtn) {
    goBtn.addEventListener('click', function () {
      if (currentLink) {
        window.location.href = currentLink;
      } else {
        alertEl.style.display = 'none';
      }
    });
  }

  function resetLessonForm() {
    const tr = document.getElementById('mode_training');
    const te = document.getElementById('mode_testing');
    if (tr) tr.checked = true;
    if (te) te.checked = false;

    document.querySelectorAll('input[name="lesson"]').forEach(function (input) {
      input.checked = false;
    });
    currentLink = '';
  }

  alertEl.addEventListener('click', function (e) {
    if (e.target === alertEl) {
      alertEl.style.display = 'none';
      resetLessonForm();
    }
  });
})();
