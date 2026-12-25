(function () {
  var config = (window.DOCTOR_DATA && window.DOCTOR_DATA.config) || {};
  var rawId = String(config.yandexMetrikaId || '').trim();
  var isNumericId = /^\d+$/.test(rawId);
  var isOnlineProtocol = window.location && window.location.protocol !== 'file:';
  var isEnabled = isNumericId && isOnlineProtocol;
  var metrikaId = isEnabled ? Number(rawId) : null;

  function initMetrika() {
    if (!isEnabled) {
      return;
    }

    (function (m, e, t, r, i, k, a) {
      m[i] = m[i] || function () {
        (m[i].a = m[i].a || []).push(arguments);
      };
      m[i].l = 1 * new Date();
      for (var j = 0; j < document.scripts.length; j++) {
        if (document.scripts[j].src === r) {
          return;
        }
      }
      k = e.createElement(t);
      a = e.getElementsByTagName(t)[0];
      k.async = 1;
      k.src = r;
      if (a && a.parentNode) {
        a.parentNode.insertBefore(k, a);
      } else {
        e.head.appendChild(k);
      }
    })(window, document, 'script', 'https://mc.yandex.ru/metrika/tag.js', 'ym');

    try {
      window.ym(metrikaId, 'init', {
        clickmap: true,
        trackLinks: true,
        accurateTrackBounce: true,
        webvisor: false
      });
    } catch (err) {
      if (window.console && console.debug) {
        console.debug('[DoctorAnalytics] init skipped:', err);
      }
    }
  }

  function trackGoal(name, params) {
    if (!name) {
      return;
    }

    if (isEnabled && typeof window.ym === 'function') {
      try {
        if (params && Object.keys(params).length > 0) {
          window.ym(metrikaId, 'reachGoal', name, params);
        } else {
          window.ym(metrikaId, 'reachGoal', name);
        }
        return;
      } catch (err) {
        if (window.console && console.debug) {
          console.debug('[DoctorAnalytics] reachGoal error:', err);
        }
      }
    }

    if (window.console && console.debug) {
      console.debug('[DoctorAnalytics][offline]', name, params || {});
    }
  }

  initMetrika();

  window.DoctorAnalytics = {
    isEnabled: isEnabled,
    metrikaId: metrikaId,
    trackGoal: trackGoal
  };
})();
