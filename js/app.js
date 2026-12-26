/* ==========================================================================
   سور الأزبكية — التطبيق الرئيسي وتوجيه الصفحات والتفاعلات
   Classic browser global: window.LibraryApp
   ========================================================================== */
(function (window, document) {
  'use strict';

  var Icons = window.LibraryIcons;
  var Search = window.LibrarySearch;
  var Catalog = window.LibraryCatalog;
  var Storage = window.LibraryStorage;
  var PDF = window.LibraryPDF;
  var UI = window.LibraryComponents;

  var esc = Search ? Search.escapeHtml : function (s) { return String(s || ''); };

  var headerEl = document.getElementById('site-header');
  var mainEl = document.getElementById('main-content');
  var footerEl = document.getElementById('site-footer');
  var overlayEl = document.getElementById('overlay-root');
  var toastEl = document.getElementById('toast-root');

  // Active state per section page (persists smoothly while adjusting filters)
  var sectionFilters = {
    arabic: { genreId: 'all', eraId: 'all', country: 'all', language: 'all', query: '', sortBy: 'importance' },
    world: { genreId: 'all', eraId: 'all', country: 'all', language: 'all', query: '', sortBy: 'importance' }
  };

  var authorGenreFilter = {};
  var savedFilter = { sectionId: 'all', genreId: 'all' };
  var guideFilter = { sectionId: 'all', status: 'all', query: '' };
  var listLimits = { section: 60, searchAuthors: 48, searchWorks: 48, guide: 100, authorWorks: 48 };
  function moreButton(kind, shown, total) {
    if (shown >= total) return '';
    return '<div style="text-align:center;margin-top:var(--space-8);"><button type="button" class="btn btn--secondary" data-action="show-more" data-kind="' + kind + '">عرض المزيد (' + shown + ' من ' + total + ')</button></div>';
  }
  var currentRoute = { name: 'home' };

  // =========================================================================
  // Lazy full-catalogue data (~13MB hindawi/gharb/harvest files).
  // Homepage paints from the base catalogue only; the rest loads on first
  // search focus/typing, opening search, or navigating to any non-home route.
  // =========================================================================
  var DEFERRED_DATA = [
    'js/data/hindawi-1.js','js/data/hindawi-2.js','js/data/hindawi-3.js','js/data/hindawi-4.js',
    'js/data/gharb-1.js','js/data/gharb-2.js','js/data/gharb-3.js','js/data/gharb-4.js',
    'js/data/gharb-5.js','js/data/gharb-6.js','js/data/gharb-7.js','js/data/gharb-8.js',
    'js/data/harvest-1.js','js/data/harvest-2.js','js/data/harvest-3.js','js/data/harvest-4.js',
    'js/data/harvest-5.js','js/data/harvest-6.js','js/data/harvest-7.js'
  ];
  var fullDataState = 'idle'; // idle | loading | ready | failed
  var fullDataWaiters = [];
  function ensureFullData() {
    if (fullDataState === 'ready') return Promise.resolve(true);
    if (fullDataState === 'loading') return new Promise(function (res) { fullDataWaiters.push(res); });
    fullDataState = 'loading';
    var done = 0, failed = 0;
    return new Promise(function (resolve) {
      fullDataWaiters.push(resolve);
      DEFERRED_DATA.forEach(function (src) {
        var el = document.createElement('script');
        el.src = src;
        el.async = false; // preserve order
        el.onload = el.onerror = function (ev) {
          if (ev && ev.type === 'error') failed++;
          if (++done === DEFERRED_DATA.length) {
            fullDataState = failed ? 'failed' : 'ready';
            if (Catalog && Catalog.rebuild) Catalog.rebuild();
            var waiters = fullDataWaiters; fullDataWaiters = [];
            waiters.forEach(function (r) { r(fullDataState === 'ready'); });
          }
        };
        document.head.appendChild(el);
      });
    });
  }
  function dataLoadingHtml() {
    return '<section class="page-section"><div class="container"><div class="empty-state">' +
      '<span class="empty-state__icon">' + Icons.bookOpen({ size: 30 }) + '</span>' +
      '<h1 class="empty-state__title">جارٍ تحميل فهرس السور…</h1>' +
      '<p class="empty-state__desc">لحظات ويكتمل تحميل كل الكتب والمؤلفين.</p></div></div></section>';
  }
  var activeOverlay = null;
  var lastFocusedEl = null;

  // Hidden reusable file picker for local PDF attachment
  var filePicker = document.createElement('input');
  filePicker.type = 'file';
  filePicker.accept = 'application/pdf,.pdf';
  filePicker.style.display = 'none';
  document.body.appendChild(filePicker);
  var pendingAttachTarget = null;

  filePicker.addEventListener('change', function () {
    var file = filePicker.files && filePicker.files[0];
    filePicker.value = '';
    if (!file || !pendingAttachTarget) return;
    PDF.attachLocalFile(pendingAttachTarget.workId, pendingAttachTarget.slot, file);
    showToast('تم ربط الملف للمعاينة والتحميل: ' + file.name, 'success');
    pendingAttachTarget = null;
    if (currentRoute.name === 'work' || currentRoute.name === 'guide') {
      renderCurrentRoute(false);
    }
  });

  // =========================================================================
  // Toast notifications
  // =========================================================================
  function showToast(message, type) {
    if (!toastEl) return;
    var el = document.createElement('div');
    el.className = 'toast' + (type ? ' toast--' + type : '');
    el.setAttribute('role', 'status');
    var icon = type === 'success'
      ? Icons.checkCircle({ size: 18 })
      : (type === 'error' ? Icons.alertCircle({ size: 18 }) : Icons.info({ size: 18 }));
    el.innerHTML = icon + '<span>' + esc(message) + '</span>';
    toastEl.appendChild(el);
    window.setTimeout(function () {
      el.style.opacity = '0';
      el.style.transform = 'translateY(8px)';
      el.style.transition = 'opacity 220ms ease, transform 220ms ease';
      window.setTimeout(function () {
        if (el.parentNode) el.parentNode.removeChild(el);
      }, 240);
    }, 3200);
  }

  // =========================================================================
  // Hash Router
  // =========================================================================
  function parseRoute() {
    var raw = (window.location.hash || '#/').replace(/^#/, '');
    var qIdx = raw.indexOf('?');
    var pathPart = qIdx === -1 ? raw : raw.slice(0, qIdx);
    var queryPart = qIdx === -1 ? '' : raw.slice(qIdx + 1);
    var params = {};
    if (queryPart) {
      queryPart.split('&').forEach(function (pair) {
        if (!pair) return;
        var kv = pair.split('=');
        params[decodeURIComponent(kv[0])] = decodeURIComponent((kv[1] || '').replace(/\+/g, ' '));
      });
    }

    var cleanPath = pathPart.replace(/^\/+|\/+$/g, '');
    if (!cleanPath) return { name: 'home', params: params };

    var segs = cleanPath.split('/').map(decodeURIComponent);
    if (segs[0] === 'section' && (segs[1] === 'arabic' || segs[1] === 'world')) {
      return {
        name: 'section',
        sectionId: segs[1],
        genreId: segs[2] && Catalog.getGenre(segs[2]) ? segs[2] : null,
        params: params
      };
    }
    if (segs[0] === 'author' && segs[1]) {
      return { name: 'author', authorId: segs[1], params: params };
    }
    if (segs[0] === 'work' && segs[1]) {
      return { name: 'work', workId: segs[1], params: params };
    }
    if (segs[0] === 'search') {
      return { name: 'search', params: params };
    }
    if (segs[0] === 'saved') {
      return { name: 'saved', params: params };
    }
    if (segs[0] === 'guide') {
      return { name: 'guide', params: params };
    }
    return { name: 'notfound', path: cleanPath, params: params };
  }

  function updateDocumentTitle(title) {
    document.title = title ? title + ' — سور الأزبكية' : 'سور الأزبكية — أي كتاب ببلاش';
  }

  // =========================================================================
  // Overlays (Search / Guide / Drawer / Confirm)
  // =========================================================================
  function openOverlay(type, html) {
    lastFocusedEl = document.activeElement;
    activeOverlay = type;
    overlayEl.innerHTML = html;
    document.body.style.overflow = 'hidden';
    if (type === 'search') {
      var input = document.getElementById('search-modal-input');
      if (input) window.setTimeout(function () { input.focus(); }, 20);
    }
  }

  function closeOverlay() {
    if (!activeOverlay) return;
    activeOverlay = null;
    overlayEl.innerHTML = '';
    document.body.style.overflow = '';
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      try { lastFocusedEl.focus(); } catch (e) { /* noop */ }
    }
  }

  // =========================================================================
  // Page Renderers
  // =========================================================================

  // مجموعة أدباء الصفحة الرئيسية: 20 أديبًا بالضبط، كلهم بصورة.
  // تبدأ بالمميّزين (نجيب محفوظ أولهم) بالتناوب عربي/عالمي كما كانت،
  // ثم تُستكمل بالأعلى أهمية وتأثيرًا ممن لهم صورة، بالتناوب بين القسمين.
  function getHomeFeaturedAuthors() {
    var TARGET = 20;
    var picks = Catalog.getFeaturedAuthors().filter(function (a) {
      return a.portraitSrc && typeof a.portraitSrc === 'string';
    });
    var picked = {};
    picks.forEach(function (a) { picked[a.id] = true; });

    var queues = ['arabic', 'world'].map(function (sectionId) {
      return Catalog.getAuthors({ sectionId: sectionId }).filter(function (a) {
        return !picked[a.id] && a.portraitSrc && typeof a.portraitSrc === 'string';
      });
    });

    while (picks.length < TARGET && (queues[0].length || queues[1].length)) {
      for (var i = 0; i < queues.length && picks.length < TARGET; i++) {
        if (queues[i].length) picks.push(queues[i].shift());
      }
    }
    return picks.slice(0, TARGET);
  }

  function renderHomePage() {
    updateDocumentTitle('');
    var stats = Catalog.getStats();
    var genres = (Catalog.meta && Catalog.meta.genres) || [];
    var featuredAuthors = getHomeFeaturedAuthors();
    var featuredWorks = Catalog.getFeaturedWorks(8);

    var popularChips = ['نجيب محفوظ', 'طه حسين', 'دوستويفسكي', 'شكسبير', 'محمود درويش', 'ماركيز'];

    return (
      '<section class="hero">' +
        '<div class="hero__media">' +
          '<img class="hero__img" src="assets/images/hero-library.jpg" alt="" />' +
          '<div class="hero__scrim"></div>' +
        '</div>' +
        '<div class="container hero__inner hero-layout">' +
          '<div class="hero__content">' +
            '<div class="hero__eyebrow">أي كتاب ببلاش</div>' +
            '<h1 class="hero__title">الأدب العربي والعالمي في مكان واحد</h1>' +
            '<p class="hero__lead">ابحث عن العمل أو المؤلف، وافتح صفحة الكتاب، وحمّل النسخة الكاملة PDF بضغطة واحدة دون مغادرة السور.</p>' +
          '<div class="hero-marquee" aria-label="أغلفة مختارة من سور الأزبكية">' +
            '<div class="hero-marquee-track">' +
              '<a class="hero-marquee-book" href="#/work/h85847308"><img src="assets/fan/qasr-al-shawq.jpg" alt="غلاف قصر الشوق" loading="lazy" /></a>' +
              '<a class="hero-marquee-book" href="#/work/g61345-1"><img src="assets/fan/kalimat-al-sirr.jpg" alt="غلاف كلمة السر" loading="lazy" /></a>' +
              '<a class="hero-marquee-book" href="#/work/g118943-1"><img src="assets/fan/al-komedia-al-ilahiya-al-jahim.jpg" alt="غلاف الكوميديا الإلهية: الجحيم" loading="lazy" /></a>' +
              '<a class="hero-marquee-book" href="#/work/g672-1"><img src="assets/fan/al-fil-al-azraq.jpg" alt="غلاف الفيل الأزرق" loading="lazy" /></a>' +
              '<a class="hero-marquee-book" href="#/work/love-in-the-time-of-cholera"><img src="assets/fan/al-hubb-fi-zaman-al-kolera.jpg" alt="غلاف الحب في زمن الكوليرا" loading="lazy" /></a>' +
              '<a class="hero-marquee-book" href="#/work/awlad-haratina"><img src="assets/fan/awlad-haratina.jpg" alt="غلاف أولاد حارتنا" loading="lazy" /></a>' +
              '<a class="hero-marquee-book" href="#/work/g463-1"><img src="assets/fan/omaret-yacoubian.jpg" alt="غلاف عمارة يعقوبيان" loading="lazy" /></a>' +
              '<a class="hero-marquee-book" href="#/work/g2701-1"><img src="assets/fan/ard-zikola.jpg" alt="غلاف أرض زيكولا" loading="lazy" /></a>' +
              '<a class="hero-marquee-book" href="#/work/g495-1"><img src="assets/fan/al-khimiayi.jpg" alt="غلاف الخيميائي" loading="lazy" /></a>' +
              '<a class="hero-marquee-book" href="#/work/g3935-1"><img src="assets/fan/harry-potter.jpg" alt="غلاف هاري بوتر وحجر الفيلسوف" loading="lazy" /></a>' +
              '<a class="hero-marquee-book" href="#/work/g1016-1"><img src="assets/fan/shifrat-davinci.jpg" alt="غلاف شيفرة دافنشي" loading="lazy" /></a>' +
              '<a class="hero-marquee-book" href="#/work/g309-1"><img src="assets/fan/qawaed-al-ishq.jpg" alt="غلاف قواعد العشق الأربعون" loading="lazy" /></a>' +
              '<a class="hero-marquee-book" href="#/work/one-hundred-years-of-solitude"><img src="assets/fan/miat-aam.jpg" alt="غلاف مئة عام من العزلة" loading="lazy" /></a>' +
              '<a class="hero-marquee-book" href="#/work/g29912-1"><img src="assets/fan/al-amir-al-saghir.jpg" alt="غلاف الأمير الصغير" loading="lazy" /></a>' +
              '<a class="hero-marquee-book" href="#/work/nineteen-eighty-four"><img src="assets/fan/1984.jpg" alt="غلاف 1984" loading="lazy" /></a>' +
              '<a class="hero-marquee-book" href="#/work/h85847308" aria-hidden="true" tabindex="-1"><img src="assets/fan/qasr-al-shawq.jpg" alt="" loading="lazy" /></a>' +
              '<a class="hero-marquee-book" href="#/work/g61345-1" aria-hidden="true" tabindex="-1"><img src="assets/fan/kalimat-al-sirr.jpg" alt="" loading="lazy" /></a>' +
              '<a class="hero-marquee-book" href="#/work/g118943-1" aria-hidden="true" tabindex="-1"><img src="assets/fan/al-komedia-al-ilahiya-al-jahim.jpg" alt="" loading="lazy" /></a>' +
              '<a class="hero-marquee-book" href="#/work/g672-1" aria-hidden="true" tabindex="-1"><img src="assets/fan/al-fil-al-azraq.jpg" alt="" loading="lazy" /></a>' +
              '<a class="hero-marquee-book" href="#/work/love-in-the-time-of-cholera" aria-hidden="true" tabindex="-1"><img src="assets/fan/al-hubb-fi-zaman-al-kolera.jpg" alt="" loading="lazy" /></a>' +
              '<a class="hero-marquee-book" href="#/work/awlad-haratina" aria-hidden="true" tabindex="-1"><img src="assets/fan/awlad-haratina.jpg" alt="" loading="lazy" /></a>' +
              '<a class="hero-marquee-book" href="#/work/g463-1" aria-hidden="true" tabindex="-1"><img src="assets/fan/omaret-yacoubian.jpg" alt="" loading="lazy" /></a>' +
              '<a class="hero-marquee-book" href="#/work/g2701-1" aria-hidden="true" tabindex="-1"><img src="assets/fan/ard-zikola.jpg" alt="" loading="lazy" /></a>' +
              '<a class="hero-marquee-book" href="#/work/g495-1" aria-hidden="true" tabindex="-1"><img src="assets/fan/al-khimiayi.jpg" alt="" loading="lazy" /></a>' +
              '<a class="hero-marquee-book" href="#/work/g3935-1" aria-hidden="true" tabindex="-1"><img src="assets/fan/harry-potter.jpg" alt="" loading="lazy" /></a>' +
              '<a class="hero-marquee-book" href="#/work/g1016-1" aria-hidden="true" tabindex="-1"><img src="assets/fan/shifrat-davinci.jpg" alt="" loading="lazy" /></a>' +
              '<a class="hero-marquee-book" href="#/work/g309-1" aria-hidden="true" tabindex="-1"><img src="assets/fan/qawaed-al-ishq.jpg" alt="" loading="lazy" /></a>' +
              '<a class="hero-marquee-book" href="#/work/one-hundred-years-of-solitude" aria-hidden="true" tabindex="-1"><img src="assets/fan/miat-aam.jpg" alt="" loading="lazy" /></a>' +
              '<a class="hero-marquee-book" href="#/work/g29912-1" aria-hidden="true" tabindex="-1"><img src="assets/fan/al-amir-al-saghir.jpg" alt="" loading="lazy" /></a>' +
              '<a class="hero-marquee-book" href="#/work/nineteen-eighty-four" aria-hidden="true" tabindex="-1"><img src="assets/fan/1984.jpg" alt="" loading="lazy" /></a>' +
            '</div>' +
            '<div class="hero-marquee-badge"><strong>' + stats.totalWorks + '</strong><span>عملًا للتحميل المباشر</span></div>' +
          '</div>' +
            '<form class="hero-search" data-action="hero-search-form" autocomplete="off">' +
              '<div class="hero-search__box">' +
                '<span class="hero-search__icon">' + Icons.search({ size: 20 }) + '</span>' +
                '<input id="hero-search-input" class="hero-search__input" type="search" placeholder="ابحث عن أديب، رواية، مسرحية، ديوان أو كتاب فكري..." aria-label="البحث في سور الأزبكية" />' +
                '<button type="submit" class="hero-search__submit">بحث</button>' +
              '</div>' +
              '<div id="hero-search-dropdown"></div>' +
            '</form>' +
            '<div class="hero-chips">' +
              '<span class="hero-chips__label">الأكثر بحثاً:</span>' +
              popularChips.map(function (c) {
                return '<a class="hero-chip" href="#/search?q=' + encodeURIComponent(c) + '">' + esc(c) + '</a>';
              }).join('') +
            '</div>' +
            '<div class="hero-stats">' +
              '<div class="hero-stat"><span class="hero-stat__value">' + stats.totalAuthors + '</span><span class="hero-stat__label">أديباً ومفكراً</span></div>' +
              '<div class="hero-stat"><span class="hero-stat__value">' + stats.totalWorks + '</span><span class="hero-stat__label">عملاً أدبياً</span></div>' +
              '<div class="hero-stat"><span class="hero-stat__value">' + stats.totalGenres + '</span><span class="hero-stat__label">فروع رئيسية</span></div>' +
              '<div class="hero-stat"><span class="hero-stat__value">PDF</span><span class="hero-stat__label">العمل الكامل للتحميل</span></div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>' +

      '<section class="home-section">' +
        '<div class="container">' +
          '<div class="section-header">' +
            '<div class="section-header__kicker">أقسام السور</div>' +
            '<h2 class="section-header__title">بوابتان إلى التراث الأدبي الإنساني</h2>' +
            '<div class="ornament-rule"><span class="ornament-diamond"></span></div>' +
            '<p class="section-header__desc">اختر القسم لتصفّح صور الأدباء مرتّبين حسب الأكثر أهمية وتأثيراً، ثم ادخل صفحة كل أديب لتصفّح أعماله الكاملة.</p>' +
          '</div>' +
          '<div class="portal-grid">' +
            '<a class="portal-card" data-division="arabic" href="#/section/arabic">' +
              '<div class="portal-card__media">' +
                '<img class="portal-card__img" src="assets/images/arabic-literature.jpg" alt="الأدب العربي" loading="lazy" />' +
                '<div class="portal-card__scrim"></div>' +
              '</div>' +
              '<div class="portal-card__body">' +
                '<div class="portal-card__tag">' + Icons.feather({ size: 14 }) + ' القسم الأول</div>' +
                '<h3 class="portal-card__title">الأدب العربي</h3>' +
                '<p class="portal-card__desc">أعلام الأدب المصري الكلاسيكي والحديث ومشاهير الأدباء والمفكرين والشعراء العرب في الرواية والمسرح والفكر والشعر والمذكرات.</p>' +
                '<div class="portal-card__footer">' +
                  '<span class="portal-card__counts">' + esc(UI.formatAuthorsCount(stats.arabic.authorsTotal)) + ' · ' + esc(UI.formatWorksCount(stats.arabic.worksTotal)) + '</span>' +
                  '<span class="portal-card__arrow">دخول القسم ' + Icons.arrowLeft({ size: 16 }) + '</span>' +
                '</div>' +
              '</div>' +
            '</a>' +
            '<a class="portal-card" data-division="world" href="#/section/world">' +
              '<div class="portal-card__media">' +
                '<img class="portal-card__img" src="assets/images/world-literature.jpg" alt="الأدب العالمي" loading="lazy" />' +
                '<div class="portal-card__scrim"></div>' +
              '</div>' +
              '<div class="portal-card__body">' +
                '<div class="portal-card__tag">' + Icons.globe({ size: 14 }) + ' القسم الثاني · تحميل PDF</div>' +
                '<h3 class="portal-card__title">الأدب العالمي</h3>' +
                '<p class="portal-card__desc">أعظم الأدباء العالميين عبر التاريخ، مع زر تحميل PDF في صفحة كل عمل.</p>' +
                '<div class="portal-card__footer">' +
                  '<span class="portal-card__counts">' + esc(UI.formatAuthorsCount(stats.world.authorsTotal)) + ' · ' + esc(UI.formatWorksCount(stats.world.worksTotal)) + '</span>' +
                  '<span class="portal-card__arrow">دخول القسم ' + Icons.arrowLeft({ size: 16 }) + '</span>' +
                '</div>' +
              '</div>' +
            '</a>' +
          '</div>' +
        '</div>' +
      '</section>' +

      '<section class="home-section home-section--tinted">' +
        '<div class="container">' +
          '<div class="section-header">' +
            '<div class="section-header__kicker">الفروع الأدبية الخمسة</div>' +
            '<h2 class="section-header__title">استكشف السور حسب الفرع الأدبي</h2>' +
            '<div class="ornament-rule"><span class="ornament-diamond"></span></div>' +
          '</div>' +
          '<div class="branch-strip">' +
            genres.map(function (g) {
              var workTotal = (stats.arabic.worksByGenre[g.id] || 0) + (stats.world.worksByGenre[g.id] || 0);
              var authTotal = (stats.arabic.authorsByGenre[g.id] || 0) + (stats.world.authorsByGenre[g.id] || 0);
              return (
                '<a class="branch-card" data-branch="' + esc(g.id) + '" href="#/search?genre=' + encodeURIComponent(g.id) + '">' +
                  '<span class="branch-medallion">' + Icons.branchIcon(g.id, { size: 22 }) + '</span>' +
                  '<h3 class="branch-card__title">' + esc(g.titleAr) + '</h3>' +
                  '<span class="branch-card__count">' + esc(UI.formatAuthorsCount(authTotal)) + ' · ' + esc(UI.formatWorksCount(workTotal)) + '</span>' +
                  '<p class="branch-card__subtitle">' + esc(g.descriptionAr) + '</p>' +
                '</a>'
              );
            }).join('') +
          '</div>' +
        '</div>' +
      '</section>' +

      '<section class="home-section">' +
        '<div class="container">' +
          '<div class="section-header">' +
            '<div class="section-header__kicker">مختارات بارزة</div>' +
            '<h2 class="section-header__title">الأكثر أهمية وتأثيراً في السور</h2>' +
            '<div class="ornament-rule"><span class="ornament-diamond"></span></div>' +
          '</div>' +
          '<div class="authors-grid">' +
            featuredAuthors.map(function (a) {
              return UI.renderAuthorCard(a, { showSection: true });
            }).join('') +
          '</div>' +
          '<div style="display:flex;justify-content:center;flex-wrap:wrap;gap:12px;margin-top:var(--space-8);">' +
            '<a class="btn btn--primary" href="#/section/arabic">تصفّح كل أدباء الأدب العربي ' + Icons.arrowLeft({ size: 16 }) + '</a>' +
            '<a class="btn btn--world" href="#/section/world">تصفّح كل أدباء الأدب العالمي ' + Icons.arrowLeft({ size: 16 }) + '</a>' +
          '</div>' +
        '</div>' +
      '</section>' +

      '<section class="home-section home-section--tinted">' +
        '<div class="container">' +
          '<div class="section-header">' +
            '<div class="section-header__kicker">رف المختارات</div>' +
            '<h2 class="section-header__title">روائع خالدة من القسمين</h2>' +
            '<div class="ornament-rule"><span class="ornament-diamond"></span></div>' +
            '<p class="section-header__desc">في صفحة كل عمل زر واضح لتحميل العمل الكامل بصيغة PDF.</p>' +
          '</div>' +
          '<div class="works-grid">' +
            featuredWorks.map(function (w) { return UI.renderWorkCard(w); }).join('') +
          '</div>' +
        '</div>' +
      '</section>'
    );
  }

  function renderSectionPage(sectionId, routeGenreId) {
    var section = Catalog.getSection(sectionId);
    if (!section) return renderNotFoundPage();

    var state = sectionFilters[sectionId];
    if (routeGenreId) {
      state.genreId = routeGenreId;
    }

    var genreMeta = state.genreId !== 'all' ? Catalog.getGenre(state.genreId) : null;
    updateDocumentTitle(section.titleAr + (genreMeta ? ' — ' + genreMeta.titleAr : ''));

    var counts = Catalog.getSectionCounts(sectionId);
    var genres = (Catalog.meta && Catalog.meta.genres) || [];
    var eras = (Catalog.meta && Catalog.meta.eras) || [];
    var countries = Catalog.getSectionCountries(sectionId);
    var languages = sectionId === 'world' ? Catalog.getSectionLanguages(sectionId) : [];

    var filteredAuthors = Catalog.getAuthors({
      sectionId: sectionId,
      genreId: state.genreId,
      eraId: state.eraId,
      country: state.country,
      language: sectionId === 'world' ? state.language : 'all',
      query: state.query,
      sortBy: state.sortBy
    });

    var hasActiveFilters = state.genreId !== 'all' || state.eraId !== 'all' || state.country !== 'all' || state.language !== 'all' || state.query.trim() !== '';

    var chipsHtml = '';
    if (hasActiveFilters) {
      var chipList = [];
      if (state.genreId !== 'all' && genreMeta) {
        chipList.push('<span class="chip chip--filter-active">الفرع: ' + esc(genreMeta.titleAr) + ' <button type="button" class="chip__remove" data-action="clear-section-filter" data-key="genreId" aria-label="إزالة فلتر الفرع">×</button></span>');
      }
      if (state.eraId !== 'all') {
        var eraM = Catalog.getEra(state.eraId);
        chipList.push('<span class="chip chip--filter-active">الحقبة: ' + esc(eraM ? eraM.titleAr : state.eraId) + ' <button type="button" class="chip__remove" data-action="clear-section-filter" data-key="eraId" aria-label="إزالة فلتر الحقبة">×</button></span>');
      }
      if (state.country !== 'all') {
        chipList.push('<span class="chip chip--filter-active">البلد: ' + esc(state.country) + ' <button type="button" class="chip__remove" data-action="clear-section-filter" data-key="country" aria-label="إزالة فلتر البلد">×</button></span>');
      }
      if (sectionId === 'world' && state.language !== 'all') {
        var langM = Catalog.getLanguage(state.language);
        chipList.push('<span class="chip chip--filter-active">اللغة: ' + esc(langM ? langM.labelAr : state.language) + ' <button type="button" class="chip__remove" data-action="clear-section-filter" data-key="language" aria-label="إزالة فلتر اللغة">×</button></span>');
      }
      if (state.query.trim()) {
        chipList.push('<span class="chip chip--filter-active">بحث: ' + esc(state.query.trim()) + ' <button type="button" class="chip__remove" data-action="clear-section-filter" data-key="query" aria-label="إزالة نص البحث">×</button></span>');
      }
      chipsHtml = '<div class="active-filters">' + chipList.join('') +
        '<button type="button" class="btn btn--ghost btn--sm" data-action="reset-section-filters">' + Icons.refresh({ size: 14 }) + ' إعادة ضبط الفلاتر</button>' +
      '</div>';
    }

    var sortLabels = {
      importance: 'الأكثر أهمية وتأثيراً',
      name: 'أبجدياً (أ–ي)',
      birthYearAsc: 'الأقدم ميلاداً',
      birthYearDesc: 'الأحدث ميلاداً',
      workCountDesc: 'الأكثر أعمالاً'
    };

    var gridHtml = filteredAuthors.length
      ? '<div class="authors-grid">' + filteredAuthors.slice(0, listLimits.section).map(function (a) {
          return UI.renderAuthorCard(a, { showRank: state.sortBy === 'importance' });
        }).join('') + '</div>'
      : '<div class="empty-state">' +
          '<span class="empty-state__icon">' + Icons.feather({ size: 28 }) + '</span>' +
          '<h3 class="empty-state__title">لم يُعثر على أدباء مطابقين لهذه التصفية</h3>' +
          '<p class="empty-state__desc">جرّب تغيير الفرع الأدبي أو مسح الفلاتر لاستعراض جميع أعلام القسم.</p>' +
          '<button type="button" class="btn btn--primary" data-action="reset-section-filters">عرض كل الأدباء</button>' +
        '</div>';

    var breadcrumbs = [
      { label: 'الرئيسية', href: '#/' },
      { label: section.titleAr, href: genreMeta ? '#/section/' + sectionId : null }
    ];
    if (genreMeta) breadcrumbs.push({ label: genreMeta.titleAr });

    return (
      '<section class="section-masthead" data-division="' + esc(sectionId) + '">' +
        '<div class="container section-masthead__inner">' +
          UI.renderBreadcrumbs(breadcrumbs) +
          '<div class="section-masthead__kicker">' +
            (sectionId === 'world' ? Icons.globe({ size: 14 }) : Icons.feather({ size: 14 })) +
            ' ' + (sectionId === 'world' ? 'أعمال عالمية للتحميل PDF' : 'المصريون ومشاهير الأدب العربي') +
          '</div>' +
          '<h1 class="section-masthead__title">' + esc(section.titleAr) + (genreMeta ? ' — ' + esc(genreMeta.titleAr) : '') + '</h1>' +
          '<p class="section-masthead__desc">' + esc(genreMeta ? genreMeta.descriptionAr : section.descriptionAr) + '</p>' +
          '<div class="section-masthead__stats">' +
            '<span>' + esc(UI.formatAuthorsCount(counts.authorsTotal)) + '</span>' +
            '<span>' + esc(UI.formatWorksCount(counts.worksTotal)) + '</span>' +
            '<span>5 فروع أدبية</span>' +
            '<span>الترتيب: ' + esc(sortLabels[state.sortBy] || sortLabels.importance) + '</span>' +
          '</div>' +
        '</div>' +
      '</section>' +

      '<div class="branch-tabs-bar">' +
        '<div class="container">' +
          '<div class="branch-tabs" role="tablist" aria-label="الفروع الأدبية">' +
            '<a class="branch-tab' + (state.genreId === 'all' ? ' is-active' : '') + '" role="tab" aria-selected="' + (state.genreId === 'all') + '" href="#/section/' + esc(sectionId) + '" data-action="set-section-genre" data-genre="all">' +
              'الكل <span class="branch-tab__count">' + counts.authorsTotal + '</span>' +
            '</a>' +
            genres.map(function (g) {
              var active = state.genreId === g.id;
              return (
                '<a class="branch-tab' + (active ? ' is-active' : '') + '" data-branch="' + esc(g.id) + '" role="tab" aria-selected="' + active + '" href="#/section/' + esc(sectionId) + '/' + esc(g.id) + '" data-action="set-section-genre" data-genre="' + esc(g.id) + '">' +
                  Icons.branchIcon(g.id, { size: 15 }) + ' ' + esc(g.titleAr) +
                  ' <span class="branch-tab__count">' + (counts.authorsByGenre[g.id] || 0) + '</span>' +
                '</a>'
              );
            }).join('') +
          '</div>' +
        '</div>' +
      '</div>' +

      '<section class="page-section">' +
        '<div class="container">' +
          '<div class="filters-bar">' +
            '<div class="filters-row">' +
              '<div class="filter-field" style="flex:1.4;min-width:210px;">' +
                '<label class="filter-field__label" for="sec-filter-query">تصفية باسم الأديب</label>' +
                '<div class="input-with-icon">' +
                  '<span class="input-with-icon__icon">' + Icons.search({ size: 16 }) + '</span>' +
                  '<input id="sec-filter-query" class="input" type="search" value="' + esc(state.query) + '" placeholder="اكتب اسم الأديب أو البلد..." data-filter-key="query" />' +
                '</div>' +
              '</div>' +
              '<div class="filter-field">' +
                '<label class="filter-field__label" for="sec-filter-sort">الترتيب</label>' +
                '<select id="sec-filter-sort" class="select" data-filter-key="sortBy">' +
                  '<option value="importance"' + (state.sortBy === 'importance' ? ' selected' : '') + '>الأكثر أهمية وتأثيراً</option>' +
                  '<option value="name"' + (state.sortBy === 'name' ? ' selected' : '') + '>أبجدياً (أ–ي)</option>' +
                  '<option value="birthYearAsc"' + (state.sortBy === 'birthYearAsc' ? ' selected' : '') + '>الأقدم ميلاداً</option>' +
                  '<option value="birthYearDesc"' + (state.sortBy === 'birthYearDesc' ? ' selected' : '') + '>الأحدث ميلاداً</option>' +
                  '<option value="workCountDesc"' + (state.sortBy === 'workCountDesc' ? ' selected' : '') + '>الأكثر أعمالاً</option>' +
                '</select>' +
              '</div>' +
              '<div class="filter-field">' +
                '<label class="filter-field__label" for="sec-filter-era">الحقبة الزمنية</label>' +
                '<select id="sec-filter-era" class="select" data-filter-key="eraId">' +
                  '<option value="all">جميع الحقب</option>' +
                  eras.map(function (e) {
                    return '<option value="' + esc(e.id) + '"' + (state.eraId === e.id ? ' selected' : '') + '>' + esc(e.titleAr) + '</option>';
                  }).join('') +
                '</select>' +
              '</div>' +
              '<div class="filter-field">' +
                '<label class="filter-field__label" for="sec-filter-country">البلد</label>' +
                '<select id="sec-filter-country" class="select" data-filter-key="country">' +
                  '<option value="all">جميع البلدان</option>' +
                  countries.map(function (c) {
                    return '<option value="' + esc(c) + '"' + (state.country === c ? ' selected' : '') + '>' + esc(c) + '</option>';
                  }).join('') +
                '</select>' +
              '</div>' +
              (sectionId === 'world' && languages.length
                ? '<div class="filter-field">' +
                    '<label class="filter-field__label" for="sec-filter-lang">اللغة الأصلية</label>' +
                    '<select id="sec-filter-lang" class="select" data-filter-key="language">' +
                      '<option value="all">جميع اللغات</option>' +
                      languages.map(function (l) {
                        return '<option value="' + esc(l.code) + '"' + (state.language === l.code ? ' selected' : '') + '>' + esc(l.labelAr) + '</option>';
                      }).join('') +
                    '</select>' +
                  '</div>'
                : '') +
            '</div>' +
            chipsHtml +
          '</div>' +
          '<div class="results-summary" aria-live="polite">' +
            '<span>عرض <strong>' + filteredAuthors.length + '</strong> ' + (filteredAuthors.length === 1 ? 'أديب' : (filteredAuthors.length === 2 ? 'أديبان' : (filteredAuthors.length <= 10 ? 'أدباء' : 'أديباً'))) + '</span>' +
            '<span style="font-size:0.84rem;">اضغط على صورة الأديب لعرض جميع أعماله</span>' +
          '</div>' +
          gridHtml + moreButton('section', Math.min(listLimits.section, filteredAuthors.length), filteredAuthors.length) +
        '</div>' +
      '</section>'
    );
  }

  function renderAuthorPage(authorId) {
    var author = Catalog.getAuthorById(authorId);
    if (!author) return renderNotFoundPage();

    updateDocumentTitle(author.nameAr);
    var section = Catalog.getSection(author.sectionId);
    var era = Catalog.getEra(author.eraId);
    var lang = author.originalLanguage ? Catalog.getLanguage(author.originalLanguage) : null;
    var allAuthorWorks = Catalog.getWorksByAuthor(author.id, 'all');
    var activeGenre = authorGenreFilter[author.id] || 'all';
    var visibleWorks = Catalog.getWorksByAuthor(author.id, activeGenre);
    var isSavedAuthor = Storage.isAuthorSaved(author.id);

    // Distinct genres represented in this author's works
    var workGenreSet = {};
    allAuthorWorks.forEach(function (w) { workGenreSet[w.genreId] = (workGenreSet[w.genreId] || 0) + 1; });
    var workGenreIds = Object.keys(workGenreSet);

    var genreFilterHtml = workGenreIds.length > 1
      ? '<div class="active-filters" style="margin-bottom:var(--space-6);" role="tablist" aria-label="تصفية أعمال الأديب">' +
          '<button type="button" class="chip' + (activeGenre === 'all' ? ' chip--active' : '') + '" data-action="filter-author-genre" data-author-id="' + esc(author.id) + '" data-genre="all">الكل (' + allAuthorWorks.length + ')</button>' +
          workGenreIds.map(function (gid) {
            var gm = Catalog.getGenre(gid);
            return '<button type="button" class="chip' + (activeGenre === gid ? ' chip--active' : '') + '" data-action="filter-author-genre" data-author-id="' + esc(author.id) + '" data-genre="' + esc(gid) + '">' +
              esc(gm ? gm.titleAr : gid) + ' (' + workGenreSet[gid] + ')</button>';
          }).join('') +
        '</div>'
      : '';

    var quoteHtml = author.quote && author.quote.textAr
      ? '<div class="quote-band">' +
          '<span class="quote-band__mark" aria-hidden="true">«»</span>' +
          '<p class="quote-band__text">«' + esc(author.quote.textAr) + '»</p>' +
          (author.quote.sourceAr ? '<p class="quote-band__cite">— ' + esc(author.quote.sourceAr) + '</p>' : '') +
        '</div>'
      : '';

    var awardsHtml = Array.isArray(author.awardsOrHonors) && author.awardsOrHonors.length
      ? '<div style="margin-top:var(--space-5);">' +
          '<div class="author-meta-item__label" style="margin-bottom:8px;">أبرز التكريمات والألقاب</div>' +
          '<div style="display:flex;flex-wrap:wrap;gap:8px;">' +
            author.awardsOrHonors.map(function (aw) {
              return '<span class="badge badge--brass">' + esc(aw) + '</span>';
            }).join('') +
          '</div>' +
        '</div>'
      : '';

    return (
      '<section class="author-hero">' +
        '<div class="container">' +
          UI.renderBreadcrumbs([
            { label: 'الرئيسية', href: '#/' },
            { label: section ? section.titleAr : '', href: '#/section/' + author.sectionId },
            { label: author.nameAr }
          ]) +
          '<div class="author-hero__grid">' +
            '<div class="author-hero__portrait-col">' +
              UI.renderAuthorPortrait(author, { large: true }) +
            '</div>' +
            '<div class="author-hero__info-col">' +
              '<h1 class="author-hero__name">' + esc(author.nameAr) + '</h1>' +
              (author.nameLatin ? '<div class="author-hero__latin" dir="ltr">' + esc(author.nameLatin) + '</div>' : '') +
              '<div class="author-meta-bar">' +
                (author.lifespanLabel ? '<span>' + esc(author.lifespanLabel) + '</span>' : '') +
                (author.countryAr ? '<span>' + esc(author.countryAr) + '</span>' : '') +
                (era ? '<span>' + esc(era.titleAr || era.labelAr || '') + '</span>' : '') +
                (lang ? '<span>' + esc(lang.labelAr || '') + '</span>' : '') +
                '<span>' + allAuthorWorks.length + ' عمل</span>' +
              '</div>' +
              (author.shortBioAr ? '<p class="author-hero__bio">' + esc(author.shortBioAr) + '</p>' : '') +
              (author.bioAr ? author.bioAr.split('\n\n').map(function (para) { return '<p class="author-hero__bio">' + esc(para) + '</p>'; }).join('') : '') +
              awardsHtml +
              '<div class="author-actions">' +
                '<button type="button" class="btn ' + (isSavedAuthor ? 'btn--primary is-saved' : 'btn--secondary') + '" data-action="toggle-save-author" data-author-id="' + esc(author.id) + '">' +
                  (isSavedAuthor ? Icons.bookmarkFilled({ size: 16 }) : Icons.bookmark({ size: 16 })) +
                  ' ' + (isSavedAuthor ? 'الأديب في مفضلتك' : 'حفظ الأديب في المفضلة') +
                '</button>' +
                '<a class="btn btn--ghost" href="#/section/' + esc(author.sectionId) + '">' + Icons.arrowRight({ size: 16 }) + ' العودة لقسم ' + esc(section ? section.titleAr : '') + '</a>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>' +

      '<section class="page-section">' +
        '<div class="container">' +
          quoteHtml +
          '<div class="section-header" style="text-align:start;margin-bottom:var(--space-6);">' +
            '<div class="section-header__kicker">الأعمال الكاملة في السور</div>' +
            '<h2 class="section-header__title">أعمال ' + esc(author.nameAr) + ' (' + visibleWorks.length + ')</h2>' +
            (author.sectionId === 'world'
              ? '<p class="section-header__desc" style="margin:6px 0 0;">اختر أي عمل للدخول إلى صفحته وتحميله بصيغة PDF.</p>'
              : '<p class="section-header__desc" style="margin:6px 0 0;">اختر أي عمل للدخول إلى صفحته وتحميله بصيغة PDF.</p>') +
          '</div>' +
          genreFilterHtml +
          (visibleWorks.length
            ? '<div class="works-grid">' + visibleWorks.slice(0, listLimits.authorWorks).map(function (w) { return UI.renderWorkCard(w); }).join('') + '</div>' + moreButton('authorWorks', Math.min(listLimits.authorWorks, visibleWorks.length), visibleWorks.length)
            : '<div class="empty-state"><h3 class="empty-state__title">لا توجد أعمال مسجّلة في هذا الفرع</h3><button type="button" class="btn btn--secondary" data-action="filter-author-genre" data-author-id="' + esc(author.id) + '" data-genre="all">عرض جميع الأعمال</button></div>') +
        '</div>' +
      '</section>'
    );
  }

  function renderWorkPage(workId) {
    var work = Catalog.getWorkById(workId);
    if (!work) return renderNotFoundPage();

    var author = Catalog.getAuthorById(work.authorId);
    var section = Catalog.getSection(work.sectionId);
    var genre = Catalog.getGenre(work.genreId);
    var isWorld = work.sectionId === 'world';
    var isSaved = Storage.isWorkSaved(work.id);
    var personalNote = Storage.getNote(work.id);
    var arRes = PDF.getResource(work, 'arabic');
    var related = Catalog.getRelatedWorks(work, 4);

    updateDocumentTitle(work.titleAr + (author ? ' — ' + author.nameAr : ''));

    var quotesHtml = Array.isArray(work.quotes) && work.quotes.length
      ? '<div class="quote-band">' +
          '<span class="quote-band__mark" aria-hidden="true">«»</span>' +
          work.quotes.map(function (q) {
            return '<p class="quote-band__text">«' + esc(q.textAr) + '»</p>' +
              (q.originalText ? '<p class="quote-band__cite ltr-isolate" style="font-family:var(--font-ltr-serif);font-style:italic;">' + esc(q.originalText) + '</p>' : '');
          }).join('') +
        '</div>'
      : '';

    var metaCells = [
      { label: 'القسم الرئيسي', value: section ? section.titleAr : '' },
      { label: 'الفرع الأدبي', value: genre ? genre.titleAr : '' },
      { label: 'سنة النشر الأصلية', value: work.publicationYearLabel || String(work.publicationYear || '') },
      { label: 'البلد', value: author ? author.countryAr : '' }
    ];
    if (isWorld) {
      metaCells.push({ label: 'اللغة الأصلية', value: work.originalLanguageLabelAr || work.originalLanguage || '' });
      if (arRes && arRes.translatorAr) {
        metaCells.push({ label: 'الترجمة العربية', value: arRes.translatorAr });
      }
    }

    return (
      '<section class="work-detail">' +
        '<div class="container">' +
          UI.renderBreadcrumbs([
            { label: 'الرئيسية', href: '#/' },
            { label: section ? section.titleAr : '', href: '#/section/' + work.sectionId },
            { label: author ? author.nameAr : '', href: author ? '#/author/' + author.id : null },
            { label: work.titleAr }
          ]) +
          '<div class="work-detail__grid">' +
            '<aside class="work-detail__aside">' +
              UI.renderWorkCover(work, author, { hero: true }) +
              '<div class="work-detail__aside-actions">' + UI.renderPdfDownloadButton(work, 'pdf-download-btn--aside') +
                '<button type="button" class="btn ' + (isSaved ? 'btn--primary is-saved' : 'btn--secondary') + ' btn--block" data-action="toggle-save-work" data-work-id="' + esc(work.id) + '">' +
                  (isSaved ? Icons.bookmarkFilled({ size: 16 }) : Icons.bookmark({ size: 16 })) +
                  ' ' + (isSaved ? 'محفوظ في مكتبتك' : 'حفظ في مكتبتي') +
                '</button>' +
                '<button type="button" class="btn btn--ghost btn--sm btn--block" data-action="copy-text" data-copy="' + esc(window.location.href) + '">' +
                  Icons.share({ size: 15 }) + ' نسخ رابط العمل' +
                '</button>' +
              '</div>' +
            '</aside>' +
            '<div>' +
              '<div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:var(--space-3);">' +
                '<span class="badge badge--' + esc(work.sectionId) + '">' + esc(section ? section.titleAr : '') + '</span>' +
                '<span class="badge badge--branch" data-branch="' + esc(work.genreId) + '">' + esc(genre ? genre.titleAr : '') + '</span>' +
                '<span class="badge badge--brass">' + esc(work.publicationYearLabel || String(work.publicationYear || '')) + '</span>' +
                (isWorld ? '<span class="badge badge--world">' + Icons.globe({ size: 12 }) + ' PDF</span>' : '') +
              '</div>' +
              '<h1 class="work-detail__title">' + esc(work.titleAr) + '</h1>' +
              (isWorld && work.titleOriginal
                ? '<p class="work-detail__original-title ltr-isolate" lang="' + esc(work.originalLanguage || 'en') + '">' + esc(work.titleOriginal) + '</p>'
                : '') +
              (author
                ? '<a class="work-detail__author-link" href="#/author/' + encodeURIComponent(author.id) + '">' +
                    Icons.feather({ size: 16 }) + ' بقلم: ' + esc(author.nameAr) +
                    ' <span style="color:var(--ink-muted);font-weight:400;">(' + esc(author.lifespanLabel || '') + ')</span>' +
                  '</a>'
                : '') +

              UI.renderPdfDownloadSection(work) +

              '<div class="meta-grid">' +
                metaCells.map(function (c) {
                  return '<div class="meta-cell"><div class="meta-cell__label">' + esc(c.label) + '</div><div class="meta-cell__value">' + esc(c.value) + '</div></div>';
                }).join('') +
              '</div>' +

              quotesHtml +

              '<div class="detail-block">' +
                '<h2 class="detail-block__title">ملاحظاتي الشخصية على العمل</h2>' +
                '<textarea id="personal-note-input" class="textarea" placeholder="اكتب خواطرك، مقتبساتك أو ملاحظات القراءة... تُحفظ محلياً في متصفحك.">' + esc(personalNote) + '</textarea>' +
                '<div class="note-editor__actions">' +
                  '<button type="button" class="btn btn--primary btn--sm" data-action="save-personal-note" data-work-id="' + esc(work.id) + '">' + Icons.check({ size: 15 }) + ' حفظ الملاحظة</button>' +
                  '<span id="note-editor-status" class="note-editor__status">' + (personalNote ? 'ملاحظة محفوظة محلياً' : '') + '</span>' +
                '</div>' +
              '</div>' +
            '</div>' +
          '</div>' +

          (related.length
            ? '<div class="related-section">' +
                '<div class="section-header" style="text-align:start;margin-bottom:var(--space-6);">' +
                  '<div class="section-header__kicker">مقترحات القراءة</div>' +
                  '<h2 class="section-header__title">أعمال ذات صلة</h2>' +
                '</div>' +
                '<div class="works-grid">' + related.map(function (rw) { return UI.renderWorkCard(rw); }).join('') + '</div>' +
              '</div>'
            : '') +
        '</div>' +
      '</section>'
    );
  }

  function renderSearchPage(params) {
    var q = (params && params.q) || '';
    var sectionId = (params && params.section) || 'all';
    var genreId = (params && params.genre) || 'all';
    var tab = (params && params.tab) || 'all';
    updateDocumentTitle(q ? 'نتائج البحث: ' + q : 'البحث والتصفح حسب الفروع');

    var genres = (Catalog.meta && Catalog.meta.genres) || [];
    var authors = Catalog.getAuthors({ sectionId: sectionId, genreId: genreId, query: q, sortBy: 'importance' });
    var works = Catalog.getWorks({ sectionId: sectionId, genreId: genreId, query: q });

    var genreTitle = genreId !== 'all' && Catalog.getGenre(genreId) ? Catalog.getGenre(genreId).titleAr : '';

    return (
      '<section class="section-masthead">' +
        '<div class="container section-masthead__inner">' +
          UI.renderBreadcrumbs([{ label: 'الرئيسية', href: '#/' }, { label: genreTitle ? 'فرع ' + genreTitle : 'البحث في السور' }]) +
          '<h1 class="section-masthead__title">' + (genreTitle ? 'استكشاف فرع: ' + esc(genreTitle) : 'البحث الشامل في السور') + '</h1>' +
          '<p class="section-masthead__desc">ابحث عبر الأدب العربي والأدب العالمي بالعربية أو بعنوان العمل الأصلي (مع تجاهل التشكيل والهمزات تلقائياً).</p>' +
        '</div>' +
      '</section>' +
      '<section class="page-section">' +
        '<div class="container">' +
          '<div class="filters-bar">' +
            '<form class="search-page-form" data-action="search-page-form">' +
              '<div class="input-with-icon">' +
                '<span class="input-with-icon__icon">' + Icons.search({ size: 18 }) + '</span>' +
                '<input id="search-page-input" class="input" type="search" value="' + esc(q) + '" placeholder="ابحث عن أديب، رواية، مسرحية، فكر، شعر، مذكرات..." />' +
              '</div>' +
              '<button type="submit" class="btn btn--primary">بحث</button>' +
            '</form>' +
            '<div class="filters-row" style="margin-top:var(--space-4);">' +
              '<div class="segmented" role="group" aria-label="تصفية القسم">' +
                '<button type="button" class="segmented__btn' + (sectionId === 'all' ? ' is-active' : '') + '" data-action="search-filter" data-param="section" data-value="all">القسمين معاً</button>' +
                '<button type="button" class="segmented__btn' + (sectionId === 'arabic' ? ' is-active' : '') + '" data-action="search-filter" data-param="section" data-value="arabic">الأدب العربي</button>' +
                '<button type="button" class="segmented__btn' + (sectionId === 'world' ? ' is-active' : '') + '" data-action="search-filter" data-param="section" data-value="world">الأدب العالمي</button>' +
              '</div>' +
              '<div style="display:flex;flex-wrap:wrap;gap:6px;">' +
                '<button type="button" class="chip' + (genreId === 'all' ? ' chip--active' : '') + '" data-action="search-filter" data-param="genre" data-value="all">كل الفروع</button>' +
                genres.map(function (g) {
                  return '<button type="button" class="chip' + (genreId === g.id ? ' chip--active' : '') + '" data-action="search-filter" data-param="genre" data-value="' + esc(g.id) + '">' + esc(g.titleAr) + '</button>';
                }).join('') +
              '</div>' +
            '</div>' +
          '</div>' +

          '<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;margin-bottom:var(--space-6);">' +
            '<div class="segmented">' +
              '<button type="button" class="segmented__btn' + (tab === 'all' ? ' is-active' : '') + '" data-action="search-filter" data-param="tab" data-value="all">الكل (' + (authors.length + works.length) + ')</button>' +
              '<button type="button" class="segmented__btn' + (tab === 'authors' ? ' is-active' : '') + '" data-action="search-filter" data-param="tab" data-value="authors">الأدباء (' + authors.length + ')</button>' +
              '<button type="button" class="segmented__btn' + (tab === 'works' ? ' is-active' : '') + '" data-action="search-filter" data-param="tab" data-value="works">الأعمال (' + works.length + ')</button>' +
            '</div>' +
            '<span style="color:var(--ink-muted);font-size:0.875rem;">الأدباء مرتّبون حسب الأكثر أهمية وتأثيراً</span>' +
          '</div>' +

          ((authors.length === 0 && works.length === 0)
            ? '<div class="empty-state">' +
                '<span class="empty-state__icon">' + Icons.search({ size: 28 }) + '</span>' +
                '<h3 class="empty-state__title">لا توجد نتائج مطابقة</h3>' +
                '<p class="empty-state__desc">جرّب كلمات أقصر أو ابحث باسم المؤلف أو العنوان الأصلي للعمل.</p>' +
                '<a class="btn btn--secondary" href="#/search">مسح البحث</a>' +
              '</div>'
            : ((tab === 'all' || tab === 'authors') && authors.length
                ? '<div style="margin-bottom:var(--space-10);">' +
                    '<h2 style="font-family:var(--font-display);font-size:1.6rem;margin-bottom:var(--space-4);">الأدباء (' + authors.length + ')</h2>' +
                     '<div class="authors-grid">' + authors.slice(0, listLimits.searchAuthors).map(function (a) { return UI.renderAuthorCard(a, { showSection: true, showRank: true }); }).join('') + '</div>' + moreButton('searchAuthors', Math.min(listLimits.searchAuthors, authors.length), authors.length) +
                  '</div>'
                : '') +
              ((tab === 'all' || tab === 'works') && works.length
                ? '<div>' +
                    '<h2 style="font-family:var(--font-display);font-size:1.6rem;margin-bottom:var(--space-4);">الأعمال الأدبية (' + works.length + ')</h2>' +
                     '<div class="works-grid">' + works.slice(0, listLimits.searchWorks).map(function (w) { return UI.renderWorkCard(w); }).join('') + '</div>' + moreButton('searchWorks', Math.min(listLimits.searchWorks, works.length), works.length) +
                  '</div>'
                : '')) +
        '</div>' +
      '</section>'
    );
  }

  function renderSavedPage() {
    updateDocumentTitle('مكتبتي المحفوظة');
    var savedWorkIds = Storage.getSavedWorkIds();
    var savedAuthorIds = Storage.getSavedAuthorIds();
    var notes = Storage.getPersonalNotes();
    var noteEntries = Object.keys(notes).filter(function (k) { return notes[k] && notes[k].trim(); });

    var works = savedWorkIds.map(Catalog.getWorkById).filter(Boolean).filter(function (w) {
      if (savedFilter.sectionId !== 'all' && w.sectionId !== savedFilter.sectionId) return false;
      if (savedFilter.genreId !== 'all' && w.genreId !== savedFilter.genreId) return false;
      return true;
    });
    var authors = savedAuthorIds.map(Catalog.getAuthorById).filter(Boolean);
    var isEmpty = savedWorkIds.length === 0 && savedAuthorIds.length === 0 && noteEntries.length === 0;

    return (
      '<section class="section-masthead">' +
        '<div class="container section-masthead__inner">' +
          UI.renderBreadcrumbs([{ label: 'الرئيسية', href: '#/' }, { label: 'مكتبتي المحفوظة' }]) +
          '<h1 class="section-masthead__title">مكتبتي المحفوظة</h1>' +
          '<p class="section-masthead__desc">تُحفظ قائمتك وملاحظاتك محلياً في متصفحك دون الحاجة لحساب، مع إمكانية التصدير والاستيراد كنسخة احتياطية.</p>' +
        '</div>' +
      '</section>' +
      '<section class="page-section">' +
        '<div class="container">' +
          '<div class="saved-toolbar">' +
            '<div class="segmented">' +
              '<button type="button" class="segmented__btn' + (savedFilter.sectionId === 'all' ? ' is-active' : '') + '" data-action="saved-filter-section" data-value="all">الكل (' + savedWorkIds.length + ')</button>' +
              '<button type="button" class="segmented__btn' + (savedFilter.sectionId === 'arabic' ? ' is-active' : '') + '" data-action="saved-filter-section" data-value="arabic">الأدب العربي</button>' +
              '<button type="button" class="segmented__btn' + (savedFilter.sectionId === 'world' ? ' is-active' : '') + '" data-action="saved-filter-section" data-value="world">الأدب العالمي</button>' +
            '</div>' +
            '<div class="saved-actions">' +
              '<button type="button" class="btn btn--secondary btn--sm" data-action="export-backup">' + Icons.download({ size: 15 }) + ' تصدير نسخة احتياطية</button>' +
              '<button type="button" class="btn btn--ghost btn--sm" data-action="trigger-import-backup">' + Icons.upload({ size: 15 }) + ' استيراد</button>' +
              (!isEmpty ? '<button type="button" class="btn btn--danger btn--sm" data-action="confirm-clear-saved">' + Icons.trash({ size: 15 }) + ' مسح الكل</button>' : '') +
            '</div>' +
          '</div>' +

          (isEmpty
            ? '<div class="empty-state">' +
                '<span class="empty-state__icon">' + Icons.bookmark({ size: 28 }) + '</span>' +
                '<h3 class="empty-state__title">مكتبتك المحفوظة فارغة بعد</h3>' +
                '<p class="empty-state__desc">اضغط على أيقونة الحفظ بجانب أي عمل أو أديب لإضافته إلى قائمة قراءتك الخاصة.</p>' +
                '<div style="display:flex;justify-content:center;gap:12px;flex-wrap:wrap;">' +
                  '<a class="btn btn--primary" href="#/section/arabic">تصفّح الأدب العربي</a>' +
                  '<a class="btn btn--world" href="#/section/world">تصفّح الأدب العالمي</a>' +
                '</div>' +
              '</div>'
            : (works.length
                ? '<div style="margin-bottom:var(--space-10);">' +
                    '<h2 style="font-family:var(--font-display);font-size:1.5rem;margin-bottom:var(--space-4);">الأعمال المحفوظة (' + works.length + ')</h2>' +
                    '<div class="works-grid">' + works.map(function (w) { return UI.renderWorkCard(w); }).join('') + '</div>' +
                  '</div>'
                : '') +
              (authors.length
                ? '<div style="margin-bottom:var(--space-10);">' +
                    '<h2 style="font-family:var(--font-display);font-size:1.5rem;margin-bottom:var(--space-4);">الأدباء المفضّلون (' + authors.length + ')</h2>' +
                    '<div class="authors-grid">' + authors.map(function (a) { return UI.renderAuthorCard(a, { showSection: true }); }).join('') + '</div>' +
                  '</div>'
                : '') +
              (noteEntries.length
                ? '<div>' +
                    '<h2 style="font-family:var(--font-display);font-size:1.5rem;margin-bottom:var(--space-4);">ملاحظات القراءة (' + noteEntries.length + ')</h2>' +
                    '<div class="notes-list">' + noteEntries.map(function (wid) {
                      var w = Catalog.getWorkById(wid);
                      if (!w) return '';
                      return '<div class="note-card">' +
                        '<div style="display:flex;justify-content:space-between;align-items:center;gap:12px;">' +
                          '<a style="font-family:var(--font-display);font-size:1.25rem;font-weight:700;color:var(--brand-link);" href="#/work/' + encodeURIComponent(w.id) + '">' + esc(w.titleAr) + '</a>' +
                          '<a class="btn btn--ghost btn--sm" href="#/work/' + encodeURIComponent(w.id) + '">تعديل</a>' +
                        '</div>' +
                        '<p class="note-card__text">' + esc(notes[wid]) + '</p>' +
                      '</div>';
                    }).join('') + '</div>' +
                  '</div>'
                : '')) +
        '</div>' +
      '</section>'
    );
  }

  function renderGuidePage() {
    updateDocumentTitle('دليل الأعمال');
    var rows = Catalog.allWorks.map(function (w) {
      return { work: w, author: Catalog.getAuthorById(w.authorId), download: w.pdfDownload || null };
    });
    var qNorm = Search.normalizeArabic(guideFilter.query || '');
    var filtered = rows.filter(function (r) {
      if (guideFilter.sectionId !== 'all' && r.work.sectionId !== guideFilter.sectionId) return false;
      if (guideFilter.status === 'ready' && !(r.download && r.download.pdfUrl)) return false;
      if (guideFilter.status === 'pending' && r.download && r.download.pdfUrl) return false;
      if (qNorm && !Search.matchesQuery([r.work.titleAr, r.work.titleOriginal || '', r.author ? r.author.nameAr : '', r.download && r.download.publisher ? r.download.publisher : ''].join(' '), qNorm)) return false;
      return true;
    });
    var ready = rows.filter(function (r) { return r.download && r.download.pdfUrl; }).length;
    return '<section class="section-masthead"><div class="container section-masthead__inner">' +
      UI.renderBreadcrumbs([{ label: 'الرئيسية', href: '#/' }, { label: 'دليل الأعمال' }]) +
      '<h1 class="section-masthead__title">دليل الأعمال</h1>' +
      '<p class="section-masthead__desc">ابحث عن العمل واضغط «حمّل PDF» ليبدأ التحميل مباشرة.</p>' +
      '<div class="section-masthead__stats"><span>' + rows.length + ' عملًا</span><span>' + ready + ' متاحًا للتحميل</span><span>' + (rows.length - ready) + ' غير متاح حاليًا</span></div></div></section>' +
      '<section class="page-section"><div class="container"><div class="filters-bar"><div class="filters-row">' +
      '<div class="filter-field" style="flex:1.5;min-width:220px;"><label class="filter-field__label" for="guide-filter-query">بحث</label><input id="guide-filter-query" class="input" type="search" value="' + esc(guideFilter.query) + '" placeholder="اسم العمل أو المؤلف أو الناشر..." /></div>' +
      '<div class="filter-field"><label class="filter-field__label" for="guide-filter-section">القسم</label><select id="guide-filter-section" class="select"><option value="all"' + (guideFilter.sectionId === 'all' ? ' selected' : '') + '>القسمين</option><option value="arabic"' + (guideFilter.sectionId === 'arabic' ? ' selected' : '') + '>الأدب العربي</option><option value="world"' + (guideFilter.sectionId === 'world' ? ' selected' : '') + '>الأدب العالمي</option></select></div>' +
      '<div class="filter-field"><label class="filter-field__label" for="guide-filter-status">الحالة</label><select id="guide-filter-status" class="select"><option value="all"' + (guideFilter.status === 'all' ? ' selected' : '') + '>الكل</option><option value="ready"' + (guideFilter.status === 'ready' ? ' selected' : '') + '>متاح للتحميل</option><option value="pending"' + (guideFilter.status === 'pending' ? ' selected' : '') + '>غير متاح</option></select></div>' +
      '</div></div><div class="table-wrap"><table class="data-table"><thead><tr><th>العمل</th><th>المؤلف</th><th>الناشر</th><th>التحميل</th></tr></thead><tbody>' +
      filtered.slice(0, listLimits.guide).map(function (r) {
        return '<tr><td><a href="#/work/' + encodeURIComponent(r.work.id) + '">' + esc(r.work.titleAr) + '</a></td><td>' + esc(r.author ? r.author.nameAr : '') + '</td><td>' + esc(r.download && r.download.publisher ? r.download.publisher : '—') + '</td><td>' + UI.renderPdfDownloadButton(r.work, 'pdf-download-btn--small') + '</td></tr>';
      }).join('') + '</tbody></table></div>' + moreButton('guide', Math.min(listLimits.guide, filtered.length), filtered.length) + '</div></section>';
  }

  function renderNotFoundPage() {
    updateDocumentTitle('الصفحة غير موجودة');
    return (
      '<section class="page-section">' +
        '<div class="container">' +
          '<div class="empty-state">' +
            '<span class="empty-state__icon">' + Icons.bookOpen({ size: 30 }) + '</span>' +
            '<h1 class="empty-state__title">الصفحة المطلوبة غير موجودة</h1>' +
            '<p class="empty-state__desc">ربما تغيّر الرابط أو لم يُدرج هذا العمل بعد في السور.</p>' +
            '<div style="display:flex;justify-content:center;gap:12px;flex-wrap:wrap;">' +
              '<a class="btn btn--primary" href="#/">العودة للرئيسية</a>' +
              '<a class="btn btn--secondary" href="#/search">البحث في السور</a>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>'
    );
  }

  // =========================================================================
  // Master Render
  // =========================================================================
  function renderHeaderFooter() {
    if (headerEl) headerEl.innerHTML = UI.renderHeader(currentRoute);
    if (footerEl) footerEl.innerHTML = UI.renderFooter();
  }

  function renderCurrentRoute(scrollToTop) {
    currentRoute = parseRoute();
    renderHeaderFooter();
    if (currentRoute.name !== 'home' && fullDataState !== 'ready') {
      mainEl.innerHTML = dataLoadingHtml();
      ensureFullData().then(function () { renderCurrentRoute(scrollToTop); });
      return;
    }

    var html = '';
    if (currentRoute.name === 'home') {
      html = renderHomePage();
    } else if (currentRoute.name === 'section') {
      html = renderSectionPage(currentRoute.sectionId, currentRoute.genreId);
    } else if (currentRoute.name === 'author') {
      html = renderAuthorPage(currentRoute.authorId);
    } else if (currentRoute.name === 'work') {
      html = renderWorkPage(currentRoute.workId);
    } else if (currentRoute.name === 'search') {
      html = renderSearchPage(currentRoute.params);
    } else if (currentRoute.name === 'saved') {
      html = renderSavedPage();
    } else if (currentRoute.name === 'guide') {
      html = renderGuidePage();
    } else {
      html = renderNotFoundPage();
    }

    mainEl.innerHTML = html;

    // Bind portrait fallback error handlers safely (no inline onerror XSS risk)
    var coverImgs = mainEl.querySelectorAll('img[data-cover-fallback="true"]');
    for (var c = 0; c < coverImgs.length; c++) {
      (function (img) {
        img.addEventListener('error', function () {
          img.hidden = true;
          var fb = img.parentNode && img.parentNode.querySelector('.work-cover__fallback');
          if (fb) fb.hidden = false;
        });
      })(coverImgs[c]);
    }
    var imgs = mainEl.querySelectorAll('img[data-portrait-fallback="true"]');
    for (var i = 0; i < imgs.length; i++) {
      (function (img) {
        img.addEventListener('error', function () {
          var frame = img.parentNode;
          var tpl = frame ? frame.querySelector('.portrait-fallback-tpl') : null;
          if (frame && tpl) {
            frame.innerHTML = tpl.innerHTML;
          }
        }, { once: true });
      })(imgs[i]);
    }

    if (scrollToTop !== false) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }

  function copyToClipboard(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        showToast('تم النسخ بنجاح', 'success');
      }).catch(function () {
        fallbackCopy(text);
      });
    } else {
      fallbackCopy(text);
    }
  }

  function fallbackCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      showToast('تم النسخ بنجاح', 'success');
    } catch (e) {
      showToast('تعذّر النسخ تلقائياً', 'error');
    }
    document.body.removeChild(ta);
  }

  // Backup import helper
  var importPicker = document.createElement('input');
  importPicker.type = 'file';
  importPicker.accept = 'application/json,.json';
  importPicker.style.display = 'none';
  document.body.appendChild(importPicker);

  importPicker.addEventListener('change', function () {
    var file = importPicker.files && importPicker.files[0];
    importPicker.value = '';
    if (!file) return;
    var reader = new FileReader();
    reader.onload = function () {
      var res = Storage.importData(String(reader.result || ''));
      if (res.ok) {
        showToast('تم استيراد قائمتك وملاحظاتك بنجاح', 'success');
        renderCurrentRoute(false);
      } else {
        showToast('تعذّر استيراد الملف: تأكد أنه نسخة احتياطية صالحة', 'error');
      }
    };
    reader.readAsText(file);
  });

  // =========================================================================
  // Event Delegation
  // =========================================================================
  document.addEventListener('click', function (e) {
    var actionEl = e.target.closest('[data-action]');
    if (!actionEl) {
      // Close hero dropdown if clicking outside
      var heroDd = document.getElementById('hero-search-dropdown');
      if (heroDd && !e.target.closest('.hero-search')) {
        heroDd.innerHTML = '';
      }
      return;
    }

    var action = actionEl.getAttribute('data-action');

    if (action === 'toggle-theme') {
      var next = Storage.toggleTheme();
      document.documentElement.setAttribute('data-theme', next);
      renderHeaderFooter();
      showToast(next === 'dark' ? 'تم تفعيل وضع القراءة الليلي' : 'تم تفعيل الوضع النهاري', 'success');
      return;
    }
    if (action === 'open-search') {
      ensureFullData();
      openOverlay('search', UI.renderSearchModal());
      return;
    }
    if (action === 'open-guide-modal') {
      openOverlay('guide', UI.renderGuideModal());
      return;
    }
    if (action === 'open-drawer') {
      openOverlay('drawer', UI.renderDrawer(currentRoute));
      return;
    }
    if (action === 'close-overlay') {
      var isBackdrop = actionEl.classList && (actionEl.classList.contains('modal-backdrop') || actionEl.classList.contains('drawer-backdrop'));
      if (isBackdrop && e.target !== actionEl) return;
      closeOverlay();
      return;
    }
    if (action === 'fill-modal-search') {
      var q = actionEl.getAttribute('data-query') || '';
      var input = document.getElementById('search-modal-input');
      if (input) {
        input.value = q;
        input.dispatchEvent(new Event('input', { bubbles: true }));
        input.focus();
      }
      return;
    }
    if (action === 'show-more') {
      var kind = actionEl.getAttribute('data-kind');
      if (kind && listLimits[kind]) { listLimits[kind] += (kind === 'guide' ? 200 : 48); renderCurrentRoute(false); }
      return;
    }
    if (action === 'toggle-save-work') {
      e.preventDefault();
      var wid = actionEl.getAttribute('data-work-id');
      if (!wid) return;
      var saved = Storage.toggleSavedWork(wid);
      showToast(saved ? 'أُضيف العمل إلى مكتبتك المحفوظة' : 'أُزيل العمل من مكتبتك المحفوظة', saved ? 'success' : '');
      renderCurrentRoute(false);
      return;
    }
    if (action === 'toggle-save-author') {
      var aid = actionEl.getAttribute('data-author-id');
      if (!aid) return;
      var savedAuth = Storage.toggleSavedAuthor(aid);
      showToast(savedAuth ? 'أُضيف الأديب إلى مفضلتك' : 'أُزيل الأديب من مفضلتك', savedAuth ? 'success' : '');
      renderCurrentRoute(false);
      return;
    }
    if (action === 'download-pdf') {
      var dWid = actionEl.getAttribute('data-work-id');
      var w = Catalog.getWorkById(dWid);
      if (!w) return;
      if (PDF.startDownload(w)) {
        actionEl.classList.add('is-started');
        var label = actionEl.querySelector('span');
        if (label) label.textContent = 'بدأ التحميل';
        showToast('بدأ تحميل PDF', 'success');
        window.setTimeout(function () {
          actionEl.classList.remove('is-started');
          if (label) label.textContent = 'حمّل PDF';
        }, 3500);
      } else {
        showToast('نسخة PDF غير متاحة للتحميل حاليًا', 'warning');
      }
      return;
    }
    if (action === 'print-dossier') {
      var pWid = actionEl.getAttribute('data-work-id');
      var pw = Catalog.getWorkById(pWid);
      var pa = pw ? Catalog.getAuthorById(pw.authorId) : null;
      if (pw && pa) {
        showToast('جارٍ تجهيز بطاقة القراءة بصيغة PDF...', 'success');
        PDF.renderPrintDossier(pw, pa, Catalog.meta);
      }
      return;
    }
    if (action === 'attach-local-pdf') {
      pendingAttachTarget = {
        workId: actionEl.getAttribute('data-work-id'),
        slot: actionEl.getAttribute('data-slot') || 'arabic'
      };
      filePicker.click();
      return;
    }
    if (action === 'clear-local-pdf') {
      PDF.clearLocalFile(actionEl.getAttribute('data-work-id'), actionEl.getAttribute('data-slot') || 'arabic');
      showToast('أُزيل ملف المعاينة المحلي', '');
      renderCurrentRoute(false);
      return;
    }
    if (action === 'copy-text') {
      copyToClipboard(actionEl.getAttribute('data-copy') || '');
      return;
    }
    if (action === 'save-personal-note') {
      var nWid = actionEl.getAttribute('data-work-id');
      var ta = document.getElementById('personal-note-input');
      if (nWid && ta) {
        Storage.setNote(nWid, ta.value);
        var st = document.getElementById('note-editor-status');
        if (st) st.textContent = ta.value.trim() ? 'تم الحفظ في متصفحك الآن' : 'تم مسح الملاحظة';
        showToast(ta.value.trim() ? 'حُفظت ملاحظتك الشخصية' : 'مُسحت الملاحظة', 'success');
      }
      return;
    }
    if (action === 'set-section-genre') {
      if (currentRoute.name === 'section') {
        sectionFilters[currentRoute.sectionId].genreId = actionEl.getAttribute('data-genre') || 'all';
      }
      return;
    }
    if (action === 'clear-section-filter') {
      if (currentRoute.name === 'section') {
        var key = actionEl.getAttribute('data-key');
        sectionFilters[currentRoute.sectionId][key] = key === 'query' ? '' : 'all';
        if (key === 'genreId' && currentRoute.genreId) {
          window.location.hash = '#/section/' + currentRoute.sectionId;
          return;
        }
        renderCurrentRoute(false);
      }
      return;
    }
    if (action === 'reset-section-filters') {
      if (currentRoute.name === 'section') {
        sectionFilters[currentRoute.sectionId] = {
          genreId: 'all',
          eraId: 'all',
          country: 'all',
          language: 'all',
          query: '',
          sortBy: 'importance'
        };
        if (currentRoute.genreId) {
          window.location.hash = '#/section/' + currentRoute.sectionId;
          return;
        }
        renderCurrentRoute(false);
      }
      return;
    }
    if (action === 'filter-author-genre') {
      var fAid = actionEl.getAttribute('data-author-id');
      var fGid = actionEl.getAttribute('data-genre') || 'all';
      authorGenreFilter[fAid] = fGid;
      renderCurrentRoute(false);
      return;
    }
    if (action === 'search-filter') {
      var param = actionEl.getAttribute('data-param');
      var val = actionEl.getAttribute('data-value');
      var nextParams = Object.assign({}, currentRoute.params);
      if (val === 'all') delete nextParams[param];
      else nextParams[param] = val;
      var qStr = Object.keys(nextParams).map(function (k) {
        return encodeURIComponent(k) + '=' + encodeURIComponent(nextParams[k]);
      }).join('&');
      window.location.hash = '#/search' + (qStr ? '?' + qStr : '');
      return;
    }
    if (action === 'saved-filter-section') {
      savedFilter.sectionId = actionEl.getAttribute('data-value') || 'all';
      renderCurrentRoute(false);
      return;
    }
    if (action === 'export-backup') {
      var json = Storage.exportData();
      var blob = new Blob([json], { type: 'application/json;charset=utf-8' });
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url;
      a.download = 'literary-library-backup.json';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
      showToast('تم تصدير النسخة الاحتياطية بنجاح', 'success');
      return;
    }
    if (action === 'trigger-import-backup') {
      importPicker.click();
      return;
    }
    if (action === 'confirm-clear-saved') {
      openOverlay(
        'confirm',
        UI.renderConfirmModal(
          'مسح المحفوظات',
          'هل أنت متأكد من مسح جميع الأعمال المحفوظة والأدباء المفضّلين وملاحظاتك الشخصية من هذا المتصفح؟',
          'data-action="execute-clear-saved"'
        )
      );
      return;
    }
    if (action === 'execute-clear-saved') {
      Storage.clearAllSaved();
      closeOverlay();
      showToast('تم مسح قائمتك المحفوظة', '');
      renderCurrentRoute(false);
      return;
    }
  });

  // Search form submissions
  document.addEventListener('submit', function (e) {
    var form = e.target;
    if (form.getAttribute('data-action') === 'hero-search-form') {
      e.preventDefault();
      var val = (document.getElementById('hero-search-input') || {}).value || '';
      if (val.trim()) Storage.addRecentSearch(val.trim());
      window.location.hash = '#/search' + (val.trim() ? '?q=' + encodeURIComponent(val.trim()) : '');
    } else if (form.getAttribute('data-action') === 'search-page-form') {
      e.preventDefault();
      var sVal = (document.getElementById('search-page-input') || {}).value || '';
      if (sVal.trim()) Storage.addRecentSearch(sVal.trim());
      var next = Object.assign({}, currentRoute.params);
      if (sVal.trim()) next.q = sVal.trim();
      else delete next.q;
      var qStr = Object.keys(next).map(function (k) {
        return encodeURIComponent(k) + '=' + encodeURIComponent(next[k]);
      }).join('&');
      window.location.hash = '#/search' + (qStr ? '?' + qStr : '');
    }
  });


  document.addEventListener('focusin', function (e) {
    if (e.target && (e.target.id === 'hero-search-input' || e.target.id === 'search-modal-input' || e.target.id === 'search-page-input')) {
      ensureFullData();
    }
  });

  // Live input handlers
  document.addEventListener('input', function (e) {
    var t = e.target;
    if (t.id === 'hero-search-input') {
      var dd = document.getElementById('hero-search-dropdown');
      if (fullDataState !== 'ready') {
        if (dd) dd.innerHTML = '<div class="search-dropdown"><div class="search-dropdown__empty">جارٍ تحميل فهرس السور…</div></div>';
        ensureFullData().then(function () {
          var input = document.getElementById('hero-search-input');
          var box = document.getElementById('hero-search-dropdown');
          if (input && box && input.value) box.innerHTML = UI.renderSearchDropdown(input.value);
        });
        return;
      }
      if (dd) dd.innerHTML = UI.renderSearchDropdown(t.value);
      return;
    }
    if (t.id === 'search-modal-input') {
      var resBox = document.getElementById('search-modal-results');
      if (resBox) {
        var val = t.value.trim();
        if (!val) {
          resBox.innerHTML = '<div class="search-dropdown__empty">ابدأ الكتابة للبحث الفوري في الأدباء والأعمال...</div>';
          return;
        }
        if (fullDataState !== 'ready') {
          resBox.innerHTML = '<div class="search-dropdown__empty">جارٍ تحميل فهرس السور…</div>';
          ensureFullData().then(function () {
            var input = document.getElementById('search-modal-input');
            if (input && input.value.trim()) input.dispatchEvent(new Event('input', { bubbles: true }));
          });
          return;
        }
        var found = Catalog.searchAll(val, { authorLimit: 5, workLimit: 6 });
        if (!found.authors.length && !found.works.length) {
          resBox.innerHTML = '<div class="search-dropdown__empty">لا توجد نتائج مطابقة لـ «' + esc(val) + '»</div>';
          return;
        }
        var out = '';
        if (found.authors.length) {
          out += '<div class="search-dropdown__group-label">الأدباء</div>';
          out += found.authors.map(function (a) {
            var sec = Catalog.getSection(a.sectionId);
            return '<a class="search-dropdown__item" href="#/author/' + encodeURIComponent(a.id) + '" data-action="close-overlay">' +
              Icons.feather({ size: 16 }) +
              '<div class="search-dropdown__main"><div class="search-dropdown__title">' + esc(a.nameAr) + '</div>' +
              '<div class="search-dropdown__meta">' + esc(sec ? sec.titleAr : '') + ' · ' + esc(a.countryAr || '') + ' · ' + esc(a.lifespanLabel || '') + '</div></div></a>';
          }).join('');
        }
        if (found.works.length) {
          out += '<div class="search-dropdown__group-label">الأعمال الأدبية</div>';
          out += found.works.map(function (w) {
            var au = Catalog.getAuthorById(w.authorId);
            var gm = Catalog.getGenre(w.genreId);
            return '<a class="search-dropdown__item" href="#/work/' + encodeURIComponent(w.id) + '" data-action="close-overlay">' +
              Icons.bookOpen({ size: 16 }) +
              '<div class="search-dropdown__main"><div class="search-dropdown__title">' + esc(w.titleAr) + '</div>' +
              '<div class="search-dropdown__meta">' + esc(au ? au.nameAr : '') + (gm ? ' · ' + esc(gm.titleAr) : '') + ' · PDF' + '</div></div></a>';
          }).join('');
        }
        out += '<div class="search-dropdown__footer"><a class="btn btn--primary btn--sm" href="#/search?q=' + encodeURIComponent(val) + '" data-action="close-overlay">عرض كل النتائج (' + (found.authorsTotal + found.worksTotal) + ')</a></div>';
        resBox.innerHTML = out;
      }
      return;
    }
    if (t.id === 'sec-filter-query' && currentRoute.name === 'section') {
      sectionFilters[currentRoute.sectionId].query = t.value;
      var caret = t.selectionStart;
      renderCurrentRoute(false);
      var refocused = document.getElementById('sec-filter-query');
      if (refocused) {
        refocused.focus();
        try { refocused.setSelectionRange(caret, caret); } catch (err) { /* noop */ }
      }
      return;
    }
    if (t.id === 'guide-filter-query' && currentRoute.name === 'guide') {
      guideFilter.query = t.value;
      var gc = t.selectionStart;
      renderCurrentRoute(false);
      var gref = document.getElementById('guide-filter-query');
      if (gref) {
        gref.focus();
        try { gref.setSelectionRange(gc, gc); } catch (err) { /* noop */ }
      }
    }
  });

  // Select change handlers
  document.addEventListener('change', function (e) {
    var t = e.target;
    if (currentRoute.name === 'section') {
      var key = t.getAttribute('data-filter-key');
      if (key) {
        sectionFilters[currentRoute.sectionId][key] = t.value;
        renderCurrentRoute(false);
      }
    } else if (currentRoute.name === 'guide') {
      if (t.id === 'guide-filter-section') {
        guideFilter.sectionId = t.value;
        renderCurrentRoute(false);
      } else if (t.id === 'guide-filter-status') {
        guideFilter.status = t.value;
        renderCurrentRoute(false);
      }
    }
  });

  // Keyboard shortcuts (Ctrl+K / Cmd+K & Escape)
  document.addEventListener('keydown', function (e) {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (activeOverlay === 'search') closeOverlay();
      else { ensureFullData(); openOverlay('search', UI.renderSearchModal()); }
      return;
    }
    if (e.key === 'Escape' && activeOverlay) {
      closeOverlay();
    }
  });

  // Header scroll polish
  window.addEventListener('scroll', function () {
    if (!headerEl) return;
    if (window.scrollY > 16) headerEl.classList.add('is-scrolled');
    else headerEl.classList.remove('is-scrolled');
  }, { passive: true });

  // Hash change routing
  window.addEventListener('hashchange', function () {
    if (activeOverlay === 'drawer') closeOverlay();
    renderCurrentRoute(true);
  });

  // Initial render
  renderCurrentRoute(true);
  window.LibraryApp = { render: renderCurrentRoute, showToast: showToast };
})(window, document);
