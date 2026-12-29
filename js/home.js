(function () {
  var data = window.DOCTOR_DATA;
  var utils = window.DoctorUtils;

  if (!data || !utils) {
    return;
  }

  var searchIndex = [];
  var activeResultIndex = -1;
  var currentResults = [];

  function normalizeText(str) {
    return String(str || '').toLowerCase().replace(/ё/g, 'е').replace(/[-‑–]/g, ' ');
  }

  function buildSearchIndex() {
    var items = [];

    (data.categories || []).forEach(function (cat) {
      var catText = normalizeText([cat.title, cat.description].concat(cat.keywords || []).join(' '));
      items.push({
        type: 'category',
        badge: cat.mode === 'checklist' ? 'Чек-лист' : 'Раздел',
        title: cat.title,
        meta: cat.description,
        href: 'troubleshoot.html?category=' + encodeURIComponent(cat.id),
        haystack: catText,
        priority: 2
      });

      (cat.branches || []).forEach(function (br) {
        if (cat.branches.length === 1 && cat.mode === 'checklist') {
          return;
        }
        var stepText = (br.steps || []).map(function (st) {
          return [st.title, st.description].join(' ');
        }).join(' ');
        var brText = normalizeText(
          [cat.title, br.title, br.summary, stepText]
            .concat(cat.keywords || [])
            .concat(br.keywords || [])
            .join(' ')
        );

        items.push({
          type: 'branch',
          badge: 'Симптом',
          title: br.title,
          meta: cat.title + ' - ' + br.summary,
          href: 'troubleshoot.html?category=' + encodeURIComponent(cat.id) + '&branch=' + encodeURIComponent(br.id),
          haystack: brText,
          priority: 3
        });
      });
    });

    (data.scripts || []).forEach(function (scr) {
      var scrText = normalizeText(
        [scr.title, scr.filename, scr.description, scr.categoryLabel]
          .concat(scr.keywords || [])
          .join(' ')
      );

      items.push({
        type: 'script',
        badge: '.bat-скрипт',
        title: scr.title,
        meta: scr.filename + ' - ' + scr.description,
        href: 'scripts.html#script-' + encodeURIComponent(scr.id),
        haystack: scrText,
        priority: 1
      });
    });

    items.forEach(function (item) { item.searchTitle = normalizeText(item.title); });
    searchIndex = items;
  }

  function querySearch(rawQuery) {
    var q = normalizeText(rawQuery).trim();
    if (!q) {
      return [];
    }

    var tokens = q.split(/\s+/).filter(Boolean);
    var matches = [];

    searchIndex.forEach(function (item) {
      var allMatch = tokens.every(function (token) {
        return item.haystack.indexOf(token) !== -1;
      });
      if (!allMatch) {
        return;
      }

      var score = item.priority * 10;
      if (item.searchTitle.indexOf(q) !== -1) {
        score += 30;
      }
      if (item.haystack.indexOf(q) !== -1) {
        score += 15;
      }

      matches.push({ item: item, score: score });
    });

    matches.sort(function (a, b) {
      return b.score - a.score;
    });

    return matches.slice(0, 8).map(function (entry) {
      return entry.item;
    });
  }

  function renderDropdown(results, query) {
    var dropdown = document.getElementById('search-dropdown');
    if (!dropdown) {
      return;
    }

    currentResults = results;
    activeResultIndex = -1;

    if (!query.trim()) {
      dropdown.hidden = true;
      dropdown.innerHTML = '';
      return;
    }

    if (!results.length) {
      dropdown.innerHTML =
        '<div class="search-empty">' +
          'По запросу «' + utils.escapeHtml(query) + '» ничего не найдено. ' +
          '<a href="report.html">Сформировать заявку →</a>' +
        '</div>';
      dropdown.hidden = false;
      return;
    }

    dropdown.innerHTML = results.map(function (item, idx) {
      var badgeClass = item.type === 'script' ? 'badge--warning' : (item.type === 'branch' ? 'badge--accent' : 'badge--neutral');
      return '<a class="search-result-item" data-index="' + idx + '" href="' + item.href + '">' +
        '<span class="search-result-main">' +
          '<span class="search-result-title">' + utils.escapeHtml(item.title) + '</span>' +
          '<span class="search-result-meta">' + utils.escapeHtml(item.meta) + '</span>' +
        '</span>' +
        '<span class="badge ' + badgeClass + '">' + utils.escapeHtml(item.badge) + '</span>' +
      '</a>';
    }).join('');

    dropdown.hidden = false;
  }

  function updateHighlight() {
    var dropdown = document.getElementById('search-dropdown');
    if (!dropdown) {
      return;
    }
    var links = dropdown.querySelectorAll('.search-result-item');
    for (var i = 0; i < links.length; i++) {
      links[i].classList.toggle('is-highlighted', i === activeResultIndex);
    }
    if (activeResultIndex >= 0 && links[activeResultIndex]) {
      links[activeResultIndex].scrollIntoView({ block: 'nearest' });
    }
  }

  function initSearch() {
    var input = document.getElementById('search-input');
    var clearBtn = document.getElementById('search-clear');
    var dropdown = document.getElementById('search-dropdown');
    var tagsMount = document.getElementById('quick-tags');

    if (!input || !dropdown) {
      return;
    }

    function applyQuery(value) {
      input.value = value;
      if (clearBtn) {
        clearBtn.hidden = !value;
      }
      renderDropdown(querySearch(value), value);
    }

    if (tagsMount) {
      var tags = (data.config && data.config.quickSearchTags) || [];
      tagsMount.innerHTML = '<span class="quick-tags-label">Часто ищут:</span>' +
        tags.map(function (tag) {
          return '<button type="button" class="tag-chip" data-tag="' + utils.escapeHtml(tag) + '">' +
            utils.escapeHtml(tag) +
          '</button>';
        }).join('');

      tagsMount.addEventListener('click', function (e) {
        var btn = e.target.closest('.tag-chip');
        if (!btn) {
          return;
        }
        var tag = btn.dataset.tag || '';
        applyQuery(tag);
        input.focus();
      });
    }

    input.addEventListener('input', function () {
      applyQuery(input.value);
    });

    input.addEventListener('focus', function () {
      if (dropdown.hidden && input.value.trim()) {
        renderDropdown(querySearch(input.value), input.value);
      }
    });

    input.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        e.preventDefault();
        if (!dropdown.hidden) {
          dropdown.hidden = true;
          return;
        }
        if (input.value) {
          applyQuery('');
          return;
        }
        input.blur();
        return;
      }

      if (dropdown.hidden || !currentResults.length) {
        return;
      }

      if (e.key === 'ArrowDown') {
        e.preventDefault();
        activeResultIndex = (activeResultIndex + 1) % currentResults.length;
        updateHighlight();
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        activeResultIndex = activeResultIndex <= 0 ? currentResults.length - 1 : activeResultIndex - 1;
        updateHighlight();
      } else if (e.key === 'Enter') {
        var target = currentResults[activeResultIndex >= 0 ? activeResultIndex : 0];
        if (target) {
          e.preventDefault();
          window.location.href = target.href;
        }
      }
    });

    if (clearBtn) {
      clearBtn.addEventListener('click', function () {
        applyQuery('');
        input.focus();
      });
    }

    document.addEventListener('keydown', function (e) {
      if (e.key === '/' && !e.ctrlKey && !e.metaKey && !e.altKey) {
        var tagName = (document.activeElement && document.activeElement.tagName) || '';
        if (tagName !== 'INPUT' && tagName !== 'TEXTAREA' && tagName !== 'SELECT') {
          e.preventDefault();
          input.focus();
          input.select();
        }
      }
    });

    document.addEventListener('click', function (e) {
      if (!e.target.closest('.search-box, #quick-tags')) {
        dropdown.hidden = true;
      }
    });
  }

  function categoryHasBatScript(cat) {
    var branches = cat.branches || [];
    for (var i = 0; i < branches.length; i++) {
      var steps = branches[i].steps || [];
      for (var j = 0; j < steps.length; j++) {
        if (steps[j].scriptId) {
          return true;
        }
      }
    }
    return false;
  }

  function getChecklistProgress(cat) {
    var branch = (cat.branches && cat.branches[0]) || null;
    var total = branch && branch.steps ? branch.steps.length : 0;
    if (!branch || !total) {
      return { done: 0, total: 0 };
    }
    var key = 'kb-doctor-checklist-' + cat.id + '-' + branch.id;
    var saved = utils.storageGet(key, []);
    var seen = {};
    var done = 0;
    if (Array.isArray(saved)) {
      saved.forEach(function (idx) {
        if (typeof idx === 'number' && idx >= 0 && idx < total && !seen[idx]) {
          seen[idx] = true;
          done++;
        }
      });
    }
    return { done: done, total: total };
  }

  function getCategoryFooterMeta(cat) {
    if (cat.mode === 'checklist') {
      var progress = getChecklistProgress(cat);
      if (progress.total > 0 && progress.done === progress.total) {
        return {
          text: 'Смена закрыта · ' + progress.total + ' из ' + progress.total,
          isComplete: true
        };
      }
      return {
        text: 'Выполнено ' + progress.done + ' из ' + progress.total,
        isComplete: false
      };
    }

    var time = cat.timeEstimate || '~2 мин';
    if (categoryHasBatScript(cat)) {
      return { text: time + ' · есть скрипт', isComplete: false };
    }
    var suffix = cat.manualLabel || 'без скриптов';
    return { text: time + ' · ' + suffix, isComplete: false };
  }

  function renderCategories() {
    var mount = document.getElementById('category-grid');
    if (!mount) {
      return;
    }

    mount.innerHTML = (data.categories || []).map(function (cat) {
      var badgeHtml = cat.badge
        ? '<span class="badge badge--accent">' + utils.escapeHtml(cat.badge) + '</span>'
        : '';

      var meta = getCategoryFooterMeta(cat);

      return '<a class="category-card" data-category="' + utils.escapeHtml(cat.id) + '" href="troubleshoot.html?category=' + encodeURIComponent(cat.id) + '">' +
        '<div class="category-card-top">' +
          '<span class="category-icon">' + utils.icon(cat.icon, 'icon--lg') + '</span>' +
          badgeHtml +
        '</div>' +
        '<div>' +
          '<h2 class="category-card-title">' + utils.escapeHtml(cat.title) + '</h2>' +
          '<p class="category-card-desc">' + utils.escapeHtml(cat.description) + '</p>' +
        '</div>' +
        '<div class="category-card-foot">' +
          '<span class="category-card-meta tabular-nums' + (meta.isComplete ? ' is-complete' : '') + '">' + utils.escapeHtml(meta.text) + '</span>' +
          utils.icon('chevron-right', 'icon--xs category-card-arrow') +
        '</div>' +
      '</a>';
    }).join('');
  }

  function renderFeaturedScripts() {
    var mount = document.getElementById('featured-scripts-grid');
    if (!mount) {
      return;
    }

    var featured = (data.scripts || []).filter(function (s) {
      return s.featured;
    });

    mount.innerHTML = featured.map(function (scr) {
      var adminBadge = scr.requiresAdmin
        ? '<span class="badge badge--warning">Админ</span>'
        : '<span class="badge badge--neutral">Обычный запуск</span>';

      return '<article class="mini-script-card">' +
        '<div class="mini-script-head">' +
          '<div>' +
            '<h3 class="mini-script-title">' + utils.escapeHtml(scr.shortTitle || scr.title) + '</h3>' +
            '<div class="mini-script-file">' + utils.escapeHtml(scr.filename) + '</div>' +
          '</div>' +
          adminBadge +
        '</div>' +
        '<p class="mini-script-desc">' + utils.escapeHtml(scr.summary || scr.description) + '</p>' +
        '<div class="mini-script-actions">' +
          '<button type="button" class="btn btn--primary btn--sm" data-download-script="' + utils.escapeHtml(scr.id) + '">' +
            utils.icon('download', 'icon--xs') +
            '<span>Скачать .bat</span>' +
          '</button>' +
          '<a class="section-link" href="scripts.html#script-' + encodeURIComponent(scr.id) + '">Код</a>' +
        '</div>' +
      '</article>';
    }).join('');

    mount.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-download-script]');
      if (!btn) {
        return;
      }
      utils.downloadBatScript(btn.dataset.downloadScript);
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    buildSearchIndex();
    initSearch();
    renderCategories();
    renderFeaturedScripts();
  });

  window.addEventListener('pageshow', function (e) {
    if (e.persisted) {
      renderCategories();
    }
  });

  window.addEventListener('storage', function (e) {
    if (e.key && e.key.indexOf('kb-doctor-checklist-') !== 0) return;
    renderCategories();
  });
})();
