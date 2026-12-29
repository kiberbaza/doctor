(function () {
  var data = window.DOCTOR_DATA;
  var utils = window.DoctorUtils;

  if (!data || !utils) {
    return;
  }

  var activeFilter = 'all';
  var openSpoilers = {};

  function renderHints() {
    var mount = document.getElementById('scripts-hints');
    if (!mount) {
      return;
    }
    mount.innerHTML =
      '<div class="info-strip-row">' +
        utils.icon('info', 'icon--xs') +
        '<span>' + utils.escapeHtml(data.config.smartScreenHint) + '</span>' +
      '</div>' +
      '<div class="info-strip-row">' +
        utils.icon('lock', 'icon--xs') +
        '<span>' + utils.escapeHtml(data.config.adminHint) + '</span>' +
      '</div>';
  }

  function renderFilterTabs() {
    var mount = document.getElementById('scripts-filters');
    if (!mount) {
      return;
    }

    var filters = (data.config && data.config.scriptFilters) || [];
    var allScripts = data.scripts || [];

    mount.innerHTML = filters.map(function (flt) {
      var count = flt.id === 'all'
        ? allScripts.length
        : allScripts.filter(function (s) { return s.category === flt.id; }).length;
      var isActive = flt.id === activeFilter;

      return '<button type="button" class="filter-tab' + (isActive ? ' is-active' : '') + '" data-filter="' + utils.escapeHtml(flt.id) + '" aria-pressed="' + String(isActive) + '">' +
        '<span>' + utils.escapeHtml(flt.label) + '</span>' +
        '<span class="tabular-nums" style="opacity:0.75;font-size:0.75rem;">' + count + '</span>' +
      '</button>';
    }).join('');
  }

  function renderScriptsList() {
    var mount = document.getElementById('scripts-list');
    if (!mount) {
      return;
    }

    var filtered = (data.scripts || []).filter(function (scr) {
      return activeFilter === 'all' || scr.category === activeFilter;
    });

    mount.innerHTML = filtered.map(function (scr) {
      var isOpen = !!openSpoilers[scr.id];
      var adminBadge = scr.requiresAdmin
        ? '<span class="badge badge--warning">Администратор</span>'
        : '<span class="badge badge--success">Без прав админа</span>';

      return '<article class="script-card" id="script-' + utils.escapeHtml(scr.id) + '">' +
        '<div class="script-card-head">' +
          '<div>' +
            '<div class="script-card-title-row">' +
              '<h2 class="script-card-title">' + utils.escapeHtml(scr.title) + '</h2>' +
              '<span class="badge badge--neutral">' + utils.escapeHtml(scr.categoryLabel) + '</span>' +
              adminBadge +
            '</div>' +
            '<div class="script-card-filename">' + utils.escapeHtml(scr.filename) + '</div>' +
          '</div>' +
        '</div>' +
        '<p class="script-card-desc">' + utils.escapeHtml(scr.description) + '</p>' +
        '<div class="script-card-actions">' +
          '<button type="button" class="btn btn--primary" data-download-script="' + utils.escapeHtml(scr.id) + '">' +
            utils.icon('download', 'icon--xs') +
            '<span>Скачать .bat</span>' +
          '</button>' +
          '<button type="button" class="btn btn--secondary" data-copy-script="' + utils.escapeHtml(scr.id) + '">' +
            utils.icon('copy', 'icon--xs') +
            '<span>Копировать код</span>' +
          '</button>' +
          '<button type="button" class="btn btn--subtle" data-toggle-code="' + utils.escapeHtml(scr.id) + '" aria-expanded="' + String(isOpen) + '">' +
            utils.icon('chevron-down', 'icon--xs') +
            '<span>' + (isOpen ? 'Скрыть код' : 'Посмотреть код') + '</span>' +
          '</button>' +
        '</div>' +
        '<div class="code-spoiler" data-code-box="' + utils.escapeHtml(scr.id) + '"' + (isOpen ? '' : ' hidden') + '>' +
          '<pre class="code-block"><code>' + (isOpen ? utils.escapeHtml(scr.code) : '') + '</code></pre>' +
        '</div>' +
      '</article>';
    }).join('');
  }

  function focusHashScript() {
    var hash = window.location.hash || '';
    if (hash.indexOf('#script-') === 0) {
      var id;
      try { id = decodeURIComponent(hash.slice('#script-'.length)); } catch (_) { return; }
      if (utils.getScriptById(id)) {
        if (activeFilter !== 'all') {
          activeFilter = 'all';
          renderFilterTabs();
        }
        openSpoilers[id] = true;
        renderScriptsList();
        var el = document.getElementById('script-' + id);
        if (el) {
          el.classList.add('is-target');
          setTimeout(function () {
            el.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'center' });
          }, 60);
          setTimeout(function () {
            el.classList.remove('is-target');
          }, 2200);
        }
        return true;
      }
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    renderHints();
    renderFilterTabs();
    if (!focusHashScript()) renderScriptsList();
    window.addEventListener('hashchange', focusHashScript);

    var filtersMount = document.getElementById('scripts-filters');
    if (filtersMount) {
      filtersMount.addEventListener('click', function (e) {
        var btn = e.target.closest('[data-filter]');
        if (!btn) {
          return;
        }
        activeFilter = btn.dataset.filter;
        renderFilterTabs();
        renderScriptsList();
      });
    }

    var listMount = document.getElementById('scripts-list');
    if (listMount) {
      listMount.addEventListener('click', function (e) {
        var dlBtn = e.target.closest('[data-download-script]');
        if (dlBtn) {
          utils.downloadBatScript(dlBtn.dataset.downloadScript);
          return;
        }

        var copyBtn = e.target.closest('[data-copy-script]');
        if (copyBtn) {
          var script = utils.getScriptById(copyBtn.dataset.copyScript);
          if (script) {
            utils.copyToClipboard(utils.toCrlf(script.code)).then(function (ok) {
              if (ok) {
                var labelSpan = copyBtn.querySelector('span');
                if (labelSpan) {
                  labelSpan.textContent = 'Скопировано';
                  setTimeout(function () {
                    labelSpan.textContent = 'Копировать код';
                  }, 1800);
                }
              }
              utils.showToast(
                ok ? 'Код ' + script.filename + ' скопирован' : 'Не удалось скопировать код',
                ok ? 'success' : 'danger'
              );
            });
          }
          return;
        }

        var toggleBtn = e.target.closest('[data-toggle-code]');
        if (toggleBtn) {
          var id = toggleBtn.dataset.toggleCode;
          openSpoilers[id] = !openSpoilers[id];
          var box = listMount.querySelector('[data-code-box="' + id + '"]');
          if (box) {
            var code = box.querySelector('code');
            if (openSpoilers[id] && !code.textContent) code.textContent = utils.getScriptById(id).code;
            box.hidden = !openSpoilers[id];
          }
          toggleBtn.setAttribute('aria-expanded', String(!!openSpoilers[id]));
          var span = toggleBtn.querySelector('span');
          if (span) {
            span.textContent = openSpoilers[id] ? 'Скрыть код' : 'Посмотреть код';
          }
        }
      });
    }
  });
})();
