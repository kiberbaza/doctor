(function () {
  var utils = window.DoctorUtils;
  var data = window.DOCTOR_DATA;

  function renderThemeIcon(theme) {
    return theme === 'dark' ? utils.icon('sun') : utils.icon('moon');
  }

  function getThemeButtonTitle(theme) {
    return theme === 'dark' ? 'Переключить на светлую тему' : 'Переключить на темную тему';
  }

  function renderHeader(activePage) {
    var mount = document.getElementById('app-header');
    if (!mount || !data) {
      return;
    }

    var config = data.config;
    var theme = utils.getTheme();
    if (activePage === 'troubleshoot') activePage = 'home';

    var ecoLinksHtml = (config.ecosystemLinks || []).map(function (item) {
      var logoHtml = item.iconPath
        ? '<img class="nav-eco-logo" src="' + utils.escapeHtml(item.iconPath) + '" alt="" width="20" height="20">'
        : '';
      return '<a class="nav-link nav-link--external" href="' + utils.escapeHtml(item.url) + '" target="_blank" rel="noopener noreferrer">' +
        logoHtml +
        '<span>' + utils.escapeHtml(item.label) + '</span>' +
        utils.icon('external-link', 'icon--xs') +
        '</a>';
    }).join('');

    var internalLinks = [
      { id: 'home', label: 'Диагностика', href: 'index.html' },
      { id: 'scripts', label: 'Скрипты', href: 'scripts.html' },
      { id: 'report', label: 'Заявка', href: 'report.html' }
    ];

    var internalLinksHtml = internalLinks.map(function (item) {
      var isActive = activePage === item.id;
      return '<a class="nav-link' + (isActive ? ' is-active' : '') + '" href="' + item.href + '"' +
        (isActive ? ' aria-current="page"' : '') + '>' +
        utils.escapeHtml(item.label) +
        '</a>';
    }).join('');

    mount.innerHTML =
      '<header class="site-header">' +
        '<div class="header-inner">' +
          '<a class="brand-link" href="index.html" aria-label="' + utils.escapeHtml(config.appName) + ' - На главную">' +
            // The original JPG contains a dark matte. Use its blue channel as alpha,
            // keeping both the lettering and the mark aligned on either theme.
            '<svg class="brand-filters" width="0" height="0" aria-hidden="true" focusable="false">' +
              '<defs>' +
                '<filter id="brand-dark" color-interpolation-filters="sRGB">' +
                  '<feColorMatrix values="1.15 0 0 0 -.09  0 1.1 0 0 -.06  0 0 1.1 0 -.03  0 0 1.26 0 -.18"/>' +
                '</filter>' +
                '<filter id="brand-light" color-interpolation-filters="sRGB">' +
                  '<feColorMatrix values="0 0 0 0 .025  -.36 0 0 0 .49  -.44 0 0 0 .68  0 0 1.26 0 -.18"/>' +
                '</filter>' +
              '</defs>' +
            '</svg>' +
            '<span class="brand-badge">' +
              '<img class="brand-logo-img" src="' + utils.escapeHtml(config.logoPath) + '" alt="KiberБАЗА | ДОКТОР">' +
            '</span>' +
          '</a>' +
          '<nav class="header-nav" aria-label="Основная навигация">' +
            '<div class="nav-group nav-group--eco">' + ecoLinksHtml + '</div>' +
            '<span class="nav-divider" aria-hidden="true"></span>' +
            '<div class="nav-group nav-group--internal">' + internalLinksHtml + '</div>' +
          '</nav>' +
          '<div class="header-actions">' +
            '<button type="button" class="icon-btn" id="theme-toggle" aria-label="' + utils.escapeHtml(getThemeButtonTitle(theme)) + '" title="' + utils.escapeHtml(getThemeButtonTitle(theme)) + '">' +
              renderThemeIcon(theme) +
            '</button>' +
            '<button type="button" class="icon-btn mobile-menu-btn" id="mobile-menu-toggle" aria-expanded="false" aria-controls="mobile-nav-drawer" aria-label="Открыть меню">' +
              utils.icon('menu') +
            '</button>' +
          '</div>' +
        '</div>' +
        '<div class="mobile-nav" id="mobile-nav-drawer" hidden>' +
          '<div class="mobile-nav-inner">' +
            '<div class="mobile-nav-section">' +
              '<div class="mobile-nav-label">Инструмент</div>' +
              internalLinks.map(function (item) {
                var isActive = activePage === item.id;
                return '<a class="mobile-nav-link' + (isActive ? ' is-active' : '') + '" href="' + item.href + '"' + (isActive ? ' aria-current="page"' : '') + '>' + utils.escapeHtml(item.label) + '</a>';
              }).join('') +
            '</div>' +
            '<div class="mobile-nav-section">' +
              '<div class="mobile-nav-label">Экосистема KiberБАЗА</div>' +
              (config.ecosystemLinks || []).map(function (item) {
                var logoHtml = item.iconPath
                  ? '<img class="nav-eco-logo" src="' + utils.escapeHtml(item.iconPath) + '" alt="" width="20" height="20">'
                  : '';
                return '<a class="mobile-nav-link" href="' + utils.escapeHtml(item.url) + '" target="_blank" rel="noopener noreferrer">' +
                  '<span class="mobile-nav-link-main">' + logoHtml + '<span>' + utils.escapeHtml(item.label) + '</span></span>' +
                  utils.icon('external-link', 'icon--xs') +
                  '</a>';
              }).join('') +
            '</div>' +
          '</div>' +
        '</div>' +
      '</header>';

    var themeBtn = document.getElementById('theme-toggle');
    if (themeBtn) {
      themeBtn.addEventListener('click', function () {
        var nextTheme = utils.toggleTheme();
        themeBtn.innerHTML = renderThemeIcon(nextTheme);
        var label = getThemeButtonTitle(nextTheme);
        themeBtn.setAttribute('aria-label', label);
        themeBtn.setAttribute('title', label);
        var metaTheme = document.querySelector('meta[name="theme-color"]');
        if (metaTheme) {
          metaTheme.setAttribute('content', nextTheme === 'dark' ? '#0e1e32' : '#FFFFFF');
        }
      });
    }

    var menuBtn = document.getElementById('mobile-menu-toggle');
    var drawer = document.getElementById('mobile-nav-drawer');
    if (menuBtn && drawer) {
      function closeMobileMenu(restoreFocus) {
        if (drawer.hidden) return;
        drawer.hidden = true;
        menuBtn.setAttribute('aria-expanded', 'false');
        menuBtn.setAttribute('aria-label', 'Открыть меню');
        menuBtn.innerHTML = utils.icon('menu');
        if (restoreFocus) {
          menuBtn.focus();
        }
      }

      menuBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        var isOpen = !drawer.hidden;
        if (isOpen) {
          closeMobileMenu(false);
        } else {
          drawer.hidden = false;
          menuBtn.setAttribute('aria-expanded', 'true');
          menuBtn.setAttribute('aria-label', 'Закрыть меню');
          menuBtn.innerHTML = utils.icon('x');
        }
      });

      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && !drawer.hidden) {
          closeMobileMenu(true);
        }
      });

      document.addEventListener('click', function (e) {
        if (!drawer.hidden && !e.target.closest('.site-header')) {
          closeMobileMenu(false);
        }
      });

      window.addEventListener('resize', function () {
        if (window.innerWidth > 960 && !drawer.hidden) {
          closeMobileMenu(false);
        }
      });
    }
  }

  function renderFooter() {
    var mount = document.getElementById('app-footer');
    if (!mount || !data) {
      return;
    }

    var config = data.config;
    mount.innerHTML =
      '<footer class="site-footer">' +
        '<div class="footer-inner">' +
          '<div class="footer-cta">' +
            '<span>Не нашли симптом?</span>' +
            '<a class="footer-link" href="report.html">Сформировать заявку ' + utils.icon('arrow-right', 'icon--xs') + '</a>' +
          '</div>' +
          '<div class="footer-meta">' +
            '<span>' + utils.escapeHtml(config.appName) + '</span>' +
            '<span class="meta-dot" aria-hidden="true">·</span>' +
            '<span>' + utils.escapeHtml(config.version) + '</span>' +
            '<span class="meta-dot" aria-hidden="true">·</span>' +
            '<span>Работает офлайн</span>' +
          '</div>' +
        '</div>' +
      '</footer>';
  }

  document.addEventListener('DOMContentLoaded', function () {
    var activePage = (document.body && document.body.dataset.page) || 'home';
    renderHeader(activePage);
    renderFooter();
  });
})();
