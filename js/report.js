(function () {
  var data = window.DOCTOR_DATA;
  var utils = window.DoctorUtils;

  if (!data || !utils) {
    return;
  }

  var formState = {
    workstation: '',
    customWorkstation: '',
    urgencyId: 'urgent',
    problemValue: 'custom',
    triedSteps: [],
    selectedSteps: {},
    comment: '',
    hasContext: false,
    contextSummary: ''
  };

  function getUrgencyById(id) {
    var list = (data.config && data.config.urgencies) || [];
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === id) {
        return list[i];
      }
    }
    return list[0] || { id: 'urgent', label: 'Срывается урок', tag: '[СРОЧНО]', tone: 'danger' };
  }

  function parseProblemValue(val) {
    if (!val || val === 'custom') {
      return null;
    }
    var parts = val.split('::');
    if (parts.length !== 2) {
      return null;
    }
    var cat = utils.getCategoryById(parts[0]);
    var br = utils.getBranchById(cat, parts[1]);
    if (!cat || !br) {
      return null;
    }
    return { category: cat, branch: br };
  }

  function loadTriedStepsForProblem(preselectedIndices) {
    var parsed = parseProblemValue(formState.problemValue);
    if (parsed) {
      formState.triedSteps = parsed.branch.steps.map(function (st) {
        return st.reportLabel || st.title;
      });
    } else {
      formState.triedSteps = (data.config.defaultTriedSteps || []).slice();
    }

    formState.selectedSteps = {};
    if (Array.isArray(preselectedIndices)) {
      preselectedIndices.forEach(function (idx) {
        if (idx >= 0 && idx < formState.triedSteps.length) {
          formState.selectedSteps[idx] = true;
        }
      });
    }
  }

  function buildMessageText() {
    var urgency = getUrgencyById(formState.urgencyId);
    var place = formState.workstation === '__other__'
      ? formState.customWorkstation.trim()
      : formState.workstation;

    var headerLine = urgency.tag + ' Проблема в классе' + (place ? ' - ' + place : '');
    var lines = [headerLine];

    var parsed = parseProblemValue(formState.problemValue);
    if (parsed) {
      lines.push('Категория: ' + parsed.category.title + ' - ' + parsed.branch.title);
    } else {
      lines.push('Категория: Другая проблема');
    }

    var checkedList = [];
    for (var i = 0; i < formState.triedSteps.length; i++) {
      if (formState.selectedSteps[i]) {
        checkedList.push(formState.triedSteps[i]);
      }
    }

    if (checkedList.length) {
      lines.push('');
      lines.push('Уже проверили:');
      checkedList.forEach(function (label) {
        lines.push('- ' + label);
      });
    }

    var commentText = formState.comment.trim();
    if (commentText) {
      lines.push('');
      lines.push('Комментарий: ' + commentText);
    }

    return lines.join('\n');
  }

  function updatePreview() {
    var previewEl = document.getElementById('ticket-preview');
    if (previewEl) {
      previewEl.textContent = buildMessageText();
    }
  }

  function renderContextBanner() {
    var banner = document.getElementById('context-banner');
    var textEl = document.getElementById('context-banner-text');
    if (!banner || !textEl) {
      return;
    }

    if (!formState.hasContext) {
      banner.hidden = true;
      return;
    }

    textEl.textContent = 'Подтянуто из диагностики: ' + formState.contextSummary;
    banner.hidden = false;
  }

  function updateSelection(mount, key, value) {
    mount.querySelectorAll('[data-' + key + ']').forEach(function (chip) {
      var selected = chip.dataset[key] === value;
      chip.classList.toggle('is-selected', selected);
      chip.setAttribute('aria-pressed', String(selected));
    });
  }

  function renderWorkstations() {
    var mount = document.getElementById('workstation-chips');
    var customWrap = document.getElementById('custom-place-wrap');
    if (!mount) {
      return;
    }

    var places = (data.config && data.config.workstations) || [];
    var chipsHtml = places.map(function (place) {
      var isSelected = formState.workstation === place;
      return '<button type="button" class="choice-chip' + (isSelected ? ' is-selected' : '') + '" data-place="' + utils.escapeHtml(place) + '" aria-pressed="' + String(isSelected) + '">' +
        utils.escapeHtml(place) +
      '</button>';
    }).join('');

    var otherSelected = formState.workstation === '__other__';
    chipsHtml += '<button type="button" class="choice-chip' + (otherSelected ? ' is-selected' : '') + '" data-place="__other__" aria-pressed="' + String(otherSelected) + '">Другое</button>';

    mount.innerHTML = chipsHtml;
    if (customWrap) {
      customWrap.hidden = !otherSelected;
    }
  }

  function renderProblemSelect() {
    var select = document.getElementById('problem-select');
    if (!select) {
      return;
    }

    var groupsHtml = (data.categories || []).map(function (cat) {
      if (cat.mode === 'checklist') {
        return '';
      }
      var options = (cat.branches || []).map(function (br) {
        var val = cat.id + '::' + br.id;
        return '<option value="' + utils.escapeHtml(val) + '">' + utils.escapeHtml(br.title) + '</option>';
      }).join('');
      return '<optgroup label="' + utils.escapeHtml(cat.title) + '">' + options + '</optgroup>';
    }).join('');

    select.innerHTML = groupsHtml + '<option value="custom">Другая проблема</option>';
    select.value = formState.problemValue;
  }

  function renderUrgencyChips() {
    var mount = document.getElementById('urgency-chips');
    if (!mount) {
      return;
    }

    mount.innerHTML = (data.config.urgencies || []).map(function (urg) {
      var isSelected = formState.urgencyId === urg.id;
      var toneClass = urg.tone === 'danger' ? ' choice-chip--danger' : (urg.tone === 'warning' ? ' choice-chip--warning' : '');
      return '<button type="button" class="choice-chip' + toneClass + (isSelected ? ' is-selected' : '') + '" data-urgency="' + utils.escapeHtml(urg.id) + '" aria-pressed="' + String(isSelected) + '">' +
        utils.escapeHtml(urg.label) +
      '</button>';
    }).join('');
  }

  function renderTriedSteps() {
    var mount = document.getElementById('tried-steps-list');
    if (!mount) {
      return;
    }

    mount.innerHTML = formState.triedSteps.map(function (label, idx) {
      var checked = !!formState.selectedSteps[idx];
      return '<label class="checkbox-row">' +
        '<input type="checkbox" data-step-idx="' + idx + '"' + (checked ? ' checked' : '') + '>' +
        '<span>' + utils.escapeHtml(label) + '</span>' +
      '</label>';
    }).join('');
  }

  function initFromUrl() {
    var params = utils.getQueryParams();
    var cat = utils.getCategoryById(params.category);
    var br = utils.getBranchById(cat, params.branch);

    if (cat && !br && cat.branches && cat.branches.length && cat.mode !== 'checklist') {
      br = cat.branches[0];
    }

    if (cat && br && cat.mode !== 'checklist') {
      formState.problemValue = cat.id + '::' + br.id;
      formState.hasContext = true;
      formState.contextSummary = cat.title + ' - ' + br.title;

      var parsedSteps = [];
      if (params.steps) {
        parsedSteps = params.steps.split(',').filter(function (s) { return /^\d+$/.test(s.trim()); })
          .map(function (s) { return Number(s.trim()); })
          .filter(function (n) { return !isNaN(n) && n >= 0; });
      }
      loadTriedStepsForProblem(parsedSteps);
    } else {
      formState.problemValue = 'custom';
      formState.hasContext = false;
      formState.contextSummary = '';
      loadTriedStepsForProblem([]);
    }
  }

  function clearUrlQuery() {
    if (window.history && window.history.replaceState) {
      try {
        window.history.replaceState(null, '', window.location.pathname);
      } catch (err) {
        // Ignore on restricted file:// origins
      }
    }
  }

  function resetAllForm(clearContext) {
    formState.workstation = '';
    formState.customWorkstation = '';
    formState.urgencyId = 'urgent';
    formState.comment = '';

    if (clearContext) {
      formState.problemValue = 'custom';
      formState.hasContext = false;
      formState.contextSummary = '';
      clearUrlQuery();
    }

    loadTriedStepsForProblem([]);

    var customInput = document.getElementById('custom-place-input');
    var commentInput = document.getElementById('comment-input');
    if (customInput) {
      customInput.value = '';
    }
    if (commentInput) {
      commentInput.value = '';
    }

    renderContextBanner();
    renderWorkstations();
    renderProblemSelect();
    renderUrgencyChips();
    renderTriedSteps();
    updatePreview();
  }

  document.addEventListener('DOMContentLoaded', function () {
    initFromUrl();
    renderContextBanner();
    renderWorkstations();
    renderProblemSelect();
    renderUrgencyChips();
    renderTriedSteps();
    updatePreview();

    var wsMount = document.getElementById('workstation-chips');
    if (wsMount) {
      wsMount.addEventListener('click', function (e) {
        var btn = e.target.closest('[data-place]');
        if (!btn) {
          return;
        }
        var nextPlace = btn.dataset.place;
        formState.workstation = formState.workstation === nextPlace ? '' : nextPlace;
        updateSelection(wsMount, 'place', formState.workstation);
        var wrap = document.getElementById('custom-place-wrap');
        if (wrap) wrap.hidden = formState.workstation !== '__other__';
        if (formState.workstation === '__other__') {
          var customInput = document.getElementById('custom-place-input');
          if (customInput) {
            customInput.focus();
          }
        }
        updatePreview();
      });
    }

    var customInput = document.getElementById('custom-place-input');
    if (customInput) {
      customInput.addEventListener('input', function () {
        formState.customWorkstation = customInput.value;
        updatePreview();
      });
    }

    var problemSelect = document.getElementById('problem-select');
    if (problemSelect) {
      problemSelect.addEventListener('change', function () {
        formState.problemValue = problemSelect.value;
        if (formState.hasContext) {
          formState.hasContext = false;
          formState.contextSummary = '';
          clearUrlQuery();
          renderContextBanner();
        }
        loadTriedStepsForProblem([]);
        renderTriedSteps();
        updatePreview();
      });
    }

    var urgencyMount = document.getElementById('urgency-chips');
    if (urgencyMount) {
      urgencyMount.addEventListener('click', function (e) {
        var btn = e.target.closest('[data-urgency]');
        if (!btn) {
          return;
        }
        formState.urgencyId = btn.dataset.urgency;
        updateSelection(urgencyMount, 'urgency', formState.urgencyId);
        updatePreview();
      });
    }

    var triedMount = document.getElementById('tried-steps-list');
    if (triedMount) {
      triedMount.addEventListener('change', function (e) {
        var input = e.target.closest('input[data-step-idx]');
        if (!input) {
          return;
        }
        var idx = Number(input.dataset.stepIdx);
        formState.selectedSteps[idx] = input.checked;
        updatePreview();
      });
    }

    var commentInput = document.getElementById('comment-input');
    if (commentInput) {
      commentInput.addEventListener('input', function () {
        formState.comment = commentInput.value;
        updatePreview();
      });
    }

    var resetContextBtn = document.getElementById('reset-context-btn');
    if (resetContextBtn) {
      resetContextBtn.addEventListener('click', function () {
        formState.hasContext = false;
        formState.contextSummary = '';
        formState.problemValue = 'custom';
        clearUrlQuery();
        loadTriedStepsForProblem([]);
        renderContextBanner();
        renderProblemSelect();
        renderTriedSteps();
        updatePreview();
        utils.showToast('Контекст диагностики сброшен', 'default');
      });
    }

    var copyBtn = document.getElementById('copy-ticket-btn');
    var copyResetTimer = null;
    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        var message = buildMessageText();
        utils.copyToClipboard(message).then(function (ok) {
          if (ok) {
            if (window.DoctorAnalytics) {
              window.DoctorAnalytics.trackGoal('ticket_copied', {
                urgency: formState.urgencyId,
                problem: formState.problemValue
              });
            }
            var labelSpan = copyBtn.querySelector('span');
            if (labelSpan) {
              labelSpan.textContent = 'Скопировано в буфер';
              if (copyResetTimer) clearTimeout(copyResetTimer);
              copyResetTimer = setTimeout(function () {
                labelSpan.textContent = 'Скопировать для рабочего чата';
              }, 1800);
            }
            utils.showToast('Заявка скопирована для рабочего чата', 'success');
          } else {
            utils.showToast('Не удалось скопировать текст', 'danger');
          }
        });
      });
    }

    var clearFormBtn = document.getElementById('clear-form-btn');
    if (clearFormBtn) {
      clearFormBtn.addEventListener('click', function () {
        resetAllForm(true);
        utils.showToast('Форма очищена', 'default');
      });
    }
  });
})();
