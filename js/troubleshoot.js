(function () {
  var data = window.DOCTOR_DATA;
  var utils = window.DoctorUtils;

  if (!data || !utils) {
    return;
  }

  var state = {
    category: null,
    branch: null,
    isChecklist: false,
    checkedSteps: {},
    resolved: false
  };

  function getChecklistStorageKey() {
    return 'kb-doctor-checklist-' + state.category.id + '-' + state.branch.id;
  }

  function getChecklistDoneKey() {
    return 'kb-doctor-checklist-done-' + state.category.id + '-' + state.branch.id;
  }

  function loadChecklistState() {
    if (!state.isChecklist) {
      return;
    }
    var saved = utils.storageGet(getChecklistStorageKey(), []);
    state.checkedSteps = {};
    if (Array.isArray(saved)) {
      saved.forEach(function (idx) {
        if (typeof idx === 'number') {
          state.checkedSteps[idx] = true;
        }
      });
    }
  }

  function saveChecklistState() {
    if (!state.isChecklist) {
      return;
    }
    var indices = getCheckedIndices();
    utils.storageSet(getChecklistStorageKey(), indices);
  }

  function getCheckedIndices() {
    return Object.keys(state.checkedSteps)
      .filter(function (key) { return state.checkedSteps[key]; })
      .map(function (key) { return Number(key); })
      .sort(function (a, b) { return a - b; });
  }

  function renderEmptyState(mount) {
    mount.innerHTML =
      '<div class="empty-state">' +
        utils.icon('life-buoy', 'icon--lg') +
        '<h1 class="empty-state-title">Категория диагностики не выбрана</h1>' +
        '<p class="empty-state-desc">Вернитесь на главную страницу, чтобы выбрать симптом, или сразу сформируйте заявку в рабочий чат.</p>' +
        '<div class="empty-state-actions">' +
          '<a class="btn btn--primary" href="index.html">На главную</a>' +
          '<a class="btn btn--secondary" href="report.html">Сформировать заявку</a>' +
        '</div>' +
      '</div>';
  }

  function renderNavRow(backHref, backLabel, crumbs) {
    var crumbsHtml = crumbs.map(function (c, i) {
      var isLast = i === crumbs.length - 1;
      var item = isLast
        ? '<span class="breadcrumbs-current">' + utils.escapeHtml(c.label) + '</span>'
        : '<a href="' + c.href + '">' + utils.escapeHtml(c.label) + '</a>';
      return (i > 0 ? '<span aria-hidden="true">/</span>' : '') + item;
    }).join('');

    return '<div class="nav-bar-row">' +
      '<a class="back-btn" href="' + backHref + '">' +
        utils.icon('arrow-left', 'icon--xs') +
        '<span>' + utils.escapeHtml(backLabel) + '</span>' +
      '</a>' +
      '<nav class="breadcrumbs" aria-label="Навигационная цепочка">' + crumbsHtml + '</nav>' +
    '</div>';
  }

  function renderBranchPicker(mount) {
    var cat = state.category;
    document.title = cat.title + ' - ' + data.config.appName;

    var navHtml = renderNavRow('index.html', 'Назад', [
      { label: 'Главная', href: 'index.html' },
      { label: cat.title }
    ]);

    var branchesHtml = cat.branches.map(function (br) {
      return '<a class="branch-card" href="troubleshoot.html?category=' + encodeURIComponent(cat.id) + '&branch=' + encodeURIComponent(br.id) + '">' +
        '<div>' +
          '<h2 class="branch-card-title">' + utils.escapeHtml(br.title) + '</h2>' +
          '<p class="branch-card-summary">' + utils.escapeHtml(br.summary) + '</p>' +
          '<div class="branch-card-meta">Шагов в инструкции: ' + br.steps.length + '</div>' +
        '</div>' +
        utils.icon('chevron-right') +
      '</a>';
    }).join('');

    mount.innerHTML =
      navHtml +
      '<header>' +
        '<h1 class="page-title">' + utils.escapeHtml(cat.title) + '</h1>' +
        '<p class="page-subtitle">Выберите конкретный симптом, чтобы открыть пошаговую инструкцию.</p>' +
      '</header>' +
      '<div class="branch-list">' + branchesHtml + '</div>';
  }

  function renderStepScript(scriptId) {
    var script = utils.getScriptById(scriptId);
    if (!script) {
      return '';
    }

    var adminBadge = script.requiresAdmin
      ? '<span class="badge badge--warning">От администратора</span>'
      : '';

    return '<div class="inline-script-box">' +
      '<div class="inline-script-row">' +
        '<div class="inline-script-info">' +
          '<div class="inline-script-name">' +
            utils.icon('terminal', 'icon--xs') +
            '<span>' + utils.escapeHtml(script.filename) + '</span>' +
            adminBadge +
          '</div>' +
          '<div class="inline-script-hint">' + utils.escapeHtml(script.title) + '</div>' +
        '</div>' +
        '<div class="inline-script-actions">' +
          '<button type="button" class="btn btn--primary btn--sm" data-download-script="' + utils.escapeHtml(script.id) + '">' +
            utils.icon('download', 'icon--xs') +
            '<span>Скачать .bat</span>' +
          '</button>' +
          '<a class="section-link" href="scripts.html#script-' + encodeURIComponent(script.id) + '">Код</a>' +
        '</div>' +
      '</div>' +
      '<div class="inline-script-hint">' + utils.escapeHtml(data.config.smartScreenHint) + '</div>' +
    '</div>';
  }

  function renderCallout(callout) {
    if (!callout) {
      return '';
    }
    var type = callout.type === 'warning' ? 'warning' : 'tip';
    var iconName = type === 'warning' ? 'alert-triangle' : 'info';
    return '<div class="callout callout--' + type + '">' +
      utils.icon(iconName, 'callout-icon') +
      '<div>' +
        (callout.title ? '<div class="callout-title">' + utils.escapeHtml(callout.title) + '</div>' : '') +
        '<div class="callout-text">' + utils.formatInlineText(callout.text) + '</div>' +
      '</div>' +
    '</div>';
  }

  function updateProgressUI() {
    var total = state.branch.steps.length;
    var done = getCheckedIndices().length;
    var pct = total ? Math.round((done / total) * 100) : 0;

    var textEl = document.getElementById('progress-text');
    var pctEl = document.getElementById('progress-pct');
    var fillEl = document.getElementById('progress-fill');

    if (textEl) {
      textEl.textContent = 'Выполнено ' + done + ' из ' + total;
    }
    if (pctEl) {
      pctEl.textContent = pct + '%';
    }
    if (fillEl) {
      fillEl.style.width = pct + '%';
      fillEl.classList.toggle('is-complete', done === total && total > 0);
    }

    if (state.isChecklist) {
      var banner = document.getElementById('checklist-complete-banner');
      var isAllDone = done === total && total > 0;
      if (banner) {
        banner.hidden = !isAllDone;
      }
      if (isAllDone && !utils.storageGet(getChecklistDoneKey(), false)) {
        utils.storageSet(getChecklistDoneKey(), true);
        if (window.DoctorAnalytics) {
          window.DoctorAnalytics.trackGoal('checklist_completed', {
            category: state.category.id,
            branch: state.branch.id
          });
        }
        utils.showToast('Чек-лист смены выполнен на 100%', 'success');
      }
    }
  }

  function renderOutcomeSection() {
    if (state.isChecklist) {
      var total = state.branch.steps.length;
      var allDone = getCheckedIndices().length === total && total > 0;
      return '<div class="outcome-panel">' +
        '<div id="checklist-complete-banner" class="callout callout--success"' + (allDone ? '' : ' hidden') + ' style="margin-top:0;margin-bottom:16px;">' +
          utils.icon('check-circle', 'callout-icon') +
          '<div>' +
            '<div class="callout-title">Смена закрыта!</div>' +
            '<div class="callout-text">Все ' + total + ' обязательных пунктов уборки выполнены. Спасибо за порядок в классе.</div>' +
          '</div>' +
        '</div>' +
        '<div class="outcome-title">Управление чек-листом</div>' +
        '<p class="outcome-desc">Отметки автоматически сохраняются в браузере. Перед следующей сменой сбросьте прогресс.</p>' +
        '<div class="outcome-actions">' +
          '<button type="button" class="btn btn--secondary" id="reset-checklist-btn">' +
            utils.icon('rotate-ccw', 'icon--xs') +
            '<span>Сбросить на новую смену</span>' +
          '</button>' +
          '<a class="btn btn--subtle" href="index.html">На главную</a>' +
        '</div>' +
      '</div>';
    }

    if (state.resolved) {
      return '<div class="outcome-panel">' +
        '<div class="resolved-state">' +
          '<div class="resolved-info">' +
            utils.icon('check-circle', 'icon--lg resolved-icon') +
            '<div>' +
              '<div class="outcome-title">Отлично, проблема решена!</div>' +
              '<p class="outcome-desc">Хорошего занятия! Если сломается что-то еще, Доктор всегда под рукой.</p>' +
            '</div>' +
          '</div>' +
          '<a class="btn btn--primary" href="index.html">Вернуться на главную</a>' +
        '</div>' +
      '</div>';
    }

    return '<div class="outcome-panel" id="outcome-panel">' +
      '<div class="outcome-title">Проблема решена?</div>' +
      '<p class="outcome-desc">Если инструкция не помогла, мы автоматически перенесем выбранный симптом и отмеченные шаги в готовую заявку.</p>' +
      '<div class="outcome-actions">' +
        '<button type="button" class="btn btn--primary" id="btn-helped">' +
          utils.icon('check', 'icon--xs') +
          '<span>Да, всё заработало</span>' +
        '</button>' +
        '<button type="button" class="btn btn--danger-outline" id="btn-need-help">' +
          utils.icon('file-text', 'icon--xs') +
          '<span>Нет, нужна помощь</span>' +
        '</button>' +
      '</div>' +
    '</div>';
  }

  function renderStepper(mount) {
    var cat = state.category;
    var br = state.branch;
    document.title = br.title + ' - ' + data.config.appName;

    var hasMultipleBranches = cat.branches.length > 1;
    var backHref = hasMultipleBranches
      ? 'troubleshoot.html?category=' + encodeURIComponent(cat.id)
      : 'index.html';

    var crumbs = [{ label: 'Главная', href: 'index.html' }];
    if (hasMultipleBranches) {
      crumbs.push({ label: cat.title, href: 'troubleshoot.html?category=' + encodeURIComponent(cat.id) });
      crumbs.push({ label: br.title });
    } else {
      crumbs.push({ label: cat.title });
    }

    var stepsHtml = br.steps.map(function (step, idx) {
      var isDone = !!state.checkedSteps[idx];
      return '<div class="step-item' + (isDone ? ' is-done' : '') + '" data-step-index="' + idx + '">' +
        '<div class="step-rail">' +
          '<button type="button" class="step-check-btn" data-toggle-step="' + idx + '" aria-pressed="' + String(isDone) + '" aria-label="Отметить шаг ' + (idx + 1) + '">' +
            (isDone ? utils.icon('check', 'icon--xs') : String(idx + 1)) +
          '</button>' +
        '</div>' +
        '<div class="step-card">' +
          '<div class="step-title-row">' +
            '<button type="button" class="step-title-btn" data-toggle-step="' + idx + '">' +
              utils.escapeHtml(step.title) +
            '</button>' +
          '</div>' +
          '<p class="step-desc">' + utils.formatInlineText(step.description) + '</p>' +
          utils.renderKeyCombos(step.keys) +
          renderCallout(step.callout) +
          (step.scriptId ? renderStepScript(step.scriptId) : '') +
        '</div>' +
      '</div>';
    }).join('');

    mount.innerHTML =
      renderNavRow(backHref, 'Назад', crumbs) +
      '<header>' +
        '<h1 class="page-title">' + utils.escapeHtml(br.title) + '</h1>' +
        (br.summary ? '<p class="page-subtitle">' + utils.escapeHtml(br.summary) + '</p>' : '') +
      '</header>' +
      '<div class="progress-panel">' +
        '<div class="progress-header">' +
          '<span class="progress-label tabular-nums" aria-live="polite" id="progress-text">Выполнено 0 из ' + br.steps.length + '</span>' +
          '<span class="tabular-nums" id="progress-pct" style="color:var(--text-muted);font-weight:600;">0%</span>' +
        '</div>' +
        '<div class="progress-track"><div class="progress-fill" id="progress-fill"></div></div>' +
      '</div>' +
      '<div class="stepper" id="stepper-list">' + stepsHtml + '</div>' +
      '<div id="outcome-mount">' + renderOutcomeSection() + '</div>';

    updateProgressUI();
    bindStepperEvents(mount);
  }

  function toggleStep(idx, mount) {
    state.checkedSteps[idx] = !state.checkedSteps[idx];
    saveChecklistState();

    var stepEl = mount.querySelector('.step-item[data-step-index="' + idx + '"]');
    if (stepEl) {
      var isDone = !!state.checkedSteps[idx];
      stepEl.classList.toggle('is-done', isDone);
      var btn = stepEl.querySelector('.step-check-btn');
      if (btn) {
        btn.setAttribute('aria-pressed', String(isDone));
        btn.innerHTML = isDone ? utils.icon('check', 'icon--xs') : String(idx + 1);
      }
    }

    updateProgressUI();
  }

  function bindStepperEvents(mount) {
    mount.addEventListener('click', function (e) {
      var toggleBtn = e.target.closest('[data-toggle-step]');
      if (toggleBtn) {
        toggleStep(Number(toggleBtn.dataset.toggleStep), mount);
        return;
      }

      var dlBtn = e.target.closest('[data-download-script]');
      if (dlBtn) {
        utils.downloadBatScript(dlBtn.dataset.downloadScript);
        return;
      }

      var helpedBtn = e.target.closest('#btn-helped');
      if (helpedBtn) {
        state.resolved = true;
        if (window.DoctorAnalytics) {
          window.DoctorAnalytics.trackGoal('solution_helped', {
            category: state.category.id,
            branch: state.branch.id
          });
        }
        var outcomeMount = document.getElementById('outcome-mount');
        if (outcomeMount) {
          outcomeMount.innerHTML = renderOutcomeSection();
        }
        utils.showToast('Отлично! Отметили решение проблемы.', 'success');
        return;
      }

      var helpBtn = e.target.closest('#btn-need-help');
      if (helpBtn) {
        var checked = getCheckedIndices();
        var url = 'report.html?category=' + encodeURIComponent(state.category.id) +
          '&branch=' + encodeURIComponent(state.branch.id);
        if (checked.length) {
          url += '&steps=' + encodeURIComponent(checked.join(','));
        }
        window.location.href = url;
        return;
      }

      var resetBtn = e.target.closest('#reset-checklist-btn');
      if (resetBtn) {
        state.checkedSteps = {};
        utils.storageRemove(getChecklistStorageKey());
        utils.storageRemove(getChecklistDoneKey());
        renderStepper(mount);
        utils.showToast('Чек-лист сброшен для новой смены', 'default');
      }
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    var mount = document.getElementById('troubleshoot-root');
    if (!mount) {
      return;
    }

    var params = utils.getQueryParams();
    var category = utils.getCategoryById(params.category);

    if (!category || !category.branches || !category.branches.length) {
      renderEmptyState(mount);
      return;
    }

    state.category = category;
    mount.dataset.category = category.id;

    var branch = utils.getBranchById(category, params.branch);
    if (!branch && (category.branches.length === 1 || category.mode === 'checklist')) {
      branch = category.branches[0];
    }

    if (!branch) {
      renderBranchPicker(mount);
      return;
    }

    state.branch = branch;
    state.isChecklist = category.mode === 'checklist' || branch.mode === 'checklist';
    loadChecklistState();
    renderStepper(mount);
  });
})();
