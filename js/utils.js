(function () {
  var THEME_STORAGE_KEY = 'kb-doctor-theme';
  var toastTimer = null;

  var ICONS = {
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4"/>',
    projector: '<path d="M5 7 3 5"/><path d="M9 6V3"/><path d="m13 7 2-2"/><circle cx="9" cy="13" r="3"/><path d="M11.83 12H20a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h2.17"/><path d="M16 16h2"/>',
    volume: '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>',
    wifi: '<path d="M5 12.55a11 11 0 0 1 14.08 0"/><path d="M1.42 9a16 16 0 0 1 21.16 0"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><line x1="12" y1="20" x2="12.01" y2="20"/>',
    code: '<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>',
    'clipboard-check': '<rect x="8" y="2" width="8" height="4" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/>',
    search: '<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>',
    moon: '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>',
    copy: '<rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
    check: '<polyline points="20 6 9 17 4 12"/>',
    'check-circle': '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>',
    'chevron-right': '<polyline points="9 18 15 12 9 6"/>',
    'chevron-down': '<polyline points="6 9 12 15 18 9"/>',
    'arrow-left': '<line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/>',
    'arrow-right': '<line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>',
    'external-link': '<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>',
    'alert-triangle': '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>',
    info: '<circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/>',
    terminal: '<polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/>',
    'rotate-ccw': '<polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/>',
    'file-text': '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>',
    'life-buoy': '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="4"/><line x1="4.93" y1="4.93" x2="9.17" y2="9.17"/><line x1="14.83" y1="14.83" x2="19.07" y2="19.07"/><line x1="14.83" y1="9.17" x2="19.07" y2="4.93"/><line x1="4.93" y1="19.07" x2="9.17" y2="14.83"/>',
    x: '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
    menu: '<line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/>',
    lock: '<rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>'
  };

  function icon(name, className) {
    var inner = ICONS[name] || ICONS.info;
    var cls = className ? 'icon ' + className : 'icon';
    return '<svg class="' + cls + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + inner + '</svg>';
  }

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatInlineText(str) {
    var escaped = escapeHtml(str);
    return escaped.replace(/`([^`]+)`/g, '<code class="inline-code">$1</code>');
  }

  function renderKeyCombos(combos) {
    if (!combos || !combos.length) {
      return '';
    }
    return '<div class="step-keys">' + combos.map(function (combo) {
      return '<span class="kbd-group">' + combo.map(function (key) {
        return '<kbd>' + escapeHtml(key) + '</kbd>';
      }).join('<span class="kbd-plus">+</span>') + '</span>';
    }).join('<span class="kbd-sep">или</span>') + '</div>';
  }

  function getScriptById(id) {
    var list = (window.DOCTOR_DATA && window.DOCTOR_DATA.scripts) || [];
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === id) {
        return list[i];
      }
    }
    return null;
  }

  function getCategoryById(id) {
    var list = (window.DOCTOR_DATA && window.DOCTOR_DATA.categories) || [];
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === id) {
        return list[i];
      }
    }
    return null;
  }

  function getBranchById(category, branchId) {
    if (!category || !category.branches) {
      return null;
    }
    for (var i = 0; i < category.branches.length; i++) {
      if (category.branches[i].id === branchId) {
        return category.branches[i];
      }
    }
    return null;
  }

  function getQueryParams() {
    var params = new URLSearchParams(window.location.search || '');
    return {
      category: params.get('category') || '',
      branch: params.get('branch') || '',
      steps: params.get('steps') || ''
    };
  }

  function toCrlf(text) {
    return String(text || '').replace(/\r?\n/g, '\r\n');
  }

  function buildBatBlob(codeText) {
    var normalized = toCrlf(codeText);
    if (!normalized.endsWith('\r\n')) {
      normalized += '\r\n';
    }
    var encoder = new TextEncoder();
    var bytes = encoder.encode(normalized);
    return new Blob([bytes], { type: 'application/octet-stream' });
  }

  function downloadBatScript(scriptOrId) {
    var script = typeof scriptOrId === 'string' ? getScriptById(scriptOrId) : scriptOrId;
    if (!script) {
      showToast('Скрипт не найден', 'danger');
      return false;
    }

    try {
      var blob = buildBatBlob(script.code);
      var url = URL.createObjectURL(blob);
      var link = document.createElement('a');
      link.href = url;
      link.download = script.filename;
      link.style.display = 'none';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setTimeout(function () {
        URL.revokeObjectURL(url);
      }, 1000);

      if (window.DoctorAnalytics) {
        window.DoctorAnalytics.trackGoal('bat_downloaded', { script: script.id });
      }
      showToast('Скачан файл ' + script.filename, 'success');
      return true;
    } catch (err) {
      showToast('Не удалось скачать файл. Скопируйте код вручную.', 'danger');
      return false;
    }
  }

  function fallbackCopy(text) {
    var textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.top = '-9999px';
    textarea.style.left = '-9999px';
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    var ok = false;
    try {
      ok = document.execCommand('copy');
    } catch (err) {
      ok = false;
    }
    document.body.removeChild(textarea);
    return ok;
  }

  function copyToClipboard(text) {
    var value = String(text == null ? '' : text);
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(value).then(function () {
        return true;
      }).catch(function () {
        return fallbackCopy(value);
      });
    }
    return Promise.resolve(fallbackCopy(value));
  }

  function showToast(message, tone) {
    var container = document.getElementById('toast-region');
    if (!container) {
      container = document.createElement('div');
      container.id = 'toast-region';
      container.className = 'toast-region';
      container.setAttribute('aria-live', 'polite');
      container.setAttribute('aria-atomic', 'true');
      document.body.appendChild(container);
    }

    var iconName = tone === 'success' ? 'check-circle' : (tone === 'danger' ? 'alert-triangle' : 'info');
    container.innerHTML = '<div class="toast toast--' + escapeHtml(tone || 'default') + '">' +
      icon(iconName, 'toast-icon') +
      '<span>' + escapeHtml(message) + '</span>' +
      '</div>';

    var toastEl = container.firstChild;
    requestAnimationFrame(function () {
      if (toastEl) {
        toastEl.classList.add('is-visible');
      }
    });

    if (toastTimer) {
      clearTimeout(toastTimer);
    }
    toastTimer = setTimeout(function () {
      if (toastEl) {
        toastEl.classList.remove('is-visible');
      }
    }, 2800);
  }

  function getTheme() {
    var current = document.documentElement.dataset.theme;
    if (current === 'dark' || current === 'light') {
      return current;
    }
    return 'light';
  }

  function setTheme(theme) {
    var next = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch (err) {
      // Ignore storage errors in restricted environments
    }
    return next;
  }

  function toggleTheme() {
    return setTheme(getTheme() === 'dark' ? 'light' : 'dark');
  }

  function storageGet(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      return raw === null ? fallback : JSON.parse(raw);
    } catch (err) {
      return fallback;
    }
  }

  function storageSet(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (err) {
      return false;
    }
  }

  function storageRemove(key) {
    try {
      localStorage.removeItem(key);
    } catch (err) {
      // Ignore
    }
  }

  window.DoctorUtils = {
    icon: icon,
    escapeHtml: escapeHtml,
    formatInlineText: formatInlineText,
    renderKeyCombos: renderKeyCombos,
    getScriptById: getScriptById,
    getCategoryById: getCategoryById,
    getBranchById: getBranchById,
    getQueryParams: getQueryParams,
    toCrlf: toCrlf,
    buildBatBlob: buildBatBlob,
    downloadBatScript: downloadBatScript,
    copyToClipboard: copyToClipboard,
    showToast: showToast,
    getTheme: getTheme,
    setTheme: setTheme,
    toggleTheme: toggleTheme,
    storageGet: storageGet,
    storageSet: storageSet,
    storageRemove: storageRemove
  };
})();
